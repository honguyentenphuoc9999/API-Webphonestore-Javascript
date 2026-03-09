// File: src/pages/frontend/home/ProductCategory.jsx

import React, { useEffect, useState } from "react";
import ProductServices from "../../../services/ProductServices";
import ProductCard from "./ProductCard"; // << BƯỚC 1: IMPORT ProductCard

// << BƯỚC 2: NHẬN 'category' TỪ PROPS
const ProductCategory = ({ category }) => { 
    const [products, setProducts] = useState([]);

    // << BƯỚC 3: Thêm kiểm tra an toàn
    if (!category) {
        return null; 
    }

    useEffect(() => {
        // Chỉ fetch khi có category.id
        if (category.id) {
            (async () => {
                // << BƯỚC 4: DÙNG category.id TỪ PROPS ĐỂ FETCH SẢN PHẨM
                const result = await ProductServices.getCategory(category.id, 4); // Lấy 4 sản phẩm
                if (result) {
                    setProducts(result);
                }
            })();
        }
    }, [category.id]); // << Dependency là category.id từ props

    // Chỉ render section này nếu có sản phẩm
    if (products && products.length > 0) {
        return (
            <div className='container mx-auto px-4 mb-10'>
                {/* Dùng category.name từ props */}
                <h1 className="text-3xl font-bold py-4 border-b-2 border-blue-600 mb-6">{category.name}</h1>
                <div className='grid grid-cols-2 md:grid-cols-4 gap-6'>
                    {products.map((product) => (
                        // << BƯỚC 5: SỬA LỖI CHÍNH TẢ VÀ DÙNG KEY ĐÚNG
                        <ProductCard key={product.id} product={product} />
                    ))}
                </div>
            </div>
        )
    }

    // Trả về null nếu không có sản phẩm nào để tránh hiển thị một section trống
    return null; 
}
export default ProductCategory;