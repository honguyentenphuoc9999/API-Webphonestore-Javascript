// File: src/services/PostServices.js
import httpAxios from "./httpAxios";

const PostServices = {
    /**
     * Lấy danh sách bài viết có phân trang.
     * @param {number} page - Số trang cần lấy.
     * @param {number} limit - Số bài viết trên mỗi trang.
     * @returns {Promise<object>}
     */
    list: async (page = 1, limit = 10) => {
        try {
            const response = await httpAxios.get(`post/read.php?page=${page}&limit=${limit}`);
            return response || { posts: [], pagination: { total: 0 } };
        } catch (error) {
            console.error("Lỗi khi tải danh sách bài viết:", error);
            return { posts: [], pagination: { total: 0 } };
        }
    },

    /**
     * Lấy chi tiết một bài viết bằng ID.
     * @param {number} id - ID của bài viết.
     * @returns {Promise<object|null>}
     */
    row: async (id) => {
        try {
            const result = await httpAxios.get(`post/read_one.php?id=${id}`);
            return result.post || null;
        } catch (error) {
            console.error(`Lỗi khi tải chi tiết bài viết ID ${id}:`, error);
            return null;
        }
    },

    /**
     * Lấy chi tiết một bài viết theo slug.
     * @param {string} slug - Slug của bài viết.
     * @returns {Promise<object|null>}
     */
    getBySlug: async (slug) => {
        try {
            const response = await httpAxios.get(`post/getRow.php?slug=${slug}`);
            return response || null;
        } catch (error) {
            console.error(`Lỗi khi tải bài viết với slug ${slug}:`, error);
            return null;
        }
    },
    
    /**
     * Lấy tất cả bài viết theo một chủ đề cụ thể.
     * @param {number} topicId - ID của chủ đề.
     * @returns {Promise<Array>}
     */
    getByTopicId: async (topicId) => {
        try {
            const response = await httpAxios.get(`post/getByTopic.php?topic_id=${topicId}`);
            return response.posts || [];
        } catch (error) {
            console.error(`Lỗi khi tải bài viết cho chủ đề ID ${topicId}:`, error);
            return [];
        }
    },

    /**
     * Lấy danh sách bài viết mới nhất.
     * @param {number} limit - Số lượng bài viết muốn lấy.
     * @returns {Promise<Array>}
     */
    getNew: async (limit = 4) => {
        try {
            const result = await httpAxios.get(`post/getNew.php?limit=${limit}`);
            return result.posts || [];
        } catch (error) {
            console.error("Lỗi khi tải bài viết mới:", error);
            return [];
        }
    },

    /**
     * Tạo mới một bài viết.
     * @param {FormData} data - Dữ liệu bài viết.
     * @returns {Promise<object>}
     */
    create: async (data) => {
        try {
            const result = await httpAxios.post('post/create.php', data);
            return result;
        } catch (error) {
            console.error("Lỗi khi tạo mới bài viết:", error);
            return { success: false, message: "Lỗi hệ thống khi tạo mới." };
        }
    },

    /**
     * Cập nhật một bài viết.
     * @param {FormData} data - Dữ liệu bài viết, phải chứa 'id'.
     * @returns {Promise<object>}
     */
    update: async (data) => {
        try {
            const id = data.get('id');
            if (!id) {
                throw new Error("Post ID is missing in FormData for update.");
            }
            const result = await httpAxios.post(`post/update.php?id=${id}`, data);
            return result;
        } catch (error) {
            console.error("Lỗi khi cập nhật bài viết:", error);
            return { success: false, message: "Lỗi hệ thống khi cập nhật." };
        }
    },

    /**
     * Xóa một bài viết bằng ID.
     * @param {number} id - ID của bài viết cần xóa.
     * @returns {Promise<object>}
     */
    delete: async (id) => {
        try {
            const result = await httpAxios.delete(`post/delete.php?id=${id}`);
            return result;
        } catch (error) {
            console.error(`Lỗi khi xóa bài viết ID ${id}:`, error);
            return { success: false, message: "Lỗi hệ thống khi xóa." };
        }
    },
};

export default PostServices;
