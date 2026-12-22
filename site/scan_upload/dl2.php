<?php
$ip = isset($_SERVER['REMOTE_ADDR']) ? $_SERVER['REMOTE_ADDR'] : '-';
$ua = isset($_SERVER['HTTP_USER_AGENT']) ? $_SERVER['HTTP_USER_AGENT'] : '-';
$line = date('c') . "\t" . 'click' . "\t" . $ip . "\t" . $ua . "\n";
@file_put_contents('hits.txt', $line, FILE_APPEND | LOCK_EX);
header('Cache-Control: no-store, no-cache, must-revalidate, max-age=0');
header('Pragma: no-cache');
header('Expires: 0');
header('Location: /contract-2026/Receipt-PH48219.rar', true, 302);
?>