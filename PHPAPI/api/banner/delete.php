<?php
header("Access-Control-Allow-Origin: *");
header("Content-Type: application/json; charset=UTF-8");
header("Access-Control-Allow-Methods: GET, POST, PUT, DELETE, OPTIONS");
header("Access-Control-Allow-Headers: Content-Type, Authorization");

if ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') {
    http_response_code(200);
    exit();
}
include_once "../../config/database.php";

$db = new Database();
$conn = $db->getConnection();
$table = 'db_banner';

// Sửa lỗi 1: Chấp nhận phương thức POST
if ($_SERVER['REQUEST_METHOD'] === 'POST') {
    // Sửa lỗi 2: Đọc dữ liệu từ body của request
    $data = json_decode(file_get_contents("php://input"));
    $id = $data->id ?? null;

    if ($id != null) {
        $sql_select = "SELECT * FROM $table WHERE id='$id'";
        $result = $conn->query($sql_select);
        $banner = $result->fetch_assoc();
        
        if ($banner != null) {
            $sql = "DELETE FROM $table WHERE id=$id";
            if ($conn->query($sql) === TRUE) {
                // Xóa file ảnh nếu có
                if (!empty($banner['image']) && file_exists('../../assets/banner/' . $banner['image'])) {
                    unlink('../../assets/banner/' . $banner['image']);
                }
                http_response_code(200);
                echo json_encode([
                    'success' => true,
                    'message' => 'Xóa thành công'
                ]);
            } else {
                http_response_code(503);
                echo json_encode([
                    'success' => false,
                    'message' => 'Không thể xóa'
                ]);
            }
        } else {
            http_response_code(404);
            echo json_encode([
                'success' => false,
                'message' => 'Không tìm thấy mẫu tin.'
            ]);
        }
    } else {
        http_response_code(400); // Mã 400 cho Bad Request
        echo json_encode([
            'success' => false,
            'message' => 'Thiếu tham số id.'
        ]);
    }
} else {
    http_response_code(405); // Mã 405 cho Method Not Allowed
    echo json_encode([
        'success' => false,
        'message' => 'Phải dùng phương thức POST'
    ]);
}
