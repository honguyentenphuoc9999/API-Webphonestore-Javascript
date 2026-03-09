// src/pages/backend/user/List.jsx
import React, { useEffect, useState } from "react";
import { NavLink } from "react-router-dom";
import UserServices from "../../../services/UserServices";
import { IMG_URL } from "../../../services/config";
import { MdDelete } from "react-icons/md";
import { FaEdit, FaPlus, FaEye, FaUserShield, FaUser, FaCrown } from "react-icons/fa";

const List = () => {
    const [users, setUsers] = useState([]);
    const [isLoad, setIsLoad] = useState(false);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    // Fetch users (không còn phân trang)
    useEffect(() => {
        const fetchUsers = async () => {
            setLoading(true);
            setError(null);
            try {
                // Gọi hàm list mới không có tham số
                const data = await UserServices.list();
                // API giờ trả về một mảng
                setUsers(data || []);
            } catch (error) {
                console.error("Error fetching users:", error);
                setError("Không thể tải danh sách người dùng.");
            } finally {
                setLoading(false);
            }
        };
        fetchUsers();
    }, [isLoad]); // Chỉ phụ thuộc vào isLoad

    // Handle delete user
    const handleDelete = async (id) => {
        if (window.confirm("Bạn có chắc chắn muốn xóa người dùng này?")) {
            try {
                const result = await UserServices.delete(id);
                alert(result.message || "Có lỗi xảy ra.");
                setIsLoad(prev => !prev);
            } catch (error) {
                console.error("Lỗi khi xóa người dùng:", error);
                alert("Xóa người dùng thất bại.");
            }
        }
    };

    // Format date
    const formatDate = (dateString) => {
        if (!dateString) return "N/A";
        return new Date(dateString).toLocaleString('vi-VN');
    };

    // Get role info
    const getRoleInfo = (role) => {
        const roleMap = {
            'admin': { text: "Quản trị viên", color: "bg-red-100 text-red-800", icon: <FaCrown className="w-3 h-3" /> },
            'user': { text: "Người dùng", color: "bg-green-100 text-green-800", icon: <FaUser className="w-3 h-3" /> },
            'customer': { text: "Khách hàng", color: "bg-gray-100 text-gray-800", icon: <FaUser className="w-3 h-3" /> }
        };
        return roleMap[role] || { text: role || "Không xác định", color: "bg-gray-100 text-gray-800", icon: <FaUser className="w-3 h-3" /> };
    };
    
    if (loading) return <div className="p-6 text-center text-xl">Đang tải...</div>;
    if (error) return <div className="p-6 text-center text-xl text-red-500">{error}</div>;

    return (
        <div className="container mx-auto p-4">
            <div className="bg-white p-6 rounded-lg shadow-lg">
                <div className="flex justify-between items-center mb-6">
                    <h1 className="text-2xl font-bold text-gray-800">Danh sách Người dùng</h1>
                    <NavLink to="/admin/user/add" className="bg-green-600 hover:bg-green-700 text-white font-semibold py-2 px-4 rounded-lg flex items-center">
                        <FaPlus className="mr-2" /> Thêm mới
                    </NavLink>
                </div>

                <div className="overflow-x-auto">
                    <table className="min-w-full bg-white">
                        <thead className="bg-gray-800 text-white">
                            <tr>
                                <th className="py-3 px-4 text-center">ID</th>
                                <th className="py-3 px-4 text-left">Avatar</th>
                                <th className="py-3 px-4 text-left">Thông tin</th>
                                <th className="py-3 px-4 text-left">Tài khoản</th>
                                <th className="py-3 px-4 text-center">Vai trò</th>
                                <th className="py-3 px-4 text-center">Ngày tạo</th>
                                <th className="py-3 px-4 text-center">Trạng thái</th>
                                <th className="py-3 px-4 text-center">Chức năng</th>
                            </tr>
                        </thead>
                        <tbody className="text-gray-700">
                            {users.length > 0 ? users.map((user) => {
                                const roleInfo = getRoleInfo(user.roles);
                                const isActive = user.status === 1 || user.status === "1";
                                return (
                                    <tr key={user.id} className="border-b hover:bg-gray-50">
                                        <td className="py-3 px-4 text-center font-medium">{user.id}</td>
                                        <td className="py-3 px-4">
                                            {user.avatar ? (
                                                <img src={`${IMG_URL}/user/${user.avatar}`} alt={user.name} className="w-12 h-12 object-cover rounded-full border-2 border-gray-200" />
                                            ) : (
                                                <div className="w-12 h-12 bg-gray-200 rounded-full flex items-center justify-center">
                                                    <FaUser className="w-5 h-5 text-gray-500" />
                                                </div>
                                            )}
                                        </td>
                                        <td className="py-3 px-4">
                                            <div>
                                                <p className="font-medium text-gray-900">{user.name}</p>
                                                <p className="text-sm text-gray-500">{user.email}</p>
                                            </div>
                                        </td>
                                        <td className="py-3 px-4">
                                            <div>
                                                <p className="font-medium text-gray-900">{user.username}</p>
                                                <p className="text-xs text-gray-500">Username</p>
                                            </div>
                                        </td>
                                        <td className="py-3 px-4 text-center">
                                            <span className={`inline-flex items-center gap-1 px-2 py-1 rounded-full text-xs font-medium ${roleInfo.color}`}>
                                                {roleInfo.icon}
                                                {roleInfo.text}
                                            </span>
                                        </td>
                                        <td className="py-3 px-4 text-center text-sm">{formatDate(user.created_at)}</td>
                                        <td className="py-3 px-4 text-center">
                                            <span className={`px-2 py-1 rounded-full text-xs font-medium ${isActive ? "bg-green-100 text-green-800" : "bg-red-100 text-red-800"}`}>
                                                {isActive ? "Hoạt động" : "Khóa"}
                                            </span>
                                        </td>
                                        <td className="py-3 px-4">
                                            <div className="flex justify-center items-center gap-2">
                                                <NavLink to={`/admin/user/show/${user.id}`} className="text-green-600 hover:text-green-800" title="Xem chi tiết"><FaEye size={18} /></NavLink>
                                                <NavLink to={`/admin/user/edit/${user.id}`} className="text-blue-600 hover:text-blue-800" title="Chỉnh sửa"><FaEdit size={18} /></NavLink>
                                                <button type="button" onClick={() => handleDelete(user.id)} className="text-red-600 hover:text-red-800" title="Xóa"><MdDelete size={20} /></button>
                                            </div>
                                        </td>
                                    </tr>
                                );
                            }) : (
                                <tr><td colSpan="9" className="text-center py-8 text-gray-500">Không có người dùng nào.</td></tr>
                            )}
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    );
};

export default List;
