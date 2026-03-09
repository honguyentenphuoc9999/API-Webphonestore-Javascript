// src/pages/backend/topic/Show.jsx
import React, { useEffect, useState } from "react";
import { NavLink, useParams } from "react-router-dom";
import TopicServices from "../../../services/TopicServices";
import PostServices from "../../../services/PostServices";
import { IMG_URL } from "../../../services/config";
import { FaEdit, FaArrowLeft, FaBookmark, FaTag, FaCalendar, FaUser, FaEye, FaFileAlt, FaCheckCircle, FaClock, FaHashtag, FaNewspaper, FaSortNumericDown } from "react-icons/fa";

function Show() {
    const { id } = useParams();
    const [topic, setTopic] = useState(null); // Khởi tạo là null để dễ kiểm tra lỗi
    const [relatedPosts, setRelatedPosts] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchData = async () => {
            setLoading(true);
            try {
                // SỬA LỖI: Dùng Promise.all và hàm getByTopicId để lấy đúng dữ liệu
                const [topicData, postsData] = await Promise.all([
                    TopicServices.row(id),
                    PostServices.getByTopicId(id) 
                ]);
                
                setTopic(topicData); // Gán dữ liệu chủ đề
                setRelatedPosts(postsData || []); // Gán các bài viết liên quan

            } catch (error) {
                console.error("Error fetching data:", error);
                setTopic(null); // Gán là null nếu có lỗi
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

    const formatDateShort = (dateString) => {
        if (!dateString) return "Chưa có";
        return new Date(dateString).toLocaleDateString('vi-VN');
    };

    if (loading) {
        return (
            <div className="container mx-auto p-6">
                <div className="flex justify-center items-center h-64">
                    <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-purple-600"></div>
                    <span className="ml-3 text-lg text-gray-600">Đang tải thông tin chủ đề...</span>
                </div>
            </div>
        );
    }
    
    if (!topic) {
        return (
             <div className="p-6 text-center text-xl text-red-500">
                Không tìm thấy chủ đề hoặc đã có lỗi xảy ra.
                <NavLink to="/admin/topic" className="block mt-4 text-blue-600 hover:underline">Quay lại danh sách</NavLink>
            </div>
        );
    }

    const isActive = topic.status === 1 || topic.status === "1";
    const publishedPosts = relatedPosts.filter(post => post.status === 1 || post.status === "1");
    const draftPosts = relatedPosts.filter(post => post.status === 0 || post.status === "0");

    return (
        <div className="container mx-auto p-6">
            <div className="bg-white rounded-lg shadow-lg overflow-hidden">
                {/* Header */}
                <div className="bg-gradient-to-r from-purple-600 via-indigo-600 to-blue-600 text-white p-8">
                    <div className="flex items-start justify-between">
                        <div className="flex items-start gap-6">
                            <NavLink to="/admin/topic" className="text-white hover:text-purple-200 transition-colors mt-2"><FaArrowLeft size={24} /></NavLink>
                            <div className="flex-1">
                                <div className="flex items-center gap-3 mb-3">
                                    <div className="bg-white/20 backdrop-blur-sm px-3 py-1 rounded-full"><FaBookmark className="w-4 h-4 inline mr-2" /><span className="text-sm font-medium">Chủ đề</span></div>
                                    <span className={`px-3 py-1 rounded-full text-sm font-medium ${isActive ? 'bg-green-500/20 text-green-100 border border-green-400/30' : 'bg-red-500/20 text-red-100 border border-red-400/30'}`}>{isActive ? 'Hoạt động' : 'Tạm dừng'}</span>
                                </div>
                                <h1 className="text-3xl font-bold mb-2 leading-tight">{topic.name}</h1>
                                <div className="flex items-center gap-6 text-purple-100">
                                    <div className="flex items-center gap-2"><FaCalendar className="w-4 h-4" /><span>Tạo: {formatDateShort(topic.created_at)}</span></div>
                                    <div className="flex items-center gap-2"><FaHashtag className="w-4 h-4" /><span>ID: {topic.id}</span></div>
                                    {topic.sort_order > 0 && (<div className="flex items-center gap-2"><FaSortNumericDown className="w-4 h-4" /><span>Thứ tự: {topic.sort_order}</span></div>)}
                                </div>
                            </div>
                        </div>
                        <NavLink to={`/admin/topic/edit/${topic.id}`} className="bg-white/20 backdrop-blur-sm text-white hover:bg-white/30 font-semibold py-3 px-6 rounded-lg flex items-center transition-all border border-white/20"><FaEdit className="mr-2" /> Chỉnh sửa</NavLink>
                    </div>
                </div>

                {/* Content */}
                <div className="p-8">
                    {topic.description && (
                        <div className="mb-8">
                            <div className="bg-gradient-to-r from-purple-50 to-indigo-50 p-6 rounded-xl border-l-4 border-purple-500">
                                <div className="flex items-start gap-4"><div className="w-12 h-12 bg-purple-500 rounded-full flex items-center justify-center flex-shrink-0"><FaFileAlt className="w-6 h-6 text-white" /></div><div><h3 className="font-semibold text-purple-900 mb-2">Mô tả chủ đề</h3><p className="text-lg text-purple-800 leading-relaxed">{topic.description}</p></div></div>
                            </div>
                        </div>
                    )}
                    <div className="xl:col-span-3">
                        <div className="bg-gray-50 rounded-xl p-8 border">
                            <div className="flex items-center justify-between mb-6">
                                <h3 className="text-2xl font-bold text-gray-800 flex items-center gap-3"><FaNewspaper className="text-blue-600" />Bài viết trong chủ đề</h3>
                                <div className="flex items-center gap-4 text-sm text-gray-600"><span className="bg-white px-3 py-1 rounded-full border">{relatedPosts.length} bài viết</span><span className="bg-green-100 text-green-700 px-3 py-1 rounded-full border border-green-200">{publishedPosts.length} đã xuất bản</span>{draftPosts.length > 0 && (<span className="bg-yellow-100 text-yellow-700 px-3 py-1 rounded-full border border-yellow-200">{draftPosts.length} bản nháp</span>)}</div>
                            </div>
                            {relatedPosts.length > 0 ? (
                                <div className="bg-white rounded-lg border overflow-hidden"><table className="w-full"><thead className="bg-gray-100"><tr><th className="text-left p-4 font-medium text-gray-700">Tiêu đề</th><th className="text-left p-4 font-medium text-gray-700">Loại</th><th className="text-center p-4 font-medium text-gray-700">Trạng thái</th><th className="text-center p-4 font-medium text-gray-700">Ngày tạo</th><th className="text-center p-4 font-medium text-gray-700">Thao tác</th></tr></thead><tbody>{relatedPosts.map((post, index) => (<tr key={post.id} className={`border-t hover:bg-gray-50 ${index % 2 === 0 ? 'bg-white' : 'bg-gray-25'}`}><td className="p-4"><div><p className="font-medium text-gray-900 truncate" title={post.title}>{post.title}</p><p className="text-sm text-gray-500">ID: {post.id}</p></div></td><td className="p-4"><span className={`px-2 py-1 rounded-full text-xs font-medium ${post.type === 'post' ? 'bg-blue-100 text-blue-800' : 'bg-green-100 text-green-800'}`}>{post.type === 'post' ? 'Bài viết' : 'Trang'}</span></td><td className="p-4 text-center"><span className={`px-2 py-1 rounded-full text-xs font-medium ${(post.status === 1 || post.status === "1") ? "bg-green-100 text-green-800" : "bg-yellow-100 text-yellow-800"}`}>{post.status === 1 || post.status === "1" ? "Xuất bản" : "Nháp"}</span></td><td className="p-4 text-center text-sm text-gray-600">{formatDateShort(post.created_at)}</td><td className="p-4 text-center"><div className="flex justify-center items-center gap-2"><NavLink to={`/admin/post/show/${post.id}`} className="text-green-600 hover:text-green-800" title="Xem chi tiết"><FaEye size={16} /></NavLink><NavLink to={`/admin/post/edit/${post.id}`} className="text-blue-600 hover:text-blue-800" title="Chỉnh sửa"><FaEdit size={16} /></NavLink></div></td></tr>))}</tbody></table></div>
                            ) : (
                                <div className="bg-white rounded-lg p-8 text-center border border-dashed border-gray-300"><FaNewspaper className="w-16 h-16 text-gray-300 mx-auto mb-4" /><p className="text-gray-500 text-lg">Chưa có bài viết nào trong chủ đề này</p><p className="text-gray-400 text-sm mt-2">Hãy tạo bài viết mới và chọn chủ đề này</p><NavLink to="/admin/post/add" className="inline-block mt-4 px-6 py-2 bg-purple-600 text-white rounded-lg hover:bg-purple-700 transition-colors">Tạo bài viết mới</NavLink></div>
                            )}
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}

export default Show;
