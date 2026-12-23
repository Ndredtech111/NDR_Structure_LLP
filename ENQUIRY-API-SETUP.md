# Enquiry form setup (step by step)

This guide connects the website's enquiry form to your **GoDaddy hosting** so that every enquiry is:

1. **saved in your MySQL database**, and
2. **emailed to your team** as a notification.

The website itself stays on GitHub Pages (`ndrstructurellp.com`). The small PHP program that receives the form lives on your GoDaddy hosting at `api.ndrstructurellp.com`.

```
Visitor fills the form on ndrstructurellp.com
        │  (sent securely, JSON)
        ▼
https://api.ndrstructurellp.com/enquiry.php   ← GoDaddy hosting (PHP)
        ├─► saves the enquiry in MySQL (table: enquiries)
        └─► emails the notification to your team
```

> **Never** paste your database password into chat, GitHub or any file in the repository. It goes only into `config.php` on the GoDaddy server.

---

## 0. What you need before starting

| Item | Where to find it |
|---|---|
| GoDaddy **web hosting** plan with cPanel (PHP + MySQL) | GoDaddy account → My Products → Web Hosting → **Manage** |
| Access to the domain's DNS (you already used it) | GoDaddy → My Products → Domains → ndrstructurellp.com → **DNS** |
| A mailbox for sending, e.g. `no-reply@ndrstructurellp.com` | Created in Step 5 |
| The email address that should **receive** notifications | Decide now, e.g. `hello@ndrstructurellp.com` or a Gmail address |
| Owner access to the GitHub repo (to add one variable) | GitHub → repo → Settings |

If your plan is not cPanel (for example a Windows plan or a website builder), stop and tell the developer; the steps below will change.

---

## 1. Create the database

1. Sign in to GoDaddy → **My Products** → **Web Hosting** → **Manage** → open **cPanel Admin**.
2. In cPanel, open **MySQL® Databases**.
3. **Create a database:** type a name (for example `enquiries`) → **Create Database**.
   cPanel adds a prefix, so the real name looks like `cpuser_enquiries`. **Write down the full name.**
4. **Create a user:** under *MySQL Users → Add New User* enter a username (for example `web`) and a **strong password** (use the generator). **Write down the full username** (`cpuser_web`) **and the password.**
5. **Give the user access:** under *Add User To Database* pick the user and the database → **Add** → tick **ALL PRIVILEGES** → **Make Changes**.

## 2. Create the table

1. Back in cPanel open **phpMyAdmin**.
2. In the left list click your database (`cpuser_enquiries`).
3. Click the **SQL** tab.
4. Open the file [`server/php/schema.sql`](server/php/schema.sql) from this repository, copy **all** of it, paste it into the box and click **Go**.
5. You should see a new table called **enquiries** in the left list.

## 3. Create the API address (`api.ndrstructurellp.com`)

The main domain points to GitHub Pages, so the API needs its **own subdomain** that points to GoDaddy hosting.

**3a. Find your hosting server's IP address**
cPanel → right-hand sidebar (or *General Information*) → **Shared IP Address**. Copy it (for example `160.153.x.x`).

**3b. Create the subdomain in cPanel**
cPanel → **Domains** (or **Subdomains**) → **Create A New Domain / Create Subdomain**:
- Domain / Subdomain: `api.ndrstructurellp.com`
- Document root: leave the suggested folder (for example `/public_html/api`) and **note it down**.

**3c. Add the DNS record in GoDaddy**
GoDaddy → Domains → ndrstructurellp.com → **DNS** → **Add New Record**:

| Type | Name | Data | TTL |
|---|---|---|---|
| A | `api` | *the Shared IP Address from 3a* | 600 seconds |

Do **not** change the existing records for `@` and `www`; those serve the website.

Wait 5–30 minutes. Check it from any computer with:

```
nslookup api.ndrstructurellp.com
```

It should show the IP you entered.

## 4. Upload the API files

1. cPanel → **File Manager** → open the subdomain's folder from Step 3b (for example `public_html/api`).
2. Click **Settings** (top right) → tick **Show Hidden Files (dotfiles)** → Save. (This lets you see `.htaccess`.)
3. Click **Upload** and upload these files from the repository's `server/php/` folder:
   - `enquiry.php`
   - `.htaccess`
   - `config.sample.php`
4. Select `config.sample.php` → **Copy** → name the copy `config.php`.
5. Select `config.php` → **Edit** and fill in the values:

```php
return [
    'db' => [
        'host' => 'localhost',
        'name' => 'cpuser_enquiries',      // full database name from Step 1
        'user' => 'cpuser_web',            // full username from Step 1
        'pass' => 'THE-PASSWORD-YOU-CREATED',
    ],
    'notify_to'   => 'hello@ndrstructurellp.com',   // who receives the notifications
    'mail_from'   => 'no-reply@ndrstructurellp.com', // sender (a mailbox on your domain)
    'site_name'   => 'NDR Structure LLP',
    'allowed_origins' => [
        'https://ndrstructurellp.com',
        'https://www.ndrstructurellp.com',
        'http://ndrstructurellp.com',
        'https://ndredtech111.github.io',
    ],
    'rate_limit'  => ['max' => 5, 'minutes' => 10],
];
```

6. **Save Changes.**
7. Check the PHP version: cPanel → **MultiPHP Manager** → set `api.ndrstructurellp.com` to **PHP 8.1 or newer** (7.4 is the minimum).

Tip: `notify_to` can hold several addresses separated by commas, for example `sales@…, owner@gmail.com`.

## 5. Email: sender mailbox and spam protection

1. cPanel → **Email Accounts** → **Create** → `no-reply@ndrstructurellp.com` (or use any mailbox you already have and put that address in `mail_from`).
2. **SPF record** (this is the warning GoDaddy showed you). Without it, notifications may go to spam. In GoDaddy DNS add **one** TXT record:

| Type | Name | Data |
|---|---|---|
| TXT | `@` | the value for your mail provider (see below) |

| Your email is | Use this TXT data |
|---|---|
| GoDaddy email / the same GoDaddy hosting | `v=spf1 include:secureserver.net -all` |
| Google Workspace | `v=spf1 include:_spf.google.com ~all` |
| Microsoft 365 | `v=spf1 include:spf.protection.outlook.com -all` |

Only **one** SPF record may exist per domain. If you send notifications from GoDaddy hosting **and** use Google mail for staff, combine them: `v=spf1 include:secureserver.net include:_spf.google.com ~all`.

## 6. Turn on HTTPS for the API

1. cPanel → **SSL/TLS Status**.
2. Find `api.ndrstructurellp.com` → **Run AutoSSL**. Wait a few minutes until it shows a green lock.

The website only works with the API over `https://`.

## 7. Test the API before touching the website

Open https://api.ndrstructurellp.com/enquiry.php in a browser. You should see:

```
{"ok":false,"error":"Method not allowed."}
```

That means the program is running. Now send a real test (Windows PowerShell):

```powershell
$body = '{"name":"Test Person","phone":"9876543210","email":"test@example.com","project":"Yuva Utsav","message":"Test enquiry","consent":true,"source":"test"}'
Invoke-RestMethod -Uri "https://api.ndrstructurellp.com/enquiry.php" -Method Post -ContentType "application/json" -Body $body
```

Expected result: `ok : True`. Then check:
- phpMyAdmin → `enquiries` table → a new row exists.
- The `notify_to` inbox (and spam folder) has an email "New enquiry #1 — Yuva Utsav — Test Person".

If something fails, see **Troubleshooting** below.

## 8. Connect the website

1. Open the GitHub repository → **Settings → Secrets and variables → Actions → Variables** → **New repository variable**.
2. Name: `ENQUIRY_API_URL`
   Value: `https://api.ndrstructurellp.com/enquiry.php`
3. Go to **Actions → Deploy to GitHub Pages → Run workflow**. Wait about 2 minutes.
4. Open https://ndrstructurellp.com/contact/ and submit the form with test details. You should see "Thank you — your enquiry has been submitted", a new database row and a notification email.

Delete test rows afterwards in phpMyAdmin (`enquiries` → select the rows → Delete).

## 9. Day-to-day use

- **See enquiries:** cPanel → phpMyAdmin → database → `enquiries` → **Browse** (newest `id` last). Use **Export** to download as CSV/Excel.
- **`mail_sent` column:** `1` = notification email was sent, `0` = saved but the email failed (the enquiry is still safe in the database).
- **Change who gets notifications:** edit `notify_to` in `config.php`.
- **Backups:** GoDaddy cPanel → **Backup** → download a database backup regularly.

## Privacy and security notes

- The form states that the visitor consents to being contacted. Keep the privacy policy page up to date with how enquiries are stored.
- Phone numbers and emails are personal data: restrict who has cPanel/phpMyAdmin access and delete old enquiries you no longer need.
- The visitor's IP is stored only as a one-way hash (used for the spam limit).
- The API accepts requests only from the websites in `allowed_origins`, limits each visitor to 5 enquiries per 10 minutes and ignores bots (hidden field).
- `config.php` is blocked from web access by `.htaccess` and is excluded from git (`.gitignore`). Never email or chat it.
- The careers (resume upload) form is **not** connected yet; it needs its own API.

## Troubleshooting

| What you see | Likely cause and fix |
|---|---|
| Browser shows "site can't be reached" for the API address | DNS not updated yet (wait, then `nslookup api.ndrstructurellp.com`) or the subdomain was not created in cPanel (Step 3b) |
| Browser shows a certificate warning | Run **AutoSSL** (Step 6) and wait a few minutes |
| `Enquiry delivery is not configured yet.` | `config.php` is missing or misnamed in the API folder (Step 4) |
| `Could not save your enquiry` | Wrong database name/user/password in `config.php`, user not added to the database (Step 1.5), or the table was not created (Step 2). Check cPanel → **Errors** or the `error_log` file in the API folder for the exact reason |
| Saved in the database but no email | Check the spam folder; confirm the `mail_from` mailbox exists; add the SPF record (Step 5); check `mail_sent = 0` and `error_log`. If GoDaddy blocks PHP `mail()` on your plan, ask the developer to switch the API to SMTP |
| Website form says "Network error" | `ENQUIRY_API_URL` variable missing/typo (Step 8), the workflow was not re-run, or the website's address is not listed in `allowed_origins` |
| Website form says "Origin not allowed" | Add the exact website address (including `https://`) to `allowed_origins` in `config.php` |
| `Too many enquiries` | The rate limit (5 per 10 minutes per visitor) was hit while testing; wait 10 minutes |
| Website still says "preview cannot receive enquiries" | The deploy has not picked up `ENQUIRY_API_URL`; re-run the workflow and hard-refresh the page (Ctrl+F5) |

## Checklist

- [ ] Database and user created, full names and password saved safely
- [ ] `schema.sql` run; `enquiries` table exists
- [ ] `api` A record added; `api.ndrstructurellp.com` subdomain created
- [ ] `enquiry.php`, `.htaccess`, `config.php` uploaded; `config.php` filled in
- [ ] Sender mailbox created; SPF record added
- [ ] AutoSSL green for the API subdomain
- [ ] PowerShell test returned `ok : True`; row and email received
- [ ] `ENQUIRY_API_URL` variable added; workflow re-run
- [ ] Real test from https://ndrstructurellp.com/contact/ works; test rows deleted
