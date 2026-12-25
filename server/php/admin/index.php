<?php
declare(strict_types=1);
/**
 * NDR Structure LLP — admin: view and manage website enquiries.
 * PHP 7.4+. Lives at <api folder>/admin/ and reads ../config.php (same file the API uses).
 * Nothing here is public: every page except the login needs a signed-in session.
 */
date_default_timezone_set('Asia/Kolkata');

$cfgFile = __DIR__ . '/../config.php';
if (!is_file($cfgFile)) { http_response_code(503); exit('Not configured: ../config.php is missing.'); }
$cfg = require $cfgFile;
$adm = is_array($cfg['admin'] ?? null) ? $cfg['admin'] : [];

header('Cache-Control: no-store, no-cache, must-revalidate');
header('X-Frame-Options: DENY');
header('X-Content-Type-Options: nosniff');
header('Referrer-Policy: no-referrer');
header('X-Robots-Tag: noindex, nofollow, noarchive');
header("Content-Security-Policy: default-src 'none'; style-src 'unsafe-inline'; img-src 'self' data:; form-action 'self'; frame-ancestors 'none'; base-uri 'none'");

// Optional: only allow these IP addresses (config: admin.allowed_ips).
$allowIps = $adm['allowed_ips'] ?? [];
if (is_array($allowIps) && $allowIps && !in_array($_SERVER['REMOTE_ADDR'] ?? '', $allowIps, true)) { http_response_code(403); exit('Forbidden.'); }

$https = (!empty($_SERVER['HTTPS']) && $_SERVER['HTTPS'] !== 'off') || (($_SERVER['HTTP_X_FORWARDED_PROTO'] ?? '') === 'https');
$cookiePath = rtrim(dirname($_SERVER['SCRIPT_NAME'] ?? '/'), '/') . '/';
session_name('ndr_admin');
session_set_cookie_params(['lifetime' => 0, 'path' => $cookiePath, 'secure' => $https, 'httponly' => true, 'samesite' => 'Strict']);
session_start();

const STATUSES = ['new' => 'New', 'contacted' => 'Contacted', 'followup' => 'Follow-up', 'closed' => 'Closed'];
const PER_PAGE = 25;

// ---------- helpers ----------
function e($v): string { return htmlspecialchars((string)$v, ENT_QUOTES | ENT_SUBSTITUTE, 'UTF-8'); }
function self(array $q = []): string { return 'index.php' . ($q ? '?' . http_build_query($q) : ''); }
function token(): string { if (empty($_SESSION['t'])) $_SESSION['t'] = bin2hex(random_bytes(20)); return $_SESSION['t']; }
function tfield(): string { return '<input type="hidden" name="_t" value="' . e(token()) . '">'; }
function tok_ok(): bool { return isset($_POST['_t'], $_SESSION['t']) && is_string($_POST['_t']) && hash_equals($_SESSION['t'], $_POST['_t']); }
function redirect(string $to): void { header('Location: ' . $to); exit; }
function flash(string $msg): void { $_SESSION['flash'] = $msg; }

function db(): PDO {
    global $cfg; static $pdo = null;
    if ($pdo) return $pdo;
    $d = $cfg['db'];
    $pdo = new PDO('mysql:host=' . $d['host'] . ';port=' . (int)($d['port'] ?? 3306) . ';dbname=' . $d['name'] . ';charset=utf8mb4', $d['user'], $d['pass'],
        [PDO::ATTR_ERRMODE => PDO::ERRMODE_EXCEPTION, PDO::ATTR_DEFAULT_FETCH_MODE => PDO::FETCH_ASSOC]);
    return $pdo;
}

/** Adds the admin columns / table the first time (needs ALTER/CREATE rights, which the DB user has). */
function ensure_schema(): void {
    if (!empty($_SESSION['schema_ok'])) return;
    $pdo = db();
    if (!$pdo->query("SHOW COLUMNS FROM enquiries LIKE 'status'")->fetch())
        $pdo->exec("ALTER TABLE enquiries ADD COLUMN status VARCHAR(20) NOT NULL DEFAULT 'new', ADD COLUMN notes TEXT NULL, ADD COLUMN handled_at DATETIME NULL, ADD KEY idx_status (status)");
    $pdo->exec("CREATE TABLE IF NOT EXISTS admin_attempts (id INT UNSIGNED NOT NULL AUTO_INCREMENT PRIMARY KEY, ip_hash CHAR(64) NOT NULL, created_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP, KEY idx_ip (ip_hash, created_at)) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4");
    $_SESSION['schema_ok'] = true;
}

/** Seconds the database clock is ahead of UTC (GoDaddy servers are not on IST). */
function db_offset(): int {
    static $off = null;
    if ($off === null) { $now = (string)db()->query('SELECT NOW()')->fetchColumn(); $off = (int)(round((strtotime($now . ' UTC') - time()) / 900) * 900); }
    return $off;
}
function show_time(string $dbTime): string { return date('d M Y, h:i A', strtotime($dbTime . ' UTC') - db_offset()); }
function db_bound(string $ymd, bool $end): string { $ts = strtotime($ymd . ($end ? ' 23:59:59' : ' 00:00:00')) ; return gmdate('Y-m-d H:i:s', $ts + db_offset()); }
function badge(string $s): string { $l = STATUSES[$s] ?? $s; return '<span class="badge b-' . e($s) . '">' . e($l) . '</span>'; }

function page(string $title, string $body, bool $nav = true): void {
    echo '<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="robots" content="noindex,nofollow"><title>' . e($title) . ' — NDR Admin</title><style>' . CSS . '</style></head><body>';
    if ($nav) {
        echo '<header class="top"><a class="brand" href="' . e(self()) . '"><b>NDR Structure LLP</b><span>Admin</span></a><nav>'
           . '<a href="' . e(self()) . '">Enquiries</a>'
           . '<form method="post" action="' . e(self(['a' => 'logout'])) . '">' . tfield() . '<button class="link" type="submit">Sign out</button></form></nav></header>';
    }
    echo '<main class="wrap">';
    if (!empty($_SESSION['flash'])) { echo '<div class="flash">' . e($_SESSION['flash']) . '</div>'; unset($_SESSION['flash']); }
    echo $body . '</main></body></html>';
    exit;
}

const CSS = <<<'CSS'
:root{--ink:#171818;--bone:#ECE8E1;--paper:#F5F2EC;--accent:#FF5A1F;--accent-d:#C63F0B;--line:rgba(23,24,24,.14);--muted:#5d5f5f}
*{box-sizing:border-box}html{-webkit-text-size-adjust:100%}
body{margin:0;background:var(--bone);color:var(--ink);font:15px/1.5 system-ui,-apple-system,"Segoe UI",Roboto,Arial,sans-serif}
a{color:var(--accent-d)}
.top{position:sticky;top:0;z-index:5;display:flex;align-items:center;justify-content:space-between;gap:1rem;background:var(--ink);color:#fff;padding:.75rem clamp(1rem,3vw,2.5rem)}
.top .brand{display:flex;align-items:baseline;gap:.6rem;color:#fff;text-decoration:none}.top .brand span{color:var(--accent);font-size:.75rem;letter-spacing:.16em;text-transform:uppercase}
.top nav{display:flex;align-items:center;gap:1.25rem}.top nav a{color:#fff;text-decoration:none;font-size:.9rem}.top nav form{margin:0}
button.link{background:none;border:0;color:#fff;font:inherit;font-size:.9rem;cursor:pointer;padding:0;opacity:.85}button.link:hover{color:var(--accent)}
.wrap{max-width:1280px;margin:0 auto;padding:clamp(1rem,3vw,2rem)}
h1{font-size:1.6rem;margin:.2rem 0 1rem}h2{font-size:1.1rem;margin:0 0 .75rem}
.flash{background:#e3f4e6;border:1px solid #9bd3a5;color:#1c5a2b;padding:.7rem 1rem;border-radius:10px;margin-bottom:1rem}
.err{background:#fde7e2;border:1px solid #f0a899;color:#8a2512;padding:.7rem 1rem;border-radius:10px;margin-bottom:1rem}
.stats{display:grid;grid-template-columns:repeat(auto-fit,minmax(150px,1fr));gap:.75rem;margin-bottom:1.25rem}
.stat{background:#fff;border:1px solid var(--line);border-radius:14px;padding:.9rem 1.1rem}.stat b{display:block;font-size:1.7rem;line-height:1.1}.stat span{color:var(--muted);font-size:.8rem;text-transform:uppercase;letter-spacing:.08em}
.stat.hot b{color:var(--accent-d)}
.card{background:#fff;border:1px solid var(--line);border-radius:14px;padding:1.1rem 1.25rem}
form.filters{display:grid;grid-template-columns:2fr 1fr 1fr 1fr 1fr auto;gap:.6rem;align-items:end;margin-bottom:1rem}
label{display:block;font-size:.75rem;color:var(--muted);text-transform:uppercase;letter-spacing:.07em;margin-bottom:.25rem}
input[type=text],input[type=password],input[type=date],select,textarea{width:100%;font:inherit;padding:.6rem .75rem;border:1px solid var(--line);border-radius:10px;background:#fff;color:var(--ink)}
textarea{min-height:7rem;resize:vertical}
input:focus,select:focus,textarea:focus{outline:2px solid var(--accent);outline-offset:1px}
.btn{display:inline-block;font:inherit;font-weight:600;font-size:.9rem;padding:.62rem 1.1rem;border-radius:10px;border:1px solid var(--ink);background:var(--ink);color:#fff;text-decoration:none;cursor:pointer}
.btn:hover{background:#000}.btn.ghost{background:#fff;color:var(--ink)}.btn.ghost:hover{background:var(--paper)}
.btn.accent{background:var(--accent);border-color:var(--accent);color:#171818}.btn.danger{background:#fff;color:#a3220f;border-color:#d99a8e}.btn.danger:hover{background:#fde7e2}
.tablewrap{overflow-x:auto;background:#fff;border:1px solid var(--line);border-radius:14px}
table{width:100%;border-collapse:collapse;min-width:880px}
th,td{text-align:left;padding:.7rem .9rem;border-bottom:1px solid var(--line);vertical-align:top}
th{font-size:.72rem;text-transform:uppercase;letter-spacing:.08em;color:var(--muted);background:var(--paper);white-space:nowrap}
tbody tr:hover{background:#fbf9f5}tbody tr:last-child td{border-bottom:0}
td a.row{color:inherit;text-decoration:none;font-weight:600}td a.row:hover{color:var(--accent-d)}
.sub{display:block;color:var(--muted);font-size:.82rem;max-width:26rem;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.badge{display:inline-block;padding:.12rem .6rem;border-radius:999px;font-size:.74rem;font-weight:700;letter-spacing:.03em}
.b-new{background:#ffe3d6;color:#a63a0a}.b-contacted{background:#dde9ff;color:#1d4a9c}.b-followup{background:#fff0c2;color:#7a5a00}.b-closed{background:#e4e4e4;color:#444}
.pager{display:flex;gap:.5rem;align-items:center;justify-content:space-between;margin-top:1rem;flex-wrap:wrap;color:var(--muted)}
.grid2{display:grid;grid-template-columns:1.4fr 1fr;gap:1rem}
dl{display:grid;grid-template-columns:8.5rem 1fr;gap:.55rem 1rem;margin:0}dt{color:var(--muted);font-size:.82rem;text-transform:uppercase;letter-spacing:.06em;padding-top:.15rem}dd{margin:0;word-break:break-word}
.msg{white-space:pre-wrap;background:var(--paper);border:1px solid var(--line);border-radius:10px;padding:.85rem 1rem;margin-top:.25rem}
.actions{display:flex;flex-wrap:wrap;gap:.5rem;margin:1rem 0 0}
details.del{margin-top:1rem}details.del summary{cursor:pointer;color:#a3220f;font-size:.88rem}details.del form{margin-top:.6rem}
.login{max-width:380px;margin:12vh auto 0}.login h1{margin-bottom:.25rem}.login p{color:var(--muted);margin:.2rem 0 1rem}
.field{margin-bottom:.8rem}code.hash{display:block;word-break:break-all;background:var(--paper);border:1px solid var(--line);padding:.7rem;border-radius:10px;user-select:all;font-size:.85rem}
.empty{padding:2.5rem;text-align:center;color:var(--muted)}
@media(max-width:900px){form.filters{grid-template-columns:1fr 1fr}.grid2{grid-template-columns:1fr}}
@media(max-width:560px){form.filters{grid-template-columns:1fr}dl{grid-template-columns:1fr;gap:.1rem}dt{padding-top:.6rem}}
CSS;

// ---------- routing ----------
$a = $_GET['a'] ?? '';
$user = (string)($adm['username'] ?? 'admin');
$hash = (string)($adm['password_hash'] ?? '');
$idle = max(5, (int)($adm['idle_minutes'] ?? 30)) * 60;

// First-time setup: no password configured yet → generate a hash to paste into config.php.
if ($hash === '') {
    $out = '';
    if (($_SERVER['REQUEST_METHOD'] ?? '') === 'POST' && tok_ok()) {
        $p1 = (string)($_POST['p1'] ?? ''); $p2 = (string)($_POST['p2'] ?? '');
        if (strlen($p1) < 10) $out = '<div class="err">Use at least 10 characters.</div>';
        elseif ($p1 !== $p2) $out = '<div class="err">The two passwords do not match.</div>';
        else $out = '<div class="flash">Copy this line into <b>config.php</b>, inside the <code>admin</code> section, replacing the empty <code>password_hash</code>. Then reload this page and sign in.</div><code class="hash">' . e(password_hash($p1, PASSWORD_DEFAULT)) . '</code><p class="login-note">This page stops working as a setup page once the hash is saved.</p>';
    }
    page('Set up', '<div class="login card"><h1>Set up admin access</h1><p>Choose a password. Nothing is saved here — you get a code to paste into <b>config.php</b> on the server.</p>' . $out
        . '<form method="post" autocomplete="off">' . tfield() . '<div class="field"><label>New password</label><input type="password" name="p1" required minlength="10"></div><div class="field"><label>Repeat password</label><input type="password" name="p2" required minlength="10"></div><button class="btn accent" type="submit">Create code</button></form></div>', false);
}

$authed = !empty($_SESSION['ok']) && (time() - (int)($_SESSION['seen'] ?? 0)) < $idle;
if (!$authed && !empty($_SESSION['ok'])) { $_SESSION = []; session_regenerate_id(true); flash('You were signed out after a period of inactivity.'); }

// ---- login ----
if (!$authed) {
    $err = '';
    if (($_SERVER['REQUEST_METHOD'] ?? '') === 'POST' && ($_GET['a'] ?? '') === 'login') {
        try {
            ensure_schema();
            $pdo = db(); $ip = hash('sha256', ($_SERVER['REMOTE_ADDR'] ?? '') . '|ndr-admin');
            $st = $pdo->prepare('SELECT COUNT(*) FROM admin_attempts WHERE ip_hash = ? AND created_at > (NOW() - INTERVAL 15 MINUTE)'); $st->execute([$ip]);
            if (!tok_ok()) $err = 'Your session expired. Please try again.';
            elseif ((int)$st->fetchColumn() >= 5) $err = 'Too many attempts. Please wait 15 minutes and try again.';
            else {
                $okUser = hash_equals($user, (string)($_POST['u'] ?? ''));
                $okPass = password_verify((string)($_POST['p'] ?? ''), $hash);
                if ($okUser && $okPass) {
                    $pdo->prepare('DELETE FROM admin_attempts WHERE ip_hash = ?')->execute([$ip]);
                    session_regenerate_id(true);
                    $_SESSION = ['ok' => true, 'seen' => time(), 't' => bin2hex(random_bytes(20)), 'schema_ok' => true];
                    redirect(self());
                }
                $pdo->prepare('INSERT INTO admin_attempts (ip_hash) VALUES (?)')->execute([$ip]);
                $err = 'Incorrect username or password.';
            }
        } catch (Throwable $ex) { error_log('[admin] ' . $ex->getMessage()); $err = 'The database is not reachable. Check config.php.'; }
    }
    page('Sign in', '<div class="login card"><h1>NDR Structure LLP</h1><p>Admin sign in</p>' . ($err ? '<div class="err">' . e($err) . '</div>' : '')
        . '<form method="post" action="' . e(self(['a' => 'login'])) . '" autocomplete="off">' . tfield()
        . '<div class="field"><label>Username</label><input type="text" name="u" required autofocus autocomplete="username"></div>'
        . '<div class="field"><label>Password</label><input type="password" name="p" required autocomplete="current-password"></div>'
        . '<button class="btn accent" type="submit">Sign in</button></form></div>', false);
}

$_SESSION['seen'] = time();

try {
    ensure_schema();
    $pdo = db();

    if ($a === 'logout' && ($_SERVER['REQUEST_METHOD'] ?? '') === 'POST' && tok_ok()) { $_SESSION = []; session_regenerate_id(true); redirect(self()); }

    // ---- filters (shared by list + export) ----
    $q = trim((string)($_GET['q'] ?? '')); $fs = (string)($_GET['status'] ?? ''); $fp = trim((string)($_GET['project'] ?? ''));
    $from = (string)($_GET['from'] ?? ''); $to = (string)($_GET['to'] ?? '');
    $where = []; $params = [];
    if ($q !== '') { $where[] = '(name LIKE ? OR phone LIKE ? OR email LIKE ? OR message LIKE ?)'; $like = '%' . str_replace(['\\', '%', '_'], ['\\\\', '\\%', '\\_'], $q) . '%'; array_push($params, $like, $like, $like, $like); }
    if (isset(STATUSES[$fs])) { $where[] = 'status = ?'; $params[] = $fs; }
    if ($fp !== '') { $where[] = 'project = ?'; $params[] = $fp; }
    if (preg_match('/^\d{4}-\d{2}-\d{2}$/', $from)) { $where[] = 'created_at >= ?'; $params[] = db_bound($from, false); }
    if (preg_match('/^\d{4}-\d{2}-\d{2}$/', $to)) { $where[] = 'created_at <= ?'; $params[] = db_bound($to, true); }
    $W = $where ? ' WHERE ' . implode(' AND ', $where) : '';
    $keep = array_filter(['q' => $q, 'status' => $fs, 'project' => $fp, 'from' => $from, 'to' => $to], static fn($v) => $v !== '');

    // ---- actions (POST) ----
    if (($_SERVER['REQUEST_METHOD'] ?? '') === 'POST' && in_array($a, ['save', 'delete'], true)) {
        if (!tok_ok()) { flash('Your session expired. Please try again.'); redirect(self()); }
        $id = (int)($_POST['id'] ?? 0);
        if ($a === 'save') {
            $s = (string)($_POST['status'] ?? 'new'); if (!isset(STATUSES[$s])) $s = 'new';
            $notes = mb_substr(trim((string)($_POST['notes'] ?? '')), 0, 4000);
            $pdo->prepare("UPDATE enquiries SET status = ?, notes = ?, handled_at = IF(? = 'new', NULL, COALESCE(handled_at, NOW())) WHERE id = ?")->execute([$s, $notes, $s, $id]);
            flash('Saved.'); redirect(self(['a' => 'view', 'id' => $id]));
        }
        $pdo->prepare('DELETE FROM enquiries WHERE id = ?')->execute([$id]);
        flash('Enquiry #' . $id . ' deleted.'); redirect(self());
    }

    // ---- CSV export ----
    if ($a === 'export') {
        $st = $pdo->prepare('SELECT * FROM enquiries' . $W . ' ORDER BY id DESC'); $st->execute($params);
        header('Content-Type: text/csv; charset=utf-8'); header('Content-Disposition: attachment; filename="enquiries-' . date('Ymd-His') . '.csv"');
        $o = fopen('php://output', 'w'); fwrite($o, "\xEF\xBB\xBF");
        $safe = static function ($v): string { $v = (string)$v; return ($v !== '' && strpos("=+-@\t\r", $v[0]) !== false) ? "'" . $v : $v; };
        fputcsv($o, ['ID', 'Received (IST)', 'Name', 'Phone', 'Email', 'Project', 'Message', 'Status', 'Notes', 'Form', 'Page']);
        while ($r = $st->fetch()) fputcsv($o, [$r['id'], show_time($r['created_at']), $safe($r['name']), $safe($r['phone']), $safe($r['email']), $safe($r['project']), $safe($r['message']), $r['status'], $safe($r['notes']), $safe($r['source']), $safe($r['page_url'])]);
        fclose($o); exit;
    }

    // ---- single enquiry ----
    if ($a === 'view') {
        $st = $pdo->prepare('SELECT * FROM enquiries WHERE id = ?'); $st->execute([(int)($_GET['id'] ?? 0)]); $r = $st->fetch();
        if (!$r) { flash('Enquiry not found.'); redirect(self()); }
        $ph = preg_replace('/\D/', '', (string)$r['phone']);
        $wa = 'https://wa.me/91' . $ph . '?text=' . rawurlencode('Hello ' . $r['name'] . ', thank you for your enquiry with NDR Structure LLP' . ($r['project'] !== '' ? ' about ' . $r['project'] : '') . '. How can we help you?');
        $opts = ''; foreach (STATUSES as $k => $l) $opts .= '<option value="' . e($k) . '"' . ($r['status'] === $k ? ' selected' : '') . '>' . e($l) . '</option>';
        $body = '<p><a href="' . e(self($keep)) . '">&larr; All enquiries</a></p><h1>Enquiry #' . (int)$r['id'] . ' ' . badge((string)$r['status']) . '</h1><div class="grid2"><div class="card"><dl>'
            . '<dt>Received</dt><dd>' . e(show_time($r['created_at'])) . ' IST</dd>'
            . '<dt>Name</dt><dd><b>' . e($r['name']) . '</b></dd>'
            . '<dt>Phone</dt><dd><a href="tel:+91' . e($ph) . '">+91 ' . e($r['phone']) . '</a></dd>'
            . '<dt>Email</dt><dd><a href="mailto:' . e($r['email']) . '">' . e($r['email']) . '</a></dd>'
            . '<dt>Project</dt><dd>' . e($r['project'] !== '' ? $r['project'] : 'General enquiry') . '</dd>'
            . '<dt>Message</dt><dd>' . ($r['message'] !== null && $r['message'] !== '' ? '<div class="msg">' . e($r['message']) . '</div>' : '—') . '</dd>'
            . '<dt>Form</dt><dd>' . e($r['source']) . '</dd>'
            . '<dt>Page</dt><dd>' . e($r['page_url']) . '</dd>'
            . '<dt>Email sent</dt><dd>' . ((int)$r['mail_sent'] ? 'Yes' : '<b>No</b> — notification email was not sent') . '</dd>'
            . ($r['handled_at'] ? '<dt>First handled</dt><dd>' . e(show_time((string)$r['handled_at'])) . ' IST</dd>' : '')
            . '</dl><div class="actions"><a class="btn" href="tel:+91' . e($ph) . '">Call</a><a class="btn accent" target="_blank" rel="noopener noreferrer" href="' . e($wa) . '">WhatsApp</a><a class="btn ghost" href="mailto:' . e($r['email']) . '">Email</a></div></div>'
            . '<div class="card"><h2>Follow-up</h2><form method="post" action="' . e(self(['a' => 'save'])) . '">' . tfield() . '<input type="hidden" name="id" value="' . (int)$r['id'] . '">'
            . '<div class="field"><label>Status</label><select name="status">' . $opts . '</select></div>'
            . '<div class="field"><label>Notes (private, only you see this)</label><textarea name="notes" maxlength="4000">' . e($r['notes'] ?? '') . '</textarea></div>'
            . '<button class="btn" type="submit">Save</button></form>'
            . '<details class="del"><summary>Delete this enquiry</summary><form method="post" action="' . e(self(['a' => 'delete'])) . '">' . tfield() . '<input type="hidden" name="id" value="' . (int)$r['id'] . '"><p>This permanently removes it from the database.</p><button class="btn danger" type="submit">Yes, delete permanently</button></form></details></div></div>';
        page('Enquiry #' . (int)$r['id'], $body);
    }

    // ---- list ----
    $st = $pdo->prepare('SELECT COUNT(*) FROM enquiries' . $W); $st->execute($params); $total = (int)$st->fetchColumn();
    $pages = max(1, (int)ceil($total / PER_PAGE)); $p = min($pages, max(1, (int)($_GET['p'] ?? 1))); $off = ($p - 1) * PER_PAGE;
    $st = $pdo->prepare('SELECT id, created_at, name, phone, email, project, message, status, mail_sent FROM enquiries' . $W . ' ORDER BY id DESC LIMIT ' . PER_PAGE . ' OFFSET ' . $off); $st->execute($params); $rows = $st->fetchAll();

    $all = (int)$pdo->query('SELECT COUNT(*) FROM enquiries')->fetchColumn();
    $new = (int)$pdo->query("SELECT COUNT(*) FROM enquiries WHERE status = 'new'")->fetchColumn();
    $s1 = $pdo->prepare('SELECT COUNT(*) FROM enquiries WHERE created_at >= ?'); $s1->execute([db_bound(date('Y-m-d'), false)]); $today = (int)$s1->fetchColumn();
    $s1->execute([db_bound(date('Y-m-d', strtotime('-6 days')), false)]); $week = (int)$s1->fetchColumn();
    $projects = $pdo->query("SELECT DISTINCT project FROM enquiries WHERE project <> '' ORDER BY project")->fetchAll(PDO::FETCH_COLUMN);

    $po = '<option value="">All projects</option>'; foreach ($projects as $pr) $po .= '<option' . ($fp === $pr ? ' selected' : '') . '>' . e($pr) . '</option>';
    $so = '<option value="">All statuses</option>'; foreach (STATUSES as $k => $l) $so .= '<option value="' . e($k) . '"' . ($fs === $k ? ' selected' : '') . '>' . e($l) . '</option>';

    $body = '<h1>Enquiries</h1><div class="stats">'
        . '<div class="stat hot"><b>' . $new . '</b><span>New (not handled)</span></div><div class="stat"><b>' . $today . '</b><span>Today</span></div><div class="stat"><b>' . $week . '</b><span>Last 7 days</span></div><div class="stat"><b>' . $all . '</b><span>All time</span></div></div>'
        . '<form class="filters" method="get" action="index.php"><div><label>Search</label><input type="text" name="q" value="' . e($q) . '" placeholder="Name, phone, email or message"></div>'
        . '<div><label>Status</label><select name="status">' . $so . '</select></div><div><label>Project</label><select name="project">' . $po . '</select></div>'
        . '<div><label>From</label><input type="date" name="from" value="' . e($from) . '"></div><div><label>To</label><input type="date" name="to" value="' . e($to) . '"></div>'
        . '<div style="display:flex;gap:.4rem"><button class="btn" type="submit">Filter</button><a class="btn ghost" href="index.php">Reset</a></div></form>';

    if (!$rows) $body .= '<div class="card empty">No enquiries ' . ($keep ? 'match these filters.' : 'yet.') . '</div>';
    else {
        $body .= '<div class="tablewrap"><table><thead><tr><th>#</th><th>Received (IST)</th><th>Name</th><th>Phone</th><th>Email</th><th>Project</th><th>Status</th><th>Mail</th></tr></thead><tbody>';
        foreach ($rows as $r) {
            $link = e(self(['a' => 'view', 'id' => $r['id']] + $keep));
            $body .= '<tr><td>' . (int)$r['id'] . '</td><td style="white-space:nowrap">' . e(show_time($r['created_at'])) . '</td>'
                . '<td><a class="row" href="' . $link . '">' . e($r['name']) . '</a>' . ($r['message'] ? '<span class="sub">' . e(mb_substr((string)$r['message'], 0, 120)) . '</span>' : '') . '</td>'
                . '<td style="white-space:nowrap"><a href="tel:+91' . e(preg_replace('/\D/', '', (string)$r['phone'])) . '">' . e($r['phone']) . '</a></td><td>' . e($r['email']) . '</td><td>' . e($r['project'] !== '' ? $r['project'] : '—') . '</td>'
                . '<td>' . badge((string)$r['status']) . '</td><td>' . ((int)$r['mail_sent'] ? '✓' : '<b title="Notification email was not sent">✗</b>') . '</td></tr>';
        }
        $body .= '</tbody></table></div><div class="pager"><span>' . $total . ' enquir' . ($total === 1 ? 'y' : 'ies') . ' · page ' . $p . ' of ' . $pages . '</span><span>'
            . ($p > 1 ? '<a class="btn ghost" href="' . e(self($keep + ['p' => $p - 1])) . '">&larr; Newer</a> ' : '')
            . ($p < $pages ? '<a class="btn ghost" href="' . e(self($keep + ['p' => $p + 1])) . '">Older &rarr;</a> ' : '')
            . '<a class="btn" href="' . e(self($keep + ['a' => 'export'])) . '">Download CSV</a></span></div>';
    }
    page('Enquiries', $body);
} catch (Throwable $ex) {
    error_log('[admin] ' . $ex->getMessage());
    page('Error', '<div class="card"><h1>Something went wrong</h1><p>The admin could not read the database. Check <b>config.php</b> and the server error log.</p></div>');
}
