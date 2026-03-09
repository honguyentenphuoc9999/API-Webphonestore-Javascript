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
include_once "../../helps/functions.php";

$db = new Database();
$conn = $db->getConnection();
$table = 'db_post';

if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    http_response_code(405);
    echo json_encode(['success' => false, 'message' => 'Phương thức không được hỗ trợ.']);
    exit;
}

$data = $_POST;

// --- VALIDATION ---
if (empty($data['title']) || empty($data['topic_id']) || empty($data['content'])) {
    http_response_code(400);
    echo json_encode(['success' => false, 'message' => 'Tiêu đề, chủ đề và nội dung là bắt buộc.']);
    exit;
}

// --- XỬ LÝ DỮ LIỆU ---
$data['created_at'] = date('Y-m-d H:i:s');
$data['created_by'] = 1; 
$data['slug'] = str_slug($data['title']); // Sửa lỗi: dùng title thay vì name

// Xử lý upload file
if (isset($_FILES['thumbnail']) && $_FILES['thumbnail']['error'] == 0) {
    $fileName = basename($_FILES["thumbnail"]["name"]);
    $target_dir = "../../assets/post/"; // Đổi sang thư mục post
    $target_file = $target_dir . $fileName;

    if (!file_exists($target_file)) {
        if (!is_dir($target_dir)) @mkdir($target_dir, 0777, true);
        if (is_writable($target_dir)) {
            if (move_uploaded_file($_FILES["thumbnail"]["tmp_name"], $target_file)) {
                $data['thumbnail'] = $fileName;
            }
        }
    } else {
        $data['thumbnail'] = $fileName;
    }
}

// --- THÊM VÀO DATABASE ---
$columns = [];
$values = [];
$types = '';

foreach ($data as $key => $value) {
    $columns[] = "`" . $key . "`";
    $values[] = $value;
    if (is_int($value)) $types .= 'i';
    elseif (is_float($value)) $types .= 'd';
    else $types .= 's';
}

$sql = "INSERT INTO `$table` (" . implode(', ', $columns) . ") VALUES (" . implode(', ', array_fill(0, count($columns), '?')) . ")";
$stmt = $conn->prepare($sql);
$stmt->bind_param($types, ...$values);

if ($stmt->execute()) {
    http_response_code(201);
    echo json_encode(['success' => true, 'message' => 'Thêm bài viết thành công.', 'id' => $conn->insert_id]);
} else {
    http_response_code(503);
    echo json_encode(['success' => false, 'message' => 'Thêm bài viết thất bại.', 'error' => $stmt->error]);
}

$stmt->close();
$conn->close();
?>
