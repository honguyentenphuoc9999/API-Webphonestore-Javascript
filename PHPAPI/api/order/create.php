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
include_once "../../helps/functions.php"; // Giả sử file này chứa hàm str_slug

$db = new Database();
$conn = $db->getConnection();
$table = 'db_order';

// Backend chỉ chấp nhận phương thức POST
if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    http_response_code(405); // Method Not Allowed
    echo json_encode(['success' => false, 'message' => 'Phương thức không được hỗ trợ.']);
    exit;
}

// Dữ liệu được gửi từ form
$data = $_POST;

// --- Bắt đầu khối Validation ---
if (
    empty($data['name']) ||
    empty($data['email']) ||
    empty($data['phone']) ||
    empty($data['address']) ||
    empty($data['items'])
) {
    http_response_code(400);
    echo json_encode(['success' => false, 'message' => 'Vui lòng điền đầy đủ thông tin khách hàng và giỏ hàng.']);
    exit;
}

if (!preg_match('/^0[0-9]{9}$/', $data['phone'])) {
    http_response_code(400);
    echo json_encode(['success' => false, 'message' => 'Số điện thoại không hợp lệ.']);
    exit;
}

// Tách lấy items và xóa khỏi mảng data để không bị đưa vào INSERT db_order
$items_json = $data['items'];
unset($data['items']);
// Xóa note nếu bảng db_order không có cột này (migration cho thấy không có)
// Tuy nhiên, để an toàn và linh hoạt, ta sẽ chỉ lấy các cột hợp lệ
$valid_columns = ['user_id', 'name', 'email', 'phone', 'address', 'created_at', 'created_by', 'status'];

$order_payload = [];
foreach ($valid_columns as $col) {
    if (isset($data[$col])) {
        $order_payload[$col] = $data[$col];
    }
}

$order_payload['created_at'] = date('Y-m-d H:i:s');
$order_payload['created_by'] = !empty($data['user_id']) ? $data['user_id'] : 1;
$order_payload['user_id'] = !empty($data['user_id']) ? $data['user_id'] : 1;
$order_payload['status'] = 1;

// --- THỰC HIỆN LƯU HEADER ĐƠN HÀNG ---
$columns = [];
$values = [];
$types = '';
foreach ($order_payload as $key => $value) {
    $columns[] = "`$key`";
    $values[] = $value;
    $types .= is_numeric($value) ? 'i' : 's';
}

$sql = "INSERT INTO `$table` (" . implode(', ', $columns) . ") VALUES (" . implode(', ', array_fill(0, count($columns), '?')) . ")";
$stmt = $conn->prepare($sql);
if (!$stmt) {
    http_response_code(500);
    echo json_encode(['success' => false, 'message' => 'Lỗi SQL (Order): ' . $conn->error]);
    exit;
}
$stmt->bind_param($types, ...$values);

if ($stmt->execute()) {
    $order_id = $conn->insert_id;

    // --- LƯU CHI TIẾT ĐƠN HÀNG ---
    $items = json_decode($items_json, true);
    if (is_array($items)) {
        $sqlDetail = "INSERT INTO `db_orderdetail` (order_id, product_id, qty, price, discount, amount) VALUES (?, ?, ?, ?, ?, ?)";
        $stmtDetail = $conn->prepare($sqlDetail);

        foreach ($items as $item) {
            $product_id = $item['id'];
            $qty = $item['quantity'];
            $price = isset($item['price_sale']) && $item['price_sale'] > 0 ? $item['price_sale'] : $item['price_buy'];
            $discount = isset($item['price_buy']) && isset($item['price_sale']) ? ($item['price_buy'] - $item['price_sale']) : 0;
            $amount = $price * $qty;

            $stmtDetail->bind_param("iiiddd", $order_id, $product_id, $qty, $price, $discount, $amount);
            $stmtDetail->execute();
        }
        $stmtDetail->close();
    }

    http_response_code(201);
    echo json_encode(['success' => true, 'message' => 'Đặt hàng thành công!', 'order_id' => $order_id]);
} else {
    http_response_code(500);
    echo json_encode(['success' => false, 'message' => 'Lỗi khi lưu đơn hàng.', 'error' => $stmt->error]);
}

$stmt->close();
$conn->close();
?>