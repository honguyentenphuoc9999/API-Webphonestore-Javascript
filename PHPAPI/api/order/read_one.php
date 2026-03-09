<?php
header("Access-Control-Allow-Origin: *");
header("Content-Type: application/json; charset=UTF-8");

include_once "../../config/database.php";
$table = 'db_order';

$db = new Database();
$conn = $db->getConnection();
if ($_SERVER['REQUEST_METHOD'] === 'GET') {
    $id = isset($_GET['id']) ? trim($_GET['id']) : null;
    if ($id != null) {
        $id = (int) $id;

        // 1. Lấy thông tin Header đơn hàng
        $sql = "SELECT * FROM `$table` WHERE `id` = '$id' LIMIT 1";
        $result = $conn->query($sql);
        $order = $result->fetch_assoc();

        if ($order != null) {
            // 2. Lấy danh sách chi tiết đơn hàng (Cố gắng lấy mà không cần JOIN trước để đảm bảo có dữ liệu)
            $sqlItems = "SELECT * FROM `db_orderdetail` WHERE `order_id` = '$id'";
            $resultItems = $conn->query($sqlItems);

            $items = [];
            if ($resultItems && $resultItems->num_rows > 0) {
                while ($row = $resultItems->fetch_assoc()) {
                    $product_id = $row['product_id'];

                    // 3. Lấy thông tin sản phẩm tương ứng cho từng dòng
                    $sqlProd = "SELECT `name`, `thumbnail` FROM `db_product` WHERE `id` = '$product_id' LIMIT 1";
                    $resultProd = $conn->query($sqlProd);
                    $product = ($resultProd && $resultProd->num_rows > 0) ? $resultProd->fetch_assoc() : null;

                    if ($product) {
                        $row['product_name'] = $product['name'];
                        $row['product_image'] = $product['thumbnail'];
                    } else {
                        // Tìm kiếm dự phòng theo giá tiền hoặc hiển thị thông tin từ orderdetail
                        // Trong thực tế, db_orderdetail nên có thêm cột product_name lúc đặt hàng để lưu vết (snapshot)
                        // Nếu không có, ta sẽ hiển thị thông tin ID kèm giá
                        $row['product_name'] = "Sản phẩm #" . $product_id;
                        $row['product_image'] = "default.png";

                        // Cố gắng tìm một sản phẩm bất kỳ có giá tương đương để "đoán" tên (chỉ dùng cho dữ liệu demo lỗi)
                        $price = $row['price'];
                        $sqlGuess = "SELECT `name`, `thumbnail` FROM `db_product` WHERE `price_buy` = '$price' OR `price_sale` = '$price' LIMIT 1";
                        $resGuess = $conn->query($sqlGuess);
                        if ($resGuess && $resGuess->num_rows > 0) {
                            $guess = $resGuess->fetch_assoc();
                            $row['product_name'] = $guess['name'];
                            $row['product_image'] = $guess['thumbnail'];
                        }
                    }
                    $items[] = $row;
                }
            }

            // Tính toán lại tổng tiền để đồng bộ
            $total = 0;
            foreach ($items as $item) {
                $total += (float) $item['amount'];
            }
            $order['total_amount'] = $total;
            $order['items'] = $items;

            http_response_code(200);
            echo json_encode([
                'success' => true,
                'message' => 'Tải dữ liệu thành công.',
                'order' => $order
            ]);
            $conn->close();
            exit();
        } else {
            http_response_code(404);
            echo json_encode([
                'success' => false,
                'message' => "Không tìm thấy đơn hàng ID: $id"
            ]);
            $conn->close();
            exit();
        }
    } else {
        http_response_code(400);
        echo json_encode([
            'success' => false,
            'message' => 'Thiếu tham số ID đơn hàng.'
        ]);
        exit;
    }
} else {
    http_response_code(405);
    echo json_encode([
        'success' => false,
        'message' => 'Phương thức yêu cầu không hợp lệ.'
    ]);
    exit;
}
