<?php
header("Access-Control-Allow-Origin: *");
header("Content-Type: application/json; charset=UTF-8");
header("Access-Control-Allow-Methods: POST");
header("Access-Control-Max-Age: 3600");
header("Access-Control-Allow-Headers: Content-Type, Access-Control-Allow-Headers, Authorization, X-Requested-With");

// Bật hiển thị lỗi để dễ dàng gỡ lỗi
ini_set('display_errors', 1);
error_reporting(E_ALL);

include_once "../../config/database.php";
include_once "../../helps/functions.php";

$db = new Database();
$conn = $db->getConnection();
$table = 'db_product';

// SỬA LỖI 1: Logic validation hợp lý hơn
// Chỉ kiểm tra các trường thực sự bắt buộc
if (
    !isset($_POST['name']) || empty($_POST['name']) ||
    !isset($_POST['category_id']) || empty($_POST['category_id']) ||
    !isset($_POST['price_buy']) || empty($_POST['price_buy'])
) {
    http_response_code(400); // Bad Request
    echo json_encode(['success' => false, 'message' => 'Các trường bắt buộc không được để trống.']);
    exit;
}

// Lấy dữ liệu từ POST
$data = $_POST;

// Xử lý các giá trị mặc định
$data['created_at'] = date('Y-m-d H:i:s');
$data['created_by'] = 1; // Giả sử user ID là 1
$data['slug'] = str_slug($data['name']);

// SỬA LỖI 2: Xử lý upload file an toàn và đúng đường dẫn
if (isset($_FILES['thumbnail']) && $_FILES['thumbnail']['error'] == 0) {
    // Sửa đường dẫn upload cho đúng
    $target_dir = "../../public/images/product/"; 
    
    // Tạo thư mục nếu chưa tồn tại
    if (!is_dir($target_dir)) {
        mkdir($target_dir, 0777, true);
    }
    
    $extension = strtolower(pathinfo($_FILES["thumbnail"]["name"], PATHINFO_EXTENSION));
    $fileName = date('YmdHis') . '.' . $extension;
    $target_file = $target_dir . $fileName;

    if (move_uploaded_file($_FILES["thumbnail"]["tmp_name"], $target_file)) {
        $data['thumbnail'] = $fileName;
    } else {
        // Nếu upload thất bại, không thêm tên file vào DB
        unset($data['thumbnail']);
    }
} else {
    // Nếu không có file upload, loại bỏ khỏi dữ liệu
    unset($data['thumbnail']);
}

// SỬA LỖI 3: Dùng Prepared Statements để chống SQL Injection
$columns = [];
$values = [];
$types = '';

// Lọc các key không phải là cột trong DB nếu cần
// Ví dụ: unset($data['some_temporary_field']);

foreach ($data as $key => $value) {
    $columns[] = "`" . $key . "`"; // Thêm dấu ` để tránh lỗi với tên cột là từ khóa của SQL
    $values[] = $value;
    
    // Xác định kiểu dữ liệu cho bind_param
    if (is_int($value)) {
        $types .= 'i'; // Integer
    } elseif (is_float($value) || is_double($value)) {
        $types .= 'd'; // Double
    } else {
        $types .= 's'; // String
    }
}

$column_sql = implode(', ', $columns);
$placeholder_sql = implode(', ', array_fill(0, count($columns), '?'));

$sql = "INSERT INTO `$table` ($column_sql) VALUES ($placeholder_sql)";

$stmt = $conn->prepare($sql);

if ($stmt === false) {
    http_response_code(500); // Internal Server Error
    echo json_encode(['success' => false, 'message' => 'Lỗi khi chuẩn bị câu lệnh SQL: ' . $conn->error]);
    exit;
}

// Gắn các tham số vào câu lệnh
$stmt->bind_param($types, ...$values);

if ($stmt->execute()) {
    http_response_code(201); // Created
    echo json_encode(['success' => true, 'message' => 'Thêm sản phẩm thành công.', 'id' => $conn->insert_id]);
} else {
    http_response_code(503); // Service Unavailable
    echo json_encode(['success' => false, 'message' => 'Thêm sản phẩm thất bại.', 'error' => $stmt->error]);
}

$stmt->close();
$conn->close();
?>