import React from 'react';
import { Link } from 'react-router-dom';

const ProductList = () => {
    // Bạn có thể thay bằng dữ liệu thật từ API
    const mockProducts = [
        { id: 1, name: 'iPhone 15 Pro Max', price: 1200, brand: 'Apple' },
        { id: 2, name: 'Galaxy S24 Ultra', price: 1100, brand: 'Samsung' },
        { id: 3, name: 'Sony WH-1000XM5', price: 400, brand: 'Sony' },
    ];

    return (
        <div>
            <div className="flex justify-between items-center mb-4">
                <h1 className="text-2xl font-bold">Quản lý sản phẩm</h1>
                <Link 
                    to="/admin/product/add" 
                    className="bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded"
                >
                    Thêm sản phẩm
                </Link>
            </div>
            
            <div className="bg-white shadow-md rounded my-6">
                <table className="min-w-full table-auto">
                    <thead>
                        <tr className="bg-gray-200 text-gray-600 uppercase text-sm leading-normal">
                            <th className="py-3 px-6 text-left">ID</th>
                            <th className="py-3 px-6 text-left">Tên sản phẩm</th>
                            <th className="py-3 px-6 text-left">Giá</th>
                            <th className="py-3 px-6 text-center">Thương hiệu</th>
                            <th className="py-3 px-6 text-center">Hành động</th>
                        </tr>
                    </thead>
                    <tbody className="text-gray-600 text-sm font-light">
                        {mockProducts.map(product => (
                            <tr key={product.id} className="border-b border-gray-200 hover:bg-gray-100">
                                <td className="py-3 px-6 text-left">{product.id}</td>
                                <td className="py-3 px-6 text-left">{product.name}</td>
                                <td className="py-3 px-6 text-left">${product.price}</td>
                                <td className="py-3 px-6 text-center">{product.brand}</td>
                                <td className="py-3 px-6 text-center">
                                    {/* Tương tự trang brand, thêm nút Sửa/Xóa ở đây */}
                                    <div className="flex item-center justify-center">
                                        ...
                                    </div>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </div>
    );
};

export default ProductList;