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
include_once "../../helps/functions.php";

$db = new Database();
$conn = $db->getConnection();
$table = 'db_product'; // SỬA LỖI: Dùng đúng bảng db_product

$id = $_GET['id'] ?? null;

if (!$id) {
    http_response_code(400);
    echo json_encode(['success' => false, 'message' => 'Chưa có tham số id.']);
    exit;
}

$data = $_POST;

// SỬA LỖI: Validation cho các trường của sản phẩm
if (empty($data['name']) || empty($data['category_id']) || empty($data['brand_id']) || empty($data['price_buy'])) {
    http_response_code(400);
    echo json_encode(['success' => false, 'message' => 'Tên, danh mục, thương hiệu và giá mua là bắt buộc.']);
    exit;
}

// --- XỬ LÝ DỮ LIỆU ---
$data['updated_at'] = date('Y-m-d H:i:s');
$data['updated_by'] = 1;
$data['slug'] = str_slug($data['name']); // Dùng 'name' thay vì 'title'
unset($data['id']);

// --- XỬ LÝ THUMBNAIL ---
if (isset($_FILES['thumbnail']) && $_FILES['thumbnail']['error'] == 0) {
    $fileName = basename($_FILES["thumbnail"]["name"]);
    $target_dir = "../../assets/product/"; // Đổi sang thư mục product
    if (!is_dir($target_dir)) @mkdir($target_dir, 0777, true);
    
    if (move_uploaded_file($_FILES["thumbnail"]["tmp_name"], $target_dir . $fileName)) {
        $data['thumbnail'] = $fileName;
    }
}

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
    echo json_encode(['success' => true, 'message' => 'Cập nhật sản phẩm thành công.']);
} else {
    http_response_code(503);
    echo json_encode(['success' => false, 'message' => 'Cập nhật thất bại.', 'error' => $stmt->error]);
}

$stmt->close();
$conn->close();
?>
