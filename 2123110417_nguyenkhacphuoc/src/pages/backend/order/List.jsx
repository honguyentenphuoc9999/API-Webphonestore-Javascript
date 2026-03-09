// src/pages/backend/order/List.jsx
import React, { useEffect, useState } from "react";
import { NavLink } from "react-router-dom";
import OrderServices from "../../../services/OrderServices";
import { MdDelete } from "react-icons/md";
import { FaEdit, FaPlus, FaEye } from "react-icons/fa";

const List = () => {
    const [orders, setOrders] = useState([]);
    const [isLoad, setIsLoad] = useState(false);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    // State cho phân trang
    const [page, setPage] = useState(1);
    const [limit] = useState(10); // Số đơn hàng trên mỗi trang
    const [total, setTotal] = useState(0);

    // Fetch orders với logic phân trang
    useEffect(() => {
        const fetchOrders = async () => {
            setLoading(true);
            setError(null);
            try {
                // Gọi service với page và limit
                const result = await OrderServices.list(page, limit);
                
                // SỬA LỖI: Lấy đúng mảng orders từ kết quả trả về
                setOrders(result.orders || []);
                setTotal(result.pagination?.total || 0);

            } catch (error) {
                console.error("Error fetching orders:", error);
                setError("Không thể tải danh sách đơn hàng.");
            } finally {
                setLoading(false);
            }
        };
        fetchOrders();
    }, [isLoad, page, limit]); // Thêm page và limit vào dependencies

    // Handle delete order
    const handleDelete = async (id) => {
        if (window.confirm("Bạn có chắc chắn muốn xóa đơn hàng này?")) {
            try {
                const result = await OrderServices.delete(id);
                alert(result.message || "Có lỗi xảy ra.");
                setIsLoad(prev => !prev);
            } catch (error) {
                console.error("Lỗi khi xóa đơn hàng:", error);
                alert("Xóa đơn hàng thất bại.");
            }
        }
    };

    // Format date
    const formatDate = (dateString) => {
        if (!dateString) return "N/A";
        return new Date(dateString).toLocaleString('vi-VN');
    };

    // Get status text and color
    const getStatusInfo = (status) => {
        const statusMap = {
            0: { text: "Chờ xác nhận", color: "bg-yellow-100 text-yellow-800" },
            1: { text: "Đã xác nhận", color: "bg-blue-100 text-blue-800" },
            2: { text: "Đang giao hàng", color: "bg-purple-100 text-purple-800" },
            3: { text: "Đã giao hàng", color: "bg-green-100 text-green-800" },
            4: { text: "Đã hủy", color: "bg-red-100 text-red-800" }
        };
        return statusMap[status] || { text: "Không xác định", color: "bg-gray-100 text-gray-800" };
    };

    // Tính toán tổng số trang
    const totalPages = Math.ceil(total / limit);

    if (loading) return <div className="p-6 text-center text-xl">Đang tải...</div>;
    if (error) return <div className="p-6 text-center text-xl text-red-500">{error}</div>;

    return (
        <div className="container mx-auto p-4">
            <div className="bg-white p-6 rounded-lg shadow-lg">
                <div className="flex justify-between items-center mb-6">
                    <h1 className="text-2xl font-bold text-gray-800">Danh sách Đơn hàng</h1>
                    <NavLink to="/admin/order/add" className="bg-green-600 hover:bg-green-700 text-white font-semibold py-2 px-4 rounded-lg flex items-center">
                        <FaPlus className="mr-2" /> Thêm mới
                    </NavLink>
                </div>

                <div className="overflow-x-auto">
                    <table className="min-w-full bg-white">
                        <thead className="bg-gray-800 text-white">
                            <tr>
                                <th className="py-3 px-4 text-center">ID</th>
                                <th className="py-3 px-4 text-left">Tên khách hàng</th>
                                <th className="py-3 px-4 text-left">Email</th>
                                <th className="py-3 px-4 text-left">Số điện thoại</th>
                                <th className="py-3 px-4 text-left">Địa chỉ</th>
                                <th className="py-3 px-4 text-center">Ngày tạo</th>
                                <th className="py-3 px-4 text-center">Trạng thái</th>
                                <th className="py-3 px-4 text-center">Chức năng</th>
                            </tr>
                        </thead>
                        <tbody className="text-gray-700">
                            {orders.length > 0 ? orders.map((order) => {
                                const statusInfo = getStatusInfo(parseInt(order.status));
                                return (
                                    <tr key={order.id} className="border-b hover:bg-gray-50">
                                        <td className="py-3 px-4 text-center font-medium">{order.id}</td>
                                        <td className="py-3 px-4">
                                            <div>
                                                <p className="font-medium">{order.name}</p>
                                                {order.user_id && (<p className="text-sm text-gray-500">ID KH: {order.user_id}</p>)}
                                            </div>
                                        </td>
                                        <td className="py-3 px-4">{order.email}</td>
                                        <td className="py-3 px-4">{order.phone}</td>
                                        <td className="py-3 px-4">
                                            <div className="max-w-xs">
                                                <p className="truncate" title={order.address}>{order.address}</p>
                                            </div>
                                        </td>
                                        <td className="py-3 px-4 text-center text-sm">{formatDate(order.created_at)}</td>
                                        <td className="py-3 px-4 text-center">
                                            <span className={`px-2 py-1 rounded-full text-xs font-medium ${statusInfo.color}`}>{statusInfo.text}</span>
                                        </td>
                                        <td className="py-3 px-4">
                                            <div className="flex justify-center items-center gap-2">
                                                <NavLink to={`/admin/order/show/${order.id}`} className="text-green-600 hover:text-green-800" title="Xem chi tiết"><FaEye size={18} /></NavLink>
                                                <NavLink to={`/admin/order/edit/${order.id}`} className="text-blue-600 hover:text-blue-800" title="Chỉnh sửa"><FaEdit size={18} /></NavLink>
                                                <button type="button" onClick={() => handleDelete(order.id)} className="text-red-600 hover:text-red-800" title="Xóa"><MdDelete size={20} /></button>
                                            </div>
                                        </td>
                                    </tr>
                                );
                            }) : (
                                <tr><td colSpan="8" className="text-center py-8 text-gray-500">Không có đơn hàng nào.</td></tr>
                            )}
                        </tbody>
                    </table>
                </div>

                {/* KHỐI PHÂN TRANG */}
                {total > 0 && totalPages > 1 && (
                     <div className="flex justify-between items-center mt-6">
                        <p className="text-sm text-gray-700">
                            Hiển thị {orders.length} trên tổng số {total} đơn hàng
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
