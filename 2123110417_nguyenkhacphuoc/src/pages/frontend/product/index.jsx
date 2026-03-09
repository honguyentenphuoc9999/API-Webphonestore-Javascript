// src/pages/frontend/product/index.jsx
import React, { useEffect, useState } from 'react';
import { useParams, Link, useNavigate, useSearchParams } from 'react-router-dom';
import ProductServices from '../../../services/ProductServices';
import CategoryServices from '../../../services/CategoryServices';
import BrandServices from '../../../services/BrandServices';
import ProductCard from '../home/ProductCard';
import { FaFilter, FaTimes, FaChevronRight } from 'react-icons/fa';

const ProductListPage = () => {
    const { slug } = useParams();
    const navigate = useNavigate();
    const [searchParams] = useSearchParams();
    const searchKeyword = searchParams.get('search') || '';

    const [products, setProducts] = useState([]);
    const [categories, setCategories] = useState([]);
    const [brands, setBrands] = useState([]);
    const [loading, setLoading] = useState(true);
    const [pageTitle, setPageTitle] = useState("Tất cả sản phẩm");

    // Khởi tạo state bằng set rỗng để fix cứng layout (Giả lập do API chưa hoàn thiện)
    const [selectedBrands, setSelectedBrands] = useState([]);
    const [page, setPage] = useState(1);
    const [limit] = useState(12);
    const [total, setTotal] = useState(24);

    useEffect(() => {
        const fetchFilters = async () => {
            try {
                const categoriesData = await CategoryServices.list();
                const brandsData = await BrandServices.list();

                // Assuming CategoryServices.list() returns an array directly, if not adjust according to actual API response
                if (Array.isArray(categoriesData)) setCategories(categoriesData);
                else setCategories(categoriesData?.categorys || []);

                if (Array.isArray(brandsData)) setBrands(brandsData);
                else setBrands(brandsData?.brands || []);
            } catch (error) {
                console.error("Lỗi khi tải filter:", error);
            }
        };
        fetchFilters();
    }, []);

    useEffect(() => {
        const fetchData = async () => {
            setLoading(true);
            try {
                const params = {
                    page,
                    limit,
                    category_slug: slug,
                    brand_ids: selectedBrands.length > 0 ? selectedBrands.join(',') : undefined,
                    search: searchKeyword
                };

                const response = await ProductServices.filter(params);
                if (response && response.products) {
                    if (page === 1) {
                        setProducts(response.products);
                    } else {
                        setProducts(prev => [...prev, ...response.products]);
                    }
                    setTotal(response.pagination?.total || 0);
                } else {
                    if (page === 1) setProducts([]);
                }
                setLoading(false);

                if (searchKeyword) {
                    setPageTitle(`Kết quả tìm kiếm cho: "${searchKeyword}"`);
                } else if (slug) {
                    const currentCategory = categories.find(c => c.slug === slug);
                    setPageTitle(currentCategory?.name || "Danh mục: " + slug);
                } else {
                    setPageTitle("Tất cả sản phẩm");
                }
            } catch (err) {
                console.error("Lỗi khi tải sản phẩm:", err);
                setLoading(false);
            }
        };
        fetchData();
        window.scrollTo({ top: 0, behavior: 'smooth' });
    }, [slug, page, selectedBrands, categories, searchKeyword]);

    useEffect(() => {
        setPage(1);
    }, [slug, selectedBrands, searchKeyword]);

    const handleBrandChange = (brandId) => {
        setSelectedBrands(prev =>
            prev.includes(brandId)
                ? prev.filter(id => id !== brandId)
                : [...prev, brandId]
        );
        setPage(1);
    };

    const clearFilters = () => {
        setSelectedBrands([]);
        if (slug || searchKeyword) navigate('/san-pham');
    };

    return (
        <div className="bg-slate-50 min-h-screen pb-12">

            {/* Breadcrumb */}
            <div className="bg-white border-b border-slate-200 py-3 mb-8">
                <div className="container mx-auto px-4 lg:px-8 flex items-center gap-2 text-sm text-slate-500">
                    <Link to="/" className="hover:text-indigo-600 transition-colors">Trang chủ</Link>
                    <FaChevronRight className="text-[10px]" />
                    <Link to="/san-pham" className="hover:text-indigo-600 transition-colors">Sản phẩm</Link>
                    {slug && (
                        <>
                            <FaChevronRight className="text-[10px]" />
                            <span className="text-slate-800 font-medium">{pageTitle}</span>
                        </>
                    )}
                </div>
            </div>

            <div className="container mx-auto px-4 lg:px-8">
                <div className="flex flex-col lg:flex-row gap-8">

                    {/* Hộp Lọc Bến Trái (Sidebar Filter) */}
                    <aside className="w-full lg:w-1/4 xl:w-1/5 flex-shrink-0">
                        <div className="bg-white p-5 rounded-2xl shadow-sm border border-slate-100 sticky top-24">
                            <div className="flex items-center gap-2 text-lg font-bold text-slate-800 mb-6 pb-4 border-b border-slate-100">
                                <FaFilter className="text-indigo-600" />
                                Bộ lọc sản phẩm
                            </div>

                            {/* Danh mục lọc */}
                            <div className="mb-8">
                                <h3 className="font-semibold text-slate-800 mb-3 uppercase text-sm tracking-wide">Danh mục</h3>
                                <ul className="space-y-1">
                                    <li>
                                        <Link to="/san-pham" className={`block px-3 py-2 rounded-lg text-sm transition-all ${!slug ? 'bg-indigo-50 text-indigo-700 font-medium' : 'text-slate-600 hover:bg-slate-50 hover:text-indigo-600'}`}>
                                            Tất cả sản phẩm
                                        </Link>
                                    </li>
                                    {categories.map(cat => (
                                        <li key={cat.id}>
                                            <Link to={`/danh-muc/${cat.slug}`} className={`block px-3 py-2 rounded-lg text-sm transition-all ${slug === cat.slug ? 'bg-indigo-50 text-indigo-700 font-medium' : 'text-slate-600 hover:bg-slate-50 hover:text-indigo-600'}`}>
                                                {cat.name}
                                            </Link>
                                        </li>
                                    ))}
                                </ul>
                            </div>

                            {/* Lọc Thương hiệu */}
                            <div className="mb-6">
                                <h3 className="font-semibold text-slate-800 mb-3 uppercase text-sm tracking-wide">Thương hiệu</h3>
                                <div className="space-y-3">
                                    {brands.map(brand => (
                                        <label key={brand.id} className="flex items-center gap-3 cursor-pointer group">
                                            <div className="relative flex items-center justify-center">
                                                <input
                                                    type="checkbox"
                                                    checked={selectedBrands.includes(brand.id)}
                                                    onChange={() => handleBrandChange(brand.id)}
                                                    className="peer appearance-none w-5 h-5 rounded border border-slate-300 checked:bg-indigo-600 checked:border-transparent transition-all cursor-pointer"
                                                />
                                                <svg className="absolute w-3.5 h-3.5 text-white pointer-events-none opacity-0 peer-checked:opacity-100" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
                                                    <polyline points="20 6 9 17 4 12"></polyline>
                                                </svg>
                                            </div>
                                            <span className="text-sm text-slate-600 group-hover:text-indigo-600 transition-colors">{brand.name}</span>
                                        </label>
                                    ))}
                                </div>
                            </div>

                            {/* Xóa Bộ lọc */}
                            {selectedBrands.length > 0 && (
                                <button onClick={clearFilters} className="w-full mt-2 py-2.5 px-4 bg-red-50 text-red-600 font-medium rounded-xl hover:bg-red-500 hover:text-white transition-all flex items-center justify-center gap-2 text-sm">
                                    <FaTimes /> Bỏ lọc
                                </button>
                            )}
                        </div>
                    </aside>

                    {/* Vùng Lưới Sản Phẩm Ở Giữa */}
                    <main className="flex-1 min-w-0">
                        <div className="bg-white rounded-2xl shadow-sm border border-slate-100 p-4 sm:p-6 lg:p-8">

                            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6 pb-4 border-b border-slate-100">
                                <h1 className="text-xl sm:text-2xl font-bold text-slate-800">{pageTitle} <span className="text-lg font-normal text-slate-400">({total})</span></h1>

                                <div className="flex items-center gap-2">
                                    <span className="text-sm text-slate-500">Sắp xếp:</span>
                                    <select className="text-sm border border-slate-200 rounded-lg px-3 py-2 bg-slate-50 focus:outline-none focus:ring-2 focus:ring-indigo-100 focus:border-indigo-500 text-slate-700">
                                        <option value="new">Mới nhất</option>
                                        <option value="price_asc">Giá tăng dần</option>
                                        <option value="price_desc">Giá giảm dần</option>
                                    </select>
                                </div>
                            </div>

                            {loading ? (
                                <div className="grid grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 md:gap-6">
                                    {[...Array(8)].map((_, i) => (
                                        <div key={i} className="bg-slate-50 rounded-2xl p-4 animate-pulse flex flex-col h-72">
                                            <div className="bg-slate-200 h-40 w-full rounded-xl mb-4"></div>
                                            <div className="bg-slate-200 h-4 w-3/4 rounded-md mb-2"></div>
                                            <div className="bg-slate-200 h-4 w-1/2 rounded-md mb-4 mt-auto"></div>
                                            <div className="bg-slate-200 h-10 w-full rounded-xl"></div>
                                        </div>
                                    ))}
                                </div>
                            ) : products.length > 0 ? (
                                <>
                                    <div className="grid grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 md:gap-6">
                                        {products.map((product) => <ProductCard key={product.id} product={product} />)}
                                    </div>

                                    {/* Nút Xem Thêm */}
                                    {products.length < total && (
                                        <div className="mt-10 flex justify-center">
                                            <button
                                                onClick={() => setPage(prev => prev + 1)}
                                                disabled={loading}
                                                className="px-8 py-3 bg-white border border-indigo-600 text-indigo-600 font-medium rounded-xl hover:bg-indigo-50 transition-colors disabled:opacity-50"
                                            >
                                                {loading ? 'Đang tải...' : `Xem thêm (${total - products.length} sản phẩm)`}
                                            </button>
                                        </div>
                                    )}
                                </>
                            ) : (
                                <div className="flex flex-col items-center justify-center py-20 text-center">
                                    <div className="w-24 h-24 bg-slate-100 rounded-full flex items-center justify-center mb-6 text-slate-300">
                                        <FaFilter className="text-4xl" />
                                    </div>
                                    <h3 className="text-xl font-bold text-slate-700 mb-2">Không tìm thấy sản phẩm</h3>
                                    <p className="text-slate-500">Rất tiếc, bộ lọc hiện tại của bạn không khớp với bất kỳ sản phẩm nào.</p>
                                    <button onClick={clearFilters} className="mt-6 px-6 py-2.5 bg-indigo-600 text-white font-medium rounded-xl hover:bg-indigo-700 shadow-sm transition-colors">
                                        Xóa tất cả bộ lọc
                                    </button>
                                </div>
                            )}
                        </div>
                    </main>

                </div>
            </div>
        </div>
    );
};

export default ProductListPage;
