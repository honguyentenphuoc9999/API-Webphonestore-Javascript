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
$table = 'db_category';

// Sửa 1: Chấp nhận phương thức POST
if ($_SERVER['REQUEST_METHOD'] === 'POST') {
    // Sửa 2: Đọc dữ liệu id từ body của request
    $data = json_decode(file_get_contents("php://input"));
    $id = $data->id ?? null;

    if ($id != null) {
        $sql_select = "SELECT * FROM $table WHERE id='$id'";
        $result = $conn->query($sql_select);
        $category = $result->fetch_assoc();
        
        if ($category != null) {
            $sql = "DELETE FROM $table WHERE id=$id";
            if ($conn->query($sql) === TRUE) {
                // Sửa 3: Dùng đúng tên cột 'image' thay vì 'thumbnail'
                if (!empty($category['image']) && file_exists('../../assets/category/' . $category['image'])) {
                    unlink('../../assets/category/' . $category['image']);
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
            exit;
        }
    } else {
        http_response_code(400);
        echo json_encode([
            'success' => false,
            'message' => 'Chưa có tham số id.'
        ]);
        exit;
    }
} else {
    http_response_code(405);
    echo json_encode([
        'success' => false,
        'message' => 'Phải dùng phương thức POST'
    ]);
    exit;
}
