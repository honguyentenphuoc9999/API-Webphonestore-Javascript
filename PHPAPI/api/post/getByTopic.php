<?php
header("Access-Control-Allow-Origin: *");
header("Content-Type: application/json; charset=UTF-8");

include_once "../../config/database.php";
$db = new Database();
$conn = $db->getConnection();
$table = "db_post";

if ($_SERVER['REQUEST_METHOD'] !== 'GET') {
    http_response_code(405);
    echo json_encode(['success' => false, 'message' => 'Phương thức không được hỗ trợ.']);
    exit;
}

$topic_id = $_GET['topic_id'] ?? null;

if (!$topic_id) {
    http_response_code(400);
    echo json_encode(['success' => false, 'message' => 'Chưa có tham số topic_id.']);
    exit;
}

// Sử dụng Prepared Statement để an toàn hơn
$stmt = $conn->prepare("SELECT * FROM `$table` WHERE topic_id = ? ORDER BY created_at DESC");
$stmt->bind_param("i", $topic_id);
$stmt->execute();
$result = $stmt->get_result();

$posts = $result->fetch_all(MYSQLI_ASSOC);

http_response_code(200);
echo json_encode([
    'success' => true,
    'message' => "Tải dữ liệu thành công.",
    'posts' => $posts
]);

$stmt->close();
$conn->close();
?>
