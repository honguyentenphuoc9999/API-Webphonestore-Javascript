// src/pages/backend/contact/Show.jsx
import React, { useEffect, useState } from "react";
import { NavLink, useParams } from "react-router-dom";
import ContactServices from "../../../services/ContactServices";
import { FaEdit, FaArrowLeft, FaUser, FaEnvelope, FaPhone, FaCalendar, FaInfoCircle, FaFileAlt, FaCheckCircle, FaExclamationCircle } from "react-icons/fa";

const Show = () => {
    const { id } = useParams();
    const [contact, setContact] = useState(null);

    useEffect(() => {
        (async () => {
            try {
                const result = await ContactServices.row(id);
                setContact(result);
            } catch (error) {
                console.error("Error fetching contact:", error);
                setContact(null);
            }
        })();
    }, [id]);

    const getStatusInfo = (status) => {
        switch (parseInt(status)) {
            case 2: return { text: "Đã trả lời", icon: <FaCheckCircle/>, color: "text-green-600", bgColor: "bg-green-100" };
            case 1: return { text: "Chưa trả lời", icon: <FaExclamationCircle/>, color: "text-red-600", bgColor: "bg-red-100" };
            default: return { text: "Lưu trữ", icon: <FaInfoCircle/>, color: "text-gray-600", bgColor: "bg-gray-100" };
        }
    };

    if (!contact) {
        return <div className="text-center p-8 text-lg">Đang tải hoặc không tìm thấy liên hệ...</div>;
    }

    const statusInfo = getStatusInfo(contact.status);

    return (
        <div className="container mx-auto p-4 lg:p-6">
            <div className="bg-white rounded-lg shadow-lg overflow-hidden">
                <div className="bg-gradient-to-r from-teal-600 to-cyan-600 text-white p-6 md:p-8">
                    <div className="flex flex-col sm:flex-row items-start justify-between gap-4">
                        <div className="flex items-start gap-4">
                            <NavLink to="/admin/contact" className="text-white hover:text-teal-200 mt-1 transition-colors"><FaArrowLeft size={24} /></NavLink>
                            <div>
                                <h1 className="text-3xl font-bold mb-2 leading-tight">{contact.title}</h1>
                                <p className="text-teal-100">Từ: {contact.name} • Ngày: {new Date(contact.created_at).toLocaleString('vi-VN')}</p>
                            </div>
                        </div>
                        <NavLink to={`/admin/contact/edit/${contact.id}`} className="flex-shrink-0 bg-white/20 text-white hover:bg-white/30 font-semibold py-3 px-6 rounded-lg flex items-center shadow-md transition-all border border-white/30">
                            <FaEdit className="mr-2" /> Chỉnh sửa
                        </NavLink>
                    </div>
                </div>

                <div className="p-6 md:p-8 grid grid-cols-1 lg:grid-cols-3 gap-8">
                    {/* Main Content */}
                    <div className="lg:col-span-2">
                        <div className="bg-gray-50 rounded-xl p-6 border border-gray-200">
                             <h3 className="text-xl font-bold mb-4 text-gray-800 flex items-center"><FaFileAlt className="mr-3 text-teal-500"/>Nội dung liên hệ</h3>
                             <div className="prose max-w-none text-gray-700 leading-relaxed whitespace-pre-wrap">{contact.content}</div>
                        </div>
                    </div>
                    {/* Sidebar */}
                    <div className="space-y-6">
                        <div className="bg-gray-50 rounded-xl p-6 border border-gray-200">
                            <h3 className="text-xl font-bold mb-4 text-gray-800">Thông tin người gửi</h3>
                            <ul className="space-y-4">
                                <li className="flex items-start gap-3"><FaUser className="text-gray-400 w-5 mt-1"/><div><p className="font-semibold text-gray-800">{contact.name}</p></div></li>
                                <li className="flex items-start gap-3"><FaEnvelope className="text-gray-400 w-5 mt-1"/><div><p className="font-semibold text-gray-800">{contact.email}</p></div></li>
                                <li className="flex items-start gap-3"><FaPhone className="text-gray-400 w-5 mt-1"/><div><p className="font-semibold text-gray-800">{contact.phone || "Không có"}</p></div></li>
                            </ul>
                        </div>
                        <div className="bg-gray-50 rounded-xl p-6 border border-gray-200">
                            <h3 className="text-xl font-bold mb-4 text-gray-800">Trạng thái</h3>
                            <div className={`flex items-center gap-3 p-3 rounded-lg ${statusInfo.bgColor}`}>
                                <div className={`w-6 h-6 flex items-center justify-center ${statusInfo.color}`}>{statusInfo.icon}</div>
                                <span className={`font-semibold ${statusInfo.color}`}>{statusInfo.text}</span>
                            </div>
                        </div>
                         <a href={`mailto:${contact.email}?subject=Re: ${contact.title}`} className="w-full block text-center px-6 py-3 bg-teal-600 text-white rounded-lg shadow-md hover:bg-teal-700 transition-colors font-semibold">
                            <FaEnvelope className="mr-2 inline"/>Trả lời qua Email
                        </a>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Show;