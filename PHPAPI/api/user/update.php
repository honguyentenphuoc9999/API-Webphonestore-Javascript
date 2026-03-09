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

$id = $_GET['id'] ?? null;

if (!$id) {
    http_response_code(400);
    echo json_encode(['success' => false, 'message' => 'Chưa có tham số id.']);
    exit;
}

$data = $_POST;

// --- VALIDATION ---
if (empty($data['name']) || empty($data['email']) || empty($data['username'])) {
    http_response_code(400);
    echo json_encode(['success' => false, 'message' => 'Tên, email và username là bắt buộc.']);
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

// Kiểm tra email, username, phone đã tồn tại ở tài khoản khác chưa
$phone_check = isset($data['phone']) ? trim($data['phone']) : '';
$stmt_check = $conn->prepare("SELECT email, username, phone FROM `$table` WHERE id != ? AND (email = ? OR username = ? OR (phone = ? AND phone != ''))");
$stmt_check->bind_param("isss", $id, $data['email'], $data['username'], $phone_check);
$stmt_check->execute();
$result_check = $stmt_check->get_result();

if ($row = $result_check->fetch_assoc()) {
    http_response_code(409); // Conflict

    $err_msg = 'Tài khoản đã tồn tại.';
    if (strcasecmp($row['email'], $data['email']) === 0) {
        $err_msg = 'Email này đã được sử dụng bởi người dùng khác.';
    } elseif (strcasecmp($row['username'], $data['username']) === 0) {
        $err_msg = 'Tên đăng nhập này đã tồn tại.';
    } elseif (!empty($phone_check) && $row['phone'] === $phone_check) {
        $err_msg = 'Số điện thoại này đã được đăng ký bởi người dùng khác.';
    }

    echo json_encode(['success' => false, 'message' => $err_msg]);
    exit;
}
$stmt_check->close();

// --- XỬ LÝ MẬT KHẨU ---
if (!empty($data['password']) && !empty($data['old_password'])) {
    if (strlen($data['password']) < 6) {
        http_response_code(400);
        echo json_encode(['success' => false, 'message' => 'Mật khẩu mới phải có ít nhất 6 ký tự.']);
        exit;
    }

    $stmt_pass = $conn->prepare("SELECT password FROM `$table` WHERE id = ?");
    $stmt_pass->bind_param("i", $id);
    $stmt_pass->execute();
    $result_pass = $stmt_pass->get_result();
    $user = $result_pass->fetch_assoc();
    $stmt_pass->close();

    if (!$user) {
        http_response_code(404);
        echo json_encode(['success' => false, 'message' => 'Không tìm thấy người dùng.']);
        exit;
    }

    $is_valid = false;
    if (strpos($user['password'], '$2y$') === 0) {
        if (password_verify($data['old_password'], $user['password'])) {
            $is_valid = true;
        }
    } else if (md5($data['old_password']) === $user['password']) {
        $is_valid = true;
    }

    if ($is_valid) {
        $data['password'] = password_hash($data['password'], PASSWORD_BCRYPT);
    } else {
        http_response_code(401);
        echo json_encode(['success' => false, 'message' => 'Mật khẩu cũ không chính xác.']);
        exit;
    }
} else {
    unset($data['password']);
}
unset($data['old_password']);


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

// --- CẬP NHẬT DATABASE ---
$data['updated_at'] = date('Y-m-d H:i:s');
$data['updated_by'] = 1;
unset($data['id']);

$set_parts = [];
$values = [];
$types = '';

foreach ($data as $key => $value) {
    $set_parts[] = "`" . $key . "` = ?";
    $values[] = $value;
    if (is_int($value))
        $types .= 'i';
    elseif (is_float($value))
        $types .= 'd';
    else
        $types .= 's';
}

$values[] = $id;
$types .= 'i';

if (empty($set_parts)) {
    http_response_code(200);
    echo json_encode(['success' => true, 'message' => 'Không có thông tin nào được cập nhật.']);
    exit;
}

$sql = "UPDATE `$table` SET " . implode(', ', $set_parts) . " WHERE `id` = ?";
$stmt = $conn->prepare($sql);
$stmt->bind_param($types, ...$values);

if ($stmt->execute()) {
    http_response_code(200);
    echo json_encode(['success' => true, 'message' => 'Cập nhật người dùng thành công.']);
} else {
    http_response_code(503);
    echo json_encode(['success' => false, 'message' => 'Cập nhật thất bại.', 'error' => $stmt->error]);
}

$stmt->close();
$conn->close();
?>