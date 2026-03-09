import React, { useContext } from 'react';
import { Link } from 'react-router-dom';
import { FaTrash, FaChevronRight } from 'react-icons/fa';
import { CartContext } from '../../../contexts/CartContext';
import { IMG_URL } from '../../../services/config';

const Cart = () => {
    const { cartItems, updateQuantity, removeFromCart, cartTotal } = useContext(CartContext);

    const formatPrice = (price) => {
        return new Intl.NumberFormat('vi-VN', { style: 'currency', currency: 'VND' }).format(price).replace('₫', 'đ');
    };

    if (cartItems.length === 0) {
        return (
            <div className="bg-slate-50 min-h-[60vh] flex flex-col items-center justify-center py-20 px-4">
                <div className="w-48 h-48 bg-white rounded-full flex items-center justify-center mb-6 shadow-sm border border-slate-100">
                    <img src="https://cdn-icons-png.flaticon.com/512/11329/11329060.png" alt="Empty Cart" className="w-24 h-24 opacity-50" />
                </div>
                <h2 className="text-2xl font-bold text-slate-800 mb-2">Giỏ hàng trống</h2>
                <p className="text-slate-500 mb-8 text-center max-w-md">Không có sản phẩm nào trong giỏ hàng của bạn. Quay lại cửa hàng để tiếp tục mua sắm nhé!</p>
                <Link to="/san-pham" className="bg-indigo-600 text-white px-8 py-3 rounded-xl font-medium hover:bg-indigo-700 transition-colors shadow-lg shadow-indigo-600/30">
                    Tiếp tục mua sắm
                </Link>
            </div>
        );
    }

    return (
        <div className="bg-slate-50 min-h-screen pb-16">
            <div className="bg-white border-b border-slate-200 py-4 mb-8">
                <div className="container mx-auto px-4 lg:px-8 flex items-center flex-wrap gap-2 text-sm text-slate-500">
                    <Link to="/" className="hover:text-indigo-600 transition-colors">Trang chủ</Link>
                    <FaChevronRight className="text-[10px]" />
                    <span className="text-slate-800 font-medium">Giỏ hàng của bạn</span>
                </div>
            </div>

            <div className="container mx-auto px-4 lg:px-8">
                <h1 className="text-2xl md:text-3xl font-bold text-slate-800 mb-8">Giỏ hàng ({cartItems.length} sản phẩm)</h1>

                <div className="flex flex-col lg:flex-row gap-8">
                    {/* Cột danh sách sản phẩm */}
                    <div className="lg:w-2/3">
                        <div className="bg-white rounded-2xl shadow-sm border border-slate-100 overflow-hidden">
                            {/* Tiêu đề cột (Desktop) */}
                            <div className="hidden md:grid grid-cols-12 gap-4 p-4 bg-slate-50 border-b border-slate-100 text-sm font-semibold text-slate-600">
                                <div className="col-span-6">Sản phẩm</div>
                                <div className="col-span-2 text-center">Đơn giá</div>
                                <div className="col-span-2 text-center">Số lượng</div>
                                <div className="col-span-2 text-right">Thành tiền</div>
                            </div>

                            {/* Danh sách */}
                            <div className="divide-y divide-slate-100">
                                {cartItems.map((item) => {
                                    const price = item.price_sale && Number(item.price_sale) > 0 ? Number(item.price_sale) : Number(item.price_buy);

                                    return (
                                        <div key={item.id} className="p-4 md:p-6 grid grid-cols-1 md:grid-cols-12 gap-4 md:gap-6 items-center flex-col md:flex-row relative">
                                            {/* Nút xóa Mobile/Desktop */}
                                            <button
                                                onClick={() => removeFromCart(item.id)}
                                                className="absolute top-4 right-4 md:static md:hidden text-slate-400 hover:text-red-500 transition-colors bg-slate-50 p-2 rounded-lg"
                                            >
                                                <FaTrash />
                                            </button>

                                            {/* SP Info */}
                                            <div className="col-span-1 md:col-span-6 flex items-center gap-4">
                                                <Link to={`/san-pham/${item.slug || item.id}`} className="w-20 h-20 md:w-24 md:h-24 bg-slate-50 rounded-xl border border-slate-100 p-2 flex-shrink-0">
                                                    <img
                                                        src={item.thumbnail?.startsWith('http') ? item.thumbnail : `${IMG_URL}product/${item.thumbnail}`}
                                                        alt={item.name}
                                                        className="w-full h-full object-contain mix-blend-multiply"
                                                        onError={(e) => { e.target.src = 'https://cdn-icons-png.flaticon.com/512/3050/3050428.png' }}
                                                    />
                                                </Link>
                                                <div className="flex flex-col pr-8 md:pr-0">
                                                    <Link to={`/san-pham/${item.slug || item.id}`} className="font-semibold text-slate-800 hover:text-indigo-600 transition-colors line-clamp-2 md:text-lg mb-1">
                                                        {item.name}
                                                    </Link>
                                                    <button onClick={() => removeFromCart(item.id)} className="text-sm text-slate-400 hover:text-red-500 text-left hidden md:inline-block w-fit mt-2 font-medium">
                                                        Xóa sản phẩm
                                                    </button>
                                                </div>
                                            </div>

                                            {/* Đơn giá Mobile */}
                                            <div className="md:hidden flex justify-between items-center text-sm font-medium mt-2">
                                                <span className="text-slate-500">Đơn giá:</span>
                                                <span className="text-slate-800">{formatPrice(price)}</span>
                                            </div>

                                            {/* Đơn giá Desktop */}
                                            <div className="hidden md:block col-span-2 text-center font-bold text-slate-700">
                                                {formatPrice(price)}
                                            </div>

                                            {/* Số lượng */}
                                            <div className="col-span-1 md:col-span-2 flex justify-between items-center">
                                                <span className="md:hidden text-sm font-medium text-slate-500">Số lượng:</span>
                                                <div className="flex items-center bg-slate-50 border border-slate-200 rounded-lg overflow-hidden h-10 md:mx-auto">
                                                    <button
                                                        onClick={() => updateQuantity(item.id, item.quantity - 1)}
                                                        className="w-8 h-full flex items-center justify-center text-slate-500 hover:bg-slate-200 hover:text-indigo-600 transition-colors"
                                                    >-</button>
                                                    <input
                                                        type="text"
                                                        value={item.quantity}
                                                        readOnly
                                                        className="w-10 h-full text-center bg-transparent text-sm font-bold text-slate-800 outline-none border-x border-slate-200"
                                                    />
                                                    <button
                                                        onClick={() => updateQuantity(item.id, item.quantity + 1)}
                                                        className="w-8 h-full flex items-center justify-center text-slate-500 hover:bg-slate-200 hover:text-indigo-600 transition-colors"
                                                    >+</button>
                                                </div>
                                            </div>

                                            {/* Thành tiền Mobile */}
                                            <div className="md:hidden flex justify-between items-center text-sm font-bold mt-2 pt-4 border-t border-slate-100">
                                                <span className="text-slate-800">Thành tiền:</span>
                                                <span className="text-red-600 text-base">{formatPrice(price * item.quantity)}</span>
                                            </div>

                                            {/* Thành tiền Desktop */}
                                            <div className="hidden md:block col-span-2 text-right font-bold text-red-600 text-lg">
                                                {formatPrice(price * item.quantity)}
                                            </div>
                                        </div>
                                    )
                                })}
                            </div>
                        </div>
                    </div>

                    {/* Cột Tổng Kết (Tóm tắt đơn hàng) */}
                    <div className="lg:w-1/3">
                        <div className="bg-white rounded-2xl shadow-sm border border-slate-100 p-6 sticky top-24">
                            <h3 className="text-xl font-bold text-slate-800 mb-6 border-b border-slate-100 pb-4">Tóm tắt đơn hàng</h3>

                            <div className="space-y-4 mb-6 text-slate-600">
                                <div className="flex justify-between">
                                    <span>Tạm tính ({cartItems.length} sản phẩm)</span>
                                    <span className="font-semibold text-slate-800">{formatPrice(cartTotal)}</span>
                                </div>
                                <div className="flex justify-between">
                                    <span>Phí giao hàng</span>
                                    <span className="font-semibold text-green-600">Miễn phí</span>
                                </div>
                            </div>

                            <div className="border-t border-slate-100 pt-4 mb-8">
                                <div className="flex justify-between items-center">
                                    <span className="text-lg font-bold text-slate-800">Tổng cộng</span>
                                    <span className="text-2xl font-bold text-red-600">{formatPrice(cartTotal)}</span>
                                </div>
                                <p className="text-right text-xs text-slate-400 mt-1">(Đã bao gồm VAT nếu có)</p>
                            </div>

                            <Link to="/thanh-toan" className="block w-full bg-indigo-600 text-white text-center py-4 rounded-xl font-bold text-lg hover:bg-indigo-700 transition-colors shadow-lg shadow-indigo-600/30 uppercase tracking-wide">
                                Tiến hành thanh toán
                            </Link>

                            <Link to="/san-pham" className="block w-full text-center mt-4 text-indigo-600 font-medium hover:text-indigo-800 transition-colors text-sm">
                                Quay lại mua thêm sản phẩm khác
                            </Link>
                        </div>
                    </div>

                </div>
            </div>
        </div>
    );
};

export default Cart;
