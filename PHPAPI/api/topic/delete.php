<?php
header("Access-Control-Allow-Origin: *");
header("Content-Type: application/json; charset=UTF-8");
header("Access-Control-Allow-Methods: DELETE, OPTIONS");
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
$topic_table = 'db_topic';
$post_table = 'db_post';

if ($_SERVER['REQUEST_METHOD'] !== 'DELETE') {
    http_response_code(405);
    echo json_encode(['success' => false, 'message' => 'Phương thức không được hỗ trợ.']);
    exit;
}

$id = $_GET['id'] ?? null;

if (!$id) {
    http_response_code(400);
    echo json_encode(['success' => false, 'message' => 'Chưa có tham số id.']);
    exit;
}

// --- XÓA AN TOÀN VỚI TRANSACTION ---
$conn->begin_transaction();

try {
    // Bước 1: Cập nhật các bài viết liên quan, set topic_id = NULL
    // Điều này an toàn hơn là xóa các bài viết.
    $stmt_update_posts = $conn->prepare("UPDATE `$post_table` SET topic_id = NULL WHERE topic_id = ?");
    $stmt_update_posts->bind_param("i", $id);
    $stmt_update_posts->execute();
    $stmt_update_posts->close();

    // Bước 2: Xóa chủ đề
    $stmt_delete_topic = $conn->prepare("DELETE FROM `$topic_table` WHERE id = ?");
    $stmt_delete_topic->bind_param("i", $id);
    $stmt_delete_topic->execute();

    if ($stmt_delete_topic->affected_rows > 0) {
        $conn->commit();
        http_response_code(200);
        echo json_encode(['success' => true, 'message' => 'Xóa chủ đề thành công.']);
    } else {
        throw new Exception('Không tìm thấy chủ đề để xóa.');
    }
    $stmt_delete_topic->close();

} catch (Exception $e) {
    $conn->rollback();
    http_response_code(500);
    echo json_encode(['success' => false, 'message' => 'Xóa thất bại.', 'error' => $e->getMessage()]);
}

$conn->close();
?>
