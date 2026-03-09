// src/pages/backend/contact/Edit.jsx
import React, { useEffect, useState } from "react";
import { NavLink, useNavigate, useParams } from "react-router-dom";
import ContactServices from "../../../services/ContactServices";
import { FaSave, FaUser, FaEnvelope, FaPhone, FaFileAlt, FaInfoCircle, FaArrowLeft, FaIdBadge } from "react-icons/fa";

const Edit = () => {
    const navigate = useNavigate();
    const { id } = useParams();

    const [name, setName] = useState("");
    const [email, setEmail] = useState("");
    const [phone, setPhone] = useState("");
    const [title, setTitle] = useState("");
    const [content, setContent] = useState("");
    const [status, setStatus] = useState("1");
    const [loading, setLoading] = useState(false);

    useEffect(() => {
        (async () => {
            try {
                const data = await ContactServices.row(id);
                if (data) {
                    setName(data.name || "");
                    setEmail(data.email || "");
                    setPhone(data.phone || "");
                    setTitle(data.title || "");
                    setContent(data.content || "");
                    setStatus(data.status || "1");
                }
            } catch (error) {
                console.error("Error fetching contact:", error);
                alert("Không thể tải thông tin liên hệ!");
                navigate("/admin/contact");
            }
        })();
    }, [id, navigate]);

    // Hàm xử lý nhập số điện thoại với các ràng buộc
    const handlePhoneChange = (e) => {
        const value = e.target.value;
        const numericValue = value.replace(/[^0-9]/g, '').slice(0, 10);
        setPhone(numericValue);
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        if (phone && !/^0[0-9]{9}$/.test(phone)) {
            alert("Số điện thoại không hợp lệ. Phải là 10 số và bắt đầu bằng 0.");
            return;
        }

        setLoading(true);
        try {
            const contactData = new FormData();
            contactData.append("id", id);
            contactData.append("name", name);
            contactData.append("email", email);
            contactData.append("phone", phone);
            contactData.append("title", title);
            contactData.append("content", content);
            contactData.append("status", status);

            const result = await ContactServices.update(id, contactData);
            if (result && result.success === true) {
                alert("Cập nhật thành công!");
                navigate("/admin/contact");
            } else {
                alert("Cập nhật thất bại: " + (result?.message || "Lỗi không xác định"));
            }
        } catch (error) {
            console.error("Lỗi khi cập nhật:", error);
            alert("Cập nhật thất bại.");
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="container mx-auto p-6 bg-gray-50 min-h-screen">
            <div className="bg-white p-6 rounded-lg shadow-lg overflow-hidden">
                <div className="flex items-center justify-between mb-6 border-b pb-4">
                    <h1 className="text-2xl font-bold text-gray-800 flex items-center gap-3">
                        <FaEnvelope className="text-gray-500" /> Chỉnh sửa Liên hệ: #{id}
                    </h1>
                    <NavLink to="/admin/contact" className="px-4 py-2 bg-gray-200 text-gray-700 rounded-lg hover:bg-gray-300 transition-colors flex items-center gap-2 font-medium">
                        <FaArrowLeft /> Quay lại
                    </NavLink>
                </div>

                <form onSubmit={handleSubmit}>
                    <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                        {/* Main Content */}
                        <div className="lg:col-span-2 space-y-6">
                            <div className="bg-gray-50/50 rounded-xl p-6 border border-gray-200">
                                <h3 className="text-lg font-semibold mb-6 text-gray-700 border-b pb-2 flex items-center"><FaIdBadge className="mr-3 text-gray-500" />Thông tin Liên hệ</h3>
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                    <div>
                                        <label className="block mb-2 font-medium text-gray-700">Họ tên *</label>
                                        <div className="relative">
                                            <span className="absolute inset-y-0 left-0 pl-3 flex items-center text-gray-400"><FaUser /></span>
                                            <input type="text" value={name} onChange={(e) => setName(e.target.value)} className="w-full border border-gray-300 rounded-lg pl-10 pr-4 py-2.5 focus:ring-2 focus:ring-blue-500 outline-none transition-all" required />
                                        </div>
                                    </div>
                                    <div>
                                        <label className="block mb-2 font-medium text-gray-700">Email *</label>
                                        <div className="relative">
                                            <span className="absolute inset-y-0 left-0 pl-3 flex items-center text-gray-400"><FaEnvelope /></span>
                                            <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} className="w-full border border-gray-300 rounded-lg pl-10 pr-4 py-2.5 focus:ring-2 focus:ring-blue-500 outline-none transition-all" required />
                                        </div>
                                    </div>
                                    <div>
                                        <label className="block mb-2 font-medium text-gray-700">Điện thoại</label>
                                        <div className="relative">
                                            <span className="absolute inset-y-0 left-0 pl-3 flex items-center text-gray-400"><FaPhone /></span>
                                            <input type="tel" value={phone} onChange={handlePhoneChange} className="w-full border border-gray-300 rounded-lg pl-10 pr-4 py-2.5 focus:ring-2 focus:ring-blue-500 outline-none transition-all" maxLength="10" placeholder="0xxxxxxxxx" />
                                        </div>
                                    </div>
                                    <div className="md:col-span-2">
                                        <label className="block mb-2 font-medium text-gray-700">Tiêu đề *</label>
                                        <input type="text" value={title} onChange={(e) => setTitle(e.target.value)} className="w-full border border-gray-300 rounded-lg px-4 py-2.5 focus:ring-2 focus:ring-blue-500 outline-none transition-all" required />
                                    </div>
                                </div>
                                <div className="mt-6">
                                    <label className="block mb-2 font-medium text-gray-700">Nội dung</label>
                                    <textarea value={content} onChange={(e) => setContent(e.target.value)} className="w-full border border-gray-300 rounded-lg px-4 py-2.5 focus:ring-2 focus:ring-blue-500 outline-none transition-all" rows="6"></textarea>
                                </div>
                            </div>
                        </div>

                        {/* Sidebar */}
                        <div className="space-y-6">
                            <div className="bg-gray-50/50 rounded-xl p-6 border border-gray-200">
                                <h3 className="text-lg font-semibold mb-4 text-gray-700 border-b pb-2 flex items-center"><FaInfoCircle className="mr-3 text-gray-500" />Trạng thái</h3>
                                <label className="block mb-2 font-medium text-gray-700">Trạng thái liên hệ</label>
                                <select value={status} onChange={(e) => setStatus(e.target.value)} className="w-full border border-gray-300 rounded-lg px-4 py-2.5 focus:ring-2 focus:ring-blue-500 outline-none bg-white">
                                    <option value="1">Chưa trả lời</option>
                                    <option value="2">Đã trả lời</option>
                                    <option value="0">Lưu trữ</option>
                                </select>
                            </div>
                        </div>
                    </div>

                    <div className="mt-8 flex justify-end border-t pt-6 gap-3">
                        <button type="submit" disabled={loading} className="px-8 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors font-medium shadow-md shadow-blue-500/30 flex items-center gap-2 disabled:bg-blue-400 disabled:cursor-not-allowed">
                            {loading ? 'Đang xử lý...' : <><FaSave className="text-lg" /> Lưu thay đổi</>}
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
};

export default Edit;
