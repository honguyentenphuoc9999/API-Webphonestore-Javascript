import { useEffect, useState } from "react";
import { NavLink } from "react-router-dom";
import BrandServices from "../../../services/BrandServices";
import { IMG_URL } from "../../../services/config";
import { MdDelete } from "react-icons/md";
import { FaEdit, FaPlus } from "react-icons/fa";

const List = () => {
    const [brands, setBrands] = useState([]);
    const [isLoad, setIsLoad] = useState(false);

    useEffect(() => {
        const fetchBrands = async () => {
            try {
                const data = await BrandServices.list();
                setBrands(data || []);
            } catch (error) {
                console.error("Error fetching brands:", error);
            }
        };
        fetchBrands();
    }, [isLoad]);

    // ... (hàm handleDelete không thay đổi)
    const handleDelete = async (id) => {
        if (window.confirm("Bạn có chắc chắn muốn xóa thương hiệu này?")) {
            try {
                const result = await BrandServices.delete(id);
                if (result && result.success) {
                    setIsLoad(!isLoad);
                    alert("Xóa thương hiệu thành công!");
                } else {
                    alert("Xóa thương hiệu thất bại: " + (result?.message || "Lỗi không xác định"));
                }
            } catch (error) {
                console.error("Lỗi khi xóa thương hiệu:", error);
                alert("Xóa thương hiệu thất bại: " + (error.response?.data?.message || "Lỗi không xác định"));
            }
        }
    };

    /**
     * HÀM HELPER ĐỂ XỬ LÝ URL ẢNH
     * Kiểm tra xem imageName có phải là một URL đầy đủ hay không.
     */
    const getImageUrl = (imageName) => {
        if (!imageName) {
            return null; // Trả về null nếu không có tên ảnh
        }
        // Nếu imageName đã là một URL đầy đủ, trả về chính nó
        if (imageName.startsWith('http://') || imageName.startsWith('https://')) {
            return imageName;
        }
        // Nếu không, đó là tên file local, hãy xây dựng đường dẫn đầy đủ
        return `${IMG_URL}/brand/${imageName}`;
    };


    return (
        <div className="container mx-auto p-4">
            <div className="bg-white p-6 rounded-lg shadow-lg">
                <div className="flex justify-between items-center mb-6">
                    <h1 className="text-2xl font-bold text-gray-800">Danh sách Thương hiệu</h1>
                    <NavLink
                        to="/admin/brand/add"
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
                                <th className="py-3 px-4 text-left">Hình ảnh</th>
                                <th className="py-3 px-4 text-left">Tên thương hiệu</th>
                                <th className="py-3 px-4 text-left">Slug</th>
                                <th className="py-3 px-4 text-center">Trạng thái</th>
                                <th className="py-3 px-4 text-center">Chức năng</th>
                            </tr>
                        </thead>
                        <tbody className="text-gray-700">
                            {brands.map((brand) => {
                                // Gọi hàm helper để lấy URL chính xác
                                const imageUrl = getImageUrl(brand.image);

                                return (
                                    <tr key={brand.id} className="border-b hover:bg-gray-50">
                                        <td className="py-3 px-4 text-center">{brand.id}</td>
                                        <td className="py-3 px-4">
                                            {imageUrl ? (
                                                <img
                                                    // SỬ DỤNG BIẾN imageUrl ĐÃ ĐƯỢC XỬ LÝ
                                                    src={imageUrl}
                                                    alt={brand.name}
                                                    className="w-16 h-16 object-cover rounded-md"
                                                />
                                            ) : (
                                                <div className="w-16 h-16 bg-gray-200 rounded-md flex items-center justify-center">
                                                    <span className="text-gray-500 text-xs">No image</span>
                                                </div>
                                            )}
                                        </td>
                                        <td className="py-3 px-4 font-medium">{brand.name}</td>
                                        <td className="py-3 px-4 text-blue-600 font-mono text-sm">{brand.slug}</td>
                                        <td className="py-3 px-4 text-center">
                                            <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                                                parseInt(brand.status) === 1
                                                    ? "bg-green-100 text-green-800"
                                                    : "bg-red-100 text-red-800"
                                            }`}>
                                                {parseInt(brand.status) === 1 ? "Hiển thị" : "Ẩn"}
                                            </span>
                                        </td>
                                        <td className="py-3 px-4">
                                            <div className="flex justify-center items-center gap-2">
                                                <NavLink
                                                    to={`/admin/brand/edit/${brand.id}`}
                                                    className="text-blue-600 hover:text-blue-800 p-1"
                                                    title="Chỉnh sửa"
                                                >
                                                    <FaEdit size={16} />
                                                </NavLink>
                                                <button
                                                    type="button"
                                                    onClick={() => handleDelete(brand.id)}
                                                    className="text-red-600 hover:text-red-800 p-1"
                                                    title="Xóa"
                                                >
                                                    <MdDelete size={18} />
                                                </button>
                                            </div>
                                        </td>
                                    </tr>
                                )
                            })}
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    );
};

export default List;