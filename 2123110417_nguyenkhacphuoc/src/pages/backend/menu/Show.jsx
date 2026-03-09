// src/pages/backend/menu/Show.jsx
import React, { useEffect, useState } from "react";
import { NavLink, useParams } from "react-router-dom";
import MenuServices from "../../../services/MenuServices";
import { FaEdit, FaArrowLeft, FaBars, FaTag, FaCalendar, FaUser, FaInfoCircle, FaFileAlt, FaMapPin, FaLink, FaList, FaSortNumericDown, FaImage } from "react-icons/fa";
import { API_URL } from "../../../services/config";

function Show() {
    const { id } = useParams();
    const [menu, setMenu] = useState({});
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchMenu = async () => {
            try {
                const menuData = await MenuServices.row(id);
                setMenu(menuData);
                setLoading(false);
            } catch (error) {
                console.error("Error fetching menu:", error);
                setLoading(false);
            }
        };
        fetchMenu();
    }, [id]);

    const formatDate = (dateString) => new Date(dateString).toLocaleString('vi-VN');

    if (loading) return <div className="text-center p-8">Đang tải...</div>;

    return (
        <div className="container mx-auto p-6">
            <div className="bg-white rounded-lg shadow-lg overflow-hidden">
                <div className="bg-gradient-to-r from-blue-600 to-indigo-600 text-white p-8">
                     <div className="flex items-start justify-between">
                        <div className="flex items-start gap-6">
                            <NavLink to="/admin/menu" className="text-white hover:text-blue-200 mt-2"><FaArrowLeft size={24} /></NavLink>
                            <div>
                                <h1 className="text-3xl font-bold mb-2">{menu.name}</h1>
                                <p className="text-blue-100">ID: #{menu.id} • Vị trí: {menu.position}</p>
                            </div>
                        </div>
                         <NavLink to={`/admin/menu/edit/${menu.id}`} className="bg-white/20 text-white hover:bg-white/30 font-semibold py-3 px-6 rounded-lg flex items-center"><FaEdit className="mr-2" />Chỉnh sửa</NavLink>
                    </div>
                </div>

                <div className="p-8 grid grid-cols-1 md:grid-cols-3 gap-8">
                    <div className="md:col-span-2">
                        <div className="bg-gray-50 rounded-xl p-6 border">
                            <h3 className="text-xl font-bold mb-4 text-gray-800">Thông tin chi tiết</h3>
                             <table className="w-full">
                                <tbody>
                                    <tr className="border-b"><td className="py-3 font-semibold text-gray-600">ID</td><td className="py-3 text-gray-800">{menu.id}</td></tr>
                                    <tr className="border-b"><td className="py-3 font-semibold text-gray-600"><FaBars className="inline mr-2" />Tên Menu</td><td className="py-3 text-gray-800 font-bold">{menu.name}</td></tr>
                                    <tr className="border-b"><td className="py-3 font-semibold text-gray-600"><FaLink className="inline mr-2" />Đường dẫn</td><td className="py-3 text-gray-800"><code>{menu.link}</code></td></tr>
                                    <tr className="border-b"><td className="py-3 font-semibold text-gray-600"><FaMapPin className="inline mr-2" />Vị trí</td><td className="py-3 text-gray-800">{menu.position}</td></tr>
                                    <tr className="border-b"><td className="py-3 font-semibold text-gray-600"><FaFileAlt className="inline mr-2" />Mô tả</td><td className="py-3 text-gray-800">{menu.description || "Không có"}</td></tr>
                                    <tr className="border-b"><td className="py-3 font-semibold text-gray-600"><FaSortNumericDown className="inline mr-2" />Thứ tự</td><td className="py-3 text-gray-800">{menu.sort_order}</td></tr>
                                    <tr className="border-b"><td className="py-3 font-semibold text-gray-600"><FaList className="inline mr-2" />Menu Cha ID</td><td className="py-3 text-gray-800">{menu.parent_id}</td></tr>
                                    <tr className="border-b"><td className="py-3 font-semibold text-gray-600"><FaTag className="inline mr-2" />Loại</td><td className="py-3 text-gray-800">{menu.type}</td></tr>
                                    <tr className="border-b"><td className="py-3 font-semibold text-gray-600"><FaTag className="inline mr-2" />ID Bảng</td><td className="py-3 text-gray-800">{menu.table_id || "Không có"}</td></tr>
                                    <tr className="border-b"><td className="py-3 font-semibold text-gray-600"><FaInfoCircle className="inline mr-2" />Trạng thái</td><td className="py-3"><span className={`px-3 py-1 rounded-full text-sm font-medium ${menu.status === 1 ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'}`}>{menu.status === 1 ? 'Hoạt động' : 'Tạm dừng'}</span></td></tr>
                                </tbody>
                            </table>
                        </div>
                    </div>
                    <div className="space-y-6">
                        <div className="bg-gray-50 rounded-xl p-6 border">
                            <h3 className="text-xl font-bold mb-4 text-gray-800">Quản trị</h3>
                            <div className="space-y-3 text-sm">
                                <p><FaUser className="inline mr-2 text-gray-500" /><strong>Người tạo:</strong> Admin #{menu.created_by || 'N/A'}</p>
                                <p><FaCalendar className="inline mr-2 text-gray-500" /><strong>Ngày tạo:</strong> {formatDate(menu.created_at)}</p>
                                <p><FaUser className="inline mr-2 text-gray-500" /><strong>Người cập nhật:</strong> Admin #{menu.updated_by || 'N/A'}</p>
                                <p><FaCalendar className="inline mr-2 text-gray-500" /><strong>Ngày cập nhật:</strong> {formatDate(menu.updated_at)}</p>
                            </div>
                        </div>
                        {menu.image && (
                            <div className="bg-gray-50 rounded-xl p-6 border">
                                <h3 className="text-xl font-bold mb-4 text-gray-800"><FaImage className="inline mr-2"/>Hình ảnh</h3>
                                <img src={API_URL + "images/menu/" + menu.image} alt={menu.name} className="w-full h-auto rounded-lg object-cover" />
                            </div>
                        )}
                    </div>
                </div>
            </div>
        </div>
    );
}

export default Show;