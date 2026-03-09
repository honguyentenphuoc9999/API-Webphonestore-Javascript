// src/pages/backend/post/List.jsx
import React, { useEffect, useState } from "react";
import { NavLink } from "react-router-dom";
import PostServices from "../../../services/PostServices";
import TopicServices from "../../../services/TopicServices";
import { IMG_URL } from "../../../services/config";
import { MdDelete } from "react-icons/md";
import { FaEdit, FaPlus, FaEye } from "react-icons/fa";

const List = () => {
    const [posts, setPosts] = useState([]);
    const [topics, setTopics] = useState(new Map());
    const [isLoad, setIsLoad] = useState(false);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    // State cho phân trang
    const [page, setPage] = useState(1);
    const [limit] = useState(10);
    const [total, setTotal] = useState(0);

    useEffect(() => {
        const fetchData = async () => {
            setLoading(true);
            setError(null);
            try {
                // Gọi API với tham số page và limit
                const postResult = await PostServices.list(page, limit);
                
                // SỬA LỖI: Lấy đúng mảng posts từ kết quả trả về
                setPosts(postResult.posts || []);
                setTotal(postResult.pagination?.total || 0);

                if (topics.size === 0) {
                    const topicData = await TopicServices.list();
                    setTopics(new Map(topicData.map(topic => [String(topic.id), topic.name])));
                }
            } catch (error) {
                console.error("Error fetching data:", error);
                setError("Không thể tải dữ liệu từ server.");
            } finally {
                setLoading(false);
            }
        };
        fetchData();
    }, [isLoad, page, limit, topics.size]);

    const handleDelete = async (id) => {
        if (window.confirm("Bạn có chắc chắn muốn xóa bài viết này?")) {
            try {
                const result = await PostServices.delete(id);
                alert(result.message || "Có lỗi xảy ra.");
                setIsLoad(prev => !prev);
            } catch (error) {
                console.error("Lỗi khi xóa bài viết:", error);
                alert("Xóa bài viết thất bại.");
            }
        }
    };

    const totalPages = Math.ceil(total / limit);

    if (loading) return <div className="p-6 text-center text-xl">Đang tải...</div>;
    if (error) return <div className="p-6 text-center text-xl text-red-500">{error}</div>;

    return (
        <div className="container mx-auto p-4">
            <div className="bg-white p-6 rounded-lg shadow-lg">
                <div className="flex justify-between items-center mb-6">
                    <h1 className="text-2xl font-bold text-gray-800">Danh sách Bài viết</h1>
                    <NavLink to="/admin/post/add" className="bg-green-600 hover:bg-green-700 text-white font-semibold py-2 px-4 rounded-lg flex items-center">
                        <FaPlus className="mr-2" /> Thêm mới
                    </NavLink>
                </div>

                <div className="overflow-x-auto">
                    <table className="min-w-full bg-white">
                        <thead className="bg-gray-800 text-white">
                            <tr>
                                <th className="py-3 px-4 text-center">ID</th>
                                <th className="py-3 px-4 text-left">Hình ảnh</th>
                                <th className="py-3 px-4 text-left">Tiêu đề</th>
                                <th className="py-3 px-4 text-left">Chủ đề</th>
                                <th className="py-3 px-4 text-center">Trạng thái</th>
                                <th className="py-3 px-4 text-center">Chức năng</th>
                            </tr>
                        </thead>
                        <tbody className="text-gray-700">
                            {posts.length > 0 ? posts.map((post) => (
                                <tr key={post.id} className="border-b hover:bg-gray-50">
                                    <td className="py-3 px-4 text-center font-medium">#{post.id}</td>
                                    <td className="py-3 px-4">
                                        <img src={`${IMG_URL}post/${post.thumbnail}`} alt={post.title} className="w-24 h-16 object-cover rounded-md" />
                                    </td>
                                    <td className="py-3 px-4 font-medium">{post.title}</td>
                                    <td className="py-3 px-4">{topics.get(String(post.topic_id)) || 'N/A'}</td>
                                    <td className="py-3 px-4 text-center">
                                        <span className={`px-2 py-1 rounded-full text-xs font-medium ${post.status === "1" ? "bg-green-100 text-green-800" : "bg-yellow-100 text-yellow-800"}`}>
                                            {post.status === "1" ? "Xuất bản" : "Nháp"}
                                        </span>
                                    </td>
                                    <td className="py-3 px-4">
                                        <div className="flex justify-center items-center gap-2">
                                            <NavLink to={`/admin/post/show/${post.id}`} className="text-green-600 hover:text-green-800" title="Xem chi tiết"><FaEye size={18} /></NavLink>
                                            <NavLink to={`/admin/post/edit/${post.id}`} className="text-blue-600 hover:text-blue-800" title="Chỉnh sửa"><FaEdit size={18} /></NavLink>
                                            <button type="button" onClick={() => handleDelete(post.id)} className="text-red-600 hover:text-red-800" title="Xóa"><MdDelete size={20} /></button>
                                        </div>
                                    </td>
                                </tr>
                            )) : (
                                <tr><td colSpan="6" className="text-center py-8 text-gray-500">Không có bài viết nào.</td></tr>
                            )}
                        </tbody>
                    </table>
                </div>

                {/* KHỐI PHÂN TRANG */}
                {total > 0 && totalPages > 1 && (
                     <div className="flex justify-between items-center mt-6">
                        <p className="text-sm text-gray-700">
                            Hiển thị {posts.length} trên tổng số {total} bài viết
                        </p>
                        <div className="flex items-center gap-2">
                            <button
                                onClick={() => setPage(p => Math.max(p - 1, 1))}
                                disabled={page === 1}
                                className="px-4 py-2 text-sm font-medium text-gray-700 bg-white rounded-md border hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed"
                            >
                                Trang trước
                            </button>
                            <span className="text-sm text-gray-700">
                                Trang {page} / {totalPages}
                            </span>
                            <button
                                onClick={() => setPage(p => Math.min(p + 1, totalPages))}
                                disabled={page === totalPages}
                                className="px-4 py-2 text-sm font-medium text-gray-700 bg-white rounded-md border hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed"
                            >
                                Trang sau
                            </button>
                        </div>
                    </div>
                )}
            </div>
        </div>
    );
};

export default List;
