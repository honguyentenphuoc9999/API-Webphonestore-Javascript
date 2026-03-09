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

$db = new Database();
$conn = $db->getConnection();
$table = 'db_user';

if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    http_response_code(405);
    echo json_encode(['success' => false, 'message' => 'Phương thức không được hỗ trợ.']);
    exit;
}

$data = $_POST;

// --- VALIDATION ---
$required_fields = ['name', 'email', 'username', 'password', 'roles', 'status'];
foreach ($required_fields as $field) {
    if ($field === 'status') {
        if (!isset($data['status'])) {
            http_response_code(400);
            echo json_encode(['success' => false, 'message' => "Trường 'status' là bắt buộc."]);
            exit;
        }
    } else {
        if (empty($data[$field])) {
            http_response_code(400);
            echo json_encode(['success' => false, 'message' => "Trường '$field' là bắt buộc."]);
            exit;
        }
    }
}

// Kiểm tra độ dài mật khẩu
if (strlen($data['password']) < 6) {
    http_response_code(400);
    echo json_encode(['success' => false, 'message' => 'Mật khẩu phải có ít nhất 6 ký tự.']);
    exit;
}

// Kiểm tra định dạng số điện thoại
if (!empty($data['phone'])) {
    $phone = trim($data['phone']);
    // Regex: Bắt đầu bằng 0 (10 số) HOẶC bắt đầu bằng + (tiếp tục là 1-3 số mã vùng, sau đó 6-11 số để tổng max 15 ký tự)
    if (!preg_match('/^(0[0-9]{9}|\\+[0-9]{1,3}[0-9]{6,11})$/', $phone)) {
        http_response_code(400);
        echo json_encode(['success' => false, 'message' => 'Số điện thoại không hợp lệ. Vui lòng nhập 10 số (VN) hoặc mã vùng quốc gia (VD: +84, tối đa 15 số).']);
        exit;
    }
}

// Kiểm tra email, username, phone đã tồn tại chưa
$phone_check = isset($data['phone']) ? trim($data['phone']) : '';
$stmt_check = $conn->prepare("SELECT email, username, phone FROM `$table` WHERE email = ? OR username = ? OR (phone = ? AND phone != '')");
$stmt_check->bind_param("sss", $data['email'], $data['username'], $phone_check);
$stmt_check->execute();
$result_check = $stmt_check->get_result();

if ($row = $result_check->fetch_assoc()) {
    http_response_code(409); // Conflict

    $err_msg = 'Tài khoản đã tồn tại.';
    if (strcasecmp($row['email'], $data['email']) === 0) {
        $err_msg = 'Email này đã được sử dụng.';
    } elseif (strcasecmp($row['username'], $data['username']) === 0) {
        $err_msg = 'Tên đăng nhập này đã tồn tại.';
    } elseif (!empty($phone_check) && $row['phone'] === $phone_check) {
        $err_msg = 'Số điện thoại này đã được đăng ký.';
    }

    echo json_encode(['success' => false, 'message' => $err_msg]);
    exit;
}
$stmt_check->close();

// --- XỬ LÝ DỮ LIỆU ---
$data['password'] = password_hash($data['password'], PASSWORD_BCRYPT);
$data['created_at'] = date('Y-m-d H:i:s');
$data['created_by'] = 1;

// --- XỬ LÝ AVATAR ---
if (isset($_FILES['avatar']) && $_FILES['avatar']['error'] == 0) {
    $fileName = basename($_FILES["avatar"]["name"]);
    $target_dir = "../../assets/user/";
    $target_file = $target_dir . $fileName;

    if (!file_exists($target_file)) {
        if (!is_dir($target_dir)) {
            if (!@mkdir($target_dir, 0777, true)) {
                http_response_code(500);
                echo json_encode(['success' => false, 'message' => 'Không thể tạo thư mục upload tại: ' . $target_dir]);
                exit;
            }
        }
        if (!is_writable($target_dir)) {
            http_response_code(500);
            echo json_encode(['success' => false, 'message' => 'Thư mục upload không có quyền ghi.']);
            exit;
        }
        if (move_uploaded_file($_FILES["avatar"]["tmp_name"], $target_file)) {
            $data['avatar'] = $fileName;
        }
    } else {
        $data['avatar'] = $fileName;
    }
}

// --- THÊM VÀO DATABASE ---
$columns = [];
$values = [];
$types = '';

foreach ($data as $key => $value) {
    $columns[] = "`" . $key . "`";
    $values[] = $value;
    if (is_int($value))
        $types .= 'i';
    elseif (is_float($value))
        $types .= 'd';
    else
        $types .= 's';
}

$column_sql = implode(', ', $columns);
$placeholder_sql = implode(', ', array_fill(0, count($columns), '?'));

$sql = "INSERT INTO `$table` ($column_sql) VALUES ($placeholder_sql)";

$stmt = $conn->prepare($sql);
if ($stmt === false) {
    http_response_code(500);
    echo json_encode(['success' => false, 'message' => 'Lỗi khi chuẩn bị câu lệnh SQL: ' . $conn->error]);
    exit;
}

$stmt->bind_param($types, ...$values);

if ($stmt->execute()) {
    http_response_code(201);
    echo json_encode(['success' => true, 'message' => 'Thêm người dùng thành công.', 'id' => $conn->insert_id]);
} else {
    http_response_code(503);
    echo json_encode(['success' => false, 'message' => 'Thêm người dùng thất bại.', 'error' => $stmt->error]);
}

$stmt->close();
$conn->close();
?>