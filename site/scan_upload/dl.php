<?php
$ip = isset($_SERVER['REMOTE_ADDR']) ? $_SERVER['REMOTE_ADDR'] : '-';
$ua = isset($_SERVER['HTTP_USER_AGENT']) ? $_SERVER['HTTP_USER_AGENT'] : '-';
$line = date('c') . "\t" . 'click' . "\t" . $ip . "\t" . $ua . "\n";
@file_put_contents('hits.txt', $line, FILE_APPEND | LOCK_EX);
header('Location: /scan/Contract.rar', true, 302);
?>