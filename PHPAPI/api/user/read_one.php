<?php
header("Access-Control-Allow-Origin: *");
header("Content-Type: application/json; charset=UTF-8");

include_once "../../config/database.php";
$table = 'db_user';

$db = new Database();
$conn = $db->getConnection();

if ($_SERVER['REQUEST_METHOD'] === 'GET') {
    $id = $_GET['id'] ?? null;
    if ($id != null) {
        $stmt = $conn->prepare("SELECT * FROM `$table` WHERE id = ? LIMIT 1");
        $stmt->bind_param("i", $id);
        $stmt->execute();
        $result = $stmt->get_result();
        $user = $result->fetch_assoc();
        $stmt->close();
        
        if ($user != null) {
            http_response_code(200);
            echo json_encode(['success' => true, 'message' => 'Tải dữ liệu thành công.', 'user' => $user]);
        } else {
            http_response_code(404);
            echo json_encode(['success' => false, "message" => "Không tìm thấy người dùng."]);
        }
    } else {
        http_response_code(400);
        echo json_encode(['success' => false, 'message' => 'Chưa có tham số id.']);
    }
} else {
    http_response_code(405);
    echo json_encode(['success' => false, 'message' => 'Phải dùng phương thức GET']);
}
$conn->close();
