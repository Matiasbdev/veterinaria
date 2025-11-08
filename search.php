<?php
header('Content-Type: application/json');
include 'database.php';

$database = new Database();
$db = $database->getConnection();

$searchTerm = $_POST['searchTerm'] ?? '';

try {
    $query = "SELECT u.id, u.nombre, u.apellido, u.dni, u.email, u.telefono, 
                     COUNT(m.id) as total_mascotas
              FROM usuarios u 
              LEFT JOIN mascotas m ON u.id = m.id_propietario 
              WHERE u.dni LIKE :search OR u.nombre LIKE :search OR u.apellido LIKE :search OR u.email LIKE :search
              GROUP BY u.id";
    
    $stmt = $db->prepare($query);
    $searchTerm = "%$searchTerm%";
    $stmt->bindParam(':search', $searchTerm);
    $stmt->execute();
    
    $results = $stmt->fetchAll(PDO::FETCH_ASSOC);
    
    echo json_encode([
        'success' => true,
        'data' => $results
    ]);
    
} catch(PDOException $e) {
    echo json_encode([
        'success' => false,
        'message' => 'Error en la búsqueda: ' . $e->getMessage()
    ]);
}
?>