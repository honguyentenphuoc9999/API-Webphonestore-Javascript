// File: src/services/TopicServices.js
import httpAxios from "./httpAxios";

const TopicServices = {
    /**
     * Lấy toàn bộ danh sách chủ đề (không phân trang).
     */
    list: async () => {
        try {
            const response = await httpAxios.get(`topic/read.php`);
            return response.topics || [];
        } catch (error) {
            console.error("Lỗi khi tải danh sách chủ đề:", error);
            return [];
        }
    },

    /**
     * Lấy chi tiết một chủ đề bằng ID.
     */
    row: async (id) => {
        try {
            const result = await httpAxios.get(`topic/read_one.php?id=${id}`);
            return result.topic || null;
        } catch (error) {
            console.error(`Lỗi khi tải chi tiết chủ đề ID ${id}:`, error);
            return null;
        }
    },

    /**
     * Tạo mới một chủ đề.
     */
    create: async (data) => {
        try {
            const result = await httpAxios.post('topic/create.php', data);
            return result;
        } catch (error) {
            console.error("Lỗi khi tạo mới chủ đề:", error);
            return { success: false, message: "Lỗi hệ thống khi tạo mới." };
        }
    },

    /**
     * Cập nhật một chủ đề.
     */
    update: async (data) => {
        try {
            const id = data.get('id');
            if (!id) {
                throw new Error("Topic ID is missing in FormData for update.");
            }
            const result = await httpAxios.post(`topic/update.php?id=${id}`, data);
            return result;
        } catch (error) {
            console.error("Lỗi khi cập nhật chủ đề:", error);
            return { success: false, message: "Lỗi hệ thống khi cập nhật." };
        }
    },

    /**
     * Xóa một chủ đề bằng ID.
     */
    delete: async (id) => {
        try {
            const result = await httpAxios.delete(`topic/delete.php?id=${id}`);
            return result;
        } catch (error) {
            console.error(`Lỗi khi xóa chủ đề ID ${id}:`, error);
            return { success: false, message: "Lỗi hệ thống khi xóa." };
        }
    }
};

export default TopicServices;
