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

if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    http_response_code(405);
    echo json_encode(['success' => false, 'message' => 'Phương thức không được hỗ trợ.']);
    exit;
}

$data = $_POST;

// --- VALIDATION ---
if (empty($data['name']) || empty($data['email']) || empty($data['title']) || empty($data['content'])) {
    http_response_code(400);
    echo json_encode(['success' => false, 'message' => 'Tên, Email, Tiêu đề và Nội dung là bắt buộc.']);
    exit;
}

if (!empty($data['phone']) && !preg_match('/^0[0-9]{9}$/', $data['phone'])) {
    http_response_code(400);
    echo json_encode(['success' => false, 'message' => 'Số điện thoại không hợp lệ. Phải là 10 số và bắt đầu bằng 0.']);
    exit;
}

// --- XỬ LÝ DỮ LIỆU ---
$data['created_at'] = date('Y-m-d H:i:s');
// Các trường không có trong form thì không xử lý
// unset($data['user_id']); 
// unset($data['created_by']);

// --- THÊM VÀO DATABASE (AN TOÀN) ---
$columns = array_keys($data);
$values = array_values($data);
$types = str_repeat('s', count($values));

$sql = "INSERT INTO `$table` (`" . implode('`, `', $columns) . "`) VALUES (" . implode(', ', array_fill(0, count($columns), '?')) . ")";
$stmt = $conn->prepare($sql);

if ($stmt === false) {
    http_response_code(500);
    echo json_encode(['success' => false, 'message' => 'Lỗi khi chuẩn bị câu lệnh SQL: ' . $conn->error]);
    exit;
}

$stmt->bind_param($types, ...$values);

if ($stmt->execute()) {
    http_response_code(201);
    echo json_encode(['success' => true, 'message' => 'Gửi liên hệ thành công.', 'id' => $conn->insert_id]);
} else {
    http_response_code(503);
    echo json_encode(['success' => false, 'message' => 'Gửi liên hệ thất bại.', 'error' => $stmt->error]);
}

$stmt->close();
$conn->close();
?>
