// src/pages/backend/order/Edit.jsx
import React, { useEffect, useState } from "react";
import { NavLink, useNavigate, useParams } from "react-router-dom";
import OrderServices from "../../../services/OrderServices";
import { FaSave, FaShoppingBag, FaArrowLeft, FaUser, FaInfoCircle } from "react-icons/fa";

function Edit() {
    const navigate = useNavigate();
    const { id } = useParams();

    // State cho các trường của form
    const [user_id, setUserId] = useState("");
    const [name, setName] = useState("");
    const [email, setEmail] = useState("");
    const [phone, setPhone] = useState("");
    const [address, setAddress] = useState("");
    const [status, setStatus] = useState("0");
    const [submitting, setSubmitting] = useState(false);

    useEffect(() => {
        (async () => {
            try {
                const orderData = await OrderServices.row(id);
                if (orderData) {
                    setUserId(orderData.user_id || "");
                    setName(orderData.name || "");
                    setEmail(orderData.email || "");
                    setPhone(orderData.phone || "");
                    setAddress(orderData.address || "");
                    setStatus(orderData.status || "0");
                }
            } catch (error) {
                console.error("Error fetching order:", error);
                alert("Không thể tải dữ liệu đơn hàng.");
                navigate("/admin/order");
            }
        })();
    }, [id, navigate]);

    // Hàm xử lý nhập số điện thoại với các ràng buộc
    const handlePhoneChange = (e) => {
        const value = e.target.value;
        const numericValue = value.replace(/[^0-9]/g, '').slice(0, 10);
        setPhone(numericValue);
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        if (!/^0[0-9]{9}$/.test(phone)) {
            alert("Số điện thoại không hợp lệ. Phải là 10 số và bắt đầu bằng 0.");
            return;
        }

        setSubmitting(true);
        try {
            const order = new FormData();
            order.append("id", id);
            order.append("email", email);
            order.append("phone", phone);
            order.append("address", address);
            order.append("status", status);

            const result = await OrderServices.update(order);
            if (result && result.success === true) {
                alert(result.message || "Cập nhật đơn hàng thành công!");
                navigate("/admin/order");
            } else {
                alert("Cập nhật đơn hàng thất bại: " + (result?.message || "Lỗi không xác định"));
            }
        } catch (error) {
            console.error("Lỗi khi cập nhật đơn hàng:", error);
            alert("Cập nhật đơn hàng thất bại.");
        } finally {
            setSubmitting(false);
        }
    };

    return (
        <div className="container mx-auto p-6 bg-gray-50 min-h-screen">
            <div className="bg-white p-6 rounded-lg shadow-lg overflow-hidden">
                <div className="flex items-center justify-between mb-6 border-b pb-4">
                    <h1 className="text-2xl font-bold text-gray-800 flex items-center gap-3">
                        <FaShoppingBag className="text-gray-500" /> Chỉnh sửa Đơn hàng: #{id}
                    </h1>
                    <NavLink to="/admin/order" className="px-4 py-2 bg-gray-200 text-gray-700 rounded-lg hover:bg-gray-300 transition-colors flex items-center gap-2 font-medium">
                        <FaArrowLeft /> Quay lại
                    </NavLink>
                </div>

                <form onSubmit={handleSubmit}>
                    <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                        {/* Thông tin khách hàng */}
                        <div className="lg:col-span-2 space-y-6">
                            <div className="bg-gray-50/50 rounded-xl p-6 border border-gray-200">
                                <h3 className="text-lg font-semibold mb-6 text-gray-700 border-b pb-2 flex items-center"><FaUser className="mr-3 text-gray-500" />Thông tin khách hàng</h3>

                                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                    <div className="mb-4">
                                        <label className="block mb-2 font-medium text-gray-700">ID Khách hàng</label>
                                        <p className="w-full border border-gray-300 rounded-lg px-4 py-2.5 bg-gray-100 text-gray-500 cursor-not-allowed">
                                            {user_id ? `#${user_id}` : "Khách vãng lai"}
                                        </p>
                                    </div>
                                    <div className="mb-4">
                                        <label className="block mb-2 font-medium text-gray-700">Tên khách hàng</label>
                                        <p className="w-full border border-gray-300 rounded-lg px-4 py-2.5 bg-gray-100 text-gray-500 cursor-not-allowed font-medium">
                                            {name}
                                        </p>
                                    </div>
                                </div>

                                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                    <div className="mb-4">
                                        <label className="block mb-2 font-medium text-gray-700">Email *</label>
                                        <input type="email" name="email" value={email} onChange={(e) => setEmail(e.target.value)} className="w-full border border-gray-300 rounded-lg px-4 py-2.5 focus:ring-2 focus:ring-blue-500 outline-none transition-all" required />
                                    </div>
                                    <div className="mb-4">
                                        <label className="block mb-2 font-medium text-gray-700">Số điện thoại *</label>
                                        <input type="text" name="phone" value={phone} onChange={handlePhoneChange} className="w-full border border-gray-300 rounded-lg px-4 py-2.5 focus:ring-2 focus:ring-blue-500 outline-none transition-all" required maxLength="10" pattern="^0[0-9]{9}$" title="Số điện thoại phải có 10 chữ số và bắt đầu bằng 0." />
                                    </div>
                                </div>

                                <div>
                                    <label className="block mb-2 font-medium text-gray-700">Địa chỉ giao hàng *</label>
                                    <textarea name="address" value={address} onChange={(e) => setAddress(e.target.value)} className="w-full border border-gray-300 rounded-lg px-4 py-2.5 focus:ring-2 focus:ring-blue-500 outline-none transition-all" rows="3" required />
                                </div>
                            </div>
                        </div>

                        {/* Thông tin đơn hàng */}
                        <div className="space-y-6">
                            <div className="bg-gray-50/50 rounded-xl p-6 border border-gray-200">
                                <h3 className="text-lg font-semibold mb-4 text-gray-700 border-b pb-2 flex items-center"><FaInfoCircle className="mr-3 text-gray-500" />Tình trạng</h3>

                                <div className="mb-4">
                                    <label className="block mb-2 font-medium text-gray-700">Trạng thái đơn hàng</label>
                                    <select name="status" value={status} onChange={(e) => setStatus(e.target.value)} className="w-full border border-gray-300 rounded-lg px-4 py-2.5 focus:ring-2 focus:ring-blue-500 outline-none bg-white">
                                        <option value="0">Chờ xác nhận</option>
                                        <option value="1">Đã xác nhận</option>
                                        <option value="2">Đang giao hàng</option>
                                        <option value="3">Đã giao hàng</option>
                                        <option value="4">Đã hủy</option>
                                    </select>
                                </div>
                            </div>
                        </div>
                    </div>

                    <div className="mt-8 flex justify-end border-t pt-6 gap-3">
                        <button type="submit" className="px-8 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 font-medium disabled:bg-blue-400 flex items-center gap-2 shadow-md shadow-blue-500/30 transition-colors" disabled={submitting}>
                            {submitting ? 'Đang xử lý...' : <><FaSave className="text-lg" /> Cập nhật đơn hàng</>}
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
}

export default Edit;
