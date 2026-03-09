<?php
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
$table = "db_product";

// Phân trang
$page = isset($_GET['page']) ? (int)$_GET['page'] : 1;
$limit = isset($_GET['limit']) ? (int)$_GET['limit'] : 12; // Lấy 12 sản phẩm mỗi trang
$offset = ($page - 1) * $limit;

if ($_SERVER['REQUEST_METHOD'] === 'GET') {
    // Đếm tổng số sản phẩm đã xuất bản (status = 1)
    $total_query = "SELECT COUNT(id) as total FROM `$table` WHERE status = 1";
    $total_result = $conn->query($total_query);
    $total_products = $total_result->fetch_assoc()['total'];

    // Lấy sản phẩm theo phân trang, chỉ lấy những sản phẩm đã xuất bản
    $sql = "SELECT * FROM `$table` WHERE status = 1 ORDER BY created_at DESC LIMIT ? OFFSET ?";
    $stmt = $conn->prepare($sql);
    $stmt->bind_param("ii", $limit, $offset);
    $stmt->execute();
    $result = $stmt->get_result();
    
    $products = $result->fetch_all(MYSQLI_ASSOC);
    
    http_response_code(200);
    echo json_encode([
        'success' => true,
        'message' => "Tải dữ liệu thành công.",
        'products' => $products,
        'pagination' => [
            'page' => $page,
            'limit' => $limit,
            'total' => (int)$total_products
        ]
    ]);
    
    $stmt->close();
    $conn->close();
}
