// File: src/services/UserServices.js
import httpAxios from "./httpAxios";

const UserServices = {
    list: async () => {
        try {
            const response = await httpAxios.get(`user/read.php`);
            return response.users || [];
        } catch (error) {
            console.error("Lỗi khi tải danh sách người dùng:", error);
            return [];
        }
    },

    login: async (data) => {
        try {
            const result = await httpAxios.post('user/login.php', data);
            return result;
        } catch (error) {
            console.error("Lỗi khi đăng nhập:", error);
            const msg = error.response?.data?.message || "Lỗi hệ thống khi đăng nhập.";
            return { success: false, message: msg };
        }
    },

    row: async (id) => {
        try {
            const result = await httpAxios.get(`user/read_one.php?id=${id}`);
            return result.user || null;
        } catch (error) {
            console.error(`Lỗi khi tải chi tiết người dùng ID ${id}:`, error);
            return null;
        }
    },

    create: async (data) => {
        try {
            const result = await httpAxios.post('user/create.php', data);
            return result;
        } catch (error) {
            console.error("Lỗi khi tạo mới người dùng:", error);
            const msg = error.response?.data?.message || "Lỗi hệ thống khi tạo mới.";
            return { success: false, message: msg };
        }
    },

    update: async (data) => {
        try {
            const id = data.get('id');
            if (!id) {
                throw new Error("User ID is missing in FormData for update.");
            }
            const result = await httpAxios.post(`user/update.php?id=${id}`, data);
            return result;
        } catch (error) {
            console.error("Lỗi khi cập nhật người dùng:", error);
            const msg = error.response?.data?.message || "Lỗi hệ thống khi cập nhật.";
            return { success: false, message: msg };
        }
    },

    delete: async (id) => {
        try {
            const result = await httpAxios.delete(`user/delete.php?id=${id}`);
            return result;
        } catch (error) {
            console.error(`Lỗi khi xóa người dùng ID ${id}:`, error);
            return { success: false, message: "Lỗi hệ thống khi xóa." };
        }
    }
};

export default UserServices;
