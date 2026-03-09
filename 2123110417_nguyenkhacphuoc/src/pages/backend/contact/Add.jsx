// src/pages/backend/contact/Add.jsx
import React, { useState } from "react";
import { NavLink, useNavigate } from "react-router-dom";
import ContactServices from "../../../services/ContactServices";
import { FaSave, FaUser, FaEnvelope, FaPhone, FaFileAlt, FaInfoCircle, FaArrowLeft } from "react-icons/fa";

const Add = () => {
    const navigate = useNavigate();
    
    const [name, setName] = useState("");
    const [email, setEmail] = useState("");
    const [phone, setPhone] = useState("");
    const [title, setTitle] = useState("");
    const [content, setContent] = useState("");
    const [status, setStatus] = useState("1");
    const [loading, setLoading] = useState(false);

    // Hàm xử lý nhập số điện thoại với các ràng buộc
    const handlePhoneChange = (e) => {
        const value = e.target.value;
        // Chỉ cho phép nhập số, và giới hạn 10 ký tự
        const numericValue = value.replace(/[^0-9]/g, '').slice(0, 10);
        setPhone(numericValue);
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        // Kiểm tra định dạng SĐT nếu người dùng có nhập
        if (phone && !/^0[0-9]{9}$/.test(phone)) {
            alert("Số điện thoại không hợp lệ. Phải là 10 số và bắt đầu bằng 0.");
            return;
        }

        setLoading(true);
        try {
            const contactData = new FormData();
            contactData.append("name", name);
            contactData.append("email", email);
            contactData.append("phone", phone);
            contactData.append("title", title);
            contactData.append("content", content);
            contactData.append("status", status);
            
            const result = await ContactServices.create(contactData);
            
            if (result && result.success === true) {
                alert(result.message || "Thêm liên hệ thành công!");
                navigate("/admin/contact");
            } else {
                alert("Thêm thất bại: " + (result?.message || "Lỗi không xác định"));
            }
        } catch (error) {
            console.error("Lỗi khi thêm liên hệ:", error);
            alert("Thêm thất bại.");
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="container mx-auto p-4 lg:p-6">
            <div className="bg-white rounded-lg shadow-lg overflow-hidden">
                <div className="bg-gradient-to-r from-teal-600 to-cyan-600 text-white p-6">
                    <div className="flex items-center justify-between">
                        <div className="flex items-center gap-4">
                            <FaEnvelope className="w-8 h-8" />
                            <div>
                                <h1 className="text-2xl font-bold">Thêm liên hệ mới</h1>
                                <p className="text-teal-100">Tạo một bản ghi liên hệ thủ công</p>
                            </div>
                        </div>
                        <NavLink to="/admin/contact" className="bg-white text-teal-600 hover:bg-teal-50 font-semibold py-2 px-4 rounded-lg flex items-center shadow-md transition-colors">
                            <FaArrowLeft className="mr-2"/> Quay lại
                        </NavLink>
                    </div>
                </div>

                <form onSubmit={handleSubmit} className="p-6">
                    <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                        {/* Main Content */}
                        <div className="lg:col-span-2 space-y-6">
                           <div className="bg-gray-50 rounded-lg p-6 border border-gray-200">
                                <h3 className="text-lg font-semibold mb-6 text-gray-800 flex items-center"><FaInfoCircle className="mr-3 text-teal-500"/>Thông tin Liên hệ</h3>
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                    <div>
                                        <label className="flex items-center mb-2 font-medium text-gray-700"><FaUser className="mr-2 text-gray-400"/>Họ tên *</label>
                                        <input type="text" value={name} onChange={(e) => setName(e.target.value)} className="w-full border border-gray-300 rounded-lg p-3 focus:ring-1 focus:ring-teal-500 focus:border-teal-500" required />
                                    </div>
                                    <div>
                                        <label className="flex items-center mb-2 font-medium text-gray-700"><FaEnvelope className="mr-2 text-gray-400"/>Email *</label>
                                        <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} className="w-full border border-gray-300 rounded-lg p-3 focus:ring-1 focus:ring-teal-500 focus:border-teal-500" required />
                                    </div>
                                    <div>
                                        <label className="flex items-center mb-2 font-medium text-gray-700"><FaPhone className="mr-2 text-gray-400"/>Điện thoại</label>
                                        <input type="tel" value={phone} onChange={handlePhoneChange} className="w-full border border-gray-300 rounded-lg p-3 focus:ring-1 focus:ring-teal-500 focus:border-teal-500" maxLength="10" placeholder="0xxxxxxxxx" />
                                    </div>
                                    <div className="md:col-span-2">
                                        <label className="flex items-center mb-2 font-medium text-gray-700"><FaFileAlt className="mr-2 text-gray-400"/>Tiêu đề *</label>
                                        <input type="text" value={title} onChange={(e) => setTitle(e.target.value)} className="w-full border border-gray-300 rounded-lg p-3 focus:ring-1 focus:ring-teal-500 focus:border-teal-500" required />
                                    </div>
                                </div>
                                <div className="mt-6">
                                    <label className="flex items-center mb-2 font-medium text-gray-700"><FaFileAlt className="mr-2 text-gray-400"/>Nội dung *</label>
                                    <textarea value={content} onChange={(e) => setContent(e.target.value)} className="w-full border border-gray-300 rounded-lg p-3 focus:ring-1 focus:ring-teal-500 focus:border-teal-500" rows="6" placeholder="Nhập nội dung liên hệ..." required></textarea>
                                </div>
                            </div>
                        </div>

                        {/* Sidebar */}
                        <div className="space-y-6">
                            <div className="bg-gray-50 rounded-lg p-6 border border-gray-200">
                                <h3 className="text-lg font-semibold mb-4 text-gray-800 flex items-center"><FaInfoCircle className="mr-3 text-teal-500"/>Trạng thái</h3>
                                <label className="block mb-2 font-medium text-gray-700">Trạng thái liên hệ</label>
                                <select value={status} onChange={(e) => setStatus(e.target.value)} className="w-full border border-gray-300 rounded-lg p-3 focus:ring-1 focus:ring-teal-500 focus:border-teal-500">
                                    <option value="1">Chưa trả lời</option>
                                    <option value="2">Đã trả lời</option>
                                    <option value="0">Lưu trữ</option>
                                </select>
                            </div>
                            <div className="space-y-3">
                                <button type="submit" disabled={loading} className="w-full px-6 py-3 bg-gradient-to-r from-teal-600 to-cyan-600 text-white rounded-lg shadow-lg hover:shadow-xl transition-all font-semibold flex items-center justify-center disabled:opacity-50">
                                    <FaSave className="mr-2"/> {loading ? 'Đang lưu...' : 'Lưu Liên hệ'}
                                </button>
                            </div>
                        </div>
                    </div>
                </form>
            </div>
        </div>
    );
};

export default Add;
