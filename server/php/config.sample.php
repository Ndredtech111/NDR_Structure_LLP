<?php
// Copy this file to config.php ON THE SERVER and fill in the real values.
// config.php must never be committed or shared (it holds the database password).
return [
    'db' => [
        'host' => 'localhost',          // GoDaddy cPanel MySQL host (usually localhost)
        'name' => 'your_database_name',
        'user' => 'your_database_user',
        'pass' => 'your_database_password',
    ],
    // Where new-enquiry notifications go (one or more, comma separated).
    'notify_to'   => 'hello@ndrstructurellp.com',
    // Must be a real mailbox/domain on your hosting so mail is not marked as spam.
    'mail_from'   => 'no-reply@ndrstructurellp.com',
    'site_name'   => 'NDR Structure LLP',
    // Websites allowed to call this API (browser CORS).
    'allowed_origins' => [
        'https://ndrstructurellp.com',
        'https://www.ndrstructurellp.com',
        'http://ndrstructurellp.com',
        'https://ndredtech111.github.io',
    ],
    // Max enquiries per visitor (IP) in the window below.
    'rate_limit'  => ['max' => 5, 'minutes' => 10],

    // Admin page (https://…/admin/). Open the admin page once to get your password code, paste it below.
    'admin' => [
        'username'      => 'admin',
        'password_hash' => '',          // leave empty first; the admin page then shows a setup form
        'idle_minutes'  => 30,          // auto sign-out after this much inactivity
        'allowed_ips'   => [],          // optional: e.g. ['203.0.113.7'] to allow only your office IP
    ],
];
