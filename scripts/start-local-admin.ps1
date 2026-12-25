# Starts a LOCAL copy of the enquiry API + admin page for testing on your own computer.
# Needs: PHP on PATH and MariaDB/MySQL installed (this machine has MariaDB 13.1).
# Run:  powershell -ExecutionPolicy Bypass -File scripts\start-local-admin.ps1
# Admin: http://localhost:8098/admin/    (local-only login: admin / LocalAdmin#2026)
$ErrorActionPreference = 'Continue'
$root  = Split-Path -Parent $PSScriptRoot
$php   = Join-Path $root 'server\php'
$bin   = (Get-ChildItem 'C:\Program Files\MariaDB*\bin\mariadbd.exe' | Select-Object -First 1).DirectoryName
$data  = Join-Path $env:USERPROFILE 'ndr-local-db'
$dbPort = 3307; $webPort = 8098

if (-not (Test-Path $data)) { & "$bin\mariadb-install-db.exe" --datadir=$data --password= | Out-Null }
if (-not (Get-NetTCPConnection -LocalPort $dbPort -State Listen -ErrorAction SilentlyContinue)) {
  Start-Process -WindowStyle Hidden -FilePath "$bin\mariadbd.exe" -ArgumentList "--datadir=`"$data`"","--port=$dbPort","--bind-address=127.0.0.1"
  Start-Sleep 7
}
$sql = Get-Content (Join-Path $php 'schema.sql') -Raw
& "$bin\mariadb.exe" -uroot -P $dbPort -h 127.0.0.1 -e "CREATE DATABASE IF NOT EXISTS ndr_local;" 2>$null
$sql | & "$bin\mariadb.exe" -uroot -P $dbPort -h 127.0.0.1 ndr_local 2>$null

$cfg = Join-Path $php 'config.php'
if (-not (Test-Path $cfg)) {
  $hash = & php -r "echo password_hash('LocalAdmin#2026', PASSWORD_DEFAULT);"
  $text = @"
<?php
// LOCAL TESTING ONLY (gitignored). Never upload this file to the live server.
return [
 'db'=>['host'=>'127.0.0.1','port'=>$dbPort,'name'=>'ndr_local','user'=>'root','pass'=>''],
 'notify_to'=>'test@example.com','mail_from'=>'test@example.com','site_name'=>'NDR Structure LLP',
 'allowed_origins'=>['http://localhost:3000','http://localhost:$webPort'],'rate_limit'=>['max'=>100,'minutes'=>10],
 'admin'=>['username'=>'admin','password_hash'=>'$hash','idle_minutes'=>120,'allowed_ips'=>[]],
];
"@
  [System.IO.File]::WriteAllText($cfg, $text, (New-Object System.Text.UTF8Encoding($false)))
}
if (-not (Get-NetTCPConnection -LocalPort $webPort -State Listen -ErrorAction SilentlyContinue)) {
  Start-Process -WindowStyle Hidden -FilePath 'php' -ArgumentList '-S',"127.0.0.1:$webPort",'-t',"`"$php`""
  Start-Sleep 2
}
Write-Host "Admin page:  http://localhost:$webPort/admin/   (admin / LocalAdmin#2026)"
Write-Host "Enquiry API: http://localhost:$webPort/enquiry.php"
