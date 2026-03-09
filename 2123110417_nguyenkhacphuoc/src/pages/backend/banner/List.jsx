import { useEffect, useState } from "react";
import { NavLink } from "react-router-dom";
import BannerServices from "../../../services/BannerServices";
import { IMG_URL } from "../../../services/config";
import { MdDelete } from "react-icons/md";
import { FaEdit, FaPlus } from "react-icons/fa";

const List = () => {
    const [banners, setBanners] = useState([]);
    const [isLoad, setIsLoad] = useState(false);

    useEffect(() => {
        const fetchBanners = async () => {
            try {
                const data = await BannerServices.list();
                if (data && Array.isArray(data)) {
                    const sortedData = data.sort((a, b) => a.id - b.id);
                    setBanners(sortedData);
                } else {
                    setBanners([]);
                }
            } catch (error) {
                console.error("Error fetching banners:", error);
                setBanners([]);
            }
        };
        fetchBanners();
    }, [isLoad]);

    const handleDelete = async (id) => {
        if (window.confirm("Bạn có chắc chắn muốn xóa banner này?")) {
            try {
                const result = await BannerServices.delete(id);
                if (result && result.success !== false) {
                    setIsLoad(prevLoad => !prevLoad);
                    alert("Xóa banner thành công!");
                } else {
                    alert("Xóa banner thất bại: " + (result?.message || "Lỗi không xác định"));
                }
            } catch (error) {
                console.error("Lỗi khi xóa banner:", error);
                alert("Xóa banner thất bại: " + (error.response?.data?.message || "Lỗi không xác định"));
            }
        }
    };

    return (
        <div className="container mx-auto p-4">
            <div className="bg-white p-6 rounded-lg shadow-lg">
                <div className="flex justify-between items-center mb-6">
                    <h1 className="text-2xl font-bold text-gray-800">Danh sách Banner</h1>
                    <NavLink
                        to="/admin/banner/add"
                        className="bg-green-600 hover:bg-green-700 text-white font-semibold py-2 px-4 rounded-lg flex items-center"
                    >
                        <FaPlus className="mr-2" /> Thêm mới
                    </NavLink>
                </div>

                <div className="overflow-x-auto">
                    <table className="min-w-full bg-white">
                        <thead className="bg-gray-800 text-white">
                            <tr>
                                <th className="py-3 px-4 text-center">ID</th>
                                <th className="py-3 px-4 text-left ">Hình ảnh</th>
                                <th className="py-3 px-4 text-left">Tên Banner</th>
                                <th className="py-3 px-4 text-left">Mô tả Banner</th>
                                <th className="py-3 px-4 text-left">Trạng thái Banner</th>
                                <th className="py-3 px-4 text-left">Link</th>
                                <th className="py-3 px-4 text-center">Chức năng</th>
                            </tr>
                        </thead>
                        <tbody className="text-gray-700">
                            {banners.map((banner) => (
                                <tr key={banner.id} className="border-b hover:bg-gray-50">
                                    <td className="py-3 px-4 text-center">{banner.id}</td>
                                    <td className="py-3 px-4">
                                        {banner.image ? (
                                            <img
                                                src={`${IMG_URL}/banner/${banner.image}`} 
                                                alt={banner.name}
                                                className="w-32 h-auto object-cover rounded-md"
                                            />
                                        ) : (
                                            <div className="w-32 h-20 bg-gray-200 rounded-md flex items-center justify-center">
                                                <span className="text-gray-500 text-sm">Không có ảnh</span>
                                            </div>
                                        )}
                                    </td>
                                    <td className="py-3 px-4">{banner.name}</td>
                                    <td className="py-3 px-4">{banner.description}</td>
                                    <td className="py-3 px-4">
                                        {banner.status === 1 || banner.status === "1" ? "Hiển thị" : "Ẩn"}
                                    </td>
                                    <td className="py-3 px-4 text-left ">{banner.link}</td>
                                    <td className="py-3 px-4">
                                        <div className="flex justify-center items-center gap-4">
                                            <NavLink
                                                to={`/admin/banner/edit/${banner.id}`}
                                                className="text-blue-600 hover:text-blue-800">
                                                <FaEdit size={20} />
                                            </NavLink>
                                            <button
                                                type="button"
                                                onClick={() => handleDelete(banner.id)}
                                                className="text-red-600 hover:text-red-800"
                                            >
                                                <MdDelete size={22} />
                                            </button>
                                        </div>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    );
};
export default List;
