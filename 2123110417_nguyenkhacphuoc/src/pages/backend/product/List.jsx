import React, { useEffect, useState } from "react";
import { NavLink } from "react-router-dom";
import ProductServices from "../../../services/ProductServices";
import CategoryServices from "../../../services/CategoryServices";
import BrandServices from "../../../services/BrandServices";
import { IMG_URL } from "../../../services/config";
import { MdDelete } from "react-icons/md";
import { FaEdit, FaPlus, FaEye } from "react-icons/fa";

const List = () => {
    const [products, setProducts] = useState([]);
    const [categories, setCategories] = useState(new Map());
    const [brands, setBrands] = useState(new Map());
    const [isLoad, setIsLoad] = useState(false);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    // State cho phân trang
    const [page, setPage] = useState(1);
    const [limit] = useState(10); // Số sản phẩm trên mỗi trang, có thể thay đổi
    const [total, setTotal] = useState(0);

    useEffect(() => {
        const fetchData = async () => {
            setLoading(true);
            setError(null);
            try {
                // Gọi API với tham số page và limit
                const productResult = await ProductServices.list(page, limit);
                setProducts(productResult.products || []);
                setTotal(productResult.pagination?.total || 0);

                // Chỉ fetch category và brand một lần để tối ưu
                if (categories.size === 0) {
                    const categoryData = await CategoryServices.list();
                    setCategories(new Map(categoryData.map(cat => [String(cat.id), cat.name])));
                }
                if (brands.size === 0) {
                    const brandData = await BrandServices.list();
                    setBrands(new Map(brandData.map(brand => [String(brand.id), brand.name])));
                }
            } catch (error) {
                console.error("Error fetching data:", error);
                setError("Không thể tải dữ liệu từ server. Vui lòng thử lại.");
            } finally {
                setLoading(false);
            }
        };
        fetchData();
    }, [isLoad, page, limit, categories.size, brands.size]); // Thêm page vào dependencies để re-fetch khi chuyển trang

    const handleDelete = async (id) => {
        if (window.confirm("Bạn có chắc chắn muốn xóa sản phẩm này không?")) {
            const result = await ProductServices.delete(id);
            alert(result.message || "Có lỗi xảy ra.");
            setIsLoad(prev => !prev);
        }
    };
    
    const formatPrice = (price) => {
        if (price === null || price === undefined) return "-";
        return new Intl.NumberFormat('vi-VN', { style: 'currency', currency: 'VND' }).format(price);
    };

    // Tính toán tổng số trang
    const totalPages = Math.ceil(total / limit);

    if (loading) {
        return <div className="p-6 text-center text-xl">Đang tải dữ liệu, vui lòng chờ...</div>;
    }

    if (error) {
        return <div className="p-6 text-center text-xl text-red-500">{error}</div>;
    }

    return (
        <div className="container mx-auto p-4">
            <div className="bg-white p-6 rounded-lg shadow-lg">
                <div className="flex justify-between items-center mb-6">
                    <h1 className="text-2xl font-bold text-gray-800">Danh sách Sản phẩm</h1>
                    <NavLink to="/admin/product/add" className="bg-green-600 hover:bg-green-700 text-white font-semibold py-2 px-4 rounded-lg flex items-center">
                        <FaPlus className="mr-2" /> Thêm mới
                    </NavLink>
                </div>

                <div className="overflow-x-auto">
                    <table className="min-w-full bg-white">
                        <thead className="bg-gray-800 text-white">
                            <tr>
                                <th className="w-20 py-3 px-4 text-left">Hình ảnh</th>
                                <th className="py-3 px-4 text-left">Tên sản phẩm</th>
                                <th className="py-3 px-4 text-left">Danh mục</th>
                                <th className="py-3 px-4 text-left">Thương hiệu</th>
                                <th className="py-3 px-4 text-right">Giá Mua</th>
                                <th className="py-3 px-4 text-right">Giá Bán</th>
                                <th className="py-3 px-4 text-center">Số lượng</th>
                                <th className="py-3 px-4 text-center">Trạng thái</th>
                                <th className="py-3 px-4 text-center">Chức năng</th>
                            </tr>
                        </thead>
                        <tbody className="text-gray-700">
                            {products.length > 0 ? products.map((product) => (
                                <tr key={product.id} className="border-b hover:bg-gray-50">
                                    <td className="py-2 px-4">
                                        <img src={`${IMG_URL}product/${product.thumbnail}`} alt={product.name} className="w-16 h-16 object-cover rounded-md" />
                                    </td>
                                    <td className="py-2 px-4 font-medium">{product.name}</td>
                                    <td className="py-2 px-4">{categories.get(String(product.category_id)) || 'N/A'}</td>
                                    <td className="py-2 px-4">{brands.get(String(product.brand_id)) || 'N/A'}</td>
                                    <td className="py-2 px-4 text-right font-semibold">{formatPrice(product.price_buy)}</td>
                                    <td className="py-2 px-4 text-right font-semibold text-red-600">{formatPrice(product.price_sale)}</td>
                                    <td className="py-2 px-4 text-center font-medium">{product.qty}</td>
                                    <td className="py-2 px-4 text-center">
                                        {product.status === "1" ? (
                                            <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-green-100 text-green-800">Hiển thị</span>
                                        ) : (
                                            <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-red-100 text-red-800">Ẩn</span>
                                        )}
                                    </td>
                                    <td className="py-2 px-4">
                                        <div className="flex justify-center items-center gap-3">
                                            <NavLink to={`/admin/product/show/${product.id}`} className="text-green-600 hover:text-green-800" title="Xem chi tiết"><FaEye size={18} /></NavLink>
                                            <NavLink to={`/admin/product/edit/${product.id}`} className="text-blue-600 hover:text-blue-800" title="Chỉnh sửa"><FaEdit size={18} /></NavLink>
                                            <button type="button" onClick={() => handleDelete(product.id)} className="text-red-600 hover:text-red-800" title="Xóa"><MdDelete size={20} /></button>
                                        </div>
                                    </td>
                                </tr>
                            )) : (
                                <tr><td colSpan="10" className="text-center py-8 text-gray-500 font-medium">Không có sản phẩm nào.</td></tr>
                            )}
                        </tbody>
                    </table>
                </div>

                {/* === KHỐI PHÂN TRANG === */}
                {total > 0 && totalPages > 1 && (
                     <div className="flex justify-between items-center mt-6">
                        <p className="text-sm text-gray-700">
                            Hiển thị {products.length} trên tổng số {total} sản phẩm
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