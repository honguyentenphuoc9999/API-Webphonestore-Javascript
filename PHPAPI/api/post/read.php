<?php
header("Access-Control-Allow-Origin: *");
header("Content-Type: application/json; charset=UTF-8");

include_once "../../config/database.php";
$db = new Database();
$conn = $db->getConnection();
$table = "db_post";

// Phân trang
$page = isset($_GET['page']) ? (int)$_GET['page'] : 1;
$limit = isset($_GET['limit']) ? (int)$_GET['limit'] : 10;
$offset = ($page - 1) * $limit;

if ($_SERVER['REQUEST_METHOD'] === 'GET') {
    // Thêm câu lệnh đếm tổng số bài viết
    $total_query = "SELECT COUNT(id) as total FROM `$table`";
    $total_result = $conn->query($total_query);
    $total_posts = $total_result->fetch_assoc()['total'];

    // Lấy bài viết theo phân trang, sắp xếp theo ID giảm dần
    $sql = "SELECT * FROM `$table` ORDER BY id DESC LIMIT $limit OFFSET $offset";
    $result = $conn->query($sql);

    if ($result->num_rows > 0) {
        $posts = $result->fetch_all(MYSQLI_ASSOC);
        http_response_code(200);
        // Trả về cả danh sách bài viết và thông tin phân trang
        echo json_encode([
            'success' => true,
            'message' => "Tải dữ liệu thành công.",
            'posts' => $posts,
            'pagination' => [
                'page' => $page,
                'limit' => $limit,
                'total' => (int)$total_posts
            ]
        ]);
    } else {
        http_response_code(200);
        echo json_encode([
            'success' => true, 
            'message' => 'Không có bài viết nào.', 
            'posts' => [], 
            'pagination' => ['total' => (int)$total_posts]
        ]);
    }
    $conn->close();
}
