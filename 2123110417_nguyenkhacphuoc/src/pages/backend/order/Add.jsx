// src/pages/backend/order/Add.jsx
import React, { useState } from "react";
import { NavLink, useNavigate } from "react-router";
import OrderServices from "../../../services/OrderServices";

function Add() {
    let navigate = useNavigate();
    
    // Order form fields
    const [user_id, setUserId] = useState("");
    const [name, setName] = useState("");
    const [email, setEmail] = useState("");
    const [phone, setPhone] = useState("");
    const [address, setAddress] = useState("");
    const [status, setStatus] = useState("0");

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            const order = new FormData();
            order.append("user_id", user_id);
            order.append("name", name);
            order.append("email", email);
            order.append("phone", phone);
            order.append("address", address);
            order.append("status", status);
            
            const result = await OrderServices.create(order);
            if (result && result.success !== false) {
                alert("Thêm đơn hàng thành công!");
                navigate("/admin/order");
            } else {
                alert("Thêm đơn hàng thất bại: " + (result?.message || "Lỗi không xác định"));
            }
        } catch (error) {
            console.error("Lỗi khi thêm đơn hàng:", error);
            alert("Thêm đơn hàng thất bại: " + (error.response?.data?.message || "Lỗi không xác định"));
        }
    };

    return (
        <div className="container mx-auto p-6 bg-white rounded shadow">
            <div className="flex items-center justify-between bg-white shadow mb-6">
                <h1 className="text-xl font-bold">Thêm mới Đơn hàng</h1>
                <NavLink to="/admin/order" className="px-4 py-2 bg-gray-200 rounded hover:bg-gray-300">
                    Quay lại
                </NavLink>
            </div>
            
            <form onSubmit={handleSubmit}>
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                    {/* Thông tin khách hàng */}
                    <div className="bg-white p-6 rounded-lg shadow">
                        <h3 className="text-lg font-semibold mb-4">Thông tin khách hàng</h3>
                        
                        <div className="mb-4">
                            <label className="block mb-2 font-medium">ID Khách hàng</label>
                            <input
                                type="number"
                                name="user_id"
                                value={user_id}
                                onChange={(e) => setUserId(e.target.value)}
                                className="w-full border rounded px-3 py-2 focus:border-blue-400"
                                placeholder="Để trống nếu khách vãng lai"
                            />
                        </div>

                        <div className="mb-4">
                            <label className="block mb-2 font-medium">Tên khách hàng *</label>
                            <input
                                type="text"
                                name="name"
                                value={name}
                                onChange={(e) => setName(e.target.value)}
                                className="w-full border rounded px-3 py-2 focus:border-blue-400" 
                                required
                            />
                        </div>

                        <div className="mb-4">
                            <label className="block mb-2 font-medium">Email *</label>
                            <input
                                type="email"
                                name="email"
                                value={email}
                                onChange={(e) => setEmail(e.target.value)}
                                className="w-full border rounded px-3 py-2 focus:border-blue-400"
                                required
                            />
                        </div>

                        <div className="mb-4">
                            <label className="block mb-2 font-medium">Số điện thoại *</label>
                            <input
                                type="tel"
                                name="phone"
                                value={phone}
                                onChange={(e) => setPhone(e.target.value)}
                                className="w-full border rounded px-3 py-2 focus:border-blue-400"
                                required
                            />
                        </div>

                        <div className="mb-4">
                            <label className="block mb-2 font-medium">Địa chỉ giao hàng *</label>
                            <textarea
                                name="address"
                                value={address}
                                onChange={(e) => setAddress(e.target.value)}
                                className="w-full border rounded px-3 py-2 focus:border-blue-400"
                                rows="3"
                                required
                            />
                        </div>
                    </div>

                    {/* Thông tin đơn hàng */}
                    <div className="bg-white p-6 rounded-lg shadow">
                        <h3 className="text-lg font-semibold mb-4">Thông tin đơn hàng</h3>
                        
                        <div className="mb-4">
                            <label className="block mb-2 font-medium">Trạng thái đơn hàng</label>
                            <select
                                name="status"
                                value={status}
                                onChange={(e) => setStatus(e.target.value)}
                                className="w-full border rounded px-3 py-2 focus:border-blue-400"
                            >
                                <option value="0">Chờ xác nhận</option>
                                <option value="1">Đã xác nhận</option>
                                <option value="2">Đang giao hàng</option>
                                <option value="3">Đã giao hàng</option>
                                <option value="4">Đã hủy</option>
                            </select>
                        </div>

                        <div className="mb-6">
                            <div className="bg-gray-50 p-4 rounded-lg">
                                <h4 className="font-medium mb-2">Ghi chú:</h4>
                                <ul className="text-sm text-gray-600 space-y-1">
                                    <li>• ID Khách hàng: Để trống nếu là khách vãng lai</li>
                                    <li>• Trạng thái mặc định: Chờ xác nhận</li>
                                    <li>• Sau khi tạo đơn hàng, bạn có thể thêm sản phẩm vào đơn</li>
                                </ul>
                            </div>
                        </div>

                        <button
                            type="submit"
                            className="w-full px-6 py-3 bg-blue-600 text-white rounded hover:bg-blue-700 font-medium"
                        >
                            Tạo đơn hàng
                        </button>
                    </div>
                </div>
            </form>
        </div>
    );
}

export default Add;