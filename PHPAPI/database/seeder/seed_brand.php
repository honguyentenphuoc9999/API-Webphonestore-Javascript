<?php
$table = 'db_brand';

$sql = "INSERT INTO $table (name, slug, description, sort_order, image, created_at, created_by, updated_at, updated_by, status) VALUES
('Apple', 'apple', 'Thương hiệu Apple nổi tiếng toàn cầu', 1, 'Apple.png', NOW(), 1, NOW(), 1, 1),
('Samsung', 'samsung', 'Thương hiệu công nghệ đến từ Hàn Quốc', 2, 'samsung.png', NOW(), 1, NOW(), 1, 1),
('Xiaomi', 'xiaomi', 'Thương hiệu giá rẻ nhiều tính năng', 3, 'xiaomi.png', NOW(), 1, NOW(), 1, 1),
('Sony', 'sony', 'Thương hiệu Nhật Bản chuyên thiết bị nghe nhìn', 4, 'Sony.png', NOW(), 1, NOW(), 1, 1),
('LG', 'lg', 'Hãng điện tử hàng đầu Hàn Quốc', 5, 'LG.png', NOW(), 1, NOW(), 1, 1),
('Dell', 'dell', 'Chuyên laptop, PC doanh nghiệp', 6, 'Dell.png', NOW(), 1, NOW(), 1, 1),
('HP', 'hp', 'Thương hiệu laptop phổ biến', 7, 'HP.png', NOW(), 1, NOW(), 1, 0),
('Asus', 'asus', 'Gaming và đồ họa mạnh mẽ', 8, 'Asus.png', NOW(), 1, NOW(), 1, 1),
('Acer', 'acer', 'Phổ biến trong giới học sinh, sinh viên', 9, 'Acer.png', NOW(), 1, NOW(), 1, 1),
('Lenovo', 'lenovo', 'Lựa chọn ổn định, bền bỉ', 10, 'Lenovo.png', NOW(), 1, NOW(), 1, 1)";
if ($conn->query($sql) === FALSE) {
    echo "Error: " . $sql . "<br>" . $conn->error;
}
