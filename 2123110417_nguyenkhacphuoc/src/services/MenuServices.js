// src/services/MenuServices.js
import httpAxios from "./httpAxios";

const MenuServices = {
    /**
     * Lấy toàn bộ danh sách menu.
     */
    list: async () => {
        try {
            const response = await httpAxios.get('menu/read.php');
            return response.menus || [];
        } catch (error) {
            console.error("Lỗi khi tải danh sách menu:", error);
            return [];
        }
    },

    /**
     * Lấy chi tiết một menu bằng ID.
     */
    row: async (id) => {
        try {
            const result = await httpAxios.get(`menu/read_one.php?id=${id}`);
            return result.menu || null;
        } catch (error) {
            console.error(`Lỗi khi tải chi tiết menu ID ${id}:`, error);
            return null;
        }
    },

    /**
     * Tạo mới một menu.
     */
    create: async (data) => {
        try {
            const result = await httpAxios.post('menu/create.php', data);
            return result;
        } catch (error) {
            console.error("Lỗi khi tạo mới menu:", error);
            return { success: false, message: "Lỗi hệ thống khi tạo mới." };
        }
    },

    /**
     * Cập nhật một menu.
     */
    update: async (data) => {
        try {
            const id = data.get('id');
            if (!id) {
                throw new Error("Menu ID is missing in FormData for update.");
            }
            const result = await httpAxios.post(`menu/update.php?id=${id}`, data);
            return result;
        } catch (error) {
            console.error("Lỗi khi cập nhật menu:", error);
            return { success: false, message: "Lỗi hệ thống khi cập nhật." };
        }
    },

    /**
     * Xóa một menu bằng ID.
     */
    delete: async (id) => {
        try {
            const result = await httpAxios.delete(`menu/delete.php?id=${id}`);
            return result;
        } catch (error) {
            console.error(`Lỗi khi xóa menu ID ${id}:`, error);
            return { success: false, message: "Lỗi hệ thống khi xóa." };
        }
    }
};

export default MenuServices;
