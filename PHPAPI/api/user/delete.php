<?php
header("Access-Control-Allow-Origin: *");
header("Content-Type: application/json; charset=UTF-8");
header("Access-Control-Allow-Methods: DELETE, OPTIONS");
header("Access-Control-Allow-Headers: Content-Type, Access-Control-Allow-Headers, Authorization, X-Requested-With");

if ($_SERVER['REQUEST_METHOD'] == 'OPTIONS') {
    http_response_code(200);
    exit();
}

ini_set('display_errors', 1);
error_reporting(E_ALL);

include_once "../../config/database.php";

$db = new Database();
$conn = $db->getConnection();
$table = 'db_user';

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

// Lấy thông tin avatar trước khi xóa
$stmt_select = $conn->prepare("SELECT avatar FROM `$table` WHERE id = ?");
$stmt_select->bind_param("i", $id);
$stmt_select->execute();
$user = $stmt_select->get_result()->fetch_assoc();
$stmt_select->close();

if (!$user) {
    http_response_code(404);
    echo json_encode(['success' => false, 'message' => 'Không tìm thấy người dùng để xóa.']);
    exit;
}

// Xóa người dùng khỏi DB
$stmt_delete = $conn->prepare("DELETE FROM `$table` WHERE id = ?");
$stmt_delete->bind_param("i", $id);

if ($stmt_delete->execute()) {
    // Nếu xóa thành công, xóa file avatar
    $avatar_path = '../../assets/user/' . $user['avatar'];
    if (!empty($user['avatar']) && file_exists($avatar_path)) {
        unlink($avatar_path);
    }
    http_response_code(200);
    echo json_encode(['success' => true, 'message' => 'Xóa người dùng thành công.']);
} else {
    http_response_code(503);
    echo json_encode(['success' => false, 'message' => 'Xóa thất bại.', 'error' => $stmt_delete->error]);
}

$stmt_delete->close();
$conn->close();
?>
