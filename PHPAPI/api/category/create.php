<?php
header("Access-Control-Allow-Origin: *");
header("Content-Type: application/json; charset=UTF-8");
header("Access-Control-Allow-Methods: POST");
header("Access-Control-Allow-Headers: Content-Type, Authorization");

include_once "../../config/database.php";
include_once "../../helps/functions.php";
$db = new Database();
$conn = $db->getConnection();
$table = 'db_category';

if ($_SERVER['REQUEST_METHOD'] === 'POST') {
    $data = json_decode(file_get_contents('php://input'), true) ?? $_POST;
    
    // Sửa 1: Dùng isset() để chấp nhận giá trị '0' cho parent_id và status
    if (
        !empty($data['name']) &&
        isset($data['parent_id']) &&
        !empty($data['sort_order']) &&
        isset($data['status'])
    ) {
        $data['created_at'] = date('Y-m-d H:i:s');
        $data['created_by'] = 1;
        $data['slug'] = str_slug($data['name']);
        
        // Sửa 2: Chỉ xử lý khi có file ảnh được upload và không có lỗi
        if (isset($_FILES["image"]) && $_FILES["image"]["error"] == 0) {
            $target_dir = "../../assets/category/";
            if(!is_dir($target_dir)){
                mkdir($target_dir, 0777, true);
            }
            $target_file = $target_dir . basename($_FILES["image"]["name"]);
            $extension = strtolower(pathinfo($target_file, PATHINFO_EXTENSION));
            if (in_array($extension, ['jpg', 'png', 'webp'])) {
                $fileName = date('YmdHis') . "." . $extension;
                if (move_uploaded_file($_FILES["image"]["tmp_name"], $target_dir . $fileName)) {
                    $data['image'] = $fileName;
                }
            }
        }
        
        $str_f = "";
        $str_v = "";
        foreach ($data as $field => $value) {
            $str_f .= $field . ", ";
            // Sửa 3: Thêm xử lý để an toàn hơn
            $escaped_value = mysqli_real_escape_string($conn, $value);
            $str_v .= "'" . $escaped_value . "', ";
        }
        $str_f = rtrim(rtrim($str_f), ',');
        $str_v = rtrim(rtrim($str_v), ',');
        $sql = "INSERT INTO $table ($str_f) VALUES ($str_v)";
        
        if ($conn->query($sql) === TRUE) {
            $last_id = $conn->insert_id;
            http_response_code(201);
            echo json_encode([
                'success' => true,
                'message' => 'Thêm thành công.',
                'id' => $last_id
            ]);
            exit;
        } else {
            http_response_code(503);
            echo json_encode([
                'success' => false,
                'message' => "Lỗi: " . $sql . "<br>" . $conn->error
            ]);
            exit;
        }

        $conn->close();
    } else {
        http_response_code(400);
        echo json_encode([
            'success' => false,
            'message' => "Thông tin chưa đầy đủ"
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
