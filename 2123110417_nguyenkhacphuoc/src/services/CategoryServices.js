import { API_URL } from "./config";
import httpAxios from "./httpAxios";

const CategoryServices = {
    /**
     * Lấy toàn bộ danh sách danh mục
     */
    list: async () => {
        try {
            // Biến 'result' ở đây đã là 'data' do interceptor của axios
            const result = await httpAxios.get('category/read.php');
            // Sửa lại: Bỏ .data đi, truy cập trực tiếp vào 'categorys'
            return result.categorys || [];
        } catch (error) {
            console.error("Lỗi khi tải danh sách danh mục:", error);
            return [];
        }
    },

    /**
     * Lấy chi tiết một danh mục bằng ID
     */
    row: async (id) => {
        try {
            const result = await httpAxios.get(`${API_URL}category/read_one.php?id=${id}`);
            // Sửa lại: Bỏ .data
            return result.category || null;
        } catch (error) {
            console.error(`Lỗi khi tải chi tiết danh mục ID ${id}:`, error);
            return null;
        }
    },

    /**
     * Tạo mới một danh mục
     */
    create: async (data) => {
        try {
            const result = await httpAxios.post(`${API_URL}category/create.php`, data);
            // Sửa lại: Bỏ .data
            return result;
        } catch (error) {
            console.error("Lỗi khi tạo mới danh mục:", error);
            return { success: false, message: "Lỗi hệ thống khi tạo mới." };
        }
    },

    /**
     * Cập nhật một danh mục
     */
    update: async (data) => {
        try {
            const result = await httpAxios.post(`${API_URL}category/update.php`, data);
            // Sửa lại: Bỏ .data
            return result;
        } catch (error) {
            console.error("Lỗi khi cập nhật danh mục:", error);
            return { success: false, message: "Lỗi hệ thống khi cập nhật." };
        }
    },

    /**
     * Xóa một danh mục bằng ID
     */
    delete: async (id) => {
        try {
            const result = await httpAxios.post(`${API_URL}category/delete.php`, { id });
            // Sửa lại: Bỏ .data
            return result;
        } catch (error) {
            console.error(`Lỗi khi xóa danh mục ID ${id}:`, error);
            return { success: false, message: "Lỗi hệ thống khi xóa." };
        }
    },

    /**
     * Lấy danh sách danh mục con
     */
    getList: async (parentid, limit) => {
        try {
            const result = await httpAxios.get(`${API_URL}category/getList.php?parentid=${parentid}&limit=${limit}`);
            // Sửa lại: Bỏ .data
            return result.categorys || [];
        } catch (error) {
            console.error("Lỗi khi tải danh sách con:", error);
            return [];
        }
    }
};

export default CategoryServices;