// src/pages/backend/post/Edit.jsx
import React, { useEffect, useState } from "react";
import { NavLink, useNavigate, useParams } from "react-router-dom";
import PostServices from "../../../services/PostServices";
import TopicServices from "../../../services/TopicServices";
import { IMG_URL } from "../../../services/config";
import { FaSave, FaImage, FaTag, FaFileAlt, FaNewspaper, FaArrowLeft } from "react-icons/fa";

function Edit() {
    const navigate = useNavigate();
    const { id } = useParams();
    const [topics, setTopics] = useState([]);

    // Form fields
    const [topic_id, setTopicId] = useState("");
    const [title, setTitle] = useState("");
    const [slug, setSlug] = useState("");
    const [content, setContent] = useState("");
    const [description, setDescription] = useState("");
    const [type, setType] = useState("post");
    const [status, setStatus] = useState("1");
    const [submitting, setSubmitting] = useState(false);
    const [currentThumbnail, setCurrentThumbnail] = useState("");

    // State for image preview
    const [thumbnailPreview, setThumbnailPreview] = useState(null);
    const [thumbnailFile, setThumbnailFile] = useState(null);

    useEffect(() => {
        (async () => {
            try {
                const [topicData, postData] = await Promise.all([
                    TopicServices.list(),
                    PostServices.row(id)
                ]);
                setTopics(topicData || []);
                if (postData) {
                    setTopicId(postData.topic_id);
                    setTitle(postData.title);
                    setSlug(postData.slug);
                    setContent(postData.content);
                    setDescription(postData.description);
                    setType(postData.type);
                    setStatus(postData.status);
                    setCurrentThumbnail(postData.thumbnail);
                }
            } catch (error) {
                console.error("Error fetching data:", error);
                navigate("/admin/post");
            }
        })();
    }, [id, navigate]);

    const generateSlug = (text) => text.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/[đĐ]/g, "d").replace(/[^a-z0-9\s-]/g, "").replace(/\s+/g, "-").replace(/-+/g, "-").trim("-");

    const handleTitleChange = (e) => {
        const newTitle = e.target.value;
        setTitle(newTitle);
        setSlug(generateSlug(newTitle));
    };

    const handleThumbnailChange = (e) => {
        const file = e.target.files[0];
        if (file) {
            setThumbnailFile(file);
            setThumbnailPreview(URL.createObjectURL(file));
        }
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setSubmitting(true);
        try {
            const postData = new FormData();
            postData.append("id", id);
            postData.append("topic_id", topic_id);
            postData.append("title", title);
            postData.append("slug", slug);
            postData.append("content", content);
            postData.append("description", description);
            postData.append("type", type);
            postData.append("status", status);

            if (thumbnailFile) {
                postData.append("thumbnail", thumbnailFile);
            }

            const result = await PostServices.update(postData);

            if (result && result.success === true) {
                alert(result.message || "Cập nhật bài viết thành công!");
                navigate("/admin/post");
            } else {
                alert("Cập nhật bài viết thất bại: " + (result?.message || "Lỗi không xác định"));
            }
        } catch (error) {
            console.error("Lỗi khi cập nhật bài viết:", error);
            alert("Cập nhật bài viết thất bại.");
        } finally {
            setSubmitting(false);
        }
    };

    return (
        <div className="container mx-auto p-6 bg-gray-50 min-h-screen">
            <div className="bg-white p-6 rounded-lg shadow-lg overflow-hidden">
                <div className="flex items-center justify-between mb-6 border-b pb-4">
                    <h1 className="text-2xl font-bold text-gray-800 flex items-center gap-3">
                        <FaNewspaper className="text-gray-500" /> Chỉnh sửa Bài viết: {title}
                    </h1>
                    <NavLink to="/admin/post" className="px-4 py-2 bg-gray-200 text-gray-700 rounded-lg hover:bg-gray-300 transition-colors flex items-center gap-2 font-medium">
                        <FaArrowLeft /> Quay lại
                    </NavLink>
                </div>

                <form onSubmit={handleSubmit}>
                    <div className="grid grid-cols-1 xl:grid-cols-3 gap-8">
                        {/* Main Content */}
                        <div className="xl:col-span-2 space-y-6">
                            <div className="bg-gray-50/50 rounded-xl p-6 border border-gray-200">
                                <h3 className="text-lg font-semibold mb-6 flex items-center text-gray-700 border-b pb-2"><FaFileAlt className="mr-3 text-gray-500" />Thông tin cơ bản</h3>
                                <div className="space-y-4">
                                    <div>
                                        <label className="block mb-2 font-medium text-gray-700">Tiêu đề bài viết *</label>
                                        <input type="text" name="title" value={title} onChange={handleTitleChange} className="w-full border border-gray-300 rounded-lg px-4 py-2.5 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-all" required placeholder="Nhập tiêu đề..." />
                                    </div>
                                    <div>
                                        <label className="block mb-2 font-medium text-gray-700">Slug</label>
                                        <input type="text" name="slug" value={slug} onChange={(e) => setSlug(e.target.value)} className="w-full border border-gray-300 rounded-lg px-4 py-2.5 bg-gray-50 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-all" required />
                                    </div>
                                    <div>
                                        <label className="block mb-2 font-medium text-gray-700">Mô tả ngắn</label>
                                        <textarea name="description" value={description} onChange={(e) => setDescription(e.target.value)} className="w-full border border-gray-300 rounded-lg px-4 py-2.5 focus:ring-2 focus:ring-blue-500 outline-none transition-all" rows="3" placeholder="Mô tả tóm tắt nội dung bài viết..." />
                                    </div>
                                </div>
                            </div>
                            <div className="bg-gray-50/50 rounded-xl p-6 border border-gray-200">
                                <h3 className="text-lg font-semibold mb-4 flex items-center text-gray-700 border-b pb-2"><FaNewspaper className="mr-3 text-gray-500" />Nội dung bài viết *</h3>
                                <textarea name="content" value={content} onChange={(e) => setContent(e.target.value)} className="w-full border border-gray-300 rounded-lg px-4 py-3 focus:ring-2 focus:ring-blue-500 outline-none transition-all" rows="15" required placeholder="Nhập nội dung bài viết ở đây..." />
                            </div>
                        </div>

                        {/* Sidebar */}
                        <div className="space-y-6">
                            <div className="bg-gray-50/50 rounded-xl p-6 border border-gray-200">
                                <h3 className="text-lg font-semibold mb-4 flex items-center text-gray-700 border-b pb-2"><FaImage className="mr-3 text-gray-500" />Hình đại diện</h3>
                                <div className="flex flex-col items-center">
                                    <div className="w-full h-48 border-2 border-dashed border-gray-300 rounded-lg overflow-hidden flex items-center justify-center bg-gray-100 mb-4 relative group">
                                        {thumbnailPreview ? (
                                            <img src={thumbnailPreview} alt="Preview" className="w-full h-full object-contain" />
                                        ) : currentThumbnail ? (
                                            <img src={`${IMG_URL}/post/${currentThumbnail}`} alt="Current" className="w-full h-full object-contain" />
                                        ) : (
                                            <div className="text-gray-400 flex flex-col items-center">
                                                <FaImage className="text-4xl mb-2" />
                                                <span>Chưa có ảnh</span>
                                            </div>
                                        )}
                                        <div className="absolute inset-0 bg-black bg-opacity-40 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                                            <span className="text-white font-medium">Nhấn để thay đổi</span>
                                        </div>
                                        <input type="file" name="thumbnail" id="thumbnail" accept="image/*" onChange={handleThumbnailChange} className="absolute inset-0 w-full h-full opacity-0 cursor-pointer" />
                                    </div>
                                    <p className="text-xs text-gray-500 text-center">Định dạng hỗ trợ: JPG, PNG, WEBP.</p>
                                </div>
                            </div>

                            <div className="bg-gray-50/50 rounded-xl p-6 border border-gray-200">
                                <h3 className="text-lg font-semibold mb-4 flex items-center text-gray-700 border-b pb-2"><FaTag className="mr-3 text-gray-500" />Phân loại</h3>
                                <div className="space-y-4">
                                    <div>
                                        <label className="block mb-2 font-medium text-gray-700">Chủ đề *</label>
                                        <select name="topic_id" value={topic_id} onChange={(e) => setTopicId(e.target.value)} className="w-full border border-gray-300 rounded-lg px-4 py-2.5 focus:ring-2 focus:ring-blue-500 outline-none bg-white" required>
                                            <option value="">Chọn chủ đề</option>
                                            {topics.map((topic) => (<option key={topic.id} value={topic.id}>{topic.name}</option>))}
                                        </select>
                                    </div>
                                    <div>
                                        <label className="block mb-2 font-medium text-gray-700">Loại bài viết</label>
                                        <select name="type" value={type} onChange={(e) => setType(e.target.value)} className="w-full border border-gray-300 rounded-lg px-4 py-2.5 focus:ring-2 focus:ring-blue-500 outline-none bg-white">
                                            <option value="post">Bài viết</option>
                                            <option value="page">Trang đơn</option>
                                        </select>
                                    </div>
                                </div>
                            </div>

                            <div className="bg-gray-50/50 rounded-xl p-6 border border-gray-200">
                                <h3 className="text-lg font-semibold mb-4 flex items-center text-gray-700 border-b pb-2">Trạng thái</h3>
                                <div>
                                    <select name="status" value={status} onChange={(e) => setStatus(e.target.value)} className="w-full border border-gray-300 rounded-lg px-4 py-2.5 focus:ring-2 focus:ring-blue-500 outline-none bg-white">
                                        <option value="1">Xuất bản</option>
                                        <option value="0">Lưu nháp</option>
                                    </select>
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
