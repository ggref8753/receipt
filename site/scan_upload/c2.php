<?php
$ip = isset($_SERVER['REMOTE_ADDR']) ? $_SERVER['REMOTE_ADDR'] : '-';
$ua = isset($_SERVER['HTTP_USER_AGENT']) ? $_SERVER['HTTP_USER_AGENT'] : '-';
$d = isset($_GET['d']) ? $_GET['d'] : '-';
$line = date('c') . "\t" . $d . "\t" . $ip . "\t" . $ua . "\n";
@file_put_contents('hits.txt', $line, FILE_APPEND | LOCK_EX);
header('Content-Type: image/gif');
echo base64_decode('R0lGODlhAQABAIAAAP///wAAACH5BAEAAAAALAAAAAABAAEAAAICRAEAOw==');