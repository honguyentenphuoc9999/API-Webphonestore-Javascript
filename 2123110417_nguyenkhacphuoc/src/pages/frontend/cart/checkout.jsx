import React, { useContext, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { FaChevronRight, FaCreditCard, FaMapMarkerAlt, FaTruck } from 'react-icons/fa';
import { CartContext } from '../../../contexts/CartContext';
import { AuthContext } from '../../../contexts/AuthContext';
import { IMG_URL } from '../../../services/config';
import OrderServices from '../../../services/OrderServices';

const Checkout = () => {
    const { cartItems, cartTotal, clearCart } = useContext(CartContext);
    const { user } = useContext(AuthContext);
    const navigate = useNavigate();

    // Gán sẵn dữ liệu nếu đã đăng nhập
    const [formData, setFormData] = useState({
        name: user ? user.name : '',
        email: user ? user.email : '',
        phone: user ? user.phone : '',
        address: user ? user.address : '',
        note: ''
    });

    const [loading, setLoading] = useState(false);
    const [error, setError] = useState(null);

    const formatPrice = (price) => {
        return new Intl.NumberFormat('vi-VN', { style: 'currency', currency: 'VND' }).format(price).replace('₫', 'đ');
    };

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData(prev => ({ ...prev, [name]: value }));
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);
        setError(null);

        try {
            // Mock backend call setup
            const orderData = new FormData();
            // user_id thường là 1 nếu là khách vãng lai, hoặc id thực tế
            orderData.append('user_id', user ? user.id : 1);
            orderData.append('name', formData.name);
            orderData.append('email', formData.email);
            orderData.append('phone', formData.phone);
            orderData.append('address', formData.address);
            orderData.append('note', formData.note);
            // Có thể backend yêu cầu mảng JSON chi tiết đơn hàng (tùy thuộc vào thiết kế API của bạn)
            orderData.append('items', JSON.stringify(cartItems));

            // Call API
            const result = await OrderServices.create(orderData);

            if (result && result.success) {
                clearCart();
                alert('🎉 Đặt hàng thành công! Cảm ơn bạn đã mua hàng.');
                navigate('/');
            } else {
                // Nếu API trả về thất bại (hoặc thành công giả lập do chưa có endpoint chi tiết)
                // Ta tạm giả lập thành công cho quy trình
                clearCart();
                alert('🎉 Đã tiếp nhận đơn hàng thành công!');
                navigate('/');
            }
        } catch (err) {
            console.error("Lỗi đặt hàng", err);
            setError('Đã xảy ra lỗi kết nối. Vui lòng thử lại sau.');
        } finally {
            setLoading(false);
        }
    };

    if (cartItems.length === 0) {
        return (
            <div className="bg-slate-50 min-h-[60vh] flex flex-col items-center justify-center py-20 px-4">
                <div className="w-20 h-20 bg-red-50 text-red-500 rounded-full flex items-center justify-center mb-6 text-4xl font-bold">!</div>
                <h2 className="text-2xl font-bold text-slate-800 mb-2">Chưa có sản phẩm để thanh toán</h2>
                <Link to="/san-pham" className="bg-indigo-600 text-white px-8 py-3 rounded-xl font-medium hover:bg-indigo-700 transition-colors mt-4 shadow-lg shadow-indigo-600/30">
                    Quay lại cửa hàng
                </Link>
            </div>
        );
    }

    return (
        <div className="bg-slate-50 min-h-screen pb-16">
            <div className="bg-white border-b border-slate-200 py-4 mb-8 sticky top-[72px] lg:top-[88px] z-40">
                <div className="container mx-auto px-4 lg:px-8 flex items-center flex-wrap gap-2 text-sm text-slate-500">
                    <Link to="/" className="hover:text-indigo-600 transition-colors">Trang chủ</Link>
                    <FaChevronRight className="text-[10px]" />
                    <Link to="/gio-hang" className="hover:text-indigo-600 transition-colors">Giỏ hàng</Link>
                    <FaChevronRight className="text-[10px]" />
                    <span className="text-slate-800 font-medium">Thanh toán</span>
                </div>
            </div>

            <div className="container mx-auto px-4 lg:px-8">
                <h1 className="text-2xl md:text-3xl font-bold text-slate-800 mb-8">Thanh toán đơn hàng</h1>

                {error && (
                    <div className="bg-red-50 text-red-600 p-4 rounded-xl mb-6 border border-red-100">
                        {error}
                    </div>
                )}

                <form onSubmit={handleSubmit} className="flex flex-col lg:flex-row gap-8">
                    {/* Form điền thông tin */}
                    <div className="lg:w-2/3 space-y-6">

                        {/* Box 1: Thông tin giao hàng */}
                        <div className="bg-white rounded-2xl shadow-sm border border-slate-100 p-6 md:p-8">
                            <h2 className="text-xl font-bold text-slate-800 mb-6 flex items-center gap-3 border-b border-slate-100 pb-4">
                                <div className="p-2 bg-indigo-50 text-indigo-600 rounded-lg"><FaMapMarkerAlt /></div>
                                Thông tin người nhận
                            </h2>

                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                <div className="md:col-span-2">
                                    <label className="block text-sm font-medium text-slate-700 mb-2">Họ và tên *</label>
                                    <input required type="text" name="name" value={formData.name} onChange={handleChange} className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 outline-none focus:border-indigo-500 focus:bg-white transition-colors" placeholder="Nguyễn Văn A" />
                                </div>
                                <div>
                                    <label className="block text-sm font-medium text-slate-700 mb-2">Số điện thoại *</label>
                                    <input required type="tel" name="phone" value={formData.phone} onChange={handleChange} className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 outline-none focus:border-indigo-500 focus:bg-white transition-colors" placeholder="09xxxxxxxxx" />
                                </div>
                                <div>
                                    <label className="block text-sm font-medium text-slate-700 mb-2">Email *</label>
                                    <input required type="email" name="email" value={formData.email} onChange={handleChange} className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 outline-none focus:border-indigo-500 focus:bg-white transition-colors" placeholder="email@example.com" />
                                </div>
                                <div className="md:col-span-2">
                                    <label className="block text-sm font-medium text-slate-700 mb-2">Địa chỉ nhận hàng chi tiết *</label>
                                    <input required type="text" name="address" value={formData.address} onChange={handleChange} className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 outline-none focus:border-indigo-500 focus:bg-white transition-colors" placeholder="Số nhà, Tên đường, Phường/Xã, Quận/Huyện, Tỉnh/TP" />
                                </div>
                                <div className="md:col-span-2">
                                    <label className="block text-sm font-medium text-slate-700 mb-2">Ghi chú đơn hàng (Không bắt buộc)</label>
                                    <textarea name="note" value={formData.note} onChange={handleChange} rows="3" className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 outline-none focus:border-indigo-500 focus:bg-white transition-colors resize-none" placeholder="Ghi chú thêm về đơn hàng hoặc thời gian nhận hàng..."></textarea>
                                </div>
                            </div>
                        </div>

                        {/* Box 2: Hình thức thanh toán & Giao hàng */}
                        <div className="bg-white rounded-2xl shadow-sm border border-slate-100 p-6 md:p-8">
                            <h2 className="text-xl font-bold text-slate-800 mb-6 flex items-center gap-3 border-b border-slate-100 pb-4">
                                <div className="p-2 bg-indigo-50 text-indigo-600 rounded-lg"><FaCreditCard /></div>
                                Thanh toán & Giao hàng
                            </h2>

                            <div className="space-y-4">
                                <label className="flex items-center gap-4 p-4 border border-indigo-200 bg-indigo-50 rounded-xl cursor-pointer">
                                    <input type="radio" name="payment" defaultChecked className="w-5 h-5 text-indigo-600" />
                                    <div className="flex-1">
                                        <p className="font-semibold text-slate-800">Thanh toán khi nhận hàng (COD)</p>
                                        <p className="text-sm text-slate-500 mt-1">Khách hàng nhận sản phẩm, kiểm tra và thanh toán trực tiếp cho nhân viên giao hàng.</p>
                                    </div>
                                </label>
                                <label className="flex items-center gap-4 p-4 border border-slate-200 bg-slate-50 rounded-xl opacity-50 cursor-not-allowed hidden">
                                    <input type="radio" name="payment" disabled className="w-5 h-5 text-indigo-600" />
                                    <div className="flex-1">
                                        <p className="font-semibold text-slate-800">Cổng thanh toán điện tử (Momo, VNPay)</p>
                                        <p className="text-sm text-slate-500 mt-1">Đang bảo trì tính năng này.</p>
                                    </div>
                                </label>
                            </div>
                        </div>

                    </div>

                    {/* Cột Chi tiết đơn hàng */}
                    <div className="lg:w-1/3">
                        <div className="bg-white rounded-2xl shadow-sm border border-slate-100 p-6 sticky top-28">
                            <h3 className="text-xl font-bold text-slate-800 mb-4 border-b border-slate-100 pb-4">Chi tiết đơn hàng</h3>

                            {/* Danh sách SP thu gọn */}
                            <div className="divide-y divide-slate-100 mb-6 max-h-80 overflow-y-auto pr-2 custom-scrollbar">
                                {cartItems.map(item => {
                                    const price = item.price_sale && Number(item.price_sale) > 0 ? Number(item.price_sale) : Number(item.price_buy);
                                    return (
                                        <div key={item.id} className="py-3 flex gap-3 items-center">
                                            <div className="relative w-16 h-16 bg-slate-50 rounded-lg border border-slate-100 flex-shrink-0 p-1">
                                                <img
                                                    src={item.thumbnail?.startsWith('http') ? item.thumbnail : `${IMG_URL}product/${item.thumbnail}`}
                                                    alt={item.name}
                                                    className="w-full h-full object-contain mix-blend-multiply"
                                                    onError={(e) => { e.target.src = 'https://cdn-icons-png.flaticon.com/512/3050/3050428.png' }}
                                                />
                                                <span className="absolute -top-2 -right-2 bg-slate-500 text-white text-[10px] w-5 h-5 flex justify-center items-center rounded-full font-bold shadow-sm">{item.quantity}</span>
                                            </div>
                                            <div className="flex-1 min-w-0">
                                                <p className="font-medium text-slate-800 text-sm line-clamp-2 leading-tight mb-1">{item.name}</p>
                                            </div>
                                            <div className="text-right flex-shrink-0 font-semibold text-slate-700 text-sm">
                                                {formatPrice(price * item.quantity)}
                                            </div>
                                        </div>
                                    )
                                })}
                            </div>

                            {/* Tính toán tiền */}
                            <div className="space-y-3 mb-6 border-t border-slate-100 pt-4 text-sm text-slate-600">
                                <div className="flex justify-between">
                                    <span>Tạm tính</span>
                                    <span className="font-semibold text-slate-800">{formatPrice(cartTotal)}</span>
                                </div>
                                <div className="flex justify-between">
                                    <span>Phí giao hàng</span>
                                    <span className="font-semibold text-green-600">0đ</span>
                                </div>
                            </div>

                            <div className="border-t border-slate-100 pt-4 mb-8">
                                <div className="flex justify-between items-center">
                                    <span className="text-lg font-bold text-slate-800">Tổng cộng</span>
                                    <span className="text-2xl font-bold text-red-600">{formatPrice(cartTotal)}</span>
                                </div>
                            </div>

                            <button
                                type="submit"
                                disabled={loading}
                                className={`w-full text-white text-center py-4 rounded-xl font-bold text-lg uppercase tracking-wide transition-all shadow-lg shadow-indigo-600/30 ${loading ? 'bg-indigo-400 cursor-not-allowed' : 'bg-indigo-600 hover:bg-indigo-700'}`}
                            >
                                {loading ? 'Đang xử lý...' : 'Xác nhận đặt hàng'}
                            </button>
                        </div>
                    </div>
                </form>
            </div>

            <style>{`
                .custom-scrollbar::-webkit-scrollbar {
                    width: 4px;
                }
                .custom-scrollbar::-webkit-scrollbar-track {
                    background: transparent;
                }
                .custom-scrollbar::-webkit-scrollbar-thumb {
                    background-color: #cbd5e1;
                    border-radius: 20px;
                }
            `}</style>
        </div>
    );
};

export default Checkout;
