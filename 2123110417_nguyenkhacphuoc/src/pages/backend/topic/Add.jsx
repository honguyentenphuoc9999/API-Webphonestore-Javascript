// src/pages/backend/topic/Add.jsx
import React, { useState } from "react";
import { NavLink, useNavigate } from "react-router-dom";
import TopicServices from "../../../services/TopicServices";
import { FaBookmark, FaTag, FaSortNumericDown, FaSave, FaFileAlt } from "react-icons/fa";

function Add() {
    const navigate = useNavigate();
    
    // Form fields
    const [name, setName] = useState("");
    const [slug, setSlug] = useState("");
    const [description, setDescription] = useState("");
    const [sort_order, setSortOrder] = useState("");
    const [status, setStatus] = useState("1");
    const [submitting, setSubmitting] = useState(false);

    const generateSlug = (text) => text.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/[đĐ]/g, "d").replace(/[^a-z0-9\s-]/g, "").replace(/\s+/g, "-").replace(/-+/g, "-").trim("-");

    const handleNameChange = (e) => {
        const newName = e.target.value;
        setName(newName);
        setSlug(generateSlug(newName));
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setSubmitting(true);
        try {
            const topic = new FormData();
            topic.append("name", name);
            topic.append("slug", slug);
            topic.append("description", description);
            topic.append("sort_order", sort_order || 0);
            topic.append("status", status);
            
            const result = await TopicServices.create(topic);
            
            if (result && result.success === true) {
                alert(result.message || "Thêm chủ đề thành công!");
                navigate("/admin/topic");
            } else {
                alert("Thêm chủ đề thất bại: " + (result?.message || "Lỗi không xác định"));
            }
        } catch (error) {
            console.error("Lỗi khi thêm chủ đề:", error);
            alert("Thêm chủ đề thất bại.");
        } finally {
            setSubmitting(false);
        }
    };

    return (
        <div className="container mx-auto p-6 bg-gray-50">
            <div className="bg-white rounded-lg shadow-lg overflow-hidden">
                <div className="bg-gradient-to-r from-purple-600 to-indigo-600 text-white p-6">
                    <div className="flex items-center justify-between">
                        <div className="flex items-center gap-4"><FaBookmark className="w-8 h-8" /><div><h1 className="text-2xl font-bold">Thêm mới Chủ đề</h1><p className="text-purple-100">Tạo chủ đề mới để phân loại bài viết</p></div></div>
                        <NavLink to="/admin/topic" className="bg-white text-purple-600 hover:bg-purple-50 font-semibold py-2 px-4 rounded-lg transition-colors">Quay lại</NavLink>
                    </div>
                </div>

                <form onSubmit={handleSubmit} className="p-6">
                    <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                        <div className="lg:col-span-2 space-y-6">
                            <div className="bg-gray-50 rounded-lg p-6 border">
                                <h3 className="text-lg font-semibold mb-6 flex items-center text-gray-800"><FaTag className="mr-3 text-purple-600" />Thông tin cơ bản</h3>
                                <div className="space-y-4">
                                    <div>
                                        <label className="flex items-center mb-2 font-medium text-gray-700"><FaBookmark className="mr-2 text-gray-500" />Tên chủ đề *</label>
                                        <input type="text" name="name" value={name} onChange={handleNameChange} className="w-full border rounded-lg px-4 py-3" placeholder="Nhập tên chủ đề" required />
                                    </div>
                                    <div>
                                        <label className="flex items-center mb-2 font-medium text-gray-700"><FaTag className="mr-2 text-gray-500" />Slug (URL thân thiện)</label>
                                        <input type="text" name="slug" value={slug} onChange={(e) => setSlug(e.target.value)} className="w-full border rounded-lg px-4 py-3" placeholder="chu-de-url" />
                                    </div>
                                </div>
                            </div>
                            <div className="bg-gray-50 rounded-lg p-6 border">
                                <h3 className="text-lg font-semibold mb-4 flex items-center text-gray-800"><FaFileAlt className="mr-3 text-blue-600" />Mô tả chủ đề</h3>
                                <textarea name="description" value={description} onChange={(e) => setDescription(e.target.value)} className="w-full border rounded-lg px-4 py-3" rows="6" placeholder="Mô tả chi tiết về chủ đề này..." />
                            </div>
                        </div>
                        <div className="space-y-6">
                            <div className="bg-gray-50 rounded-lg p-6 border">
                                <h3 className="text-lg font-semibold mb-4 flex items-center text-gray-800"><FaSave className="mr-3 text-green-600" />Cài đặt</h3>
                                <div className="space-y-4">
                                    <div>
                                        <label className="flex items-center mb-2 font-medium text-gray-700"><FaSortNumericDown className="mr-2 text-gray-500" />Thứ tự sắp xếp</label>
                                        <input type="number" name="sort_order" value={sort_order} onChange={(e) => setSortOrder(e.target.value)} className="w-full border rounded-lg px-4 py-3" placeholder="0" min="0" />
                                    </div>
                                    <div>
                                        <label className="block mb-2 font-medium text-gray-700">Trạng thái</label>
                                        <select name="status" value={status} onChange={(e) => setStatus(e.target.value)} className="w-full border rounded-lg px-4 py-3"><option value="1">Hoạt động</option><option value="0">Tạm dừng</option></select>
                                    </div>
                                </div>
                            </div>
                            <button type="submit" className="w-full px-6 py-3 bg-gradient-to-r from-purple-600 to-indigo-600 text-white rounded-lg hover:from-purple-700 hover:to-indigo-700 transition-all font-medium flex items-center justify-center shadow-md" disabled={submitting}>
                                <FaSave className="mr-2" />
                                {submitting ? 'Đang lưu...' : 'Lưu chủ đề'}
                            </button>
                        </div>
                    </div>
                </form>
            </div>
        </div>
    );
}

export default Add;
