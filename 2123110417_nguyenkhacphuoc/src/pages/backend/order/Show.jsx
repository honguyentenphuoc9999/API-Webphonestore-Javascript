// src/pages/backend/order/Show.jsx
import React, { useEffect, useState } from "react";
import { NavLink, useParams } from "react-router";
import OrderServices from "../../../services/OrderServices";
import { FaEdit, FaArrowLeft, FaUser, FaEnvelope, FaPhone, FaMapMarkerAlt, FaClock, FaCheckCircle, FaTimesCircle } from "react-icons/fa";

function Show() {
    const { id } = useParams();
    const [order, setOrder] = useState({});
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchData = async () => {
            try {
                const orderData = await OrderServices.row(id);
                setOrder(orderData);
                setLoading(false);
            } catch (error) {
                console.error("Error fetching order:", error);
                setLoading(false);
            }
        };

        fetchData();
    }, [id]);

    const formatDate = (dateString) => {
        if (!dateString) return "Chưa có";
        return new Date(dateString).toLocaleString('vi-VN');
    };

    // Get status info with color and description
    const getStatusInfo = (status) => {
        const statusNum = parseInt(status);
        const statusMap = {
            0: { 
                text: "Chờ xác nhận", 
                color: "bg-yellow-500 text-white",
                bgColor: "bg-yellow-50 border-yellow-200",
                textColor: "text-yellow-800",
                description: "Đơn hàng đang chờ được xác nhận"
            },
            1: { 
                text: "Đã xác nhận", 
                color: "bg-blue-500 text-white",
                bgColor: "bg-blue-50 border-blue-200",
                textColor: "text-blue-800",
                description: "Đơn hàng đã được xác nhận và đang chuẩn bị"
            },
            2: { 
                text: "Đang giao hàng", 
                color: "bg-purple-500 text-white",
                bgColor: "bg-purple-50 border-purple-200",
                textColor: "text-purple-800",
                description: "Đơn hàng đang được giao đến khách hàng"
            },
            3: { 
                text: "Đã giao hàng", 
                color: "bg-green-500 text-white",
                bgColor: "bg-green-50 border-green-200",
                textColor: "text-green-800",
                description: "Đơn hàng đã được giao thành công"
            },
            4: { 
                text: "Đã hủy", 
                color: "bg-red-500 text-white",
                bgColor: "bg-red-50 border-red-200",
                textColor: "text-red-800",
                description: "Đơn hàng đã bị hủy"
            }
        };
        return statusMap[statusNum] || { 
            text: "Không xác định", 
            color: "bg-gray-500 text-white",
            bgColor: "bg-gray-50 border-gray-200",
            textColor: "text-gray-800",
            description: "Trạng thái không xác định"
        };
    };

    if (loading) {
        return (
            <div className="container mx-auto p-6">
                <div className="flex justify-center items-center h-64">
                    <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
                    <span className="ml-3 text-lg text-gray-600">Đang tải thông tin đơn hàng...</span>
                </div>
            </div>
        );
    }

    const statusInfo = getStatusInfo(order.status);

    return (
        <div className="container mx-auto p-6">
            <div className="bg-white rounded-lg shadow-lg overflow-hidden">
                {/* Header */}
                <div className="bg-gradient-to-r from-blue-600 to-blue-700 text-white p-6">
                    <div className="flex items-center justify-between">
                        <div className="flex items-center gap-4">
                            <NavLink 
                                to="/admin/order" 
                                className="text-white hover:text-blue-200 transition-colors"
                            >
                                <FaArrowLeft size={20} />
                            </NavLink>
                            <div>
                                <h1 className="text-2xl font-bold">Đơn hàng #{order.id}</h1>
                                <p className="text-blue-100">Ngày tạo: {formatDate(order.created_at)}</p>
                            </div>
                        </div>
                        <NavLink
                            to={`/admin/order/edit/${order.id}`}
                            className="bg-white text-blue-600 hover:bg-blue-50 font-semibold py-2 px-4 rounded-lg flex items-center transition-colors"
                        >
                            <FaEdit className="mr-2" /> Chỉnh sửa
                        </NavLink>
                    </div>
                </div>

                {/* Status Banner */}
                <div className={`${statusInfo.bgColor} border-b px-6 py-4`}>
                    <div className="flex items-center justify-between">
                        <div className="flex items-center gap-3">
                            <div className={`${statusInfo.color} w-10 h-10 rounded-full flex items-center justify-center`}>
                                {parseInt(order.status) === 4 ? (
                                    <FaTimesCircle className="w-5 h-5" />
                                ) : parseInt(order.status) === 3 ? (
                                    <FaCheckCircle className="w-5 h-5" />
                                ) : (
                                    <FaClock className="w-5 h-5" />
                                )}
                            </div>
                            <div>
                                <h3 className={`text-lg font-semibold ${statusInfo.textColor}`}>
                                    {statusInfo.text}
                                </h3>
                                <p className={`text-sm ${statusInfo.textColor} opacity-80`}>
                                    {statusInfo.description}
                                </p>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Content */}
                <div className="p-6">
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                        {/* Customer Information */}
                        <div className="bg-gray-50 rounded-lg p-6">
                            <h3 className="text-lg font-semibold mb-6 flex items-center text-gray-800">
                                <FaUser className="mr-3 text-blue-600" />
                                Thông tin khách hàng
                            </h3>
                            
                            <div className="space-y-6">
                                <div className="flex items-start gap-4">
                                    <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center flex-shrink-0">
                                        <FaUser className="w-5 h-5 text-blue-600" />
                                    </div>
                                    <div className="flex-1">
                                        <p className="text-sm font-medium text-gray-500 uppercase tracking-wide">Tên khách hàng</p>
                                        <p className="text-lg font-semibold text-gray-900 mt-1">{order.name}</p>
                                    </div>
                                </div>

                                {order.user_id && order.user_id !== "0" && (
                                    <div className="flex items-start gap-4">
                                        <div className="w-10 h-10 bg-green-100 rounded-lg flex items-center justify-center flex-shrink-0">
                                            <FaUser className="w-5 h-5 text-green-600" />
                                        </div>
                                        <div className="flex-1">
                                            <p className="text-sm font-medium text-gray-500 uppercase tracking-wide">ID Khách hàng</p>
                                            <p className="text-lg font-semibold text-gray-900 mt-1">#{order.user_id}</p>
                                            <span className="inline-block px-2 py-1 bg-green-100 text-green-800 text-xs font-medium rounded-full mt-1">
                                                Khách hàng thành viên
                                            </span>
                                        </div>
                                    </div>
                                )}

                                <div className="flex items-start gap-4">
                                    <div className="w-10 h-10 bg-purple-100 rounded-lg flex items-center justify-center flex-shrink-0">
                                        <FaEnvelope className="w-5 h-5 text-purple-600" />
                                    </div>
                                    <div className="flex-1">
                                        <p className="text-sm font-medium text-gray-500 uppercase tracking-wide">Email</p>
                                        <p className="text-lg font-semibold text-gray-900 mt-1">{order.email}</p>
                                    </div>
                                </div>

                                <div className="flex items-start gap-4">
                                    <div className="w-10 h-10 bg-orange-100 rounded-lg flex items-center justify-center flex-shrink-0">
                                        <FaPhone className="w-5 h-5 text-orange-600" />
                                    </div>
                                    <div className="flex-1">
                                        <p className="text-sm font-medium text-gray-500 uppercase tracking-wide">Số điện thoại</p>
                                        <p className="text-lg font-semibold text-gray-900 mt-1">{order.phone}</p>
                                    </div>
                                </div>

                                <div className="flex items-start gap-4">
                                    <div className="w-10 h-10 bg-red-100 rounded-lg flex items-center justify-center flex-shrink-0">
                                        <FaMapMarkerAlt className="w-5 h-5 text-red-600" />
                                    </div>
                                    <div className="flex-1">
                                        <p className="text-sm font-medium text-gray-500 uppercase tracking-wide">Địa chỉ giao hàng</p>
                                        <p className="text-lg font-semibold text-gray-900 mt-1 leading-relaxed">{order.address}</p>
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* Order Information */}
                        <div className="bg-gray-50 rounded-lg p-6">
                            <h3 className="text-lg font-semibold mb-6 flex items-center text-gray-800">
                                <FaCheckCircle className="mr-3 text-green-600" />
                                Thông tin đơn hàng
                            </h3>
                            
                            <div className="space-y-6">
                                <div className="bg-white p-4 rounded-lg border">
                                    <p className="text-sm font-medium text-gray-500 uppercase tracking-wide mb-2">Mã đơn hàng</p>
                                    <p className="text-2xl font-bold text-gray-900">#{order.id}</p>
                                </div>

                                <div className="grid grid-cols-1 gap-4">
                                    <div className="bg-white p-4 rounded-lg border">
                                        <p className="text-sm font-medium text-gray-500 uppercase tracking-wide">Ngày tạo đơn</p>
                                        <p className="text-lg font-semibold text-gray-900 mt-1">{formatDate(order.created_at)}</p>
                                    </div>
                                    
                                    {order.updated_at && order.updated_at !== order.created_at && (
                                        <div className="bg-white p-4 rounded-lg border">
                                            <p className="text-sm font-medium text-gray-500 uppercase tracking-wide">Cập nhật lần cuối</p>
                                            <p className="text-lg font-semibold text-gray-900 mt-1">{formatDate(order.updated_at)}</p>
                                        </div>
                                    )}
                                </div>

                                {(order.created_by || order.updated_by) && (
                                    <div className="bg-blue-50 p-4 rounded-lg border border-blue-200">
                                        <h4 className="font-medium text-blue-800 mb-2">Thông tin quản trị</h4>
                                        {order.created_by && (
                                            <p className="text-sm text-blue-700">Người tạo: Admin #{order.created_by}</p>
                                        )}
                                        {order.updated_by && (
                                            <p className="text-sm text-blue-700">Người cập nhật: Admin #{order.updated_by}</p>
                                        )}
                                    </div>
                                )}
                            </div>
                        </div>
                    </div>

                    {/* Order Timeline */}
                    <div className="mt-8 bg-white border-2 border-gray-100 rounded-lg p-6">
                        <h3 className="text-lg font-semibold mb-6 text-gray-800">Tiến trình đơn hàng</h3>
                        
                        <div className="relative">
                            {/* Timeline Line */}
                            <div className="absolute left-6 top-8 bottom-0 w-0.5 bg-gray-200"></div>
                            
                            {[
                                { status: 0, label: "Chờ xác nhận", desc: "Đơn hàng đang chờ được xử lý", icon: FaClock },
                                { status: 1, label: "Đã xác nhận", desc: "Đơn hàng đã được xác nhận", icon: FaCheckCircle },
                                { status: 2, label: "Đang giao hàng", desc: "Đơn hàng đang trên đường giao", icon: FaCheckCircle },
                                { status: 3, label: "Đã giao hàng", desc: "Đơn hàng đã được giao thành công", icon: FaCheckCircle }
                            ].map((step, index) => {
                                const isActive = parseInt(order.status) >= step.status;
                                const isCurrent = parseInt(order.status) === step.status;
                                const isCancelled = parseInt(order.status) === 4;
                                const IconComponent = step.icon;
                                
                                return (
                                    <div key={step.status} className="relative flex items-start mb-8 last:mb-0">
                                        {/* Timeline Dot */}
                                        <div className={`relative z-10 w-12 h-12 rounded-full flex items-center justify-center border-4 ${
                                            isCancelled 
                                                ? 'bg-red-500 border-red-200' 
                                                : isActive 
                                                    ? 'bg-green-500 border-green-200' 
                                                    : isCurrent
                                                        ? 'bg-blue-500 border-blue-200'
                                                        : 'bg-gray-200 border-gray-100'
                                        }`}>
                                            <IconComponent className={`w-5 h-5 ${
                                                isCancelled ? 'text-white' : isActive ? 'text-white' : 'text-gray-400'
                                            }`} />
                                        </div>
                                        
                                        {/* Content */}
                                        <div className="ml-6 flex-1">
                                            <h4 className={`text-lg font-semibold ${
                                                isActive || isCurrent ? 'text-gray-900' : 'text-gray-400'
                                            }`}>
                                                {step.label}
                                            </h4>
                                            <p className={`text-sm ${
                                                isActive || isCurrent ? 'text-gray-600' : 'text-gray-400'
                                            }`}>
                                                {step.desc}
                                            </p>
                                            {isCurrent && !isCancelled && (
                                                <span className="inline-block mt-2 px-3 py-1 bg-blue-100 text-blue-800 text-xs font-medium rounded-full">
                                                    Trạng thái hiện tại
                                                </span>
                                            )}
                                        </div>
                                    </div>
                                );
                            })}
                        </div>
                        
                        {parseInt(order.status) === 4 && (
                            <div className="mt-6 p-4 bg-red-50 border-2 border-red-200 rounded-lg">
                                <div className="flex items-center gap-3">
                                    <FaTimesCircle className="text-red-600 w-6 h-6" />
                                    <div>
                                        <h4 className="text-red-800 font-semibold">Đơn hàng đã bị hủy</h4>
                                        <p className="text-red-700 text-sm">Đơn hàng này đã bị hủy và không thể tiếp tục xử lý.</p>
                                    </div>
                                </div>
                            </div>
                        )}
                    </div>

                    {/* Action Buttons */}
                    <div className="mt-8 flex gap-4 justify-center">
                        <NavLink
                            to={`/admin/order/edit/${order.id}`}
                            className="px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors font-medium"
                        >
                            Chỉnh sửa đơn hàng
                        </NavLink>
                        <NavLink
                            to="/admin/order"
                            className="px-6 py-3 bg-gray-600 text-white rounded-lg hover:bg-gray-700 transition-colors font-medium"
                        >
                            Quay lại danh sách
                        </NavLink>
                    </div>
                </div>
            </div>
        </div>
    );
}

export default Show;