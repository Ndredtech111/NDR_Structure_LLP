# Enquiry API (PHP + MySQL) for GoDaddy hosting

Receives the website's enquiry form, saves it to your MySQL database and emails the team.

## One-time setup
1. **Database:** in GoDaddy cPanel → *MySQL Databases*, create a database and a user, and add the user to the database with all privileges. Open *phpMyAdmin*, select the database, and run `schema.sql`.
2. **API address:** in the hosting manager's File Manager create a folder `ndr-structure-api` inside the folder of a site that points to the hosting server (ours: `public_html/api.ndrinfotech.com/`). The API is then at `https://api.ndrinfotech.com/ndr-structure-api/enquiry.php`.
3. **Upload** `enquiry.php`, `.htaccess` and `config.sample.php` into that folder (File Manager).
4. **Config:** in that folder copy `config.sample.php` to `config.php` and fill in the database name, user, password, the notification email and the sender address. Never commit `config.php` or share it.
5. **Email:** `mail_from` must be a real mailbox on the **hosting** domain (for example `info@ndrinfotech.com`); `notify_to` is the inbox that receives enquiries. Keep the SPF record your mail provider requires.
6. **Connect the website:** in GitHub → repo *Settings → Secrets and variables → Actions → Variables* add `ENQUIRY_API_URL` = `https://api.ndrinfotech.com/ndr-structure-api/enquiry.php`, then re-run the *Deploy to GitHub Pages* workflow.
7. Make sure the API address opens over `https://` without a certificate warning.

Full step-by-step guide: [`ENQUIRY-API-SETUP.md`](../../ENQUIRY-API-SETUP.md).

## Behaviour
- Accepts only `POST` JSON from the origins listed in `allowed_origins`.
- Validates name, Indian mobile, email and consent on the server; ignores bots via a hidden field; limits each visitor to 5 enquiries per 10 minutes.
- Uses prepared statements; the visitor's IP is stored only as a hash.
- Returns `{ ok: true }` only after the enquiry is saved. The email result is stored in the `mail_sent` column.
- To view enquiries: phpMyAdmin → `enquiries` table.
