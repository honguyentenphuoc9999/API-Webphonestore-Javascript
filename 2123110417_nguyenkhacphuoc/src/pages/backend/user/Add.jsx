// src/pages/backend/user/Add.jsx
import React, { useState } from "react";
import { NavLink, useNavigate } from "react-router-dom";
import UserServices from "../../../services/UserServices";
import { FaEye, FaEyeSlash, FaUser } from "react-icons/fa";

function Add() {
    const navigate = useNavigate();

    // State cho các trường của form
    const [name, setName] = useState("");
    const [email, setEmail] = useState("");
    const [phone, setPhone] = useState("");
    const [username, setUsername] = useState("");
    const [password, setPassword] = useState("");
    const [confirmPassword, setConfirmPassword] = useState("");
    const [roles, setRoles] = useState("customer");
    const [address, setAddress] = useState("");
    const [status, setStatus] = useState("1");
    const [submitting, setSubmitting] = useState(false);

    // State để quản lý việc hiện/ẩn mật khẩu
    const [showPassword, setShowPassword] = useState(false);
    const [showConfirmPassword, setShowConfirmPassword] = useState(false);

    // State cho xem trước ảnh
    const [avatarPreview, setAvatarPreview] = useState(null);
    const [avatarFile, setAvatarFile] = useState(null);

    // Hàm xử lý khi người dùng chọn file ảnh mới
    const handleAvatarChange = (e) => {
        const file = e.target.files[0];
        if (file) {
            setAvatarFile(file);
            setAvatarPreview(URL.createObjectURL(file));
        }
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        // --- VALIDATION PHÍA CLIENT ---
        if (password !== confirmPassword) {
            alert("Mật khẩu xác nhận không khớp!");
            return;
        }
        if (password.length < 6) {
            alert("Mật khẩu phải có ít nhất 6 ký tự.");
            return;
        }

        setSubmitting(true);
        try {
            const user = new FormData();
            user.append("name", name);
            user.append("email", email);
            user.append("phone", phone);
            user.append("username", username);
            user.append("password", password);
            user.append("roles", roles);
            user.append("address", address);
            user.append("status", status);

            if (avatarFile) {
                user.append("avatar", avatarFile);
            }

            const result = await UserServices.create(user);

            if (result && result.success === true) {
                alert(result.message || "Thêm người dùng thành công!");
                navigate("/admin/user");
            } else {
                alert(result?.message || "Thêm người dùng thất bại.");
            }
        } catch (error) {
            console.error("Lỗi khi thêm người dùng:", error);
            alert("Thêm người dùng thất bại.");
        } finally {
            setSubmitting(false);
        }
    };

    return (
        <div className="container mx-auto p-6 bg-gray-50">
            <div className="bg-white p-6 rounded-lg shadow-lg">
                <div className="flex items-center justify-between mb-6">
                    <h1 className="text-2xl font-bold text-gray-800">Thêm mới Người dùng</h1>
                    <NavLink to="/admin/user" className="px-4 py-2 bg-gray-200 rounded-lg hover:bg-gray-300 transition-colors">
                        Quay lại
                    </NavLink>
                </div>

                <form onSubmit={handleSubmit}>
                    <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                        {/* Cột thông tin cá nhân */}
                        <div className="lg:col-span-2 space-y-6">
                            <div className="mb-4">
                                <label className="block mb-2 font-medium">Họ và tên *</label>
                                <input type="text" name="name" value={name} onChange={(e) => setName(e.target.value)} className="w-full border rounded-lg px-3 py-2 focus:border-blue-500 focus:ring-1 focus:ring-blue-500" required />
                            </div>
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                <div className="mb-4">
                                    <label className="block mb-2 font-medium">Email *</label>
                                    <input type="email" name="email" value={email} onChange={(e) => setEmail(e.target.value)} className="w-full border rounded-lg px-3 py-2 focus:border-blue-500 focus:ring-1 focus:ring-blue-500" required />
                                </div>
                                <div className="mb-4">
                                    <label className="block mb-2 font-medium">Số điện thoại</label>
                                    <input type="tel" name="phone" value={phone} onChange={(e) => setPhone(e.target.value)} className="w-full border rounded-lg px-3 py-2 focus:border-blue-500 focus:ring-1 focus:ring-blue-500" />
                                </div>
                            </div>
                            <div className="mb-4">
                                <label className="block mb-2 font-medium">Địa chỉ</label>
                                <textarea name="address" value={address} onChange={(e) => setAddress(e.target.value)} className="w-full border rounded-lg px-3 py-2 focus:border-blue-500 focus:ring-1 focus:ring-blue-500" rows="3" />
                            </div>
                            <div className="mb-4">
                                <label className="block mb-2 font-medium">Avatar</label>
                                <div className="mt-2 flex items-center gap-x-3">
                                    {avatarPreview ? (
                                        <img src={avatarPreview} alt="Avatar Preview" className="h-24 w-24 object-cover rounded-full" />
                                    ) : (
                                        <div className="h-24 w-24 bg-gray-200 rounded-full flex items-center justify-center">
                                            <FaUser className="h-12 w-12 text-gray-400" />
                                        </div>
                                    )}
                                    <input type="file" name="avatar" id="avatar" accept="image/*" onChange={handleAvatarChange} className="w-full text-sm text-gray-500 file:mr-4 file:py-2 file:px-4 file:rounded-full file:border-0 file:text-sm file:font-semibold file:bg-blue-50 file:text-blue-700 hover:file:bg-blue-100" />
                                </div>
                            </div>
                        </div>

                        {/* Cột thông tin tài khoản */}
                        <div className="space-y-6 bg-gray-50 p-6 rounded-lg border">
                            <h3 className="text-lg font-semibold mb-4 border-b pb-3">Thông tin tài khoản</h3>
                            <div className="mb-4">
                                <label className="block mb-2 font-medium">Tên đăng nhập *</label>
                                <input type="text" name="username" value={username} onChange={(e) => setUsername(e.target.value)} className="w-full border rounded-lg px-3 py-2 focus:border-blue-500 focus:ring-1 focus:ring-blue-500" required />
                            </div>
                            <div className="mb-4">
                                <label className="block mb-2 font-medium">Mật khẩu *</label>
                                <div className="relative">
                                    <input type={showPassword ? "text" : "password"} name="password" value={password} onChange={(e) => setPassword(e.target.value)} className="w-full border rounded-lg px-3 py-2 pr-10 focus:border-blue-500 focus:ring-1 focus:ring-blue-500" required minLength="6" />
                                    <button type="button" onClick={() => setShowPassword(!showPassword)} className="absolute inset-y-0 right-0 px-3 flex items-center text-gray-500 hover:text-gray-700">
                                        {showPassword ? <FaEyeSlash /> : <FaEye />}
                                    </button>
                                </div>
                            </div>
                            <div className="mb-4">
                                <label className="block mb-2 font-medium">Xác nhận mật khẩu *</label>
                                <div className="relative">
                                    <input type={showConfirmPassword ? "text" : "password"} name="confirmPassword" value={confirmPassword} onChange={(e) => setConfirmPassword(e.target.value)} className="w-full border rounded-lg px-3 py-2 pr-10 focus:border-blue-500 focus:ring-1 focus:ring-blue-500" required minLength="6" />
                                    <button type="button" onClick={() => setShowConfirmPassword(!showConfirmPassword)} className="absolute inset-y-0 right-0 px-3 flex items-center text-gray-500 hover:text-gray-700">
                                        {showConfirmPassword ? <FaEyeSlash /> : <FaEye />}
                                    </button>
                                </div>
                            </div>
                            <div className="mb-4">
                                <label className="block mb-2 font-medium">Vai trò</label>
                                <select name="roles" value={roles} onChange={(e) => setRoles(e.target.value)} className="w-full border rounded-lg px-3 py-2 focus:border-blue-500 focus:ring-1 focus:ring-blue-500">
                                    <option value="customer">Khách hàng</option>
                                    <option value="user">Người dùng</option>
                                    <option value="admin">Quản trị viên</option>
                                </select>
                            </div>
                            <div className="mb-4">
                                <label className="block mb-2 font-medium">Trạng thái</label>
                                <select name="status" value={status} onChange={(e) => setStatus(e.target.value)} className="w-full border rounded-lg px-3 py-2 focus:border-blue-500 focus:ring-1 focus:ring-blue-500">
                                    <option value="1">Hoạt động</option>
                                    <option value="0">Khóa</option>
                                </select>
                            </div>
                        </div>
                    </div>
                    <div className="mt-8 flex justify-end">
                        <button type="submit" className="px-8 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 font-medium disabled:bg-blue-400" disabled={submitting}>
                            {submitting ? 'Đang xử lý...' : 'Tạo tài khoản'}
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
}

export default Add;
