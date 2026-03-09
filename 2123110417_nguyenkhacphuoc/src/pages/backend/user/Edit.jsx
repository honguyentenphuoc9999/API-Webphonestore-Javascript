// src/pages/backend/user/Edit.jsx
import React, { useEffect, useState } from "react";
import { NavLink, useNavigate, useParams } from "react-router-dom";
import UserServices from "../../../services/UserServices";
import { IMG_URL } from "../../../services/config";
import { FaEye, FaEyeSlash, FaSave, FaUser, FaArrowLeft, FaIdBadge, FaLock, FaImage, FaCog } from "react-icons/fa";

function Edit() {
    const navigate = useNavigate();
    const { id } = useParams();

    // State cho các trường của form
    const [name, setName] = useState("");
    const [email, setEmail] = useState("");
    const [phone, setPhone] = useState("");
    const [username, setUsername] = useState("");
    const [roles, setRoles] = useState("customer");
    const [address, setAddress] = useState("");
    const [status, setStatus] = useState("1");
    const [currentAvatar, setCurrentAvatar] = useState("");
    const [submitting, setSubmitting] = useState(false);

    // State cho việc thay đổi mật khẩu
    const [oldPassword, setOldPassword] = useState("");
    const [newPassword, setNewPassword] = useState("");
    const [confirmPassword, setConfirmPassword] = useState("");
    const [showOldPassword, setShowOldPassword] = useState(false);
    const [showNewPassword, setShowNewPassword] = useState(false);
    const [showConfirmPassword, setShowConfirmPassword] = useState(false);

    // State cho xem trước ảnh
    const [avatarPreview, setAvatarPreview] = useState(null);
    const [avatarFile, setAvatarFile] = useState(null);

    useEffect(() => {
        (async () => {
            try {
                const userData = await UserServices.row(id);
                if (userData) {
                    setName(userData.name || "");
                    setEmail(userData.email || "");
                    setPhone(userData.phone || "");
                    setUsername(userData.username || "");
                    setRoles(userData.roles || "customer");
                    setAddress(userData.address || "");
                    // Sửa lỗi trạng thái: cẩn thận chuyển đổi thành String("0" hoặc "1")
                    setStatus(userData.status == 0 ? "0" : "1");
                    setCurrentAvatar(userData.avatar || "");
                }
            } catch (error) {
                console.error("Error fetching user:", error);
                alert("Không thể tải thông tin người dùng!");
                navigate("/admin/user");
            }
        })();
    }, [id, navigate]);

    // Hàm xử lý khi người dùng chọn file ảnh mới
    const handleAvatarChange = (e) => {
        const file = e.target.files[0];
        if (file) {
            setAvatarFile(file);
            setAvatarPreview(URL.createObjectURL(file));
        } else {
            setAvatarFile(null);
            setAvatarPreview(null);
        }
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        // --- VALIDATION PHÍA CLIENT ---
        if (newPassword) {
            if (!oldPassword) {
                alert("Vui lòng nhập mật khẩu cũ để thay đổi.");
                return;
            }
            if (newPassword.length < 6) {
                alert("Mật khẩu mới phải có ít nhất 6 ký tự.");
                return;
            }
            if (newPassword !== confirmPassword) {
                alert("Mật khẩu xác nhận không khớp!");
                return;
            }
        }

        setSubmitting(true);
        try {
            const user = new FormData();
            user.append("id", id);
            user.append("name", name);
            user.append("email", email);
            user.append("phone", phone);
            user.append("username", username);
            user.append("roles", roles);
            user.append("address", address);
            user.append("status", status);

            if (newPassword && oldPassword) {
                user.append("old_password", oldPassword);
                user.append("password", newPassword);
            }

            if (avatarFile) {
                user.append("avatar", avatarFile);
            }

            const result = await UserServices.update(user);

            if (result && result.success === true) {
                alert(result.message || "Cập nhật người dùng thành công!");
                navigate("/admin/user");
            } else {
                alert(result?.message || "Cập nhật cấu hình thất bại.");
            }
        } catch (error) {
            console.error("Lỗi khi cập nhật người dùng:", error);
            alert("Cập nhật người dùng thất bại.");
        } finally {
            setSubmitting(false);
        }
    };

    return (
        <div className="container mx-auto p-6 bg-gray-50 min-h-screen">
            <div className="bg-white p-6 rounded-lg shadow-lg">
                <div className="flex items-center justify-between mb-6 border-b pb-4">
                    <h1 className="text-2xl font-bold text-gray-800 flex items-center gap-3">
                        <FaUser className="text-gray-500" /> Chỉnh sửa Người dùng: {name}
                    </h1>
                    <NavLink to="/admin/user" className="px-4 py-2 bg-gray-200 text-gray-700 rounded-lg hover:bg-gray-300 transition-colors flex items-center gap-2 font-medium">
                        <FaArrowLeft /> Quay lại
                    </NavLink>
                </div>

                <form onSubmit={handleSubmit}>
                    <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                        {/* Cột thông tin cá nhân và tài khoản */}
                        <div className="lg:col-span-2 space-y-6">
                            {/* Thông tin cá nhân */}
                            <div className="p-6 border rounded-xl bg-gray-50/50">
                                <h3 className="text-lg font-semibold mb-4 text-gray-700 border-b pb-2 flex items-center gap-2"><FaIdBadge /> Thông tin cá nhân</h3>
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                    <div>
                                        <label className="block mb-2 font-medium text-gray-700">Họ và tên *</label>
                                        <input type="text" value={name} onChange={(e) => setName(e.target.value)} className="w-full border border-gray-300 rounded-lg px-4 py-2.5 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-all" required placeholder="Nguyễn Văn A" />
                                    </div>
                                    <div>
                                        <label className="block mb-2 font-medium text-gray-700">Tên đăng nhập *</label>
                                        <input type="text" value={username} onChange={(e) => setUsername(e.target.value)} className="w-full border border-gray-300 rounded-lg px-4 py-2.5 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-all" required placeholder="nguyenvana" />
                                    </div>
                                    <div>
                                        <label className="block mb-2 font-medium text-gray-700">Email *</label>
                                        <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} className="w-full border border-gray-300 rounded-lg px-4 py-2.5 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-all" required placeholder="email@example.com" />
                                    </div>
                                    <div>
                                        <label className="block mb-2 font-medium text-gray-700">Số điện thoại</label>
                                        <input type="tel" value={phone} onChange={(e) => setPhone(e.target.value)} className="w-full border border-gray-300 rounded-lg px-4 py-2.5 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-all" placeholder="0xxxxxxxxx" />
                                    </div>
                                </div>
                                <div className="mt-6">
                                    <label className="block mb-2 font-medium text-gray-700">Địa chỉ</label>
                                    <textarea value={address} onChange={(e) => setAddress(e.target.value)} className="w-full border border-gray-300 rounded-lg px-4 py-2.5 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-all" rows="3" placeholder="Nhập địa chỉ đầy đủ..." />
                                </div>
                            </div>

                            {/* Thay đổi mật khẩu */}
                            <div className="p-6 border rounded-xl bg-orange-50/50">
                                <h3 className="text-lg font-semibold mb-2 text-orange-800 border-b pb-2 flex items-center gap-2 border-orange-200"><FaLock /> Đổi mật khẩu</h3>
                                <p className="text-sm text-orange-700 mb-4 bg-orange-100 p-2 rounded">Để trống tất cả các ô nếu không muốn thay đổi mật khẩu.</p>
                                <div className="space-y-4">
                                    <div>
                                        <label className="block mb-2 font-medium text-orange-900">Mật khẩu cũ *</label>
                                        <div className="relative">
                                            <input type={showOldPassword ? "text" : "password"} value={oldPassword} onChange={(e) => setOldPassword(e.target.value)} className="w-full border border-orange-300 rounded-lg px-4 py-2.5 pr-10 focus:ring-2 focus:ring-orange-500 focus:border-orange-500 outline-none" placeholder="Nhập mật khẩu hiện tại" />
                                            <button type="button" onClick={() => setShowOldPassword(!showOldPassword)} className="absolute inset-y-0 right-0 px-3 flex items-center text-gray-500 hover:text-orange-600">{showOldPassword ? <FaEyeSlash /> : <FaEye />}</button>
                                        </div>
                                    </div>
                                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                        <div>
                                            <label className="block mb-2 font-medium text-orange-900">Mật khẩu mới *</label>
                                            <div className="relative">
                                                <input type={showNewPassword ? "text" : "password"} value={newPassword} onChange={(e) => setNewPassword(e.target.value)} className="w-full border border-orange-300 rounded-lg px-4 py-2.5 pr-10 focus:ring-2 focus:ring-orange-500 focus:border-orange-500 outline-none" minLength="6" placeholder="Ít nhất 6 ký tự" />
                                                <button type="button" onClick={() => setShowNewPassword(!showNewPassword)} className="absolute inset-y-0 right-0 px-3 flex items-center text-gray-500 hover:text-orange-600">{showNewPassword ? <FaEyeSlash /> : <FaEye />}</button>
                                            </div>
                                        </div>
                                        <div>
                                            <label className="block mb-2 font-medium text-orange-900">Xác nhận mật khẩu mới *</label>
                                            <div className="relative">
                                                <input type={showConfirmPassword ? "text" : "password"} value={confirmPassword} onChange={(e) => setConfirmPassword(e.target.value)} className="w-full border border-orange-300 rounded-lg px-4 py-2.5 pr-10 focus:ring-2 focus:ring-orange-500 focus:border-orange-500 outline-none" minLength="6" placeholder="Nhập lại mật khẩu mới" />
                                                <button type="button" onClick={() => setShowConfirmPassword(!showConfirmPassword)} className="absolute inset-y-0 right-0 px-3 flex items-center text-gray-500 hover:text-orange-600">{showConfirmPassword ? <FaEyeSlash /> : <FaEye />}</button>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* Cột Avatar, Vai trò và Trạng thái */}
                        <div className="space-y-6">
                            <div className="p-6 border rounded-xl bg-gray-50/50">
                                <h3 className="text-lg font-semibold mb-4 text-gray-700 border-b pb-2 flex items-center gap-2"><FaImage /> Ảnh đại diện</h3>
                                <div className="flex flex-col items-center">
                                    <div className="relative group mb-4 w-32 h-32 rounded-full overflow-hidden border-4 border-white shadow-lg bg-gray-200 flex items-center justify-center">
                                        {avatarPreview ? (
                                            <img src={avatarPreview} alt="Preview" className="w-full h-full object-cover" />
                                        ) : currentAvatar ? (
                                            <img src={`${IMG_URL}/user/${currentAvatar}`} alt="Current" className="w-full h-full object-cover" />
                                        ) : (
                                            <FaUser className="text-4xl text-gray-400" />
                                        )}
                                        <div className="absolute inset-0 bg-black bg-opacity-40 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                                            <span className="text-white text-xs font-medium">Thay đổi</span>
                                        </div>
                                        <input type="file" name="avatar" id="avatar" accept="image/*" onChange={handleAvatarChange} className="absolute inset-0 w-full h-full opacity-0 cursor-pointer" />
                                    </div>
                                    <p className="text-xs text-gray-500 text-center mb-1">Định dạng: JPG, PNG, WEBP.</p>
                                    <p className="text-xs text-gray-500 text-center">Tối đa 2MB.</p>
                                </div>
                            </div>

                            <div className="p-6 border rounded-xl bg-gray-50/50">
                                <h3 className="text-lg font-semibold mb-4 text-gray-700 border-b pb-2 flex items-center gap-2"><FaCog /> Phân quyền & Trạng thái</h3>
                                <div className="mb-4">
                                    <label className="block mb-2 font-medium text-gray-700">Vai trò</label>
                                    <select name="roles" value={roles} onChange={(e) => setRoles(e.target.value)} className="w-full border border-gray-300 rounded-lg px-4 py-2.5 focus:ring-2 focus:ring-blue-500 outline-none bg-white">
                                        <option value="customer">Khách hàng</option>
                                        <option value="user">Người dùng (Nhân viên)</option>
                                        <option value="admin">Quản trị viên (Admin)</option>
                                    </select>
                                </div>
                                <div>
                                    <label className="block mb-2 font-medium text-gray-700">Trạng thái</label>
                                    <select name="status" value={status} onChange={(e) => setStatus(e.target.value)} className="w-full border border-gray-300 rounded-lg px-4 py-2.5 focus:ring-2 focus:ring-blue-500 outline-none bg-white">
                                        <option value="1">Hoạt động</option>
                                        <option value="0">Khóa</option>
                                    </select>
                                </div>
                            </div>
                        </div>
                    </div>

                    <div className="mt-8 flex justify-end border-t pt-6">
                        <button type="submit" className="px-8 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 font-medium disabled:bg-blue-400 flex items-center gap-2 shadow-md shadow-blue-500/30 transition-colors" disabled={submitting}>
                            {submitting ? 'Đang lưu...' : <><FaSave className="text-lg" /> Lưu thay đổi</>}
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
}

export default Edit;
