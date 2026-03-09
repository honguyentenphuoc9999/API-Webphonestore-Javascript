// File: src/pages/frontend/home/ProductNew.jsx
import React, { useEffect, useState } from "react";
import ProductServices from "../../../services/ProductServices";
import ProductCard from "./ProductCard";

const ProductNew = () => {
    const [products, setProducts] = useState([]);

    useEffect(() => {
        const fetchProducts = async () => {
            try {
                const response = await ProductServices.getNew(8);
                if (Array.isArray(response)) {
                    setProducts(response);
                } else {
                    setProducts([]);
                }
            } catch (error) {
                console.error("Lỗi khi tải sản phẩm mới:", error);
                setProducts([]);
            }
        };
        fetchProducts();
    }, []);

    if (products.length === 0) return null;

    return (
        <section className='bg-slate-50 py-12'>
            <div className='container mx-auto px-4 lg:px-8'>
                <div className="flex flex-col md:flex-row items-center justify-between mb-8 gap-4">
                    <div>
                        <h2 className="text-2xl md:text-3xl font-bold border-l-4 border-indigo-600 pl-4 text-slate-800">
                            Sản phẩm mới nhất
                        </h2>
                        <p className="text-slate-500 mt-2 pl-4 text-sm md:text-base">Các mặt hàng công nghệ vừa cập bến TechStore</p>
                    </div>
                </div>

                <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-4 md:gap-6">
                    {products.map((product) => (
                        <ProductCard key={product.id} product={product} />
                    ))}
                </div>
            </div>
        </section>
    )
}
export default ProductNew;