<?php
header('Content-Type: application/json');
include 'database.php';

$database = new Database();
$db = $database->getConnection();

$userId = $_POST['userId'] ?? '';

try {
    // Obtener información del cliente
    $userQuery = "SELECT * FROM usuarios WHERE id = :userId";
    $userStmt = $db->prepare($userQuery);
    $userStmt->bindParam(':userId', $userId);
    $userStmt->execute();
    $user = $userStmt->fetch(PDO::FETCH_ASSOC);
    
    // Obtener mascotas del cliente
    $petsQuery = "SELECT * FROM mascotas WHERE id_propietario = :userId";
    $petsStmt = $db->prepare($petsQuery);
    $petsStmt->bindParam(':userId', $userId);
    $petsStmt->execute();
    $pets = $petsStmt->fetchAll(PDO::FETCH_ASSOC);
    
    // Obtener historias clínicas para cada mascota
    $historyData = [];
    foreach($pets as $pet) {
        $historyQuery = "SELECT * FROM historias_clinicas WHERE id_mascota = :petId ORDER BY fecha_consulta DESC";
        $historyStmt = $db->prepare($historyQuery);
        $historyStmt->bindParam(':petId', $pet['id']);
        $historyStmt->execute();
        $history = $historyStmt->fetchAll(PDO::FETCH_ASSOC);
        
        $historyData[] = [
            'mascota' => $pet,
            'historial' => $history
        ];
    }
    
    echo json_encode([
        'success' => true,
        'cliente' => $user,
        'mascotas' => $historyData
    ]);
    
} catch(PDOException $e) {
    echo json_encode([
        'success' => false,
        'message' => 'Error al obtener historial: ' . $e->getMessage()
    ]);
}
?>