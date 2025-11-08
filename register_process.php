<?php
session_start();
header('Content-Type: application/json');
include 'database.php';

$database = new Database();
$db = $database->getConnection();

$nombre = $_POST['nombre'] ?? '';
$apellido = $_POST['apellido'] ?? '';
$dni = $_POST['dni'] ?? '';
$email = $_POST['email'] ?? '';
$telefono = $_POST['telefono'] ?? '';
$password = $_POST['password'] ?? '';

try {
    // Verificar si el usuario ya existe
    $checkQuery = "SELECT id FROM usuarios WHERE email = :email OR dni = :dni";
    $checkStmt = $db->prepare($checkQuery);
    $checkStmt->bindParam(':email', $email);
    $checkStmt->bindParam(':dni', $dni);
    $checkStmt->execute();
    
    if ($checkStmt->rowCount() > 0) {
        echo json_encode([
            'success' => false,
            'message' => 'El email o DNI ya están registrados'
        ]);
        return;
    }
    
    // Hash de la contraseña
    $hashed_password = password_hash($password, PASSWORD_DEFAULT);
    
    // Insertar nuevo usuario
    $query = "INSERT INTO usuarios (nombre, apellido, dni, email, telefono, password) 
              VALUES (:nombre, :apellido, :dni, :email, :telefono, :password)";
    
    $stmt = $db->prepare($query);
    $stmt->bindParam(':nombre', $nombre);
    $stmt->bindParam(':apellido', $apellido);
    $stmt->bindParam(':dni', $dni);
    $stmt->bindParam(':email', $email);
    $stmt->bindParam(':telefono', $telefono);
    $stmt->bindParam(':password', $hashed_password);
    
    if ($stmt->execute()) {
        $user_id = $db->lastInsertId();
        
        $_SESSION['user_id'] = $user_id;
        $_SESSION['user_name'] = $nombre . ' ' . $apellido;
        $_SESSION['user_email'] = $email;
        
        echo json_encode([
            'success' => true,
            'message' => 'Registro exitoso',
            'user' => [
                'id' => $user_id,
                'name' => $nombre . ' ' . $apellido,
                'email' => $email
            ]
        ]);
    } else {
        echo json_encode([
            'success' => false,
            'message' => 'Error en el registro'
        ]);
    }
    
} catch(PDOException $e) {
    echo json_encode([
        'success' => false,
        'message' => 'Error en el registro: ' . $e->getMessage()
    ]);
}
?>