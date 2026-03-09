// src/pages/backend/product/Edit.jsx
import React, { useEffect, useState } from "react";
import { NavLink, useNavigate, useParams } from "react-router-dom";
import ProductServices from "../../../services/ProductServices";
import CategoryServices from "../../../services/CategoryServices";
import BrandServices from "../../../services/BrandServices";
import { IMG_URL } from "../../../services/config";
import { FaSave, FaArrowLeft, FaImage, FaBox } from "react-icons/fa";

function Edit() {
    const navigate = useNavigate();
    const { id } = useParams();

    const [categories, setCategories] = useState([]);
    const [brands, setBrands] = useState([]);

    // State cho các trường của form sản phẩm
    const [name, setName] = useState("");
    const [slug, setSlug] = useState("");
    const [category_id, setCategoryId] = useState("");
    const [brand_id, setBrandId] = useState("");
    const [price_buy, setPriceBuy] = useState("");
    const [price_sale, setPriceSale] = useState("");
    const [qty, setQty] = useState("");
    const [detail, setDetail] = useState("");
    const [description, setDescription] = useState("");
    const [status, setStatus] = useState("1");
    const [currentImage, setCurrentImage] = useState("");
    const [imagePreview, setImagePreview] = useState(null);
    const [submitting, setSubmitting] = useState(false);

    useEffect(() => {
        (async () => {
            try {
                const [categoryData, brandData, productData] = await Promise.all([
                    CategoryServices.list(),
                    BrandServices.list(),
                    ProductServices.row(id)
                ]);

                setCategories(categoryData || []);
                setBrands(brandData || []);

                if (productData) {
                    setName(productData.name || "");
                    setSlug(productData.slug || "");
                    setCategoryId(productData.category_id || "");
                    setBrandId(productData.brand_id || "");
                    setPriceBuy(productData.price_buy || "");
                    setPriceSale(productData.price_sale || "");
                    setQty(productData.qty || "");
                    setDetail(productData.detail || "");
                    setDescription(productData.description || "");
                    setStatus(productData.status || "1");
                    setCurrentImage(productData.thumbnail || "");
                }
            } catch (error) {
                console.error("Error fetching data:", error);
                alert("Không thể tải dữ liệu sản phẩm!");
                navigate("/admin/product");
            }
        })();
    }, [id, navigate]);

    const generateSlug = (text) => {
        return text
            .toLowerCase()
            .normalize("NFD")
            .replace(/[\u0300-\u036f]/g, "")
            .replace(/[đĐ]/g, "d")
            .replace(/[^a-z0-9\s-]/g, "")
            .replace(/\s+/g, "-")
            .replace(/-+/g, "-")
            .trim("-");
    };

    const handleNameChange = (e) => {
        const newName = e.target.value;
        setName(newName);
        setSlug(generateSlug(newName));
    };

    const handleImageChange = (e) => {
        const file = e.target.files[0];
        if (file) {
            setImagePreview(URL.createObjectURL(file));
        } else {
            setImagePreview(null);
        }
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setSubmitting(true);
        try {
            const imageFile = e.target.thumbnail.files[0];
            const product = new FormData();

            product.append("id", id);
            product.append("name", name);
            product.append("slug", slug);
            product.append("category_id", category_id);
            product.append("brand_id", brand_id);
            product.append("price_buy", price_buy);
            product.append("price_sale", price_sale || 0);
            product.append("qty", qty || 0);
            product.append("detail", detail);
            product.append("description", description);
            product.append("status", status);

            if (imageFile) {
                product.append("thumbnail", imageFile);
            }

            const result = await ProductServices.update(product);

            if (result && result.success === true) {
                alert(result.message || "Cập nhật thành công!");
                navigate("/admin/product");
            } else {
                alert(result.message || "Cập nhật thất bại.");
            }
        } catch (error) {
            console.error("Lỗi khi cập nhật:", error);
            alert("Đã xảy ra lỗi khi cập nhật.");
        } finally {
            setSubmitting(false);
        }
    };

    return (
        <div className="container mx-auto p-6 bg-gray-50 min-h-screen">
            <div className="bg-white p-6 rounded-lg shadow-lg">
                <div className="flex items-center justify-between mb-6 border-b pb-4">
                    <h1 className="text-2xl font-bold text-gray-800">Chỉnh sửa Sản phẩm: {name}</h1>
                    <NavLink to="/admin/product" className="px-4 py-2 bg-gray-200 text-gray-700 rounded-lg hover:bg-gray-300 transition-colors flex items-center gap-2 font-medium">
                        <FaArrowLeft /> Quay lại
                    </NavLink>
                </div>

                <form onSubmit={handleSubmit}>
                    <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                        {/* Main Content */}
                        <div className="lg:col-span-2 space-y-6">
                            <div className="p-6 border rounded-xl bg-gray-50/50">
                                <h3 className="text-lg font-semibold mb-4 text-gray-700 border-b pb-2 flex items-center gap-2">
                                    <FaBox className="text-gray-500" /> Thông tin cơ bản
                                </h3>
                                <div className="space-y-4">
                                    <div>
                                        <label className="block mb-2 font-medium text-gray-700">Tên sản phẩm *</label>
                                        <input type="text" name="name" value={name} onChange={handleNameChange} className="w-full border border-gray-300 rounded-lg px-4 py-2.5 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-all" required placeholder="Nhập tên sản phẩm..." />
                                    </div>
                                    <div>
                                        <label className="block mb-2 font-medium text-gray-700">Slug</label>
                                        <input type="text" name="slug" value={slug} onChange={(e) => setSlug(e.target.value)} className="w-full border border-gray-300 rounded-lg px-4 py-2.5 bg-gray-50 focus:ring-2 focus:ring-blue-500 outline-none transition-all" required />
                                    </div>
                                    <div>
                                        <label className="block mb-2 font-medium text-gray-700">Mô tả ngắn</label>
                                        <textarea name="description" value={description} onChange={(e) => setDescription(e.target.value)} className="w-full border border-gray-300 rounded-lg px-4 py-2.5 focus:ring-2 focus:ring-blue-500 outline-none transition-all" rows="3" placeholder="Mô tả ngắn về sản phẩm..." />
                                    </div>
                                    <div>
                                        <label className="block mb-2 font-medium text-gray-700">Chi tiết sản phẩm</label>
                                        <textarea name="detail" value={detail} onChange={(e) => setDetail(e.target.value)} className="w-full border border-gray-300 rounded-lg px-4 py-2.5 focus:ring-2 focus:ring-blue-500 outline-none transition-all" rows="6" placeholder="Nhập chi tiết sản phẩm..." />
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* Sidebar */}
                        <div className="space-y-6">
                            <div className="p-6 border rounded-xl bg-gray-50/50">
                                <h3 className="text-lg font-semibold mb-4 text-gray-700 border-b pb-2 flex items-center gap-2"><FaImage /> Hình ảnh</h3>
                                <div className="flex flex-col items-center">
                                    <div className="w-full h-48 border-2 border-dashed border-gray-300 rounded-lg overflow-hidden flex items-center justify-center bg-gray-100 mb-4 relative group">
                                        {imagePreview ? (
                                            <img src={imagePreview} alt="Preview" className="w-full h-full object-contain" />
                                        ) : currentImage ? (
                                            <img src={`${IMG_URL}/product/${currentImage}`} alt="Current" className="w-full h-full object-contain" />
                                        ) : (
                                            <div className="text-gray-400 flex flex-col items-center">
                                                <FaImage className="text-4xl mb-2" />
                                                <span>Chưa có ảnh</span>
                                            </div>
                                        )}
                                        <div className="absolute inset-0 bg-black bg-opacity-40 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                                            <span className="text-white font-medium">Nhấn để thay đổi</span>
                                        </div>
                                        <input type="file" name="thumbnail" id="thumbnail" onChange={handleImageChange} accept="image/*" className="absolute inset-0 w-full h-full opacity-0 cursor-pointer" />
                                    </div>
                                    <p className="text-xs text-gray-500 text-center">Định dạng: JPG, PNG, WEBP. Tối đa 2MB.</p>
                                </div>
                            </div>

                            <div className="p-6 border rounded-xl bg-gray-50/50">
                                <h3 className="text-lg font-semibold mb-4 text-gray-700 border-b pb-2">Phân loại & Giá</h3>
                                <div className="space-y-4">
                                    <div>
                                        <label className="block mb-2 font-medium text-gray-700">Danh mục *</label>
                                        <select name="category_id" value={category_id} onChange={(e) => setCategoryId(e.target.value)} className="w-full border border-gray-300 rounded-lg px-4 py-2.5 focus:ring-2 focus:ring-blue-500 outline-none bg-white" required>
                                            <option value="">Chọn danh mục</option>
                                            {categories.map((category) => (
                                                <option key={category.id} value={category.id}>{category.name}</option>
                                            ))}
                                        </select>
                                    </div>
                                    <div>
                                        <label className="block mb-2 font-medium text-gray-700">Thương hiệu</label>
                                        <select name="brand_id" value={brand_id} onChange={(e) => setBrandId(e.target.value)} className="w-full border border-gray-300 rounded-lg px-4 py-2.5 focus:ring-2 focus:ring-blue-500 outline-none bg-white">
                                            <option value="">Chọn thương hiệu</option>
                                            {brands.map((brand) => (
                                                <option key={brand.id} value={brand.id}>{brand.name}</option>
                                            ))}
                                        </select>
                                    </div>
                                    <div className="grid grid-cols-2 gap-4">
                                        <div>
                                            <label className="block mb-2 font-medium text-gray-700">Giá mua *</label>
                                            <input type="number" name="price_buy" value={price_buy} onChange={(e) => setPriceBuy(e.target.value)} className="w-full border border-gray-300 rounded-lg px-4 py-2.5 focus:ring-2 focus:ring-blue-500 outline-none" min="0" step="1000" required />
                                        </div>
                                        <div>
                                            <label className="block mb-2 font-medium text-gray-700">Giá sale</label>
                                            <input type="number" name="price_sale" value={price_sale} onChange={(e) => setPriceSale(e.target.value)} className="w-full border border-gray-300 rounded-lg px-4 py-2.5 focus:ring-2 focus:ring-blue-500 outline-none" min="0" step="1000" />
                                        </div>
                                    </div>
                                </div>
                            </div>

                            <div className="p-6 border rounded-xl bg-gray-50/50">
                                <h3 className="text-lg font-semibold mb-4 text-gray-700 border-b pb-2">Kho & Trạng thái</h3>
                                <div className="space-y-4">
                                    <div>
                                        <label className="block mb-2 font-medium text-gray-700">Số lượng</label>
                                        <input type="number" name="qty" value={qty} onChange={(e) => setQty(e.target.value)} className="w-full border border-gray-300 rounded-lg px-4 py-2.5 focus:ring-2 focus:ring-blue-500 outline-none" min="0" />
                                    </div>
                                    <div>
                                        <label className="block mb-2 font-medium text-gray-700">Trạng thái</label>
                                        <select name="status" value={status} onChange={(e) => setStatus(e.target.value)} className="w-full border border-gray-300 rounded-lg px-4 py-2.5 focus:ring-2 focus:ring-blue-500 outline-none bg-white">
                                            <option value="1">Hiển thị</option>
                                            <option value="0">Ẩn</option>
                                        </select>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>

                    <div className="mt-8 flex justify-end border-t pt-6">
                        <button type="submit" disabled={submitting} className="px-8 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors font-medium shadow-md shadow-blue-500/30 flex items-center gap-2 disabled:bg-blue-400 disabled:cursor-not-allowed">
                            {submitting ? 'Đang xử lý...' : <><FaSave className="text-lg" /> Lưu thay đổi</>}
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
}

export default Edit;