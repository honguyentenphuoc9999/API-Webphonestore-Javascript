// src/pages/backend/post/Add.jsx
import React, { useEffect, useState } from "react";
import { NavLink, useNavigate } from "react-router-dom";
import PostServices from "../../../services/PostServices";
import TopicServices from "../../../services/TopicServices";
import { FaNewspaper, FaTag, FaImage, FaFileAlt, FaSave } from "react-icons/fa";

function Add() {
    const navigate = useNavigate();
    const [topics, setTopics] = useState([]);
    
    // Post form fields
    const [topic_id, setTopicId] = useState("");
    const [title, setTitle] = useState("");
    const [slug, setSlug] = useState("");
    const [content, setContent] = useState("");
    const [description, setDescription] = useState("");
    const [type, setType] = useState("post");
    const [status, setStatus] = useState("1");
    const [submitting, setSubmitting] = useState(false);

    // State cho xem trước ảnh
    const [thumbnailPreview, setThumbnailPreview] = useState(null);
    const [thumbnailFile, setThumbnailFile] = useState(null);

    useEffect(() => {
        (async () => {
            try {
                const topicData = await TopicServices.list();
                setTopics(topicData || []);
            } catch (error) {
                console.error("Error fetching topics:", error);
            }
        })();
    }, []);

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
            const post = new FormData();
            post.append("topic_id", topic_id);
            post.append("title", title);
            post.append("slug", slug);
            post.append("content", content);
            post.append("description", description);
            post.append("type", type);
            post.append("status", status);
            
            if (thumbnailFile) {
                post.append("thumbnail", thumbnailFile);
            }
            
            const result = await PostServices.create(post);
            
            if (result && result.success === true) {
                alert(result.message || "Thêm bài viết thành công!");
                navigate("/admin/post");
            } else {
                alert("Thêm bài viết thất bại: " + (result?.message || "Lỗi không xác định"));
            }
        } catch (error) {
            console.error("Lỗi khi thêm bài viết:", error);
            alert("Thêm bài viết thất bại.");
        } finally {
            setSubmitting(false);
        }
    };

    return (
        <div className="container mx-auto p-6 bg-gray-50">
            <div className="bg-white rounded-lg shadow-lg overflow-hidden">
                <div className="bg-gradient-to-r from-green-600 to-green-700 text-white p-6">
                    <div className="flex items-center justify-between">
                        <div className="flex items-center gap-4"><FaNewspaper className="w-8 h-8" /><div><h1 className="text-2xl font-bold">Thêm mới Bài viết</h1><p className="text-green-100">Tạo bài viết mới cho website</p></div></div>
                        <NavLink to="/admin/post" className="bg-white text-green-600 hover:bg-green-50 font-semibold py-2 px-4 rounded-lg transition-colors">Quay lại</NavLink>
                    </div>
                </div>

                <form onSubmit={handleSubmit} className="p-6">
                    <div className="grid grid-cols-1 xl:grid-cols-3 gap-8">
                        <div className="xl:col-span-2 space-y-6">
                            <div className="bg-gray-50 rounded-lg p-6 border">
                                <h3 className="text-lg font-semibold mb-6 flex items-center text-gray-800"><FaFileAlt className="mr-3 text-blue-600" />Thông tin cơ bản</h3>
                                <div className="space-y-4">
                                    <div>
                                        <label className="block mb-2 font-medium text-gray-700">Tiêu đề bài viết *</label>
                                        <input type="text" name="title" value={title} onChange={handleTitleChange} className="w-full border rounded-lg px-4 py-3" placeholder="Nhập tiêu đề" required />
                                    </div>
                                    <div>
                                        <label className="block mb-2 font-medium text-gray-700">Mô tả ngắn</label>
                                        <textarea name="description" value={description} onChange={(e) => setDescription(e.target.value)} className="w-full border rounded-lg px-4 py-3" rows="3" placeholder="Mô tả ngắn gọn về bài viết" />
                                    </div>
                                </div>
                            </div>
                            <div className="bg-gray-50 rounded-lg p-6 border">
                                <h3 className="text-lg font-semibold mb-4 flex items-center text-gray-800"><FaNewspaper className="mr-3 text-green-600" />Nội dung bài viết *</h3>
                                <textarea name="content" value={content} onChange={(e) => setContent(e.target.value)} className="w-full border rounded-lg px-4 py-3" rows="15" placeholder="Nhập nội dung bài viết..." required/>
                            </div>
                        </div>
                        <div className="space-y-6">
                            <div className="bg-gray-50 rounded-lg p-6 border">
                                <h3 className="text-lg font-semibold mb-4 flex items-center text-gray-800"><FaSave className="mr-3 text-purple-600" />Cài đặt</h3>
                                <div className="space-y-4">
                                    <div>
                                        <label className="block mb-2 font-medium text-gray-700">Trạng thái</label>
                                        <select name="status" value={status} onChange={(e) => setStatus(e.target.value)} className="w-full border rounded-lg px-4 py-3"><option value="1">Xuất bản</option><option value="0">Lưu nháp</option></select>
                                    </div>
                                    <div>
                                        <label className="block mb-2 font-medium text-gray-700">Loại bài viết</label>
                                        <select name="type" value={type} onChange={(e) => setType(e.target.value)} className="w-full border rounded-lg px-4 py-3"><option value="post">Bài viết</option><option value="page">Trang</option></select>
                                    </div>
                                </div>
                            </div>
                            <div className="bg-gray-50 rounded-lg p-6 border">
                                <h3 className="text-lg font-semibold mb-4 flex items-center text-gray-800"><FaTag className="mr-3 text-orange-600" />Chủ đề *</h3>
                                <select name="topic_id" value={topic_id} onChange={(e) => setTopicId(e.target.value)} className="w-full border rounded-lg px-4 py-3" required>
                                    <option value="">Chọn chủ đề</option>
                                    {topics.map((topic) => (<option key={topic.id} value={topic.id}>{topic.name}</option>))}
                                </select>
                            </div>
                            <div className="bg-gray-50 rounded-lg p-6 border">
                                <h3 className="text-lg font-semibold mb-4 flex items-center text-gray-800"><FaImage className="mr-3 text-red-600" />Hình đại diện</h3>
                                <div className="flex flex-col items-center">
                                    {thumbnailPreview ? (
                                        <img src={thumbnailPreview} alt="Thumbnail Preview" className="w-full h-auto object-cover rounded-lg mb-4" />
                                    ) : (
                                        <div className="w-full h-32 bg-gray-200 rounded-lg flex items-center justify-center mb-4"><FaImage className="text-gray-400 text-4xl" /></div>
                                    )}
                                    <input type="file" name="thumbnail" id="thumbnail" accept="image/*" onChange={handleThumbnailChange} className="w-full text-sm text-gray-500 file:mr-4 file:py-2 file:px-4 file:rounded-full file:border-0 file:text-sm file:font-semibold file:bg-blue-50 file:text-blue-700 hover:file:bg-blue-100"/>
                                </div>
                            </div>
                            <button type="submit" className="w-full px-6 py-3 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors font-medium flex items-center justify-center" disabled={submitting}>
                                <FaSave className="mr-2" />
                                {submitting ? 'Đang lưu...' : 'Lưu bài viết'}
                            </button>
                        </div>
                    </div>
                </form>
            </div>
        </div>
    );
}

export default Add;
