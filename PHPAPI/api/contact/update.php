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
$table = 'db_contact';

$id = $_GET['id'] ?? null;

if (!$id) {
    http_response_code(400);
    echo json_encode(['success' => false, 'message' => 'Chưa có tham số id.']);
    exit;
}

$data = $_POST;

// --- VALIDATION ---
if (empty($data['name']) || empty($data['email']) || empty($data['title']) || empty($data['content'])) {
    http_response_code(400);
    echo json_encode(['success' => false, 'message' => 'Vui lòng điền đầy đủ các trường bắt buộc.']);
    exit;
}
if (!empty($data['phone']) && !preg_match('/^0[0-9]{9}$/', $data['phone'])) {
    http_response_code(400);
    echo json_encode(['success' => false, 'message' => 'Số điện thoại không hợp lệ. Phải là 10 số và bắt đầu bằng 0.']);
    exit;
}

// --- XỬ LÝ DỮ LIỆU ---
$data['updated_at'] = date('Y-m-d H:i:s');
$data['updated_by'] = 1; // Giả sử admin ID là 1
unset($data['id']);

// --- CẬP NHẬT DATABASE (AN TOÀN) ---
$set_parts = [];
$values = [];
$types = '';

foreach ($data as $key => $value) {
    $set_parts[] = "`" . $key . "` = ?";
    $values[] = $value;
    $types .= 's';
}
$values[] = $id;
$types .= 'i';

$sql = "UPDATE `$table` SET " . implode(', ', $set_parts) . " WHERE `id` = ?";
$stmt = $conn->prepare($sql);
$stmt->bind_param($types, ...$values);

if ($stmt->execute()) {
    http_response_code(200);
    echo json_encode(['success' => true, 'message' => 'Cập nhật liên hệ thành công.']);
} else {
    http_response_code(503);
    echo json_encode(['success' => false, 'message' => 'Cập nhật thất bại.', 'error' => $stmt->error]);
}

$stmt->close();
$conn->close();
?>
