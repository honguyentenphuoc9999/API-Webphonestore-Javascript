<?php
header("Access-Control-Allow-Origin: *");
header("Content-Type: application/json; charset=UTF-8");
header("Access-Control-Allow-Methods: DELETE, OPTIONS"); // Chỉ cho phép DELETE và OPTIONS
header("Access-Control-Allow-Headers: Content-Type, Access-Control-Allow-Headers, Authorization, X-Requested-With");

// Xử lý pre-flight request của trình duyệt
if ($_SERVER['REQUEST_METHOD'] == 'OPTIONS') {
    http_response_code(200);
    exit();
}

// Bật hiển thị lỗi để dễ gỡ lỗi
ini_set('display_errors', 1);
error_reporting(E_ALL);

include_once "../../config/database.php";

$db = new Database();
$conn = $db->getConnection();
$order_table = 'db_order';
$orderdetail_table = 'db_orderdetail';

// Backend chỉ chấp nhận phương thức DELETE
if ($_SERVER['REQUEST_METHOD'] !== 'DELETE') {
    http_response_code(405); // Method Not Allowed
    echo json_encode(['success' => false, 'message' => 'Phương thức không được hỗ trợ.']);
    exit;
}

// Lấy id từ URL
$id = $_GET['id'] ?? null;

if (!$id) {
    http_response_code(400); // Bad Request
    echo json_encode(['success' => false, 'message' => 'Chưa có tham số id.']);
    exit;
}

// ----- Bắt đầu quy trình xóa an toàn với Transaction -----
// Transaction đảm bảo rằng cả hai thao tác xóa (order và orderdetail) đều thành công,
// hoặc cả hai đều thất bại, tránh lỗi dữ liệu.
$conn->begin_transaction();

try {
    // 1. Xóa các chi tiết đơn hàng (orderdetail) liên quan trước
    $stmt_detail = $conn->prepare("DELETE FROM `$orderdetail_table` WHERE order_id = ?");
    if ($stmt_detail === false) {
        throw new Exception('Lỗi khi chuẩn bị câu lệnh xóa chi tiết đơn hàng: ' . $conn->error);
    }
    $stmt_detail->bind_param("i", $id);
    $stmt_detail->execute();
    $stmt_detail->close();

    // 2. Xóa đơn hàng chính (order)
    $stmt_order = $conn->prepare("DELETE FROM `$order_table` WHERE id = ?");
    if ($stmt_order === false) {
        throw new Exception('Lỗi khi chuẩn bị câu lệnh xóa đơn hàng: ' . $conn->error);
    }
    $stmt_order->bind_param("i", $id);
    $stmt_order->execute();

    // Kiểm tra xem đơn hàng có thực sự tồn tại và đã được xóa không
    if ($stmt_order->affected_rows > 0) {
        // Nếu thành công, xác nhận transaction
        $conn->commit();
        http_response_code(200); // OK
        echo json_encode(['success' => true, 'message' => 'Xóa đơn hàng và các chi tiết liên quan thành công.']);
    } else {
        // Nếu không có dòng nào bị ảnh hưởng, có thể ID không tồn tại
        throw new Exception('Không tìm thấy đơn hàng để xóa.');
    }
    $stmt_order->close();

} catch (Exception $e) {
    // Nếu có bất kỳ lỗi nào, hủy bỏ tất cả các thay đổi
    $conn->rollback();
    http_response_code(500); // Internal Server Error
    echo json_encode(['success' => false, 'message' => 'Xóa thất bại.', 'error' => $e->getMessage()]);
}

$conn->close();
?>
