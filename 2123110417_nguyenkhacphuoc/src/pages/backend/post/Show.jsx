// src/pages/backend/post/Show.jsx
import React, { useEffect, useState } from "react";
import { NavLink, useParams } from "react-router";
import PostServices from "../../../services/PostServices";
import TopicServices from "../../../services/TopicServices";
import { IMG_URL } from "../../../services/config";
import { FaEdit, FaArrowLeft, FaNewspaper, FaTag, FaCalendar, FaUser, FaEye, FaFileAlt, FaCheckCircle, FaClock, FaImage, FaGlobe, FaHashtag } from "react-icons/fa";

function Show() {
    const { id } = useParams();
    const [post, setPost] = useState({});
    const [topic, setTopic] = useState({});
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchData = async () => {
            try {
                const postData = await PostServices.row(id);
                setPost(postData);

                // Fetch topic info if exists
                if (postData.topic_id) {
                    try {
                        const topicData = await TopicServices.row(postData.topic_id);
                        setTopic(topicData);
                    } catch (error) {
                        console.error("Error fetching topic:", error);
                    }
                }
                
                setLoading(false);
            } catch (error) {
                console.error("Error fetching post:", error);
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

    // Get type info with color and description
    const getTypeInfo = (type) => {
        const typeMap = {
            'post': { 
                text: "Bài viết", 
                color: "bg-blue-500 text-white",
                bgColor: "bg-blue-50 border-blue-200",
                textColor: "text-blue-800",
                description: "Bài viết blog thông thường",
                icon: <FaNewspaper className="w-5 h-5" />
            },
            'news': { 
                text: "Tin tức", 
                color: "bg-red-500 text-white",
                bgColor: "bg-red-50 border-red-200",
                textColor: "text-red-800",
                description: "Bài viết tin tức nóng hổi",
                icon: <FaNewspaper className="w-5 h-5" />
            },
            'page': { 
                text: "Trang", 
                color: "bg-green-500 text-white",
                bgColor: "bg-green-50 border-green-200",
                textColor: "text-green-800",
                description: "Trang tĩnh của website",
                icon: <FaFileAlt className="w-5 h-5" />
            }
        };
        return typeMap[type] || { 
            text: type || "Không xác định", 
            color: "bg-gray-500 text-white",
            bgColor: "bg-gray-50 border-gray-200",
            textColor: "text-gray-800",
            description: "Loại bài viết không xác định",
            icon: <FaFileAlt className="w-5 h-5" />
        };
    };

    // Calculate reading time (average 200 words per minute)
    const calculateReadingTime = (content) => {
        if (!content) return 0;
        const wordCount = content.replace(/<[^>]*>/g, '').split(' ').length;
        return Math.ceil(wordCount / 200);
    };

    // Get content preview
    const getContentPreview = (content, maxLength = 200) => {
        if (!content) return "Không có nội dung";
        const textContent = content.replace(/<[^>]*>/g, '');
        return textContent.length > maxLength 
            ? textContent.substring(0, maxLength) + "..." 
            : textContent;
    };

    if (loading) {
        return (
            <div className="container mx-auto p-6">
                <div className="flex justify-center items-center h-64">
                    <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
                    <span className="ml-3 text-lg text-gray-600">Đang tải nội dung bài viết...</span>
                </div>
            </div>
        );
    }

    const typeInfo = getTypeInfo(post.type);
    const isPublished = post.status === 1 || post.status === "1";
    const wordCount = post.content ? post.content.replace(/<[^>]*>/g, '').split(' ').length : 0;
    const readingTime = calculateReadingTime(post.content);

    return (
        <div className="container mx-auto p-6">
            <div className="bg-white rounded-lg shadow-lg overflow-hidden">
                {/* Header */}
                <div className="bg-gradient-to-r from-indigo-600 via-purple-600 to-blue-600 text-white p-8">
                    <div className="flex items-start justify-between">
                        <div className="flex items-start gap-6">
                            <NavLink 
                                to="/admin/post" 
                                className="text-white hover:text-blue-200 transition-colors mt-2"
                            >
                                <FaArrowLeft size={24} />
                            </NavLink>
                            <div className="flex-1">
                                <div className="flex items-center gap-3 mb-3">
                                    <div className={`${typeInfo.color} px-3 py-1 rounded-full text-sm font-medium flex items-center gap-2`}>
                                        {typeInfo.icon}
                                        {typeInfo.text}
                                    </div>
                                    <span className={`px-3 py-1 rounded-full text-sm font-medium ${
                                        isPublished 
                                            ? 'bg-green-500 text-white' 
                                            : 'bg-yellow-500 text-white'
                                    }`}>
                                        {isPublished ? 'Đã xuất bản' : 'Bản nháp'}
                                    </span>
                                </div>
                                <h1 className="text-3xl font-bold mb-2 leading-tight">{post.title}</h1>
                                <div className="flex items-center gap-6 text-blue-100">
                                    <div className="flex items-center gap-2">
                                        <FaCalendar className="w-4 h-4" />
                                        <span>Tạo: {formatDateShort(post.created_at)}</span>
                                    </div>
                                    <div className="flex items-center gap-2">
                                        <FaHashtag className="w-4 h-4" />
                                        <span>ID: {post.id}</span>
                                    </div>
                                    {readingTime > 0 && (
                                        <div className="flex items-center gap-2">
                                            <FaClock className="w-4 h-4" />
                                            <span>{readingTime} phút đọc</span>
                                        </div>
                                    )}
                                </div>
                            </div>
                        </div>
                        <NavLink
                            to={`/admin/post/edit/${post.id}`}
                            className="bg-white/20 backdrop-blur-sm text-white hover:bg-white/30 font-semibold py-3 px-6 rounded-lg flex items-center transition-all border border-white/20"
                        >
                            <FaEdit className="mr-2" /> Chỉnh sửa
                        </NavLink>
                    </div>
                </div>

                {/* Content */}
                <div className="p-8">
                    {/* Featured Image & Description */}
                    <div className="mb-8">
                        {post.thumbnail && (
                            <div className="mb-6 relative group">
                                <img
                                    src={`${IMG_URL}/post/${post.thumbnail}`}
                                    alt={post.title}
                                    className="w-full h-96 object-cover rounded-xl shadow-lg transition-transform group-hover:scale-[1.02]"
                                />
                                <div className="absolute inset-0 bg-black/0 group-hover:bg-black/10 transition-all rounded-xl"></div>
                            </div>
                        )}
                        
                        {post.description && (
                            <div className="bg-gradient-to-r from-blue-50 to-indigo-50 p-6 rounded-xl border-l-4 border-blue-500 mb-6">
                                <div className="flex items-start gap-4">
                                    <div className="w-12 h-12 bg-blue-500 rounded-full flex items-center justify-center flex-shrink-0">
                                        <FaNewspaper className="w-6 h-6 text-white" />
                                    </div>
                                    <div>
                                        <h3 className="font-semibold text-blue-900 mb-2">Mô tả bài viết</h3>
                                        <p className="text-lg text-blue-800 leading-relaxed">{post.description}</p>
                                    </div>
                                </div>
                            </div>
                        )}
                    </div>

                    <div className="grid grid-cols-1 xl:grid-cols-4 gap-8">
                        {/* Main Content */}
                        <div className="xl:col-span-3">
                            <div className="bg-gray-50 rounded-xl p-8 border">
                                <div className="flex items-center justify-between mb-6">
                                    <h3 className="text-2xl font-bold text-gray-800 flex items-center gap-3">
                                        <FaFileAlt className="text-blue-600" />
                                        Nội dung bài viết
                                    </h3>
                                    <div className="flex items-center gap-4 text-sm text-gray-600">
                                        <span className="bg-white px-3 py-1 rounded-full border">
                                            {wordCount} từ
                                        </span>
                                        {readingTime > 0 && (
                                            <span className="bg-white px-3 py-1 rounded-full border">
                                                {readingTime} phút đọc
                                            </span>
                                        )}
                                    </div>
                                </div>
                                
                                {post.content ? (
                                    <div className="bg-white rounded-lg p-6 shadow-sm border">
                                        <div 
                                            className="prose prose-lg max-w-none text-gray-700 leading-relaxed"
                                            dangerouslySetInnerHTML={{ __html: post.content }}
                                        />
                                    </div>
                                ) : (
                                    <div className="bg-white rounded-lg p-8 text-center border border-dashed border-gray-300">
                                        <FaFileAlt className="w-16 h-16 text-gray-300 mx-auto mb-4" />
                                        <p className="text-gray-500 text-lg">Bài viết chưa có nội dung</p>
                                        <p className="text-gray-400 text-sm mt-2">Hãy chỉnh sửa để thêm nội dung cho bài viết</p>
                                    </div>
                                )}
                            </div>
                        </div>

                        {/* Sidebar */}
                        <div className="xl:col-span-1 space-y-6">
                            {/* Quick Stats */}
                            <div className="bg-gradient-to-br from-purple-500 to-blue-600 text-white rounded-xl p-6 shadow-lg">
                                <h3 className="text-lg font-bold mb-4 flex items-center gap-2">
                                    <FaEye className="w-5 h-5" />
                                    Thống kê nhanh
                                </h3>
                                <div className="space-y-3">
                                    <div className="flex justify-between items-center">
                                        <span className="text-purple-100">Từ khóa:</span>
                                        <span className="font-bold">{wordCount}</span>
                                    </div>
                                    <div className="flex justify-between items-center">
                                        <span className="text-purple-100">Đọc:</span>
                                        <span className="font-bold">{readingTime}p</span>
                                    </div>
                                    <div className="flex justify-between items-center">
                                        <span className="text-purple-100">Loại:</span>
                                        <span className="font-bold">{typeInfo.text}</span>
                                    </div>
                                </div>
                            </div>

                            {/* Post Meta */}
                            <div className="bg-white rounded-xl p-6 shadow-sm border">
                                <h3 className="text-lg font-bold mb-4 flex items-center gap-2 text-gray-800">
                                    <FaTag className="text-orange-500" />
                                    Thông tin chi tiết
                                </h3>
                                
                                <div className="space-y-4">
                                    <div className="flex items-start gap-3 p-3 bg-gray-50 rounded-lg">
                                        <FaTag className="w-5 h-5 text-orange-500 mt-1" />
                                        <div className="flex-1">
                                            <p className="text-sm font-medium text-gray-600">Chủ đề</p>
                                            <p className="font-semibold text-gray-900">
                                                {topic.name || "Chưa phân loại"}
                                            </p>
                                        </div>
                                    </div>

                                    <div className="flex items-start gap-3 p-3 bg-gray-50 rounded-lg">
                                        <FaGlobe className="w-5 h-5 text-blue-500 mt-1" />
                                        <div className="flex-1">
                                            <p className="text-sm font-medium text-gray-600">Đường dẫn</p>
                                            <p className="text-sm font-mono bg-gray-200 px-2 py-1 rounded text-gray-800 break-all">
                                                /{post.slug || "chua-co-slug"}
                                            </p>
                                        </div>
                                    </div>

                                    <div className="flex items-start gap-3 p-3 bg-gray-50 rounded-lg">
                                        <FaCalendar className="w-5 h-5 text-green-500 mt-1" />
                                        <div className="flex-1">
                                            <p className="text-sm font-medium text-gray-600">Ngày tạo</p>
                                            <p className="font-semibold text-gray-900">
                                                {formatDate(post.created_at)}
                                            </p>
                                        </div>
                                    </div>

                                    {post.updated_at && post.updated_at !== post.created_at && (
                                        <div className="flex items-start gap-3 p-3 bg-yellow-50 rounded-lg border border-yellow-200">
                                            <FaClock className="w-5 h-5 text-yellow-600 mt-1" />
                                            <div className="flex-1">
                                                <p className="text-sm font-medium text-yellow-700">Cập nhật cuối</p>
                                                <p className="font-semibold text-yellow-800">
                                                    {formatDate(post.updated_at)}
                                                </p>
                                            </div>
                                        </div>
                                    )}
                                </div>
                            </div>

                            {/* Admin Info */}
                            {(post.created_by || post.updated_by) && (
                                <div className="bg-white rounded-xl p-6 shadow-sm border">
                                    <h3 className="text-lg font-bold mb-4 flex items-center gap-2 text-gray-800">
                                        <FaUser className="text-purple-500" />
                                        Quản trị viên
                                    </h3>
                                    
                                    <div className="space-y-3">
                                        {post.created_by && (
                                            <div className="flex items-center gap-3 p-3 bg-purple-50 rounded-lg">
                                                <div className="w-8 h-8 bg-purple-500 rounded-full flex items-center justify-center">
                                                    <FaUser className="w-4 h-4 text-white" />
                                                </div>
                                                <div>
                                                    <p className="text-sm text-purple-600">Người tạo</p>
                                                    <p className="font-semibold text-purple-800">Admin #{post.created_by}</p>
                                                </div>
                                            </div>
                                        )}
                                        {post.updated_by && (
                                            <div className="flex items-center gap-3 p-3 bg-blue-50 rounded-lg">
                                                <div className="w-8 h-8 bg-blue-500 rounded-full flex items-center justify-center">
                                                    <FaEdit className="w-4 h-4 text-white" />
                                                </div>
                                                <div>
                                                    <p className="text-sm text-blue-600">Người sửa</p>
                                                    <p className="font-semibold text-blue-800">Admin #{post.updated_by}</p>
                                                </div>
                                            </div>
                                        )}
                                    </div>
                                </div>
                            )}

                            {/* Quick Actions */}
                            <div className="bg-white rounded-xl p-6 shadow-sm border">
                                <h3 className="text-lg font-bold mb-4 text-gray-800">Thao tác nhanh</h3>
                                <div className="space-y-3">
                                    <NavLink
                                        to={`/admin/post/edit/${post.id}`}
                                        className="w-full px-4 py-3 bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-lg hover:from-blue-700 hover:to-purple-700 transition-all font-medium flex items-center justify-center shadow-md"
                                    >
                                        <FaEdit className="mr-2" />
                                        Chỉnh sửa bài viết
                                    </NavLink>
                                    
                                    <NavLink
                                        to="/admin/post"
                                        className="w-full px-4 py-3 bg-gray-100 text-gray-700 rounded-lg hover:bg-gray-200 transition-colors font-medium flex items-center justify-center"
                                    >
                                        <FaArrowLeft className="mr-2" />
                                        Quay lại danh sách
                                    </NavLink>

                                    {isPublished && (
                                        <a
                                            href={`/${post.slug}`}
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            className="w-full px-4 py-3 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors font-medium flex items-center justify-center"
                                        >
                                            <FaEye className="mr-2" />
                                            Xem trên web
                                        </a>
                                    )}
                                </div>
                            </div>

                            {/* Status Alert */}
                            {!isPublished && (
                                <div className="bg-yellow-50 border-l-4 border-yellow-400 p-4 rounded-lg">
                                    <div className="flex items-center gap-3">
                                        <FaClock className="text-yellow-600 w-5 h-5" />
                                        <div>
                                            <h4 className="text-yellow-800 font-semibold">Bản nháp</h4>
                                            <p className="text-yellow-700 text-sm">Bài viết chưa được xuất bản công khai</p>
                                        </div>
                                    </div>
                                </div>
                            )}
                        </div>
                    </div>

                    {/* Content Preview for Draft */}
                    {!isPublished && post.content && (
                        <div className="mt-8 bg-yellow-50 border border-yellow-200 rounded-xl p-6">
                            <h3 className="text-lg font-semibold text-yellow-800 mb-3 flex items-center gap-2">
                                <FaEye className="w-5 h-5" />
                                Xem trước nội dung
                            </h3>
                            <div className="bg-white rounded-lg p-4 border border-yellow-300">
                                <p className="text-gray-700 leading-relaxed">
                                    {getContentPreview(post.content, 300)}
                                </p>
                                {post.content.replace(/<[^>]*>/g, '').length > 300 && (
                                    <p className="text-yellow-600 text-sm mt-2 italic">
                                        ...và {wordCount - 50} từ nữa
                                    </p>
                                )}
                            </div>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
}

export default Show;