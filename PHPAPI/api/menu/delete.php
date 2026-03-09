<?php
header("Access-Control-Allow-Origin: *");
header("Content-Type: application/json; charset=UTF-8");
header("Access-Control-Allow-Methods: DELETE, OPTIONS");
header("Access-Control-Allow-Headers: Content-Type, Access-Control-Allow-Headers, Authorization, X-Requested-With");

if ($_SERVER['REQUEST_METHOD'] == 'OPTIONS') {
    http_response_code(200);
    exit();
}

include_once "../../config/database.php";

$db = new Database();
$conn = $db->getConnection();
$table = 'db_menu';

if ($_SERVER['REQUEST_METHOD'] !== 'DELETE') {
    http_response_code(405);
    echo json_encode(['success' => false, 'message' => 'Phương thức không được hỗ trợ.']);
    exit;
}

$id = $_GET['id'] ?? null;

if (!$id) {
    http_response_code(400);
    echo json_encode(['success' => false, 'message' => 'Chưa có tham số id.']);
    exit;
}

$conn->begin_transaction();

try {
    // Cập nhật các menu con để chúng không còn cha
    $stmt_children = $conn->prepare("UPDATE `$table` SET parent_id = 0 WHERE parent_id = ?");
    $stmt_children->bind_param("i", $id);
    $stmt_children->execute();
    $stmt_children->close();

    // Xóa menu cha
    $stmt_delete = $conn->prepare("DELETE FROM `$table` WHERE id = ?");
    $stmt_delete->bind_param("i", $id);
    $stmt_delete->execute();
    
    if ($stmt_delete->affected_rows > 0) {
        $conn->commit();
        http_response_code(200);
        echo json_encode(['success' => true, 'message' => 'Xóa menu thành công.']);
    } else {
        throw new Exception('Không tìm thấy menu để xóa.');
    }
    $stmt_delete->close();
    
} catch (Exception $e) {
    $conn->rollback();
    http_response_code(500);
    echo json_encode(['success' => false, 'message' => 'Xóa thất bại.', 'error' => $e->getMessage()]);
}

$conn->close();
?>
