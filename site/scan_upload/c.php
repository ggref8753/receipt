<?php
$f = dirname(__FILE__) . '/hits.txt';
$d = 'view';
if (isset($_GET['d'])) { $d = preg_replace('/[^a-z0-9]/', '', $_GET['d']); }
$ip = isset($_SERVER['REMOTE_ADDR']) ? $_SERVER['REMOTE_ADDR'] : '-';
$ua = isset($_SERVER['HTTP_USER_AGENT']) ? substr($_SERVER['HTTP_USER_AGENT'], 0, 120) : '-';
$line = date('c') . "\t" . $d . "\t" . $ip . "\t" . $ua . "\n";
@file_put_contents($f, $line, FILE_APPEND | LOCK_EX);
header('Content-Type: image/gif');
header('Cache-Control: no-store, no-cache, must-revalidate, max-age=0');
header('Pragma: no-cache');
header('Expires: 0');
echo base64_decode('R0lGODlhAQABAIAAAAAAAP///yH5BAEAAAAALAAAAAABAAEAAAIBRAA7');
?>