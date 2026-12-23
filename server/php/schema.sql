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
  KEY idx_created (created_at),
  KEY idx_ip_created (ip_hash, created_at)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
