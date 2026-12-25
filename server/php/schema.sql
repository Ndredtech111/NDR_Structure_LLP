-- Run once in phpMyAdmin (GoDaddy cPanel) against your database.
CREATE TABLE IF NOT EXISTS enquiries (
  id            INT UNSIGNED NOT NULL AUTO_INCREMENT PRIMARY KEY,
  created_at    TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  name          VARCHAR(120) NOT NULL,
  phone         VARCHAR(20)  NOT NULL,
  email         VARCHAR(190) NOT NULL,
  project       VARCHAR(120) NOT NULL DEFAULT '',
  message       TEXT NULL,
  source        VARCHAR(60)  NOT NULL DEFAULT '',
  page_url      VARCHAR(500) NOT NULL DEFAULT '',
  referrer      VARCHAR(500) NOT NULL DEFAULT '',
  utm           VARCHAR(500) NOT NULL DEFAULT '',
  ip_hash       CHAR(64)     NOT NULL,
  user_agent    VARCHAR(300) NOT NULL DEFAULT '',
  mail_sent     TINYINT(1)   NOT NULL DEFAULT 0,
  status        VARCHAR(20)  NOT NULL DEFAULT 'new',
  notes         TEXT NULL,
  handled_at    DATETIME NULL,
  KEY idx_created (created_at),
  KEY idx_ip_created (ip_hash, created_at),
  KEY idx_status (status)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- Used by the admin page to limit sign-in attempts (the admin page also creates this itself if missing).
CREATE TABLE IF NOT EXISTS admin_attempts (
  id         INT UNSIGNED NOT NULL AUTO_INCREMENT PRIMARY KEY,
  ip_hash    CHAR(64) NOT NULL,
  created_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
  KEY idx_ip (ip_hash, created_at)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;
