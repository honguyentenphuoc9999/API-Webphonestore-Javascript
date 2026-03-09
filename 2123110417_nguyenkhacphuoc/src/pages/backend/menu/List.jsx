// src/pages/backend/menu/List.jsx
import { useEffect, useState } from "react";
import { NavLink } from "react-router-dom";
import MenuServices from "../../../services/MenuServices";
import { MdDelete } from "react-icons/md";
import { FaEdit, FaPlus, FaEye, FaBars, FaLink, FaSortNumericDown } from "react-icons/fa";

const List = () => {
    const [menus, setMenus] = useState([]);
    const [isLoad, setIsLoad] = useState(false);

    // Fetch menus
    useEffect(() => {
        const fetchMenus = async () => {
            try {
                const data = await MenuServices.list();
                setMenus(data || []);
            } catch (error) {
                console.error("Error fetching menus:", error);
            }
        };
        fetchMenus();
    }, [isLoad]);

    // Handle delete menu
    const handleDelete = async (id) => {
        if (window.confirm("Bạn có chắc chắn muốn xóa menu này?")) {
            try {
                const result = await MenuServices.delete(id);
                if (result && result.success !== false) {
                    setIsLoad(!isLoad);
                    alert("Xóa menu thành công!");
                } else {
                    alert("Xóa menu thất bại: " + (result?.message || "Lỗi không xác định"));
                }
            } catch (error) {
                console.error("Lỗi khi xóa menu:", error);
                alert("Xóa menu thất bại: " + (error.response?.data?.message || "Lỗi không xác định"));
            }
        }
    };
    
    // Sort menus by sort_order
    const sortedMenus = [...menus].sort((a, b) => (a.sort_order || 0) - (b.sort_order || 0));

    return (
        <div className="container mx-auto p-4">
            <div className="bg-white p-6 rounded-lg shadow-lg">
                <div className="flex justify-between items-center mb-6">
                    <div className="flex items-center gap-3">
                        <FaBars className="text-2xl text-blue-600" />
                        <h1 className="text-2xl font-bold text-gray-800">Danh sách Menu</h1>
                    </div>
                    <NavLink
                        to="/admin/menu/add"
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
                                <th className="py-3 px-4 text-left">Tên Menu</th>
                                <th className="py-3 px-4 text-left">Đường dẫn</th>
                                <th className="py-3 px-4 text-left">Vị trí</th>
                                <th className="py-3 px-4 text-center">Thứ tự</th>
                                <th className="py-3 px-4 text-center">Trạng thái</th>
                                <th className="py-3 px-4 text-center">Chức năng</th>
                            </tr>
                        </thead>
                        <tbody className="text-gray-700">
                            {sortedMenus.map((menu) => (
                                <tr key={menu.id} className="border-b hover:bg-gray-50">
                                    <td className="py-3 px-4 text-center font-medium">{menu.id}</td>
                                    <td className="py-3 px-4">
                                        <div className="flex items-center gap-3">
                                            <div className="w-10 h-10 bg-blue-100 rounded-full flex items-center justify-center">
                                                <FaBars className="w-4 h-4 text-blue-600" />
                                            </div>
                                            <div>
                                                <p className="font-medium text-gray-900">{menu.name}</p>
                                                <p className="text-sm text-gray-500">ID: {menu.id}</p>
                                            </div>
                                        </div>
                                    </td>
                                    <td className="py-3 px-4">
                                        <div className="flex items-center gap-2">
                                            <FaLink className="w-3 h-3 text-gray-400" />
                                            <code className="text-sm bg-gray-100 px-2 py-1 rounded text-gray-700">
                                                {menu.link || "N/A"}
                                            </code>
                                        </div>
                                    </td>
                                    <td className="py-3 px-4">{menu.position}</td>
                                    <td className="py-3 px-4 text-center">{menu.sort_order || 0}</td>
                                    <td className="py-3 px-4 text-center">
                                        <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                                            menu.status === 1 || menu.status === "1" 
                                            ? "bg-green-100 text-green-800" 
                                            : "bg-red-100 text-red-800"
                                        }`}>
                                            {menu.status === 1 || menu.status === "1" ? "Hoạt động" : "Tạm dừng"}
                                        </span>
                                    </td>
                                    <td className="py-3 px-4">
                                        <div className="flex justify-center items-center gap-2">
                                            <NavLink to={`/admin/menu/show/${menu.id}`} className="text-green-600 hover:text-green-800" title="Xem chi tiết"><FaEye size={18} /></NavLink>
                                            <NavLink to={`/admin/menu/edit/${menu.id}`} className="text-blue-600 hover:text-blue-800" title="Chỉnh sửa"><FaEdit size={18} /></NavLink>
                                            <button type="button" onClick={() => handleDelete(menu.id)} className="text-red-600 hover:text-red-800" title="Xóa"><MdDelete size={20} /></button>
                                        </div>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
                 {menus.length === 0 && (
                    <div className="text-center py-8 text-gray-500">
                        <FaBars className="w-16 h-16 text-gray-300 mx-auto mb-4" />
                        <p className="text-lg">Không có menu nào</p>
                    </div>
                )}
            </div>
        </div>
    );
};

export default List;