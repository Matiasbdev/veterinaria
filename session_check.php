<?php
session_start();

if (!isset($_SESSION['user_id'])) {
    header('Location: index.html');
    exit();
}

// Opcional: puedes incluir este archivo en el dashboard para verificar la sesión
?>