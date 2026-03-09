// src/pages/backend/topic/List.jsx
import { useEffect, useState } from "react";
import { NavLink } from "react-router-dom";
import TopicServices from "../../../services/TopicServices";
import { MdDelete } from "react-icons/md";
import { FaEdit, FaPlus, FaEye, FaBookmark, FaHashtag, FaSortNumericDown } from "react-icons/fa";

const List = () => {
    const [topics, setTopics] = useState([]);
    const [isLoad, setIsLoad] = useState(false);

    // Fetch topics
    useEffect(() => {
        const fetchTopics = async () => {
            try {
                const data = await TopicServices.list();
                setTopics(data || []);
            } catch (error) {
                console.error("Error fetching topics:", error);
            }
        };
        fetchTopics();
    }, [isLoad]);

    // Handle delete topic
    const handleDelete = async (id) => {
        if (window.confirm("Bạn có chắc chắn muốn xóa chủ đề này?")) {
            try {
                const result = await TopicServices.delete(id);
                if (result && result.success !== false) {
                    setIsLoad(!isLoad);
                    alert("Xóa chủ đề thành công!");
                } else {
                    alert("Xóa chủ đề thất bại: " + (result?.message || "Lỗi không xác định"));
                }
            } catch (error) {
                console.error("Lỗi khi xóa chủ đề:", error);
                alert("Xóa chủ đề thất bại: " + (error.response?.data?.message || "Lỗi không xác định"));
            }
        }
    };

    // Format date
    const formatDate = (dateString) => {
        return new Date(dateString).toLocaleDateString('vi-VN');
    };

    // Sort topics by sort_order
    const sortedTopics = [...topics].sort((a, b) => {
        const orderA = parseInt(a.sort_order) || 0;
        const orderB = parseInt(b.sort_order) || 0;
        return orderA - orderB;
    });

    return (
        <div className="container mx-auto p-4">
            <div className="bg-white p-6 rounded-lg shadow-lg">
                <div className="flex justify-between items-center mb-6">
                    <div className="flex items-center gap-3">
                        <FaBookmark className="text-2xl text-purple-600" />
                        <h1 className="text-2xl font-bold text-gray-800">Danh sách Chủ đề</h1>
                    </div>
                    <NavLink
                        to="/admin/topic/add"
                        className="bg-green-600 hover:bg-green-700 text-white font-semibold py-2 px-4 rounded-lg flex items-center"
                    >
                        <FaPlus className="mr-2" /> Thêm mới
                    </NavLink>
                </div>

                <div className="overflow-x-auto">
                    <table className="min-w-full bg-white">
                        <thead className="bg-gray-800 text-white">
                            <tr>
                                <th className="py-3 px-4 text-center">ID</th>
                                <th className="py-3 px-4 text-left">Tên chủ đề</th>
                                <th className="py-3 px-4 text-left">Slug</th>
                                <th className="py-3 px-4 text-left">Mô tả</th>
                                <th className="py-3 px-4 text-center">Thứ tự</th>
                                <th className="py-3 px-4 text-center">Ngày tạo</th>
                                <th className="py-3 px-4 text-center">Trạng thái</th>
                                <th className="py-3 px-4 text-center">Chức năng</th>
                            </tr>
                        </thead>
                        <tbody className="text-gray-700">
                            {sortedTopics.map((topic) => (
                                <tr key={topic.id} className="border-b hover:bg-gray-50">
                                    <td className="py-3 px-4 text-center font-medium">{topic.id}</td>
                                    <td className="py-3 px-4">
                                        <div className="flex items-center gap-3">
                                            <div className="w-10 h-10 bg-purple-100 rounded-full flex items-center justify-center">
                                                <FaBookmark className="w-4 h-4 text-purple-600" />
                                            </div>
                                            <div>
                                                <p className="font-medium text-gray-900">{topic.name}</p>
                                                <p className="text-sm text-gray-500">ID: {topic.id}</p>
                                            </div>
                                        </div>
                                    </td>
                                    <td className="py-3 px-4">
                                        <div className="flex items-center gap-2">
                                            <FaHashtag className="w-3 h-3 text-gray-400" />
                                            <code className="text-sm bg-gray-100 px-2 py-1 rounded text-gray-700">
                                                {topic.slug || "chưa-có-slug"}
                                            </code>
                                        </div>
                                    </td>
                                    <td className="py-3 px-4">
                                        <div className="max-w-xs">
                                            <p className="text-sm text-gray-600 truncate" title={topic.description}>
                                                {topic.description || "Không có mô tả"}
                                            </p>
                                        </div>
                                    </td>
                                    <td className="py-3 px-4 text-center">
                                        <div className="flex items-center justify-center gap-1">
                                            <FaSortNumericDown className="w-3 h-3 text-gray-400" />
                                            <span className="font-medium text-gray-700">
                                                {topic.sort_order || 0}
                                            </span>
                                        </div>
                                    </td>
                                    <td className="py-3 px-4 text-center text-sm">
                                        {formatDate(topic.created_at)}
                                    </td>
                                    <td className="py-3 px-4 text-center">
                                        <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                                            topic.status === 1 || topic.status === "1" 
                                                ? "bg-green-100 text-green-800" 
                                                : "bg-red-100 text-red-800"
                                        }`}>
                                            {topic.status === 1 || topic.status === "1" ? "Hoạt động" : "Tạm dừng"}
                                        </span>
                                    </td>
                                    <td className="py-3 px-4">
                                        <div className="flex justify-center items-center gap-2">
                                            <NavLink
                                                to={`/admin/topic/show/${topic.id}`}
                                                className="text-green-600 hover:text-green-800" 
                                                title="Xem chi tiết"
                                            >
                                                <FaEye size={18} />
                                            </NavLink>
                                            <NavLink
                                                to={`/admin/topic/edit/${topic.id}`}
                                                className="text-blue-600 hover:text-blue-800"
                                                title="Chỉnh sửa"
                                            >
                                                <FaEdit size={18} />
                                            </NavLink>
                                            <button
                                                type="button"
                                                onClick={() => handleDelete(topic.id)}
                                                className="text-red-600 hover:text-red-800"
                                                title="Xóa"
                                            >
                                                <MdDelete size={20} />
                                            </button>
                                        </div>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>

                {topics.length === 0 && (
                    <div className="text-center py-8 text-gray-500">
                        <FaBookmark className="w-16 h-16 text-gray-300 mx-auto mb-4" />
                        <p className="text-lg">Không có chủ đề nào</p>
                        <p className="text-sm">Hãy tạo chủ đề đầu tiên cho website</p>
                    </div>
                )}

                {/* Quick Stats */}
                <div className="mt-6 grid grid-cols-1 md:grid-cols-3 gap-4">
                    <div className="bg-purple-50 p-4 rounded-lg border border-purple-200">
                        <div className="flex items-center gap-3">
                            <FaBookmark className="w-6 h-6 text-purple-600" />
                            <div>
                                <p className="text-sm text-purple-600 font-medium">Tổng chủ đề</p>
                                <p className="text-2xl font-bold text-purple-800">{topics.length}</p>
                            </div>
                        </div>
                    </div>

                    <div className="bg-green-50 p-4 rounded-lg border border-green-200">
                        <div className="flex items-center gap-3">
                            <FaEye className="w-6 h-6 text-green-600" />
                            <div>
                                <p className="text-sm text-green-600 font-medium">Đang hoạt động</p>
                                <p className="text-2xl font-bold text-green-800">
                                    {topics.filter(t => t.status === 1 || t.status === "1").length}
                                </p>
                            </div>
                        </div>
                    </div>

                    <div className="bg-gray-50 p-4 rounded-lg border border-gray-200">
                        <div className="flex items-center gap-3">
                            <FaSortNumericDown className="w-6 h-6 text-gray-600" />
                            <div>
                                <p className="text-sm text-gray-600 font-medium">Tạm dừng</p>
                                <p className="text-2xl font-bold text-gray-800">
                                    {topics.filter(t => t.status === 0 || t.status === "0").length}
                                </p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default List;