// File: src/pages/frontend/home/CategoryList.jsx
import React, { useEffect, useState } from "react";
import { Link } from 'react-router-dom';
import CategoryServices from "../../../services/CategoryServices";
import { IMG_URL } from "../../../services/config";

const CategoryItem = ({ category }) => {
    return (
        <Link to={`/danh-muc/${category.slug || category.id}`} className="group flex flex-col items-center">
            <div className="w-20 h-20 sm:w-28 sm:h-28 lg:w-32 lg:h-32 rounded-2xl bg-white shadow-sm border border-slate-100 p-3 sm:p-5 flex items-center justify-center group-hover:shadow-xl group-hover:shadow-indigo-600/10 group-hover:-translate-y-2 group-hover:border-indigo-100 transition-all duration-300">
                <img
                    // Nếu fake image thì dùng src trực tiếp, nếu từ DB thì ghép IMG_URL
                    src={category.image?.startsWith('http') ? category.image : `${IMG_URL}category/${category.image}`}
                    alt={category.name}
                    className="w-full h-full object-contain group-hover:scale-110 transition-transform duration-500"
                    onError={(e) => { e.target.src = "https://cdn-icons-png.flaticon.com/512/3050/3050428.png" }}
                />
            </div>
            <h3 className="mt-4 font-semibold text-sm sm:text-base text-slate-700 group-hover:text-indigo-600 transition-colors text-center px-2 line-clamp-1">{category.name}</h3>
        </Link>
    );
}

const CategoryList = () => {
    const [categories, setCategories] = useState([]);

    useEffect(() => {
        const fetchCategories = async () => {
            try {
                const response = await CategoryServices.list();
                if (Array.isArray(response)) {
                    setCategories(response.slice(0, 6)); // Lấy 6 cái nổi bật
                } else {
                    setCategories([]);
                }
            } catch (error) {
                console.error("Lỗi lấy danh mục:", error);
                setCategories([]);
            }
        };
        fetchCategories();
    }, []);

    if (categories.length === 0) return null;

    return (
        <div className="bg-white py-12">
            <div className="container mx-auto px-4 lg:px-8">
                <div className="flex items-end justify-between mb-8">
                    <div>
                        <h2 className="text-2xl md:text-3xl font-bold border-l-4 border-indigo-600 pl-4 text-slate-800">
                            Danh mục nổi bật
                        </h2>
                        <p className="text-slate-500 mt-2 pl-4 text-sm md:text-base">Các sản phẩm được tìm kiếm nhiều nhất</p>
                    </div>
                </div>

                <div className="grid grid-cols-2 min-[480px]:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-6 justify-center">
                    {categories.map((category) => (
                        <CategoryItem key={category.id} category={category} />
                    ))}
                </div>
            </div>
        </div>
    )
}

export default CategoryList;