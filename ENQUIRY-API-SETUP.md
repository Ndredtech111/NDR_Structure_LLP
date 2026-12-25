# Enquiry form setup (step by step)

This guide connects the website's enquiry form to your **GoDaddy hosting** so that every enquiry is:

1. **saved in your MySQL database**, and
2. **emailed to your team** as a notification.

The website itself stays on GitHub Pages (`ndrstructurellp.com`). The small PHP program that receives the form lives on your GoDaddy hosting, in the folder `ndr-structure-api` under the `api.ndrinfotech.com` site.

```
Visitor fills the form on ndrstructurellp.com
        │  (sent securely, JSON)
        ▼
https://api.ndrinfotech.com/ndr-structure-api/enquiry.php   ← GoDaddy hosting (PHP)
        ├─► saves the enquiry in MySQL (table: enquiries)
        └─► emails the notification to your team
```

> **Never** paste your database password into chat, GitHub or any file in the repository. It goes only into `config.php` on the GoDaddy server.

---

## 0. What you need before starting

| Item | Where to find it |
|---|---|
| GoDaddy **web hosting** plan with PHP + MySQL (Deluxe plan, hosting manager with Databases / phpMyAdmin / File Manager) | GoDaddy account → My Products → Web Hosting → **Manage** |
| A mailbox on the **hosting domain** for sending, e.g. `info@ndrinfotech.com` | Created in Step 5 |
| The email address that should **receive** notifications | Decide now, e.g. `hello@ndrstructurellp.com` or a Gmail address |
| Owner access to the GitHub repo (to add one variable) | GitHub → repo → Settings |

If your plan is a website builder or a Windows plan (no phpMyAdmin / File Manager), stop and tell the developer; the steps below will change.

---

## 1. Create the database

1. Sign in to GoDaddy → **My Products** → **Web Hosting** → **Manage** (your hosting account).
2. In the **Tools** panel click **Databases → Launch**.
3. **Create a database:** use the name `ndr_structure_enquiries`. **Write down the full name** exactly as shown (some plans add a prefix).
4. **Create a user** (for example `ndr_structure_user`) with a **strong password** (use the generator). **Write down the full username and the password.**
5. **Give the user access** to the database with **ALL PRIVILEGES**.

## 2. Create the table

1. In the hosting page **Tools** panel click **phpMyAdmin → Launch**.
2. In the left list click your database (`ndr_structure_enquiries`).
3. Click the **SQL** tab.
4. Open the file [`server/php/schema.sql`](server/php/schema.sql) from this repository, copy **all** of it, paste it into the box and click **Go**.
5. You should see a new table called **enquiries** in the left list.

## 3. Choose where the API lives

Your hosting account serves several sites. **Important:** `ndrinfotech.com` itself points to GitHub, so only the sites that point to the hosting server are served from it. In our setup `api.ndrinfotech.com` points to the hosting server, so the API goes into a **new folder inside that site**. No new subdomain or DNS record is needed.

Check which domains point to your hosting (the hosting server IP is shown in the hosting manager) with:

```
nslookup api.ndrinfotech.com
```

The API will be served at:

```
https://api.ndrinfotech.com/ndr-structure-api/enquiry.php
```

> Do not use the **Add Website** wizard for this: it adds a whole domain and could change that domain's DNS (for example it would break `ndrstructurellp.com`, which points to GitHub Pages).

## 4. Upload the API files

1. Hosting manager → **Tools → File Manager → Launch**.
2. Open the folder `public_html/api.ndrinfotech.com/` (the folder of the site that serves `api.ndrinfotech.com`). Do **not** touch the other files there.
3. Create a new folder named `ndr-structure-api` and open it.
4. Turn on **Show hidden files** in the File Manager settings (so you can see `.htaccess`).
5. **Upload** these files from the repository's `server/php/` folder:
   - `enquiry.php`
   - `.htaccess` (if you can't upload it, create a new file named `.htaccess` and paste the content from the repository)
   - `config.sample.php`
6. **Rename** `config.sample.php` to `config.php`, then **Edit** it and fill in the values:

```php
return [
    'db' => [
        'host' => 'localhost',
        'name' => 'ndr_structure_enquiries',   // from Step 1
        'user' => 'ndr_structure_user',        // from Step 1
        'pass' => 'THE-PASSWORD-YOU-CREATED',  // type it only here, never share it
    ],
    'notify_to'   => 'info@ndrstructurellp.com',  // inbox that receives the notifications
    'mail_from'   => 'info@ndrinfotech.com',      // a mailbox on the HOSTING domain (see Step 5)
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

7. **Save.** Use a **different, strong database password** from any you have shared with anyone.

Tip: `notify_to` can hold several addresses separated by commas, for example `sales@…, owner@gmail.com`.

## 5. Email: sender and notifications

- **Sender (`mail_from`) must be a mailbox on the hosting domain** (for example `info@ndrinfotech.com`). GoDaddy hosting does not reliably send mail "from" a domain that is not on the hosting account. Create the mailbox under **Tools → Email → Launch** if it does not exist.
- **Receiver (`notify_to`)** can be any inbox, for example `info@ndrstructurellp.com`. Check you are looking at **exactly** this address when testing.
- **SPF:** both `ndrinfotech.com` and `ndrstructurellp.com` already have `v=spf1 include:secureserver.net -all`, which is correct for GoDaddy mail. Keep only **one** SPF record per domain.

## 6. HTTPS

`api.ndrinfotech.com` already has a certificate. Check `https://api.ndrinfotech.com/ndr-structure-api/enquiry.php` shows no warning. If it does, hosting manager → **Tools → SSL/TLS → Launch** and install/renew the certificate for `api.ndrinfotech.com`. The website only works with the API over `https://`.

## 7. Test the API before touching the website

Open https://api.ndrinfotech.com/ndr-structure-api/enquiry.php in a browser. You should see:

```
{"ok":false,"error":"Method not allowed."}
```

That means the program is running. Now send a real test (Windows PowerShell):

```powershell
$body = '{"name":"Test Person","phone":"9876543210","email":"test@example.com","project":"Yuva Utsav","message":"Test enquiry","consent":true,"source":"test"}'
Invoke-RestMethod -Uri "https://api.ndrinfotech.com/ndr-structure-api/enquiry.php" -Method Post -ContentType "application/json" -Body $body
```

Expected result: `ok : True`. Then check:
- phpMyAdmin → `ndr_structure_enquiries` → `enquiries` → **Browse** → a new row exists.
- The `notify_to` inbox (and spam folder) has an email "New enquiry #1 — Yuva Utsav — Test Person".

If something fails, see **Troubleshooting** below.

## 8. Connect the website

1. Open the GitHub repository → **Settings → Secrets and variables → Actions → Variables** → **New repository variable**.
2. Name: `ENQUIRY_API_URL`
   Value: `https://api.ndrinfotech.com/ndr-structure-api/enquiry.php`
3. Go to **Actions → Deploy to GitHub Pages → Run workflow**. Wait about 2 minutes.
4. Open https://ndrstructurellp.com/contact/ and submit the form with test details. You should see "Thank you — your enquiry has been submitted", a new database row and a notification email.

Delete test rows afterwards in phpMyAdmin (`enquiries` → select the rows → Delete).

## 9. Day-to-day use

- **See enquiries:** hosting manager → phpMyAdmin → `ndr_structure_enquiries` → `enquiries` → **Browse** (newest `id` last). Use **Export** to download as CSV/Excel.
- **`mail_sent` column:** `1` = notification email was sent, `0` = saved but the email failed (the enquiry is still safe in the database).
- **Change who gets notifications:** edit `notify_to` in `config.php`.
- **Backups:** hosting manager → **Backups → Manage**; also **Export** the `enquiries` table from phpMyAdmin regularly.
- **Change the database password:** Databases → reset the user's password, then update `'pass'` in `config.php`.

## 10. Admin page: view and manage enquiries

A separate, password-protected page that lists every enquiry saved in the database. It runs on the same hosting, next to the API, and is **not** part of the public website.

Address: `https://api.ndrinfotech.com/ndr-structure-api/admin/`

**What it does**
- Counters: new (not handled), today, last 7 days, all time.
- Search by name, phone, email or message; filter by status, project and date.
- Open an enquiry: call, WhatsApp or email the person in one click.
- Set a status (New → Contacted → Follow-up → Closed) and keep private notes.
- Download the filtered list as a CSV file (opens in Excel).
- Delete an enquiry (asks for confirmation). Times are shown in IST.

**Set it up (one time)**
1. In the File Manager open `public_html/api.ndrinfotech.com/ndr-structure-api/`, create a folder named `admin`, and upload `index.php` and `.htaccess` from the repository's `server/php/admin/` folder into it.
2. Edit the server's `config.php` and add this block before the closing `];` (copy it from `config.sample.php`):

```php
    'admin' => [
        'username'      => 'admin',      // you can choose another name
        'password_hash' => '',           // leave empty for now
        'idle_minutes'  => 30,
        'allowed_ips'   => [],
    ],
```

3. Open the admin address in your browser. Because no password is set yet, it shows **Set up admin access**. Choose a strong password (at least 10 characters). The page gives you a long code that starts with `$2y$`.
4. Paste that code between the quotes of `'password_hash' => ''` in `config.php` and save.
5. Reload the admin address and sign in with your username and password.

The first sign-in also adds the status and notes columns to the database automatically (no SQL needed).

**Safety**
- Five wrong sign-ins in 15 minutes lock that visitor out for 15 minutes.
- You are signed out after 30 minutes of inactivity. Always use **Sign out** on shared computers.
- To restrict the page to your office, put its public IP in `allowed_ips`, e.g. `['203.0.113.7']`.
- Do not share the password or the `config.php` file. To change the password, repeat steps 3–4 with a new password.
- Forgot the password? Set `'password_hash' => ''` again and repeat steps 3–5.

## Privacy and security notes

- The form states that the visitor consents to being contacted. Keep the privacy policy page up to date with how enquiries are stored.
- Phone numbers and emails are personal data: restrict who has hosting/phpMyAdmin access and delete old enquiries you no longer need.
- The visitor's IP is stored only as a one-way hash (used for the spam limit).
- The API accepts requests only from the websites in `allowed_origins`, limits each visitor to 5 enquiries per 10 minutes and ignores bots (hidden field).
- `config.php` is blocked from web access by `.htaccess` and is excluded from git (`.gitignore`). Never email or chat it.
- The careers (resume upload) form is **not** connected yet; it needs its own API.

## Troubleshooting

| What you see | Likely cause and fix |
|---|---|
| Browser shows "site can't be reached" or 404 for the API address | The `ndr-structure-api` folder is in the wrong place: it must be inside the folder of the site that serves `api.ndrinfotech.com`, **not** directly in `public_html` (the main `ndrinfotech.com` points to GitHub) |
| Browser shows a certificate warning | Renew the certificate for `api.ndrinfotech.com` in **Tools → SSL/TLS** |
| `Enquiry delivery is not configured yet.` | `config.php` is missing or misnamed in the API folder (Step 4: rename `config.sample.php`) |
| `Could not save your enquiry` | Wrong database name/user/password in `config.php`, user not added to the database (Step 1.5), or the table was not created (Step 2). Check cPanel → **Errors** or the `error_log` file in the API folder for the exact reason |
| Saved in the database but no email | Check you are reading the same inbox as `notify_to` (it is easy to check `info@` while the config says `hello@`); check the spam folder; make sure `mail_from` is a real mailbox on the **hosting** domain (Step 5); look at the `mail_sent` column (`0` = the server could not send) and the `error_log` file. If GoDaddy blocks PHP `mail()` on your plan, ask the developer to switch the API to SMTP |
| Website form says "Network error" | `ENQUIRY_API_URL` variable missing/typo (Step 8), the workflow was not re-run, or the website's address is not listed in `allowed_origins` |
| Website form says "Origin not allowed" | Add the exact website address (including `https://`) to `allowed_origins` in `config.php` |
| `Too many enquiries` | The rate limit (5 per 10 minutes per visitor) was hit while testing; wait 10 minutes |
| Website still says "preview cannot receive enquiries" | The deploy has not picked up `ENQUIRY_API_URL`; re-run the workflow and hard-refresh the page (Ctrl+F5) |

## Checklist

- [ ] Database and user created, full names and password saved safely
- [ ] `schema.sql` run; `enquiries` table exists
- [ ] Folder `ndr-structure-api` created inside the `api.ndrinfotech.com` site folder
- [ ] `enquiry.php`, `.htaccess`, `config.php` uploaded; `config.php` filled in
- [ ] Sender mailbox on the hosting domain exists; `notify_to` is the inbox you actually read
- [ ] HTTPS works for the API address
- [ ] PowerShell test returned `ok : True`; row and email received
- [ ] `ENQUIRY_API_URL` variable added; workflow re-run
- [ ] Real test from https://ndrstructurellp.com/contact/ works; test rows deleted
- [ ] Admin page uploaded, password set, sign-in works (Step 10)
