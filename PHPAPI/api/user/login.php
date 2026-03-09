<?php
header("Access-Control-Allow-Origin: *");
header("Content-Type: application/json; charset=UTF-8");
header("Access-Control-Allow-Methods: POST, GET, OPTIONS");
header("Access-Control-Allow-Headers: Content-Type, Access-Control-Allow-Headers, Authorization, X-Requested-With");

if ($_SERVER['REQUEST_METHOD'] == 'OPTIONS') {
    http_response_code(200);
    exit();
}

include_once "../../config/database.php";

$db = new Database();
$conn = $db->getConnection();
$table = 'db_user';

// Nhận dữ liệu JSON nếu có
$data = json_decode(file_get_contents("php://input"));

// Hỗ trợ cả POST (FormData), GET (để test) và JSON
$account = $_POST['account'] ?? ($_GET['account'] ?? ($data->account ?? ($data->email ?? '')));
$password = $_POST['password'] ?? ($_GET['password'] ?? ($data->password ?? ''));

if (empty($account) || empty($password)) {
    http_response_code(400);
    echo json_encode(['success' => false, 'message' => 'Vui lòng nhập tài khoản và mật khẩu.']);
    exit;
}

// Tìm user theo email hoặc username
$sql = "SELECT * FROM `$table` WHERE (email = ? OR username = ?) AND status = 1 LIMIT 1";
$stmt = $conn->prepare($sql);
if ($stmt === false) {
    http_response_code(500);
    echo json_encode(['success' => false, 'message' => 'Lỗi chuẩn bị SQL: ' . $conn->error]);
    exit;
}

$stmt->bind_param("ss", $account, $account);
$stmt->execute();
$result = $stmt->get_result();
$user = $result->fetch_assoc();

if ($user) {
    $db_password = $user['password'];
    $is_valid = false;

    // 1. Kiểm tra Bcrypt (Định dạng $2y$...)
    if (strpos($db_password, '$2y$') === 0) {
        if (password_verify($password, $db_password)) {
            $is_valid = true;
        }
    }
    // 2. Kiểm tra MD5 (Dành cho dữ liệu cũ)
    else if (md5($password) === $db_password) {
        $is_valid = true;
    }

    if ($is_valid) {
        unset($user['password']);
        http_response_code(200);
        echo json_encode([
            'success' => true,
            'message' => 'Đăng nhập thành công.',
            'user' => $user
        ]);
    } else {
        http_response_code(401);
        echo json_encode(['success' => false, 'message' => 'Mật khẩu không chính xác.']);
    }
} else {
    http_response_code(404);
    echo json_encode(['success' => false, 'message' => 'Tài khoản không tồn tại hoặc bị khóa.']);
}

$stmt->close();
$conn->close();
?>