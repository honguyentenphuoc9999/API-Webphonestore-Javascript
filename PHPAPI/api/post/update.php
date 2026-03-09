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

$id = $_GET['id'] ?? null;

if (!$id) {
    http_response_code(400);
    echo json_encode(['success' => false, 'message' => 'Chưa có tham số id.']);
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
$data['updated_at'] = date('Y-m-d H:i:s');
$data['updated_by'] = 1;
$data['slug'] = str_slug($data['title']);

// --- XỬ LÝ THUMBNAIL ---
if (isset($_FILES['thumbnail']) && $_FILES['thumbnail']['error'] == 0) {
    $fileName = basename($_FILES["thumbnail"]["name"]);
    $target_dir = "../../assets/post/";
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

// --- CẬP NHẬT DATABASE ---
unset($data['id']);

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

$values[] = $id;
$types .= 'i';

if (empty($set_parts)) {
    http_response_code(200);
    echo json_encode(['success' => true, 'message' => 'Không có thông tin nào được cập nhật.']);
    exit;
}

$sql = "UPDATE `$table` SET " . implode(', ', $set_parts) . " WHERE `id` = ?";
$stmt = $conn->prepare($sql);
$stmt->bind_param($types, ...$values);

if ($stmt->execute()) {
    http_response_code(200);
    echo json_encode(['success' => true, 'message' => 'Cập nhật bài viết thành công.']);
} else {
    http_response_code(503);
    echo json_encode(['success' => false, 'message' => 'Cập nhật thất bại.', 'error' => $stmt->error]);
}

$stmt->close();
$conn->close();
?>
