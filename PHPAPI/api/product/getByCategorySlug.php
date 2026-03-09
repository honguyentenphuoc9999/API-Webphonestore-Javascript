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

$slug = $_GET['slug'] ?? null;

if (!$slug) {
    http_response_code(400);
    echo json_encode(['success' => false, 'message' => 'Chưa có tham số slug của danh mục.']);
    exit;
}

// Lấy thông tin danh mục và các sản phẩm thuộc về nó
$stmt = $conn->prepare(
    "SELECT p.*, c.name as category_name, c.description as category_description
     FROM db_product p 
     JOIN db_category c ON p.category_id = c.id 
     WHERE c.slug = ? AND p.status = 1 
     ORDER BY p.created_at DESC"
);
$stmt->bind_param("s", $slug);
$stmt->execute();
$result = $stmt->get_result();
$products = $result->fetch_all(MYSQLI_ASSOC);
$stmt->close();

// Lấy thông tin danh mục từ sản phẩm đầu tiên (nếu có)
$category_info = null;
if (!empty($products)) {
    $category_info = [
        'name' => $products[0]['category_name'],
        'description' => $products[0]['category_description']
    ];
}

http_response_code(200);
echo json_encode([
    'success' => true,
    'message' => "Tải dữ liệu thành công.",
    'products' => $products,
    'category' => $category_info
]);

$conn->close();
?>
