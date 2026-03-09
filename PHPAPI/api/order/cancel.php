<?php
header("Access-Control-Allow-Origin: *");
header("Content-Type: application/json; charset=UTF-8");
header("Access-Control-Allow-Methods: POST, OPTIONS");
header("Access-Control-Allow-Headers: Content-Type, Access-Control-Allow-Headers, Authorization, X-Requested-With");

if ($_SERVER['REQUEST_METHOD'] == 'OPTIONS') {
    http_response_code(200);
    exit();
}

include_once "../../config/database.php";

$db = new Database();
$conn = $db->getConnection();
$table = 'db_order';

$id = $_GET['id'] ?? null;

if (!$id) {
    http_response_code(400);
    echo json_encode(['success' => false, 'message' => 'Chưa có tham số id đơn hàng.']);
    exit;
}

// Kiểm tra trạng thái đơn hàng trước khi hủy
$sqlCheck = "SELECT status FROM `$table` WHERE id = '$id' LIMIT 1";
$resCheck = $conn->query($sqlCheck);
$order = $resCheck->fetch_assoc();

if (!$order) {
    http_response_code(404);
    echo json_encode(['success' => false, 'message' => 'Không tìm thấy đơn hàng.']);
    exit;
}

if ($order['status'] != 1) {
    http_response_code(400);
    echo json_encode(['success' => false, 'message' => 'Chỉ có thể hủy đơn hàng đang ở trạng thái Chờ xác nhận.']);
    exit;
}

// Thực hiện cập nhật trạng thái về 0 (Đã hủy)
$sql = "UPDATE `$table` SET status = 0, updated_at = NOW() WHERE id = ?";
$stmt = $conn->prepare($sql);
$stmt->bind_param("i", $id);

if ($stmt->execute()) {
    http_response_code(200);
    echo json_encode(['success' => true, 'message' => 'Đã hủy đơn hàng thành công.']);
} else {
    http_response_code(500);
    echo json_encode(['success' => false, 'message' => 'Lỗi khi hủy đơn hàng: ' . $stmt->error]);
}

$stmt->close();
$conn->close();
?>