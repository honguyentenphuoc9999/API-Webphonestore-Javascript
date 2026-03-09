<?php
header("Access-Control-Allow-Origin: *");
header("Content-Type: application/json; charset=UTF-8");

include_once "../../config/database.php";

$db = new Database();
$conn = $db->getConnection();
if ($_SERVER['REQUEST_METHOD'] === 'GET') {
    // JOIN với db_orderdetail để tính tổng tiền (total_amount)
    $sql = "SELECT o.*, SUM(od.amount) as total_amount 
            FROM db_order o 
            LEFT JOIN db_orderdetail od ON o.id = od.order_id 
            GROUP BY o.id 
            ORDER BY o.created_at DESC";

    $result = $conn->query($sql);
    if ($result->num_rows > 0) {
        $orders = [];
        while ($row = $result->fetch_assoc()) {
            $orders[] = $row;
        }
        http_response_code(200);
        echo json_encode([
            'success' => true,
            'message' => "Tải dữ liệu thành công.",
            'orders' => $orders
        ]);
    } else {
        http_response_code(200); // 200 but empty is better than 404 for list
        echo json_encode([
            'success' => false,
            'message' => "Chưa có đơn hàng nào.",
            'orders' => []
        ]);
    }
    $conn->close();
} else {
    http_response_code(404);
    echo json_encode([
        'success' => false,
        'message' => 'Phải dùng phương thức GET'
    ]);
    exit;
}
