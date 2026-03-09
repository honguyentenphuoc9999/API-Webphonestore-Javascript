// src/pages/backend/topic/Edit.jsx
import React, { useEffect, useState } from "react";
import { NavLink, useNavigate, useParams } from "react-router-dom";
import TopicServices from "../../../services/TopicServices";
import { FaSave, FaArrowLeft, FaTag, FaFileAlt } from "react-icons/fa";

function Edit() {
    const navigate = useNavigate();
    const { id } = useParams();

    // Form fields
    const [name, setName] = useState("");
    const [slug, setSlug] = useState("");
    const [description, setDescription] = useState("");
    const [sort_order, setSortOrder] = useState("");
    const [status, setStatus] = useState("1");
    const [submitting, setSubmitting] = useState(false);

    useEffect(() => {
        (async () => {
            try {
                const topicData = await TopicServices.row(id);
                if (topicData) {
                    setName(topicData.name || "");
                    setSlug(topicData.slug || "");
                    setDescription(topicData.description || "");
                    setSortOrder(topicData.sort_order || "");
                    setStatus(topicData.status || "1");
                }
            } catch (error) {
                console.error("Error fetching topic:", error);
                alert("Không thể tải thông tin chủ đề!");
                navigate("/admin/topic");
            }
        })();
    }, [id, navigate]);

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
            topic.append("id", id);
            topic.append("name", name);
            topic.append("slug", slug);
            topic.append("description", description);
            topic.append("sort_order", sort_order || 0);
            topic.append("status", status);

            const result = await TopicServices.update(topic);

            if (result && result.success === true) {
                alert(result.message || "Cập nhật chủ đề thành công!");
                navigate("/admin/topic");
            } else {
                alert("Cập nhật chủ đề thất bại: " + (result?.message || "Lỗi không xác định"));
            }
        } catch (error) {
            console.error("Lỗi khi cập nhật chủ đề:", error);
            alert("Cập nhật chủ đề thất bại.");
        } finally {
            setSubmitting(false);
        }
    };

    return (
        <div className="container mx-auto p-6 bg-gray-50 min-h-screen">
            <div className="bg-white p-6 rounded-lg shadow-lg overflow-hidden">
                <div className="flex items-center justify-between mb-6 border-b pb-4">
                    <h1 className="text-2xl font-bold text-gray-800 flex items-center gap-3">
                        <FaTag className="text-gray-500" /> Chỉnh sửa Chủ đề: {name}
                    </h1>
                    <NavLink to="/admin/topic" className="px-4 py-2 bg-gray-200 text-gray-700 rounded-lg hover:bg-gray-300 transition-colors flex items-center gap-2 font-medium">
                        <FaArrowLeft /> Quay lại
                    </NavLink>
                </div>

                <form onSubmit={handleSubmit}>
                    <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                        <div className="lg:col-span-2 space-y-6">
                            <div className="bg-gray-50/50 rounded-xl p-6 border border-gray-200">
                                <h3 className="text-lg font-semibold mb-6 flex items-center text-gray-700 border-b pb-2"><FaTag className="mr-3 text-gray-500" />Thông tin chung</h3>
                                <div className="space-y-4">
                                    <div>
                                        <label className="block mb-2 font-medium text-gray-700">Tên chủ đề *</label>
                                        <input type="text" name="name" value={name} onChange={handleNameChange} className="w-full border border-gray-300 rounded-lg px-4 py-2.5 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-all" required placeholder="Nhập tên chủ đề..." />
                                    </div>
                                    <div>
                                        <label className="block mb-2 font-medium text-gray-700">Slug (URL thân thiện)</label>
                                        <input type="text" name="slug" value={slug} onChange={(e) => setSlug(e.target.value)} className="w-full border border-gray-300 rounded-lg px-4 py-2.5 bg-gray-50 focus:ring-2 focus:ring-blue-500 outline-none transition-all" required />
                                    </div>
                                </div>
                            </div>
                            <div className="bg-gray-50/50 rounded-xl p-6 border border-gray-200">
                                <h3 className="text-lg font-semibold mb-4 flex items-center text-gray-700 border-b pb-2"><FaFileAlt className="mr-3 text-gray-500" />Mô tả chủ đề</h3>
                                <textarea name="description" value={description} onChange={(e) => setDescription(e.target.value)} className="w-full border border-gray-300 rounded-lg px-4 py-3 focus:ring-2 focus:ring-blue-500 outline-none transition-all" rows="4" placeholder="Mô tả tóm tắt..." />
                            </div>
                        </div>
                        <div className="space-y-6">
                            <div className="bg-gray-50/50 rounded-xl p-6 border border-gray-200">
                                <h3 className="text-lg font-semibold mb-4 flex items-center text-gray-700 border-b pb-2">Cài đặt</h3>
                                <div className="space-y-4">
                                    <div>
                                        <label className="block mb-2 font-medium text-gray-700">Thứ tự sắp xếp</label>
                                        <input type="number" name="sort_order" value={sort_order} onChange={(e) => setSortOrder(e.target.value)} className="w-full border border-gray-300 rounded-lg px-4 py-2.5 focus:ring-2 focus:ring-blue-500 outline-none transition-all" min="0" />
                                    </div>
                                    <div>
                                        <label className="block mb-2 font-medium text-gray-700">Trạng thái</label>
                                        <select name="status" value={status} onChange={(e) => setStatus(e.target.value)} className="w-full border border-gray-300 rounded-lg px-4 py-2.5 focus:ring-2 focus:ring-blue-500 outline-none bg-white">
                                            <option value="1">Hiển thị</option>
                                            <option value="0">Ẩn</option>
                                        </select>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>

                    <div className="mt-8 flex justify-end border-t pt-6">
                        <button type="submit" disabled={submitting} className="px-8 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors font-medium shadow-md shadow-blue-500/30 flex items-center gap-2 disabled:bg-blue-400 disabled:cursor-not-allowed">
                            {submitting ? 'Đang xử lý...' : <><FaSave className="text-lg" /> Lưu thay đổi</>}
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
}

export default Edit;
