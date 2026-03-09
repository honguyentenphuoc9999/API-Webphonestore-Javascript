// src/pages/frontend/product/detail.jsx
import React, { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import ProductServices from '../../../services/ProductServices';
import { IMG_URL } from '../../../services/config';
import ProductCard from '../home/ProductCard';
import { FaShoppingCart, FaChevronRight, FaStar, FaCheckCircle, FaTruck, FaShieldAlt, FaUndo } from 'react-icons/fa';
import { CartContext } from '../../../contexts/CartContext';

const ProductDetailPage = () => {
    const { slug } = useParams();
    const [product, setProduct] = useState(null);
    const [relatedProducts, setRelatedProducts] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const [quantity, setQuantity] = useState(1);
    const { addToCart } = React.useContext(CartContext);

    useEffect(() => {
        const fetchData = async () => {
            setLoading(true);
            setError(null);
            try {
                const result = await ProductServices.getBySlug(slug);
                if (result && result.success) {
                    setProduct(result.product);
                    setRelatedProducts(result.related_products || []);
                } else {
                    setError(result?.message || 'Không tìm thấy sản phẩm.');
                }
                setLoading(false);
            } catch (err) {
                setError('Đã xảy ra lỗi khi tải dữ liệu.');
                console.error(err);
                setLoading(false);
            }
        };

        fetchData();
        window.scrollTo({ top: 0, behavior: 'smooth' });
    }, [slug]);

    const formatPrice = (price) => {
        const numericPrice = Number(price);
        if (isNaN(numericPrice)) return 'Liên hệ';
        return new Intl.NumberFormat('vi-VN', { style: 'currency', currency: 'VND' }).format(numericPrice).replace('₫', 'đ');
    };

    const handleQuantity = (type) => {
        if (type === 'minus' && quantity > 1) {
            setQuantity(quantity - 1);
        } else if (type === 'plus' && quantity < 10) {
            setQuantity(quantity + 1);
        }
    }

    if (loading) {
        return (
            <div className="bg-slate-50 min-h-screen py-10 flex justify-center">
                <div className="flex flex-col items-center">
                    <div className="w-16 h-16 border-4 border-slate-200 border-t-indigo-600 rounded-full animate-spin"></div>
                    <p className="mt-4 text-slate-500 font-medium">Đang tải thông tin sản phẩm...</p>
                </div>
            </div>
        );
    }

    if (error || !product) {
        return (
            <div className="bg-slate-50 min-h-screen flex items-center justify-center py-20">
                <div className="bg-white p-8 rounded-2xl shadow-sm text-center max-w-md w-full mx-4">
                    <div className="w-20 h-20 bg-red-50 text-red-500 rounded-full flex items-center justify-center mx-auto mb-6 text-4xl">!</div>
                    <h2 className="text-2xl font-bold text-slate-800 mb-2">Lỗi tải dữ liệu</h2>
                    <p className="text-slate-500 mb-8">{error || 'Không tìm thấy sản phẩm yêu cầu.'}</p>
                    <Link to="/san-pham" className="block w-full bg-indigo-600 text-white py-3 rounded-xl font-medium hover:bg-indigo-700 transition-colors">
                        Tiếp tục xem sản phẩm khác
                    </Link>
                </div>
            </div>
        );
    }

    const hasSale = product.price_sale && Number(product.price_sale) > 0 && Number(product.price_sale) < Number(product.price_buy);
    const displayPrice = hasSale ? product.price_sale : product.price_buy;
    const originalPrice = hasSale ? product.price_buy : null;
    const discountPercent = hasSale ? Math.round(((originalPrice - displayPrice) / originalPrice) * 100) : 0;

    return (
        <div className="bg-slate-50 min-h-screen pb-16">

            {/* Breadcrumb */}
            <div className="bg-white border-b border-slate-200 py-3 mb-6">
                <div className="container mx-auto px-4 lg:px-8 flex items-center flex-wrap gap-2 text-sm text-slate-500">
                    <Link to="/" className="hover:text-indigo-600 transition-colors">Trang chủ</Link>
                    <FaChevronRight className="text-[10px]" />
                    <Link to="/san-pham" className="hover:text-indigo-600 transition-colors">Sản phẩm</Link>
                    {product.category_name && (
                        <>
                            <FaChevronRight className="text-[10px]" />
                            <Link to={`/danh-muc/${product.category_slug}`} className="hover:text-indigo-600 transition-colors">{product.category_name}</Link>
                        </>
                    )}
                    <FaChevronRight className="text-[10px]" />
                    <span className="text-slate-800 font-medium line-clamp-1">{product.name}</span>
                </div>
            </div>

            <div className="container mx-auto px-4 lg:px-8">

                {/* Main Product Info Form */}
                <div className="bg-white rounded-2xl shadow-sm border border-slate-100 p-4 sm:p-6 lg:p-8 mb-8">
                    <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12">

                        {/* Cột Hình ảnh (Trái) */}
                        <div className="lg:col-span-5">
                            <div className="bg-slate-50 rounded-2xl p-4 sm:p-8 relative group border border-slate-100 overflow-hidden">
                                {hasSale && (
                                    <div className="absolute top-4 left-4 z-10 bg-red-500 text-white text-sm font-bold px-3 py-1.5 rounded-full shadow-sm">
                                        Giảm {discountPercent}%
                                    </div>
                                )}
                                <img
                                    src={product.thumbnail?.startsWith('http') ? product.thumbnail : `${IMG_URL}product/${product.thumbnail}`}
                                    alt={product.name}
                                    className="w-full h-[300px] sm:h-[400px] object-contain group-hover:scale-110 transition-transform duration-500"
                                    onError={(e) => { e.target.onerror = null; e.target.src = 'https://placehold.co/600x600/f8fafc/f8fafc?text=.' }}
                                />
                            </div>
                            {/* Thumbnails list (Placeholder cho UX) */}
                            <div className="grid grid-cols-4 gap-2 sm:gap-4 mt-4">
                                {[1, 2, 3, 4].map(idx => (
                                    <div key={idx} className={`bg-slate-50 rounded-xl p-2 border-2 cursor-pointer ${idx === 1 ? 'border-indigo-600' : 'border-slate-100 hover:border-indigo-300'}`}>
                                        <img src={product.thumbnail?.startsWith('http') ? product.thumbnail : `${IMG_URL}product/${product.thumbnail}`} alt="thumb" className="w-full h-14 sm:h-20 object-contain" />
                                    </div>
                                ))}
                            </div>
                        </div>

                        {/* Cột Thông tin (Phải) */}
                        <div className="lg:col-span-7 flex flex-col">
                            {/* Tags & Tên Sp */}
                            <div className="mb-4">
                                <div className="flex items-center gap-2 mb-2">
                                    {product.brand_name && <span className="bg-slate-100 text-slate-600 px-3 py-1 rounded-full text-xs font-semibold uppercase">{product.brand_name}</span>}
                                    <div className="flex items-center text-amber-500 text-sm">
                                        <FaStar /><FaStar /><FaStar /><FaStar /><FaStar className="text-slate-200" />
                                        <span className="text-slate-500 ml-2">(15 đánh giá)</span>
                                    </div>
                                </div>
                                <h1 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-slate-800 leading-tight">
                                    {product.name}
                                </h1>
                            </div>

                            {/* Giá */}
                            <div className="bg-slate-50 p-6 rounded-2xl mb-6">
                                <div className="flex flex-wrap items-end gap-3 sm:gap-4">
                                    <p className="text-3xl sm:text-4xl font-bold text-red-600 tracking-tight">
                                        {formatPrice(displayPrice)}
                                    </p>
                                    {originalPrice && (
                                        <p className="text-lg sm:text-xl text-slate-400 line-through mb-1">
                                            {formatPrice(originalPrice)}
                                        </p>
                                    )}
                                </div>
                                <p className="text-slate-500 text-sm mt-2">Mã SP: <span className="font-semibold text-slate-700">#{product.id}</span> | Tình trạng:  <span className="text-green-600 font-semibold flex items-center inline-flex gap-1"><FaCheckCircle /> Còn hàng</span></p>
                            </div>

                            {/* Mô tả ngắn */}
                            <div className="mb-8">
                                <h3 className="font-semibold text-slate-800 mb-2">Mô tả ngắn:</h3>
                                <p className="text-slate-600 leading-relaxed text-sm lg:text-base">
                                    {product.description}
                                </p>
                            </div>

                            {/* Thêm vào giỏ & Số lượng */}
                            <div className="flex flex-col sm:flex-row items-center gap-4 mt-auto border-t border-slate-100 pt-8">
                                <div className="flex items-center bg-slate-50 border border-slate-200 rounded-xl h-14 w-full sm:w-auto overflow-hidden">
                                    <button onClick={() => handleQuantity('minus')} className="w-14 h-full text-xl text-slate-500 hover:text-indigo-600 hover:bg-slate-100 transition-colors">-</button>
                                    <input type="text" value={quantity} readOnly className="w-14 h-full bg-transparent text-center font-bold text-slate-800 outline-none" />
                                    <button onClick={() => handleQuantity('plus')} className="w-14 h-full text-xl text-slate-500 hover:text-indigo-600 hover:bg-slate-100 transition-colors">+</button>
                                </div>
                                <button
                                    onClick={() => {
                                        addToCart(product, quantity);
                                        alert("Đã thêm " + quantity + " sản phẩm vào giỏ hàng!");
                                    }}
                                    className="flex-1 h-14 bg-indigo-600 text-white font-bold text-lg rounded-xl hover:bg-indigo-700 transition-colors shadow-lg shadow-indigo-600/30 w-full flex items-center justify-center gap-3"
                                >
                                    <FaShoppingCart className="text-xl" /> CHỌN MUA
                                </button>
                            </div>

                            {/* Chính sách (UX Banner) */}
                            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mt-8 pt-6 border-t border-slate-100">
                                <div className="flex items-start gap-3">
                                    <FaTruck className="text-2xl text-indigo-500 flex-shrink-0" />
                                    <div>
                                        <h4 className="font-semibold text-slate-800 text-sm">Giao hàng miễn phí</h4>
                                        <p className="text-slate-500 text-xs">Phạm vi toàn quốc</p>
                                    </div>
                                </div>
                                <div className="flex items-start gap-3">
                                    <FaShieldAlt className="text-2xl text-indigo-500 flex-shrink-0" />
                                    <div>
                                        <h4 className="font-semibold text-slate-800 text-sm">Bảo hành 12 tháng</h4>
                                        <p className="text-slate-500 text-xs">Chính hãng 100%</p>
                                    </div>
                                </div>
                                <div className="flex items-start gap-3">
                                    <FaUndo className="text-2xl text-indigo-500 flex-shrink-0" />
                                    <div>
                                        <h4 className="font-semibold text-slate-800 text-sm">Đổi trả 30 ngày</h4>
                                        <p className="text-slate-500 text-xs">Nếu có lỗi từ NSX</p>
                                    </div>
                                </div>
                            </div>

                        </div>
                    </div>
                </div>

                {/* Nội dung chi tiết */}
                <div className="bg-white rounded-2xl shadow-sm border border-slate-100 p-6 sm:p-8 mb-12">
                    <h2 className="text-xl md:text-2xl font-bold text-slate-800 mb-6 flex items-center gap-2">
                        Đặc điểm nổi bật
                        <div className="h-0.5 bg-indigo-600 w-12 rounded-full"></div>
                    </h2>

                    {/* Content */}
                    <div
                        className="prose prose-slate max-w-none prose-img:rounded-xl prose-img:shadow-md prose-headings:text-slate-800 prose-a:text-indigo-600 prose-ul:list-none prose-li:relative prose-li:pl-6 before:prose-li:absolute before:prose-li:left-0 before:prose-li:top-2.5 before:prose-li:w-2 before:prose-li:h-2 before:prose-li:bg-indigo-500 before:prose-li:rounded-full"
                        dangerouslySetInnerHTML={{ __html: product.detail || product.content || '<p>Đang cập nhật nội dung chi tiết cho sản phẩm này.</p>' }}
                    />
                </div>

                {/* Sản phẩm liên quan */}
                {relatedProducts.length > 0 && (
                    <div className="mb-12">
                        <h2 className="text-2xl font-bold text-slate-800 mb-6 border-l-4 border-indigo-600 pl-4">Sản phẩm tương tự</h2>
                        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-4 md:gap-6">
                            {relatedProducts.map(relatedProduct => (
                                <ProductCard key={relatedProduct.id} product={relatedProduct} />
                            ))}
                        </div>
                    </div>
                )}
            </div>
        </div>
    );
};

export default ProductDetailPage;
