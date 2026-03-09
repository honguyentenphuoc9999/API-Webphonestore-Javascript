// File: src/services/ProductServices.js

import httpAxios from "./httpAxios";

const ProductServices = {
    /**
     * Lấy danh sách sản phẩm có phân trang.
     * @param {number} page - Số trang cần lấy.
     * @param {number} limit - Số sản phẩm trên mỗi trang.
     * @returns {Promise<object>}
     */
    list: async (page = 1, limit = 12) => {
        try {
            const response = await httpAxios.get(`product/read.php?page=${page}&limit=${limit}`);
            return response || { products: [], pagination: { total: 0 } };
        } catch (error) {
            console.error("Lỗi khi tải danh sách sản phẩm:", error);
            return { products: [], pagination: { total: 0 } };
        }
    },

    /**
     * Lấy chi tiết một sản phẩm bằng ID.
     * @param {number} id - ID của sản phẩm.
     * @returns {Promise<object|null>}
     */
    row: async (id) => {
        try {
            const result = await httpAxios.get(`product/read_one.php?id=${id}`);
            return result.product || null;
        } catch (error) {
            console.error(`Lỗi khi tải chi tiết sản phẩm ID ${id}:`, error);
            return null;
        }
    },

    /**
     * Lấy chi tiết một sản phẩm và các sản phẩm liên quan theo slug.
     * @param {string} slug - Slug của sản phẩm.
     * @returns {Promise<object|null>}
     */
    getBySlug: async (slug) => {
        try {
            const response = await httpAxios.get(`product/getRow.php?slug=${slug}`);
            return response || null;
        } catch (error) {
            console.error(`Lỗi khi tải sản phẩm với slug ${slug}:`, error);
            return null;
        }
    },

    /**
     * Lấy danh sách sản phẩm theo slug của danh mục.
     * @param {string} slug - Slug của danh mục.
     * @returns {Promise<object>}
     */
    getProductsByCategorySlug: async (slug) => {
        try {
            const response = await httpAxios.get(`product/getByCategorySlug.php?slug=${slug}`);
            return response || { products: [], category: null };
        } catch (error) {
            console.error(`Lỗi khi tải sản phẩm cho danh mục slug ${slug}:`, error);
            return { products: [], category: null };
        }
    },
    
    /**
     * Lấy danh sách sản phẩm mới.
     * @param {number} limit - Số lượng sản phẩm muốn lấy.
     * @returns {Promise<Array>}
     */
    getNew: async (limit = 8) => {
        try {
            const result = await httpAxios.get(`product/getNew.php?limit=${limit}`);
            return result.products || [];
        } catch (error) {
            console.error("Lỗi khi lọc sản phẩm mới:", error);
            return [];
        }
    },

    /**
     * Lấy danh sách sản phẩm khuyến mãi.
     * @param {number} limit - Số lượng sản phẩm muốn lấy.
     * @returns {Promise<Array>}
     */
    getSale: async (limit = 4) => {
        try {
            const result = await httpAxios.get(`product/getSale.php?limit=${limit}`);
            return result.products || [];
        } catch (error) {
            console.error("Lỗi khi lọc sản phẩm khuyến mãi:", error);
            return [];
        }
    },

    /**
     * Tạo mới một sản phẩm.
     * @param {FormData} data - Dữ liệu sản phẩm.
     * @returns {Promise<object>}
     */
    create: async (data) => {
        try {
            const result = await httpAxios.post('product/create.php', data);
            return result;
        } catch (error) {
            console.error("Lỗi khi tạo mới sản phẩm:", error);
            return { success: false, message: "Lỗi hệ thống khi tạo mới." };
        }
    },

    /**
     * Cập nhật một sản phẩm.
     * @param {FormData} data - Dữ liệu sản phẩm, phải chứa 'id'.
     * @returns {Promise<object>}
     */
    update: async (data) => {
        try {
            const id = data.get('id');
            if (!id) {
                throw new Error("Product ID is missing in FormData for update.");
            }
            const result = await httpAxios.post(`product/update.php?id=${id}`, data);
            return result;
        } catch (error) {
            console.error("Lỗi khi cập nhật sản phẩm:", error);
            return { success: false, message: "Lỗi hệ thống khi cập nhật." };
        }
    },

    /**
     * Xóa một sản phẩm bằng ID.
     * @param {number} id - ID của sản phẩm cần xóa.
     * @returns {Promise<object>}
     */
    delete: async (id) => {
        try {
            const result = await httpAxios.delete(`product/delete.php?id=${id}`);
            return result;
        } catch (error) {
            console.error(`Lỗi khi xóa sản phẩm ID ${id}:`, error);
            return { success: false, message: "Lỗi hệ thống khi xóa." };
        }
    },

    /**
     * Lọc sản phẩm theo nhiều tiêu chí.
     * @param {object} params - Các tham số lọc { page, limit, category_slug, brand_ids }
     * @returns {Promise<object>}
     */
    filter: async (params) => {
        try {
            // Xóa các tham số rỗng hoặc không xác định một cách an toàn
            Object.keys(params).forEach(key => {
                const value = params[key];
                if (value === null || value === undefined || value === '') {
                    delete params[key];
                }
            });

            const query = new URLSearchParams(params).toString();
            const response = await httpAxios.get(`product/filter.php?${query}`);
            return response || { products: [], pagination: { total: 0 } };
        } catch (error) {
            console.error("Lỗi khi lọc sản phẩm:", error);
            return { products: [], pagination: { total: 0 } };
        }
    },
};

export default ProductServices;
