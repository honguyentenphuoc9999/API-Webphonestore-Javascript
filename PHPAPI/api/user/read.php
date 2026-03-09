<?php
header("Access-Control-Allow-Origin: *");
header("Content-Type: application/json; charset=UTF-8");

include_once "../../config/database.php";
$db = new Database();
$conn = $db->getConnection();
$table = "db_user";

if ($_SERVER['REQUEST_METHOD'] === 'GET') {
    // Lấy tất cả người dùng, sắp xếp theo ID tăng dần
    $sql = "SELECT * FROM `$table` ORDER BY id ASC";
    $result = $conn->query($sql);

    if ($result->num_rows > 0) {
        $users = $result->fetch_all(MYSQLI_ASSOC);
        http_response_code(200);
        echo json_encode([
            'success' => true,
            'message' => "Tải dữ liệu thành công.",
            'users' => $users // Chỉ trả về mảng users
        ]);
    } else {
        http_response_code(200);
        echo json_encode([
            'success' => true, 
            'message' => 'Không có người dùng nào.', 
            'users' => []
        ]);
    }
    $conn->close();
} else {
    http_response_code(405);
    echo json_encode([
        'success' => false,
        'message' => 'Phải dùng phương thức GET'
    ]);
    exit;
}
