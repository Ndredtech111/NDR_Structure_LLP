<?php
declare(strict_types=1);
/**
 * NDR Structure LLP — enquiry API (PHP 7.4+, MySQL).
 * POST JSON → validates → saves to MySQL → emails the team.
 * Upload this folder to your GoDaddy hosting (see README.md). Needs config.php next to it.
 */
header('Content-Type: application/json; charset=utf-8');
header('X-Content-Type-Options: nosniff');

function out(int $code, array $body): void { http_response_code($code); echo json_encode($body, JSON_UNESCAPED_UNICODE); exit; }

$cfgFile = __DIR__ . '/config.php';
if (!is_file($cfgFile)) out(503, ['ok' => false, 'notConfigured' => true, 'error' => 'Enquiry delivery is not configured yet.']);
$cfg = require $cfgFile;

// ---- CORS (only our own websites) ----
$origin = $_SERVER['HTTP_ORIGIN'] ?? '';
if ($origin !== '' && in_array($origin, $cfg['allowed_origins'], true)) {
    header('Access-Control-Allow-Origin: ' . $origin);
    header('Vary: Origin');
    header('Access-Control-Allow-Methods: POST, OPTIONS');
    header('Access-Control-Allow-Headers: Content-Type');
    header('Access-Control-Max-Age: 600');
}
if (($_SERVER['REQUEST_METHOD'] ?? '') === 'OPTIONS') { http_response_code(204); exit; }
if (($_SERVER['REQUEST_METHOD'] ?? '') !== 'POST') out(405, ['ok' => false, 'error' => 'Method not allowed.']);
if ($origin !== '' && !in_array($origin, $cfg['allowed_origins'], true)) out(403, ['ok' => false, 'error' => 'Origin not allowed.']);

// ---- Read + clean input ----
$raw = file_get_contents('php://input', false, null, 0, 20000);
$in = json_decode($raw ?: '', true);
if (!is_array($in)) out(400, ['ok' => false, 'error' => 'Invalid request.']);

if (!empty($in['website'])) out(200, ['ok' => true]); // honeypot: pretend success to bots

$clean = static function ($v, int $max): string {
    $v = is_string($v) ? $v : '';
    $v = preg_replace('/[\x00-\x08\x0B\x0C\x0E-\x1F\x7F]/u', '', $v) ?? '';
    return mb_substr(trim($v), 0, $max);
};
$oneLine = static fn(string $s): string => trim(preg_replace('/\s+/u', ' ', $s) ?? '');

$name    = $oneLine($clean($in['name'] ?? '', 120));
$phone   = preg_replace('/[^\d+]/', '', $clean($in['phone'] ?? '', 25)) ?? '';
$email   = $oneLine($clean($in['email'] ?? '', 190));
$project = $oneLine($clean($in['project'] ?? '', 120));
$message = $clean($in['message'] ?? '', 1500);
$source  = $oneLine($clean($in['source'] ?? '', 60));
$pageUrl = $oneLine($clean($in['pageUrl'] ?? '', 500));
$referrer= $oneLine($clean($in['referrer'] ?? '', 500));
$utmArr  = is_array($in['utm'] ?? null) ? array_slice($in['utm'], 0, 5, true) : [];
$utm     = http_build_query(array_map(static fn($x) => mb_substr((string)$x, 0, 80), $utmArr));

$errors = [];
if (mb_strlen($name) < 2) $errors['name'] = 'Please enter your full name.';
$digits = preg_replace('/\D/', '', $phone) ?? '';
if (strlen($digits) > 10) $digits = substr($digits, -10);
if (!preg_match('/^[6-9]\d{9}$/', $digits)) $errors['phone'] = 'Enter a valid 10-digit Indian mobile number.';
if (!filter_var($email, FILTER_VALIDATE_EMAIL)) $errors['email'] = 'Enter a valid email address.';
if (empty($in['consent'])) $errors['consent'] = 'Please consent to be contacted.';
if ($errors) out(422, ['ok' => false, 'errors' => $errors]);
$phone = $digits;

// ---- Database ----
try {
    $pdo = new PDO(
        "mysql:host={$cfg['db']['host']};port=" . (int)($cfg['db']['port'] ?? 3306) . ";dbname={$cfg['db']['name']};charset=utf8mb4",
        $cfg['db']['user'], $cfg['db']['pass'],
        [PDO::ATTR_ERRMODE => PDO::ERRMODE_EXCEPTION, PDO::ATTR_DEFAULT_FETCH_MODE => PDO::FETCH_ASSOC]
    );
    $ipHash = hash('sha256', ($_SERVER['REMOTE_ADDR'] ?? '') . '|ndr-enq');

    $rl = $cfg['rate_limit'];
    $st = $pdo->prepare('SELECT COUNT(*) FROM enquiries WHERE ip_hash = ? AND created_at > (NOW() - INTERVAL ' . (int)$rl['minutes'] . ' MINUTE)');
    $st->execute([$ipHash]);
    if ((int)$st->fetchColumn() >= (int)$rl['max']) out(429, ['ok' => false, 'error' => 'Too many enquiries. Please try again in a few minutes or call us.']);

    $ins = $pdo->prepare('INSERT INTO enquiries (name, phone, email, project, message, source, page_url, referrer, utm, ip_hash, user_agent) VALUES (?,?,?,?,?,?,?,?,?,?,?)');
    $ins->execute([$name, $phone, $email, $project, $message, $source, $pageUrl, $referrer, $utm, $ipHash, mb_substr((string)($_SERVER['HTTP_USER_AGENT'] ?? ''), 0, 300)]);
    $id = (int)$pdo->lastInsertId();
} catch (Throwable $e) {
    error_log('[enquiry] db: ' . $e->getMessage());
    out(500, ['ok' => false, 'error' => 'Could not save your enquiry. Please try again or call us.']);
}

// ---- Email notification ----
$site = $cfg['site_name'];
$subject = "New enquiry #{$id}" . ($project !== '' ? " — {$project}" : '') . " — {$name}";
$body = implode("\n", [
    "A new enquiry was submitted on the {$site} website.", '',
    "Name:    {$name}", "Phone:   +91 {$phone}", "Email:   {$email}",
    'Project: ' . ($project !== '' ? $project : 'General enquiry'), '',
    'Message:', $message !== '' ? $message : '(none)', '',
    "Form:    {$source}", "Page:    {$pageUrl}", 'Received: ' . date('d M Y, h:i A T'),
    "Reference: #{$id}",
]);
$headers = [
    'From: ' . $oneLine($site) . ' <' . $cfg['mail_from'] . '>',
    'Reply-To: ' . $email, // already validated, single line
    'Content-Type: text/plain; charset=UTF-8',
    'X-Mailer: ndr-enquiry-api',
];
$sent = @mail($cfg['notify_to'], '=?UTF-8?B?' . base64_encode($subject) . '?=', $body, implode("\r\n", $headers), '-f' . $cfg['mail_from']);
if ($sent) { try { $pdo->prepare('UPDATE enquiries SET mail_sent = 1 WHERE id = ?')->execute([$id]); } catch (Throwable $e) {} }
else error_log("[enquiry] mail failed for #{$id}");

out(200, ['ok' => true, 'delivered' => true]);
