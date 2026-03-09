// src/pages/backend/user/Show.jsx
import React, { useEffect, useState } from "react";
import { NavLink, useParams } from "react-router-dom";
import UserServices from "../../../services/UserServices";
import { IMG_URL } from "../../../services/config";
import { FaEdit, FaArrowLeft, FaUser, FaEnvelope, FaPhone, FaMapMarkerAlt, FaClock, FaCheckCircle, FaLock, FaCrown, FaUserShield } from "react-icons/fa";

function Show() {
    const { id } = useParams();
    const [user, setUser] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchData = async () => {
            try {
                const userData = await UserServices.row(id);
                setUser(userData);
            } catch (error) {
                console.error("Error fetching user:", error);
            } finally {
                setLoading(false);
            }
        };
        fetchData();
    }, [id]);

    const formatDate = (dateString) => {
        if (!dateString) return "Chưa có";
        return new Date(dateString).toLocaleString('vi-VN');
    };

    const getRoleInfo = (role) => {
        const roleMap = {
            'admin': { text: "Quản trị viên", color: "bg-red-500 text-white", bgColor: "bg-red-50", textColor: "text-red-800", description: "Có toàn quyền quản trị hệ thống", icon: <FaCrown className="w-5 h-5" /> },
            'user': { text: "Người dùng", color: "bg-green-500 text-white", bgColor: "bg-green-50", textColor: "text-green-800", description: "Người dùng thông thường", icon: <FaUser className="w-5 h-5" /> },
            'customer': { text: "Khách hàng", color: "bg-gray-500 text-white", bgColor: "bg-gray-50", textColor: "text-gray-800", description: "Khách hàng mua sắm", icon: <FaUser className="w-5 h-5" /> }
        };
        return roleMap[role] || { text: role || "Không xác định", color: "bg-gray-500 text-white", bgColor: "bg-gray-50", textColor: "text-gray-800", description: "Vai trò không xác định", icon: <FaUser className="w-5 h-5" /> };
    };

    if (loading) return <div className="p-6 text-center text-xl">Đang tải...</div>;
    if (!user) return <div className="p-6 text-center text-xl text-red-500">Không tìm thấy người dùng.</div>;

    const roleInfo = getRoleInfo(user.roles);
    const isActive = user.status === 1 || user.status === "1";

    return (
        <div className="container mx-auto p-6">
            <div className="bg-white rounded-lg shadow-lg overflow-hidden">
                {/* Header */}
                <div className="bg-gradient-to-r from-blue-600 to-blue-700 text-white p-6">
                    <div className="flex items-center justify-between">
                        <div className="flex items-center gap-4">
                            <NavLink to="/admin/user" className="text-white hover:text-blue-200 transition-colors"><FaArrowLeft size={20} /></NavLink>
                            <div className="flex items-center gap-4">
                                {user.avatar ? (
                                    <img src={`${IMG_URL}/user/${user.avatar}`} alt={user.name} className="w-16 h-16 object-cover rounded-full border-4 border-white shadow-lg" />
                                ) : (
                                    <div className="w-16 h-16 bg-white/20 rounded-full flex items-center justify-center"><FaUser className="w-8 h-8 text-white" /></div>
                                )}
                                <div>
                                    <h1 className="text-2xl font-bold">{user.name}</h1>
                                    <p className="text-blue-100">ID: #{user.id} • Ngày tạo: {formatDate(user.created_at)}</p>
                                </div>
                            </div>
                        </div>
                        <NavLink to={`/admin/user/edit/${user.id}`} className="bg-white text-blue-600 hover:bg-blue-50 font-semibold py-2 px-4 rounded-lg flex items-center transition-colors">
                            <FaEdit className="mr-2" /> Chỉnh sửa
                        </NavLink>
                    </div>
                </div>

                {/* Status & Role Banner */}
                <div className="flex">
                    <div className={`flex-1 ${roleInfo.bgColor} border-b px-6 py-4`}>
                        <div className="flex items-center gap-3">
                            <div className={`${roleInfo.color} w-10 h-10 rounded-full flex items-center justify-center`}>{roleInfo.icon}</div>
                            <div>
                                <h3 className={`text-lg font-semibold ${roleInfo.textColor}`}>{roleInfo.text}</h3>
                                <p className={`text-sm ${roleInfo.textColor} opacity-80`}>{roleInfo.description}</p>
                            </div>
                        </div>
                    </div>
                    <div className={`flex-1 ${isActive ? 'bg-green-50 border-green-200' : 'bg-red-50 border-red-200'} border-b px-6 py-4`}>
                        <div className="flex items-center gap-3">
                            <div className={`${isActive ? 'bg-green-500' : 'bg-red-500'} text-white w-10 h-10 rounded-full flex items-center justify-center`}>
                                {isActive ? <FaCheckCircle className="w-5 h-5" /> : <FaLock className="w-5 h-5" />}
                            </div>
                            <div>
                                <h3 className={`text-lg font-semibold ${isActive ? 'text-green-800' : 'text-red-800'}`}>{isActive ? "Tài khoản hoạt động" : "Tài khoản bị khóa"}</h3>
                                <p className={`text-sm ${isActive ? 'text-green-700' : 'text-red-700'} opacity-80`}>{isActive ? "Có thể đăng nhập và sử dụng" : "Không thể đăng nhập"}</p>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Content */}
                <div className="p-6 grid grid-cols-1 lg:grid-cols-2 gap-8">
                    {/* Personal Information */}
                    <div className="bg-gray-50 rounded-lg p-6">
                        <h3 className="text-lg font-semibold mb-6 flex items-center text-gray-800"><FaUser className="mr-3 text-blue-600" />Thông tin cá nhân</h3>
                        <div className="space-y-6">
                            <div className="flex items-start gap-4"><div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center flex-shrink-0"><FaUser className="w-5 h-5 text-blue-600" /></div><div className="flex-1"><p className="text-sm font-medium text-gray-500 uppercase tracking-wide">Họ và tên</p><p className="text-lg font-semibold text-gray-900 mt-1">{user.name}</p></div></div>
                            <div className="flex items-start gap-4"><div className="w-10 h-10 bg-purple-100 rounded-lg flex items-center justify-center flex-shrink-0"><FaEnvelope className="w-5 h-5 text-purple-600" /></div><div className="flex-1"><p className="text-sm font-medium text-gray-500 uppercase tracking-wide">Email</p><p className="text-lg font-semibold text-gray-900 mt-1">{user.email}</p></div></div>
                            {user.phone && <div className="flex items-start gap-4"><div className="w-10 h-10 bg-orange-100 rounded-lg flex items-center justify-center flex-shrink-0"><FaPhone className="w-5 h-5 text-orange-600" /></div><div className="flex-1"><p className="text-sm font-medium text-gray-500 uppercase tracking-wide">Số điện thoại</p><p className="text-lg font-semibold text-gray-900 mt-1">{user.phone}</p></div></div>}
                            {user.address && <div className="flex items-start gap-4"><div className="w-10 h-10 bg-red-100 rounded-lg flex items-center justify-center flex-shrink-0"><FaMapMarkerAlt className="w-5 h-5 text-red-600" /></div><div className="flex-1"><p className="text-sm font-medium text-gray-500 uppercase tracking-wide">Địa chỉ</p><p className="text-lg font-semibold text-gray-900 mt-1 leading-relaxed">{user.address}</p></div></div>}
                        </div>
                    </div>
                    {/* Account Information */}
                    <div className="bg-gray-50 rounded-lg p-6">
                        <h3 className="text-lg font-semibold mb-6 flex items-center text-gray-800"><FaCheckCircle className="mr-3 text-green-600" />Thông tin tài khoản</h3>
                        <div className="space-y-6">
                            <div className="bg-white p-4 rounded-lg border"><p className="text-sm font-medium text-gray-500 uppercase tracking-wide mb-2">Tên đăng nhập</p><p className="text-2xl font-bold text-gray-900">{user.username}</p></div>
                            {(user.created_by || user.updated_by) && <div className="bg-blue-50 p-4 rounded-lg border border-blue-200"><h4 className="font-medium text-blue-800 mb-2">Thông tin quản trị</h4>{user.created_by && <p className="text-sm text-blue-700">Người tạo: Admin #{user.created_by}</p>}{user.updated_by && <p className="text-sm text-blue-700">Người cập nhật: Admin #{user.updated_by}</p>}</div>}
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}

export default Show;
