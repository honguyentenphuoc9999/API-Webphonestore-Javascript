// File: src/services/OrderServices.js

import httpAxios from "./httpAxios";

const OrderServices = {
    /**
     * Lấy danh sách đơn hàng có phân trang.
     */
    list: async (page = 1, limit = 10) => {
        try {
            const response = await httpAxios.get(`order/read.php?page=${page}&limit=${limit}`);
            return response || { orders: [], pagination: { total: 0 } };
        } catch (error) {
            console.error("Lỗi khi tải danh sách đơn hàng:", error);
            return { orders: [], pagination: { total: 0 } };
        }
    },

    /**
     * Lấy chi tiết một đơn hàng bằng ID.
     */
    row: async (id) => {
        try {
            const result = await httpAxios.get(`order/read_one.php?id=${id}`);
            return result.order || null;
        } catch (error) {
            console.error(`Lỗi khi tải chi tiết đơn hàng ID ${id}:`, error);
            return null;
        }
    },

    /**
     * Tạo mới một đơn hàng.
     */
    create: async (data) => {
        try {
            const result = await httpAxios.post('order/create.php', data);
            return result;
        } catch (error) {
            console.error("Lỗi khi tạo mới đơn hàng:", error);
            return { success: false, message: "Lỗi hệ thống khi tạo mới." };
        }
    },

    /**
     * Cập nhật một đơn hàng.
     */
    update: async (data) => {
        try {
            const id = data.get('id');
            if (!id) {
                throw new Error("Order ID is missing in FormData for update.");
            }

            // Gửi request POST với id trên URL
            const result = await httpAxios.post(`order/update.php?id=${id}`, data);

            // SỬA LỖI: Trả về toàn bộ object kết quả
            return result;
        } catch (error) {
            console.error("Lỗi khi cập nhật đơn hàng:", error);
            return { success: false, message: "Lỗi hệ thống khi cập nhật." };
        }
    },

    /**
     * Hủy đơn hàng bằng ID.
     */
    cancel: async (id) => {
        try {
            const result = await httpAxios.post(`order/cancel.php?id=${id}`);
            return result;
        } catch (error) {
            console.error(`Lỗi khi hủy đơn hàng ID ${id}:`, error);
            return { success: false, message: "Lỗi hệ thống khi hủy đơn hàng." };
        }
    },

    /**
     * Xóa một đơn hàng bằng ID.
     */
    delete: async (id) => {
        try {
            const result = await httpAxios.delete(`order/delete.php?id=${id}`);
            return result;
        } catch (error) {
            console.error(`Lỗi khi xóa đơn hàng ID ${id}:`, error);
            return { success: false, message: "Lỗi hệ thống khi xóa." };
        }
    }
};

export default OrderServices;
