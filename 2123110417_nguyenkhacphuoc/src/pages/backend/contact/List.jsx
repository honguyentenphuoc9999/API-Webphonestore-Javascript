// src/pages/backend/contact/List.jsx
import React, { useEffect, useState } from "react";
import { NavLink } from "react-router-dom";
import ContactServices from "../../../services/ContactServices";
import { MdDelete } from "react-icons/md";
// SỬA LỖI: Thêm FaEnvelope và FaUser vào import
import { FaEdit, FaEye, FaPlus, FaCheckCircle, FaExclamationCircle, FaArchive, FaUser, FaEnvelope } from "react-icons/fa";

const List = () => {
    const [contacts, setContacts] = useState([]);
    const [isLoad, setIsLoad] = useState(false);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    // Fetch contacts from API
    useEffect(() => {
        (async () => {
            setLoading(true);
            try {
                const result = await ContactServices.list();
                setContacts(result || []);
            } catch (error) {
                console.error("Error fetching contacts:", error);
                setError("Không thể tải danh sách liên hệ.");
            } finally {
                setLoading(false);
            }
        })();
    }, [isLoad]);

    // Handle contact deletion
    const handleDelete = async (id) => {
        if (window.confirm("Bạn có chắc chắn muốn xóa liên hệ này?")) {
            try {
                const result = await ContactServices.delete(id);
                if (result && result.success === true) {
                    setIsLoad(prev => !prev);
                    alert("Xóa liên hệ thành công!");
                } else {
                    alert("Xóa liên hệ thất bại: " + (result?.message || "Lỗi không xác định"));
                }
            } catch (error) {
                console.error("Lỗi khi xóa liên hệ:", error);
                alert("Xóa liên hệ thất bại.");
            }
        }
    };

    // Helper function for status display
    const getStatusInfo = (status) => {
        switch (String(status)) {
            case '2': return { text: "Đã trả lời", icon: <FaCheckCircle className="text-green-500"/>, color: "bg-green-100 text-green-800" };
            case '1': return { text: "Chưa trả lời", icon: <FaExclamationCircle className="text-red-500"/>, color: "bg-red-100 text-red-800" };
            case '0': return { text: "Lưu trữ", icon: <FaArchive className="text-gray-500"/>, color: "bg-gray-100 text-gray-800" };
            default: return { text: "Không xác định", icon: <FaUser className="text-gray-500"/>, color: "bg-gray-100 text-gray-800" };
        }
    };

    // Sort contacts by newest first
    const sortedContacts = [...contacts].sort((a, b) => new Date(b.created_at) - new Date(a.created_at));

    if (loading) return <div className="p-6 text-center text-xl">Đang tải...</div>;
    if (error) return <div className="p-6 text-center text-xl text-red-500">{error}</div>;

    return (
        <div className="container mx-auto p-4 lg:p-6">
            <div className="bg-white p-6 rounded-lg shadow-lg">
                <div className="flex justify-between items-center mb-6">
                    <div className="flex items-center gap-3">
                        <FaEnvelope className="text-2xl text-teal-600" />
                        <h1 className="text-2xl font-bold text-gray-800">Quản lý Liên hệ</h1>
                    </div>
                    <NavLink
                        to="/admin/contact/add"
                        className="bg-green-600 hover:bg-green-700 text-white font-semibold py-2 px-4 rounded-lg flex items-center shadow-md transition-transform transform hover:scale-105"
                    >
                        <FaPlus className="mr-2" /> Thêm mới
                    </NavLink>
                </div>

                <div className="overflow-x-auto">
                    <table className="min-w-full bg-white">
                        <thead className="bg-gray-800 text-white">
                            <tr>
                                <th className="py-3 px-4 text-left">Người gửi</th>
                                <th className="py-3 px-4 text-left">Tiêu đề</th>
                                <th className="py-3 px-4 text-center">Ngày gửi</th>
                                <th className="py-3 px-4 text-center">Trạng thái</th>
                                <th className="py-3 px-4 text-center">Chức năng</th>
                            </tr>
                        </thead>
                        <tbody className="text-gray-700">
                            {sortedContacts.length > 0 ? (
                                sortedContacts.map((contact) => (
                                    <tr key={contact.id} className="border-b hover:bg-gray-50 transition-colors">
                                        <td className="py-3 px-4">
                                            <div className="flex items-center gap-3">
                                                <div className="w-10 h-10 bg-teal-100 rounded-full flex items-center justify-center flex-shrink-0">
                                                    <FaUser className="w-5 h-5 text-teal-600" />
                                                </div>
                                                <div>
                                                    <p className="font-medium text-gray-900">{contact.name}</p>
                                                    <p className="text-sm text-gray-500">{contact.email}</p>
                                                </div>
                                            </div>
                                        </td>
                                        <td className="py-3 px-4 truncate max-w-xs">{contact.title}</td>
                                        <td className="py-3 px-4 text-center text-sm">{new Date(contact.created_at).toLocaleDateString('vi-VN')}</td>
                                        <td className="py-3 px-4 text-center">
                                            <span className={`inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-medium ${getStatusInfo(contact.status).color}`}>
                                                {getStatusInfo(contact.status).icon}
                                                {getStatusInfo(contact.status).text}
                                            </span>
                                        </td>
                                        <td className="py-3 px-4">
                                            <div className="flex justify-center items-center gap-3">
                                                <NavLink to={`/admin/contact/show/${contact.id}`} className="text-green-600 hover:text-green-800 transition-colors" title="Xem chi tiết"><FaEye size={18} /></NavLink>
                                                <NavLink to={`/admin/contact/edit/${contact.id}`} className="text-blue-600 hover:text-blue-800 transition-colors" title="Chỉnh sửa"><FaEdit size={18} /></NavLink>
                                                <button type="button" onClick={() => handleDelete(contact.id)} className="text-red-600 hover:text-red-800 transition-colors" title="Xóa"><MdDelete size={20} /></button>
                                            </div>
                                        </td>
                                    </tr>
                                ))
                            ) : (
                                <tr><td colSpan="5" className="text-center py-8 text-gray-500">Không có liên hệ nào.</td></tr>
                            )}
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    );
};

export default List;
