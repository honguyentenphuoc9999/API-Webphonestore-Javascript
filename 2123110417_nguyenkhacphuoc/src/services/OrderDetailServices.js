// src/services/OrderDetailServices.js
import { API_URL } from "./config";
import httpAxios from "./httpAxios";

const OrderDetailServices = {
    // Lấy tất cả chi tiết của một đơn hàng cụ thể
    getByOrderId: async (orderId) => {
        // Giả sử API có endpoint dạng này để lấy chi tiết theo order_id
        const result = await httpAxios.get(`${API_URL}orderdetail/read_by_order_id.php?order_id=${orderId}`);
        return result.orderdetails || []; // Trả về mảng rỗng nếu không có dữ liệu
    },

    // Tạo một chi tiết đơn hàng mới (dùng trong trang sửa đơn hàng)
    create: async (data) => {
        const result = await httpAxios.post(API_URL + 'orderdetail/create.php', data);
        return result;
    },

    // Cập nhật một chi tiết đơn hàng (dùng trong trang sửa đơn hàng)
    update: async (id, data) => {
        const result = await httpAxios.post(`${API_URL}orderdetail/update.php?id=${id}`, data);
        return result;
    },

    // Xóa một chi tiết đơn hàng (dùng trong trang sửa đơn hàng)
    delete: async (id) => {
        const result = await httpAxios.delete(`${API_URL}orderdetail/delete.php?id=${id}`);
        return result;
    }
};

export default OrderDetailServices;