<?php
// Thêm các header CORS cần thiết
header("Access-Control-Allow-Origin: *");
header("Content-Type: application/json; charset=UTF-8");
header("Access-Control-Allow-Methods: GET, OPTIONS");
header("Access-Control-Allow-Headers: Content-Type, Access-Control-Allow-Headers, Authorization, X-Requested-With");

if ($_SERVER['REQUEST_METHOD'] == 'OPTIONS') {
    http_response_code(200);
    exit();
}

include_once "../../config/database.php";

$db = new Database();
$conn = $db->getConnection();
// Đổi tên bảng thành "db_post"
$table = "db_post"; 

if ($_SERVER['REQUEST_METHOD'] !== 'GET') {
    http_response_code(405);
    echo json_encode(['success' => false, 'message' => 'Phương thức không được hỗ trợ.']);
    exit;
}

$slug = $_GET['slug'] ?? null;

if (!$slug) {
    http_response_code(400);
    echo json_encode(['success' => false, 'message' => 'Chưa có tham số slug.']);
    exit;
}

// Lấy thông tin bài viết chính, kết hợp với tên chủ đề
$stmt_post = $conn->prepare(
    "SELECT p.*, t.name as topic_name, t.slug as topic_slug 
     FROM `$table` p 
     LEFT JOIN `db_topic` t ON p.topic_id = t.id 
     WHERE p.slug = ? AND p.status = 1 
     LIMIT 1"
);
$stmt_post->bind_param("s", $slug);
$stmt_post->execute();
$result_post = $stmt_post->get_result();
$post = $result_post->fetch_assoc();
$stmt_post->close();

if (!$post) {
    http_response_code(404);
    // Sửa lại thông báo lỗi cho đúng ngữ cảnh
    echo json_encode(['success' => false, 'message' => 'Không tìm thấy bài viết.']);
    exit;
}

// Lấy các bài viết liên quan (cùng topic_id, trừ bài viết hiện tại)
$topic_id = $post['topic_id'];
$post_id = $post['id'];
$related_posts = [];

if ($topic_id) {
    $stmt_related = $conn->prepare("SELECT * FROM `$table` WHERE topic_id = ? AND id != ? AND status = 1 ORDER BY created_at DESC LIMIT 4");
    $stmt_related->bind_param("ii", $topic_id, $post_id);
    $stmt_related->execute();
    $result_related = $stmt_related->get_result();
    $related_posts = $result_related->fetch_all(MYSQLI_ASSOC);
    $stmt_related->close();
}

http_response_code(200);
echo json_encode([
    'success' => true,
    'message' => "Tải dữ liệu thành công.",
    'post' => $post,
    'related_posts' => $related_posts
]);

$conn->close();
?>
