import React, { useContext } from 'react';
import { Link } from 'react-router-dom';
import { FaShoppingCart, FaStar } from 'react-icons/fa';
import { IMG_URL } from '../../../services/config';
import { CartContext } from '../../../contexts/CartContext';

const ProductCard = ({ product }) => {
    const { addToCart } = useContext(CartContext);

    if (!product) return null;

    const formatPrice = (price) => {
        const numericPrice = Number(price);
        if (isNaN(numericPrice)) return 'Liên hệ';
        return new Intl.NumberFormat('vi-VN', { style: 'currency', currency: 'VND' }).format(numericPrice).replace('₫', 'đ');
    };

    const hasSale = product.price_sale && Number(product.price_sale) > 0 && Number(product.price_sale) < Number(product.price_buy);
    const displayPrice = hasSale ? product.price_sale : product.price_buy;
    const originalPrice = hasSale ? product.price_buy : null;

    // Tính phần trăm giảm giá
    const discountPercent = hasSale ? Math.round(((originalPrice - displayPrice) / originalPrice) * 100) : 0;

    return (
        <div className="group bg-white rounded-2xl border border-slate-100 shadow-sm hover:shadow-xl hover:shadow-indigo-600/10 transition-all duration-300 overflow-hidden flex flex-col h-full relative">

            {/* Nhãn Sale */}
            {hasSale && (
                <div className="absolute top-3 right-3 z-10 bg-red-500 text-white text-xs font-bold px-2.5 py-1 rounded-full shadow-sm">
                    -{discountPercent}%
                </div>
            )}

            {/* Vùng Hình Ảnh */}
            <Link to={`/san-pham/${product.slug || product.id}`} className="block relative overflow-hidden bg-slate-50 pt-[100%]">
                <img
                    src={product.thumbnail?.startsWith('http') ? product.thumbnail : `${IMG_URL}product/${product.thumbnail}`}
                    alt={product.name}
                    className="absolute inset-0 w-full h-full object-contain p-6 group-hover:scale-110 transition-transform duration-500"
                    onError={(e) => { e.target.src = 'https://cdn-icons-png.flaticon.com/512/3050/3050428.png' }}
                />

                {/* Nút hành động nổi lên khi hover */}
                <div className="absolute inset-x-0 bottom-0 p-4 opacity-0 group-hover:opacity-100 translate-y-4 group-hover:translate-y-0 transition-all duration-300 flex justify-center z-20">
                    <button
                        onClick={(e) => {
                            e.preventDefault();
                            addToCart(product, 1);
                            alert("Đã thêm vào giỏ hàng thành công!"); // Temporary alert
                        }}
                        className="bg-indigo-600 hover:bg-indigo-700 text-white shadow-lg w-full py-2.5 rounded-xl font-medium flex items-center justify-center gap-2 transition-colors transform active:scale-95 cursor-pointer"
                    >
                        <FaShoppingCart /> Thêm vào giỏ
                    </button>
                </div>
                {/* Overlay làm mờ nhẹ phần ảnh phía dưới khi hover */}
                <div className="absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-slate-900/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none"></div>
            </Link>

            {/* Vùng Thông Tin */}
            <div className="p-4 md:p-5 flex flex-col flex-grow bg-white z-10">
                <div className="flex items-center gap-1 mb-2 text-amber-400 text-xs">
                    <FaStar /><FaStar /><FaStar /><FaStar /><FaStar />
                    <span className="text-slate-400 ml-1">(Đã bán 120)</span>
                </div>

                <h3 className="font-semibold text-sm md:text-base text-slate-800 line-clamp-2 mb-3 group-hover:text-indigo-600 transition-colors flex-grow">
                    <Link to={`/san-pham/${product.slug || product.id}`}>
                        {product.name}
                    </Link>
                </h3>

                <div className="mt-auto">
                    <div className="flex flex-col min-[480px]:flex-row min-[480px]:items-center gap-1 min-[480px]:gap-3">
                        <p className="text-red-500 font-bold text-base md:text-lg tracking-tight">
                            {formatPrice(displayPrice)}
                        </p>
                        {originalPrice && (
                            <p className="text-slate-400 line-through text-xs md:text-sm">
                                {formatPrice(originalPrice)}
                            </p>
                        )}
                    </div>
                </div>
            </div>

        </div>
    )
}
export default ProductCard;
