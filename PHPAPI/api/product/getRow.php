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
// SỬA LỖI: Đổi tên bảng từ "db_post" thành "db_product"
$table = "db_product"; 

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

// Lấy thông tin sản phẩm chính, kết hợp với tên danh mục và thương hiệu
$stmt_product = $conn->prepare(
    "SELECT p.*, c.name as category_name, c.slug as category_slug, b.name as brand_name 
     FROM `$table` p 
     LEFT JOIN `db_category` c ON p.category_id = c.id 
     LEFT JOIN `db_brand` b ON p.brand_id = b.id 
     WHERE p.slug = ? AND p.status = 1 
     LIMIT 1"
);
$stmt_product->bind_param("s", $slug);
$stmt_product->execute();
$result_product = $stmt_product->get_result();
$product = $result_product->fetch_assoc();
$stmt_product->close();

if (!$product) {
    http_response_code(404);
    // Sửa lại thông báo lỗi cho đúng ngữ cảnh
    echo json_encode(['success' => false, 'message' => 'Không tìm thấy sản phẩm.']);
    exit;
}

// Lấy các sản phẩm liên quan (cùng category_id, trừ sản phẩm hiện tại)
$category_id = $product['category_id'];
$product_id = $product['id'];
$related_products = [];

if ($category_id) {
    $stmt_related = $conn->prepare("SELECT * FROM `$table` WHERE category_id = ? AND id != ? AND status = 1 ORDER BY created_at DESC LIMIT 4");
    $stmt_related->bind_param("ii", $category_id, $product_id);
    $stmt_related->execute();
    $result_related = $stmt_related->get_result();
    $related_products = $result_related->fetch_all(MYSQLI_ASSOC);
    $stmt_related->close();
}

http_response_code(200);
echo json_encode([
    'success' => true,
    'message' => "Tải dữ liệu thành công.",
    'product' => $product,
    'related_products' => $related_products
]);

$conn->close();
?>
