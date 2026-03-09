// src/services/ContactServices.js
import httpAxios from "./httpAxios";

const ContactServices = {
    list: async () => {
        try {
            const response = await httpAxios.get('contact/read.php');
            return response.contacts || [];
        } catch (error) {
            console.error("Lỗi khi tải danh sách liên hệ:", error);
            return [];
        }
    },
    row: async (id) => {
        try {
            const result = await httpAxios.get(`contact/read_one.php?id=${id}`);
            return result.contact || null;
        } catch (error) {
            console.error(`Lỗi khi tải chi tiết liên hệ ID ${id}:`, error);
            return null;
        }
    },
    create: async (data) => {
        try {
            const result = await httpAxios.post('contact/create.php', data);
            return result;
        } catch (error) {
            console.error("Lỗi khi tạo mới liên hệ:", error);
            return { success: false, message: "Lỗi hệ thống khi tạo mới." };
        }
    },
    update: async (id, data) => {
        try {
            const result = await httpAxios.post(`contact/update.php?id=${id}`, data);
            return result;
        } catch (error) {
            console.error("Lỗi khi cập nhật liên hệ:", error);
            return { success: false, message: "Lỗi hệ thống khi cập nhật." };
        }
    },
    delete: async (id) => {
        try {
            const result = await httpAxios.delete(`contact/delete.php?id=${id}`);
            return result;
        } catch (error) {
            console.error(`Lỗi khi xóa liên hệ ID ${id}:`, error);
            return { success: false, message: "Lỗi hệ thống khi xóa." };
        }
    }
};

export default ContactServices;
