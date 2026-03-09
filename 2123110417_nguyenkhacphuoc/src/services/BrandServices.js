// src/services/BrandServices.js
import { API_URL } from "./config";
import httpAxios from "./httpAxios";

const BrandServices = {
    list: async () => {
        const result = await httpAxios.get(API_URL + 'brand/read.php');
        // Đảm bảo trả về mảng, kể cả khi API không có dữ liệu
        return result.brands || []; 
    },
    row: async (id) => {
        const result = await httpAxios.get(`${API_URL}brand/read_one.php?id=${id}`);
        return result.brand;
    },
    create: async (data) => {
        // 'data' ở đây là một FormData object
        const result = await httpAxios.post(API_URL + 'brand/create.php', data);
        return result; // Trả về toàn bộ kết quả để kiểm tra success/message
    },
    update: async (data) => {
        // 'data' ở đây là một FormData object
        const result = await httpAxios.post(API_URL + 'brand/update.php', data);
        return result; // Trả về toàn bộ kết quả để kiểm tra success/message
    },
    delete: async (id) => {
        // Gửi id dưới dạng object để backend dễ dàng đọc qua file_get_contents('php://input')
        const result = await httpAxios.post(API_URL + 'brand/delete.php', { id });
        return result; // Trả về toàn bộ kết quả để kiểm tra success/message
    }
};

export default BrandServices;