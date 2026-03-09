// File: src/pages/backend/product/Show.jsx

import React, { useEffect, useState } from "react";
import { NavLink, useParams } from "react-router-dom";
import ProductServices from "../../../services/ProductServices";
import CategoryServices from "../../../services/CategoryServices";
import BrandServices from "../../../services/BrandServices";
import { IMG_URL } from "../../../services/config";
import { FaEdit, FaArrowLeft } from "react-icons/fa";

function Show() {
    const { id } = useParams();
    const [product, setProduct] = useState(null);
    const [categoryName, setCategoryName] = useState("");
    const [brandName, setBrandName] = useState("");
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchData = async () => {
            setLoading(true);
            try {
                const productData = await ProductServices.row(id);
                if (productData) {
                    setProduct(productData);
                    const [categoryData, brandData] = await Promise.all([
                        CategoryServices.row(productData.category_id),
                        BrandServices.row(productData.brand_id)
                    ]);
                    setCategoryName(categoryData?.name || "Không có");
                    setBrandName(brandData?.name || "Không có");
                }
            } catch (error) {
                console.error("Error fetching data:", error);
            } finally {
                setLoading(false);
            }
        };
        fetchData();
    }, [id]);

    const formatPrice = (price) => new Intl.NumberFormat('vi-VN', { style: 'currency', currency: 'VND' }).format(price);
    const formatDate = (dateString) => new Date(dateString).toLocaleString('vi-VN');

    if (loading) return <div className="p-6 text-center text-xl">Đang tải...</div>;
    if (!product) return <div className="p-6 text-center text-xl text-red-500">Không tìm thấy sản phẩm.</div>;

    return (
        <div className="container mx-auto p-6">
            <div className="bg-white rounded-lg shadow-lg">
                <div className="flex items-center justify-between p-6 border-b">
                    <h1 className="text-2xl font-bold">Chi tiết Sản phẩm</h1>
                    <div className="flex items-center gap-4">
                        <NavLink to={`/admin/product/edit/${product.id}`} className="bg-blue-600 hover:bg-blue-700 text-white font-semibold py-2 px-4 rounded-lg flex items-center"><FaEdit className="mr-2" /> Chỉnh sửa</NavLink>
                        <NavLink to="/admin/product" className="text-gray-600 hover:text-gray-800"><FaArrowLeft size={20} /> Quay lại</NavLink>
                    </div>
                </div>

                <div className="p-6 grid grid-cols-1 lg:grid-cols-3 gap-8">
                    <div className="lg:col-span-1">
                        <img
                            src={`${IMG_URL}product/${product.thumbnail}`}
                            alt={product.name}
                            className="w-full h-auto object-cover rounded-lg shadow-md border"
                        />
                    </div>
                    <div className="lg:col-span-2 space-y-6">
                        <div>
                            <h2 className="text-3xl font-bold text-gray-800 mb-2">{product.name}</h2>
                            <span className={`px-3 py-1 rounded-full text-sm font-medium ${product.status === "1" ? "bg-green-100 text-green-800" : "bg-red-100 text-red-800"}`}>
                                {product.status === "1" ? "Hiển thị" : "Ẩn"}
                            </span>
                        </div>
                        <div className="border-t pt-4">
                            <p className="text-gray-700 leading-relaxed">{product.description}</p>
                        </div>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            <div><strong className="font-medium">Danh mục:</strong> {categoryName}</div>
                            <div><strong className="font-medium">Thương hiệu:</strong> {brandName}</div>
                            <div><strong className="font-medium">Giá mua:</strong> {formatPrice(product.price_buy)}</div>
                            {product.price_sale > 0 && <div><strong className="font-medium">Giá bán:</strong> <span className="text-red-600">{formatPrice(product.price_sale)}</span></div>}
                            <div><strong className="font-medium">Số lượng:</strong> {product.qty}</div>
                            <div><strong className="font-medium">Ngày tạo:</strong> {formatDate(product.created_at)}</div>
                        </div>
                        {product.detail && (
                            <div className="border-t pt-4">
                                <h3 className="font-semibold text-lg mb-2">Chi tiết</h3>
                                <div className="prose max-w-none">{product.detail}</div>
                            </div>
                        )}
                    </div>
                </div>
            </div>
        </div>
    );
}

export default Show;