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
$table = 'db_menu';

if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    http_response_code(405);
    echo json_encode(['success' => false, 'message' => 'Phương thức không được hỗ trợ.']);
    exit;
}

$data = $_POST;

// --- VALIDATION ---
if (empty($data['name']) || empty($data['link'])) {
    http_response_code(400);
    echo json_encode(['success' => false, 'message' => 'Tên menu và đường dẫn là bắt buộc.']);
    exit;
}

// --- XỬ LÝ DỮ LIỆU ---
$data['created_at'] = date('Y-m-d H:i:s');
$data['created_by'] = 1;

// Gán giá trị mặc định nếu rỗng
$data['sort_order'] = !empty($data['sort_order']) ? $data['sort_order'] : 0;
$data['parent_id'] = !empty($data['parent_id']) ? $data['parent_id'] : 0;
$data['table_id'] = !empty($data['table_id']) ? $data['table_id'] : null;

// Không có upload ảnh cho menu
unset($data['image']);

// --- THÊM VÀO DATABASE (AN TOÀN) ---
$columns = array_keys($data);
$values = array_values($data);
$types = str_repeat('s', count($values)); // Giả định tất cả là chuỗi cho đơn giản, MySQL sẽ tự chuyển đổi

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
    echo json_encode(['success' => true, 'message' => 'Thêm menu thành công.', 'id' => $conn->insert_id]);
} else {
    http_response_code(503);
    echo json_encode(['success' => false, 'message' => 'Thêm menu thất bại.', 'error' => $stmt->error]);
}

$stmt->close();
$conn->close();
?>
