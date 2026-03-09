// src/pages/backend/category/List.jsx

import { useEffect, useState } from "react";
import { NavLink } from "react-router-dom";
import CategoryServices from "../../../services/CategoryServices";
import { IMG_URL } from "../../../services/config";
import { MdDelete } from "react-icons/md";
import { FaEdit, FaPlus } from "react-icons/fa";

const List = () => {
    const [categories, setCategories] = useState([]);
    const [isLoad, setIsLoad] = useState(false);
    
    // THÊM MỚI: State để quản lý trạng thái tải và lỗi
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    // Fetch categories
    useEffect(() => {
        const fetchCategories = async () => {
            setLoading(true); // Bắt đầu quá trình tải dữ liệu
            setError(null);   // Xóa các lỗi từ lần tải trước
            try {
                const data = await CategoryServices.list();
                setCategories(data);
            } catch (e) {
                console.error("Error fetching categories:", e);
                setError("Không thể tải được dữ liệu danh mục. Vui lòng thử lại.");
            } finally {
                setLoading(false); // Luôn kết thúc trạng thái tải, dù thành công hay thất bại
            }
        };
        fetchCategories();
    }, [isLoad]);

    // Handle delete category
    const handleDelete = async (id) => {
        if (window.confirm("Bạn có chắc chắn muốn xóa danh mục này?")) {
            const result = await CategoryServices.delete(id);
            if (result && result.success === true) {
                alert(result.message || "Xóa danh mục thành công!");
                setIsLoad(prevLoad => !prevLoad); // Tải lại danh sách
            } else {
                alert(result.message || "Xóa danh mục thất bại.");
            }
        }
    };

    // Function to get parent category name
    const getParentName = (parentId) => {
        if (!parentId || parentId === 0 || parentId === "0") return "Danh mục gốc";
        const parent = categories.find(cat => cat.id.toString() === parentId.toString());
        return parent ? parent.name : "Không xác định";
    };

    // THÊM MỚI: Hiển thị giao diện dựa trên trạng thái loading và error
    if (loading) {
        return (
            <div className="flex justify-center items-center h-64">
                <p className="text-xl text-gray-600">Đang tải dữ liệu...</p>
            </div>
        );
    }

    if (error) {
        return (
            <div className="flex flex-col justify-center items-center h-64">
                <p className="text-xl text-red-600 mb-4">{error}</p>
                <button 
                    onClick={() => setIsLoad(prev => !prev)}
                    className="bg-blue-600 hover:bg-blue-700 text-white font-semibold py-2 px-4 rounded-lg"
                >
                    Thử lại
                </button>
            </div>
        );
    }

    // Giao diện chính khi đã có dữ liệu
    return (
        <div className="container mx-auto p-4">
            <div className="bg-white p-6 rounded-lg shadow-lg">
                <div className="flex justify-between items-center mb-6">
                    <h1 className="text-2xl font-bold text-gray-800">Danh sách Danh mục</h1>
                    <NavLink
                        to="/admin/category/add"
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
                                <th className="py-3 px-4 text-left">Tên Danh mục</th>
                                <th className="py-3 px-4 text-left">Mô tả</th>
                                <th className="py-3 px-4 text-left">Danh mục cha</th>
                                <th className="py-3 px-4 text-center">Thứ tự</th>
                                <th className="py-3 px-4 text-center">Trạng thái</th>
                                <th className="py-3 px-4 text-center">Chức năng</th>
                            </tr>
                        </thead>
                        <tbody className="text-gray-700">
                            {categories.length > 0 ? (
                                categories.map((category) => (
                                    <tr key={category.id} className="border-b hover:bg-gray-50">
                                        <td className="py-3 px-4 text-center">{category.id}</td>
                                        <td className="py-3 px-4">
                                            {category.image ? (
                                                <img
                                                    src={`${IMG_URL}/category/${category.image}`}
                                                    alt={category.name}
                                                    className="w-16 h-16 object-cover rounded-md"
                                                />
                                            ) : (
                                                <div className="w-16 h-16 bg-gray-200 rounded-md flex items-center justify-center">
                                                    <span className="text-gray-500 text-xs">Không có ảnh</span>
                                                </div>
                                            )}
                                        </td>
                                        <td className="py-3 px-4 font-medium">{category.name}</td>
                                        <td className="py-3 px-4">
                                            {category.description
                                                ? category.description.substring(0, 50) + (category.description.length > 50 ? "..." : "")
                                                : "Không có mô tả"
                                            }
                                        </td>
                                        <td className="py-3 px-4">{getParentName(category.parent_id)}</td>
                                        <td className="py-3 px-4 text-center">{category.sort_order}</td>
                                        <td className="py-3 px-4 text-center">
                                            <span className={`px-2 py-1 rounded-full text-xs font-medium ${category.status === 1 || category.status === "1"
                                                ? "bg-green-100 text-green-800"
                                                : "bg-red-100 text-red-800"
                                                }`}>
                                                {category.status === 1 || category.status === "1" ? "Hiển thị" : "Ẩn"}
                                            </span>
                                        </td>
                                        <td className="py-3 px-4">
                                            <div className="flex justify-center items-center gap-4">
                                                <NavLink
                                                    to={`/admin/category/edit/${category.id}`}
                                                    className="text-blue-600 hover:text-blue-800"
                                                    title="Chỉnh sửa"
                                                >
                                                    <FaEdit size={20} />
                                                </NavLink>
                                                <button
                                                    type="button"
                                                    onClick={() => handleDelete(category.id)}
                                                    className="text-red-600 hover:text-red-800"
                                                    title="Xóa"
                                                >
                                                    <MdDelete size={22} />
                                                </button>
                                            </div>
                                        </td>
                                    </tr>
                                ))
                            ) : (
                                <tr>
                                    <td colSpan="8" className="py-6 px-4 text-center text-gray-500">
                                        Không có danh mục nào để hiển thị.
                                    </td>
                                </tr>
                            )}
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    );
};

export default List;