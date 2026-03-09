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

// --- Lấy tham số ---
$page = isset($_GET['page']) ? (int) $_GET['page'] : 1;
$limit = isset($_GET['limit']) ? (int) $_GET['limit'] : 12;
$offset = ($page - 1) * $limit;

$category_slug = $_GET['category_slug'] ?? null;
$brand_ids_str = $_GET['brand_ids'] ?? null;
$search = $_GET['search'] ?? null;

// --- Xây dựng câu lệnh WHERE động ---
$where_clauses = ['p.status = 1'];
$params = [];
$types = '';

if ($search) {
    $where_clauses[] = 'p.name LIKE ?';
    $params[] = '%' . $search . '%';
    $types .= 's';
}

if ($category_slug) {
    $where_clauses[] = 'c.slug = ?';
    $params[] = $category_slug;
    $types .= 's';
}

if ($brand_ids_str) {
    $brand_ids = explode(',', $brand_ids_str);
    if (!empty($brand_ids)) {
        $placeholders = implode(',', array_fill(0, count($brand_ids), '?'));
        $where_clauses[] = "p.brand_id IN ($placeholders)";
        foreach ($brand_ids as $brand_id) {
            $params[] = (int) $brand_id;
            $types .= 'i';
        }
    }
}

$where_sql = count($where_clauses) > 0 ? 'WHERE ' . implode(' AND ', $where_clauses) : '';

// --- Đếm tổng số sản phẩm với bộ lọc ---
$total_sql = "SELECT COUNT(p.id) as total FROM db_product p LEFT JOIN db_category c ON p.category_id = c.id $where_sql";
$stmt_total = $conn->prepare($total_sql);
if (!empty($types)) {
    $stmt_total->bind_param($types, ...$params);
}
$stmt_total->execute();
$total_products = $stmt_total->get_result()->fetch_assoc()['total'];
$stmt_total->close();

// --- Lấy dữ liệu sản phẩm với bộ lọc và phân trang ---
$data_sql = "SELECT p.*, c.name as category_name, b.name as brand_name 
             FROM db_product p 
             LEFT JOIN db_category c ON p.category_id = c.id 
             LEFT JOIN db_brand b ON p.brand_id = b.id 
             $where_sql 
             ORDER BY p.created_at DESC 
             LIMIT ? OFFSET ?";
$params[] = $limit;
$params[] = $offset;
$types .= 'ii';

$stmt_data = $conn->prepare($data_sql);
if (count($params) > 2) { // Có nhiều hơn page và limit
    $stmt_data->bind_param($types, ...$params);
} else {
    $stmt_data->bind_param("ii", $limit, $offset);
}
$stmt_data->execute();
$products = $stmt_data->get_result()->fetch_all(MYSQLI_ASSOC);
$stmt_data->close();

// --- Trả về kết quả ---
http_response_code(200);
echo json_encode([
    'success' => true,
    'message' => "Tải dữ liệu thành công.",
    'products' => $products,
    'pagination' => [
        'page' => $page,
        'limit' => $limit,
        'total' => (int) $total_products
    ]
]);

$conn->close();
?>