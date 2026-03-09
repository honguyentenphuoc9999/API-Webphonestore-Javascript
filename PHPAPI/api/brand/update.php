<?php
header("Access-Control-Allow-Origin: *");
header("Content-Type: application/json; charset=UTF-8");
header("Access-Control-Allow-Headers: Content-Type, Authorization");
header("Access-Control-Allow-Methods: POST");
include_once "../../config/database.php";
include_once "../../helps/functions.php";

$db = new Database();
$conn = $db->getConnection();
$table = 'db_brand';

if ($_SERVER['REQUEST_METHOD'] === 'POST') {
    // Lấy dữ liệu từ body của request POST
    $data = $_POST;
    
    // Sửa 1: Lấy ID từ $_POST
    $id = $data['id'] ?? null;

    if ($id != null) {
        $sql_select = "SELECT * FROM $table WHERE id='$id'";
        $result = $conn->query($sql_select);
        $brand = $result->fetch_assoc();
        
        if ($brand != null) {
            // Sửa 2: Dùng isset() để chấp nhận trạng thái '0'
            if (
                !empty($data['name']) &&
                !empty($data['sort_order']) &&
                isset($data['status'])
            ) {
                $data['updated_at'] = date('Y-m-d H:i:s');
                $data['updated_by'] = 1;
                $data['slug'] = str_slug($data['name']);
                
                // Sửa 3: Chỉ xử lý khi có file ảnh mới được upload
                if (isset($_FILES["image"]) && $_FILES["image"]["error"] == 0) {
                    $target_dir = "../../assets/brand/";
                    if(!is_dir($target_dir)){
                        mkdir($target_dir, 0777, true);
                    }
                    $target_file = $target_dir . basename($_FILES["image"]["name"]);
                    $extension = strtolower(pathinfo($target_file, PATHINFO_EXTENSION));
                    if (in_array($extension, ['jpg', 'png', 'webp'])) {
                        $fileName = date('YmdHis') . "." . $extension;
                        if (move_uploaded_file($_FILES["image"]["tmp_name"], $target_dir . $fileName)) {
                            // Xóa ảnh cũ nếu có
                            if (!empty($brand['image']) && file_exists($target_dir . $brand['image'])) {
                                unlink($target_dir . $brand['image']);
                            }
                            // Sửa 4: Gán đúng tên biến $fileName
                            $data['image'] = $fileName;
                        }
                    }
                }
                
                $str_set = "";
                foreach ($data as $field => $value) {
                    // Không cập nhật trường 'id'
                    if ($field !== 'id') {
                        $escaped_value = mysqli_real_escape_string($conn, $value);
                        $str_set .= $field . "='" . $escaped_value . "', ";
                    }
                }
                $str_set = rtrim(rtrim($str_set), ',');
                $sql = "UPDATE $table SET $str_set WHERE id='$id'";
                
                if ($conn->query($sql) === TRUE) {
                    http_response_code(200); // Dùng 200 OK cho việc cập nhật
                    echo json_encode([
                        'success' => true,
                        'message' => 'Cập nhật thành công.'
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
            } else {
                http_response_code(400);
                echo json_encode([
                    'success' => false,
                    'message' => "Thông tin chưa đầy đủ"
                ]);
                exit;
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
