import { API_URL } from "./config";
import httpAxios from "./httpAxios";

const BannerServices = {
    list: async () => {
        const result = await httpAxios.get(API_URL + 'banner/read.php');
        return result.banners;
    },
    row: async (id) => {
        const result = await httpAxios.get(`${API_URL}banner/read_one.php?id=${id}`);
        return result.banner;
    },
    create: async (data) => {
        const result = await httpAxios.post(API_URL + 'banner/create.php', data);
        return result;
    },
    update: async (data) => {
        const result = await httpAxios.post(API_URL + 'banner/update.php', data);
        return result;
    },
    delete: async (id) => {
        const result = await httpAxios.post(API_URL + 'banner/delete.php', { id });
        return result;
    }
};

export default BannerServices;