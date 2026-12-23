# Enquiry API (PHP + MySQL) for GoDaddy hosting

Receives the website's enquiry form, saves it to your MySQL database and emails the team.

## One-time setup
1. **Database:** in GoDaddy cPanel → *MySQL Databases*, create a database and a user, and add the user to the database with all privileges. Open *phpMyAdmin*, select the database, and run `schema.sql`.
2. **API address:** in GoDaddy DNS add an **A** record for `api` pointing to your hosting server's IP (shown in cPanel). In cPanel → *Domains / Subdomains* create `api.ndrstructurellp.com` and note its folder.
3. **Upload** `enquiry.php`, `.htaccess` and `config.sample.php` into that folder (cPanel File Manager).
4. **Config:** in that folder copy `config.sample.php` to `config.php` and fill in the database name, user, password, the notification email and the sender address. Never commit `config.php` or share it.
5. **Email:** create the mailbox used in `mail_from` (for example `no-reply@ndrstructurellp.com`) and add the SPF record your mail provider requires in DNS so notifications are not marked as spam.
6. **Connect the website:** in GitHub → repo *Settings → Secrets and variables → Actions → Variables* add `ENQUIRY_API_URL` = `https://api.ndrstructurellp.com/enquiry.php`, then re-run the *Deploy to GitHub Pages* workflow.
7. Turn on **SSL** for `api.ndrstructurellp.com` (cPanel → *SSL/TLS Status → Run AutoSSL*).

## Behaviour
- Accepts only `POST` JSON from the origins listed in `allowed_origins`.
- Validates name, Indian mobile, email and consent on the server; ignores bots via a hidden field; limits each visitor to 5 enquiries per 10 minutes.
- Uses prepared statements; the visitor's IP is stored only as a hash.
- Returns `{ ok: true }` only after the enquiry is saved. The email result is stored in the `mail_sent` column.
- To view enquiries: phpMyAdmin → `enquiries` table.
