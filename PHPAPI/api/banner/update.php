<?php
header("Access-Control-Allow-Origin: *");
header("Content-Type: application/json; charset=UTF-8");
header("Access-Control-Allow-Headers: Content-Type, Authorization");
header("Access-Control-Allow-Methods: POST");

include_once "../../config/database.php";
$db = new Database();
$conn = $db->getConnection();
$table = 'db_banner';

if ($_SERVER['REQUEST_METHOD'] === 'POST') {
    // Lấy dữ liệu từ body của request POST
    $data = $_POST;

    // Sửa lỗi 1: Lấy ID từ $_POST thay vì $_GET
    $id = $data['id'] ?? null;

    if ($id != null) {
        $sql_select = "SELECT * FROM $table WHERE id='$id'";
        $result = $conn->query($sql_select);
        $banner = $result->fetch_assoc();

        if ($banner != null) {
            // Sửa lỗi 2: Dùng isset() để chấp nhận trạng thái '0'
            if (
                !empty($data['name']) &&
                !empty($data['position']) &&
                isset($data['status'])
            ) {
                $data['updated_at'] = date('Y-m-d H:i:s');
                $data['updated_by'] = 1;

                // Sửa lỗi 3: Kiểm tra file upload một cách an toàn
                if (isset($_FILES["image"]) && $_FILES["image"]["error"] == 0) {
                    $target_dir = "../../assets/banner/";
                    $target_file = $target_dir . basename($_FILES["image"]["name"]);
                    $extension = strtolower(pathinfo($target_file, PATHINFO_EXTENSION));
                    if (in_array($extension, ['jpg', 'png', 'webp'])) {
                        $fileName = date('YmdHis') . "." . $extension;
                        if (move_uploaded_file($_FILES["image"]["tmp_name"], $target_dir . $fileName)) {
                            // Xóa ảnh cũ nếu tồn tại
                            if (!empty($banner['image']) && file_exists($target_dir . $banner['image'])) {
                                unlink($target_dir . $banner['image']);
                            }
                            $data['image'] = $fileName;
                        }
                    }
                }

                // Xây dựng câu lệnh UPDATE
                $str_set = "";
                foreach ($data as $field => $value) {
                    // Không cập nhật lại trường 'id'
                    if ($field !== 'id') {
                        $escaped_value = mysqli_real_escape_string($conn, $value);
                        $str_set .= "$field = '$escaped_value', ";
                    }
                }
                $str_set = rtrim($str_set, ', ');

                $sql = "UPDATE $table SET $str_set WHERE id='$id'";

                if ($conn->query($sql) === TRUE) {
                    http_response_code(200); // Mã 200 OK cho update thành công
                    echo json_encode([
                        'success' => true,
                        'message' => 'Cập nhật thành công.'
                    ]);
                } else {
                    http_response_code(503);
                    echo json_encode([
                        'success' => false,
                        'message' => "Lỗi: " . $sql . "<br>" . $conn->error
                    ]);
                }
                exit;
            } else {
                http_response_code(400); // Mã 400 cho Bad Request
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
        http_response_code(400); // Mã 400 cho Bad Request
        echo json_encode([
            'success' => false,
            'message' => 'Thiếu tham số id.'
        ]);
        exit;
    }
} else {
    http_response_code(405); // Mã 405 cho Method Not Allowed
    echo json_encode([
        'success' => false,
        'message' => 'Phải dùng phương thức POST'
    ]);
    exit;
}
