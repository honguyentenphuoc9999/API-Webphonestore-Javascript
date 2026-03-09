<?php
header("Access-Control-Allow-Origin: *");
header("Content-Type: application/json; charset=UTF-8");
header("Access-Control-Allow-Methods: POST, OPTIONS");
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
$table = 'db_order';

$id = $_GET['id'] ?? null;

if (!$id) {
    http_response_code(400); // Bad Request
    echo json_encode(['success' => false, 'message' => 'Chưa có tham số id.']);
    exit;
}

// Dữ liệu được gửi từ form
$data = $_POST;

// --- Bắt đầu khối Validation ---
// 1. Kiểm tra các trường bắt buộc
if (empty($data['email']) || empty($data['phone']) || empty($data['address'])) {
    http_response_code(400);
    echo json_encode(['success' => false, 'message' => 'Email, điện thoại và địa chỉ không được để trống.']);
    exit;
}

// 2. Kiểm tra định dạng số điện thoại (bắt buộc 10 số, bắt đầu bằng 0)
if (!preg_match('/^0[0-9]{9}$/', $data['phone'])) {
    http_response_code(400);
    echo json_encode(['success' => false, 'message' => 'Số điện thoại không hợp lệ. Phải là 10 số và bắt đầu bằng 0.']);
    exit;
}
// --- Kết thúc khối Validation ---


// Loại bỏ các trường không được phép cập nhật
unset($data['id']); 
unset($data['user_id']); // Bỏ qua user_id
unset($data['name']);    // Bỏ qua name

// Thêm các trường được sinh ra ở server
$data['updated_at'] = date('Y-m-d H:i:s');
$data['updated_by'] = 1;

// SỬA LỖI BẢO MẬT: Dùng Prepared Statements
$set_parts = [];
$values = [];
$types = '';

foreach ($data as $key => $value) {
    $set_parts[] = "`" . $key . "` = ?";
    $values[] = $value;
    if (is_int($value)) $types .= 'i';
    elseif (is_float($value)) $types .= 'd';
    else $types .= 's';
}

// Thêm id vào cuối mảng values và types cho mệnh đề WHERE
$values[] = $id;
$types .= 'i';

$set_sql = implode(', ', $set_parts);
$sql = "UPDATE `$table` SET $set_sql WHERE `id` = ?";

$stmt = $conn->prepare($sql);

if ($stmt === false) {
    http_response_code(500);
    echo json_encode(['success' => false, 'message' => 'Lỗi khi chuẩn bị câu lệnh SQL: ' . $conn->error]);
    exit;
}

$stmt->bind_param($types, ...$values);

if ($stmt->execute()) {
    // Kiểm tra xem có dòng nào thực sự được cập nhật không
    if ($stmt->affected_rows > 0) {
        http_response_code(200); // OK
        echo json_encode(['success' => true, 'message' => 'Cập nhật đơn hàng thành công.']);
    } else {
        // Câu lệnh chạy thành công nhưng không có gì thay đổi (dữ liệu giống hệt cũ)
        http_response_code(200);
        echo json_encode(['success' => true, 'message' => 'Không có thay đổi nào được ghi nhận.']);
    }
} else {
    http_response_code(503); // Service Unavailable
    echo json_encode(['success' => false, 'message' => 'Cập nhật đơn hàng thất bại.', 'error' => $stmt->error]);
}

$stmt->close();
$conn->close();
?>
