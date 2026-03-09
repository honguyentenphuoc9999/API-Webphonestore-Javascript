import React, { useEffect, useState } from "react";
import { NavLink, useNavigate } from "react-router-dom";
import ProductServices from "../../../services/ProductServices";
import CategoryServices from "../../../services/CategoryServices";
import BrandServices from "../../../services/BrandServices";

function Add() {
    const navigate = useNavigate();
    const [categories, setCategories] = useState([]);
    const [brands, setBrands] = useState([]);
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
    const [submitting, setSubmitting] = useState(false);

    useEffect(() => {
        (async () => {
            try {
                const [categoryData, brandData] = await Promise.all([
                    CategoryServices.list(),
                    BrandServices.list()
                ]);
                setCategories(categoryData || []);
                setBrands(brandData || []);
            } catch (error) {
                console.error("Error fetching data:", error);
            }
        })();
    }, []);

    const generateSlug = (text) => text.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/[đĐ]/g, "d").replace(/[^a-z0-9\s-]/g, "").replace(/\s+/g, "-").replace(/-+/g, "-").trim("-");
    const handleNameChange = (e) => {
        const newName = e.target.value;
        setName(newName);
        setSlug(generateSlug(newName));
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        // Validation check for required fields
        if (!name || !category_id || !price_buy) {
            alert("Vui lòng điền đầy đủ các trường bắt buộc (*).");
            return;
        }

        setSubmitting(true);
        try {
            // SỬA LỖI 1: Lấy file từ input có name="thumbnail"
            const imageFile = e.target.thumbnail.files[0];
            const formData = new FormData();

            formData.append("name", name);
            formData.append("slug", slug);
            formData.append("category_id", category_id);
            formData.append("brand_id", brand_id);
            formData.append("price_buy", price_buy);
            formData.append("price_sale", price_sale || 0);
            formData.append("qty", qty || 0);
            formData.append("detail", detail);
            formData.append("description", description);
            formData.append("status", status);

            if (imageFile) {
                // SỬA LỖI 2: Gửi file đi với key là "thumbnail"
                formData.append("thumbnail", imageFile);
            }

            const result = await ProductServices.create(formData);
            if (result && result.success === true) {
                alert(result.message || "Thêm sản phẩm thành công!");
                navigate("/admin/product");
            } else {
                // THÊM DÒNG NÀY ĐỂ XEM LỖI CHI TIẾT
                console.error("API Error Response:", result);
                alert(result.message || "Thêm sản phẩm thất bại.");
            }
        } catch (error) {
            console.error("Lỗi khi thêm sản phẩm:", error);
            alert("Đã có lỗi xảy ra khi thêm.");
        } finally {
            setSubmitting(false);
        }
    };

    return (
        <div className="container mx-auto p-6 bg-white rounded shadow">
            <div className="flex items-center justify-between bg-white shadow mb-6">
                <h1 className="text-xl font-bold">Thêm mới Sản phẩm</h1>
                <NavLink to="/admin/product" className="px-4 py-2 bg-gray-200 rounded hover:bg-gray-300">
                    Quay lại
                </NavLink>
            </div>

            <form onSubmit={handleSubmit}>
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                    {/* Main Content */}
                    <div className="lg:col-span-2">
                        <div className="bg-white p-6 rounded-lg shadow">
                            <h3 className="text-lg font-semibold mb-4">Thông tin cơ bản</h3>
                            <div className="mb-4">
                                <label className="block mb-2 font-medium">Tên sản phẩm *</label>
                                <input
                                    type="text"
                                    name="name"
                                    value={name}
                                    onChange={handleNameChange}
                                    className="w-full border rounded px-3 py-2 focus:border-blue-400"
                                    required
                                />
                            </div>
                            <div className="mb-4">
                                <label className="block mb-2 font-medium">Slug (URL thân thiện)</label>
                                <input
                                    type="text"
                                    name="slug"
                                    value={slug}
                                    onChange={(e) => setSlug(e.target.value)}
                                    className="w-full border rounded px-3 py-2 focus:border-blue-400"
                                />
                            </div>
                            <div className="mb-4">
                                <label className="block mb-2 font-medium">Mô tả ngắn</label>
                                <textarea
                                    name="description"
                                    value={description}
                                    onChange={(e) => setDescription(e.target.value)}
                                    className="w-full border rounded px-3 py-2 focus:border-blue-400"
                                    rows="3"
                                />
                            </div>
                            <div className="mb-4">
                                <label className="block mb-2 font-medium">Chi tiết sản phẩm</label>
                                <textarea
                                    name="detail"
                                    value={detail}
                                    onChange={(e) => setDetail(e.target.value)}
                                    className="w-full border rounded px-3 py-2 focus:border-blue-400"
                                    rows="6"
                                />
                            </div>
                        </div>
                    </div>
                    {/* Sidebar */}
                    <div className="lg:col-span-1">
                        <div className="bg-white p-6 rounded-lg shadow mb-6">
                            <h3 className="text-lg font-semibold mb-4">Thông tin bổ sung</h3>
                            <div className="mb-4">
                                <label className="block mb-2 font-medium">Danh mục *</label>
                                <select
                                    name="category_id"
                                    value={category_id}
                                    onChange={(e) => setCategoryId(e.target.value)}
                                    className="w-full border rounded px-3 py-2 focus:border-blue-400"
                                    required
                                >
                                    <option value="">Chọn danh mục</option>
                                    {categories.map((category) => (
                                        <option key={category.id} value={category.id}>
                                            {category.name}
                                        </option>
                                    ))}
                                </select>
                            </div>
                            <div className="mb-4">
                                <label className="block mb-2 font-medium">Thương hiệu</label>
                                <select
                                    name="brand_id"
                                    value={brand_id}
                                    onChange={(e) => setBrandId(e.target.value)}
                                    className="w-full border rounded px-3 py-2 focus:border-blue-400"
                                >
                                    <option value="">Chọn thương hiệu</option>
                                    {brands.map((brand) => (
                                        <option key={brand.id} value={brand.id}>
                                            {brand.name}
                                        </option>
                                    ))}
                                </select>
                            </div>
                            <div className="mb-4">
                                <label className="block mb-2 font-medium">Giá mua *</label>
                                <input
                                    type="number"
                                    name="price_buy"
                                    value={price_buy}
                                    onChange={(e) => setPriceBuy(e.target.value)}
                                    className="w-full border rounded px-3 py-2 focus:border-blue-400"
                                    min="0"
                                    step="1000"
                                    required
                                />
                            </div>
                            <div className="mb-4">
                                <label className="block mb-2 font-medium">Giá bán (khuyến mãi)</label>
                                <input
                                    type="number"
                                    name="price_sale"
                                    value={price_sale}
                                    onChange={(e) => setPriceSale(e.target.value)}
                                    className="w-full border rounded px-3 py-2 focus:border-blue-400"
                                    min="0"
                                    step="1000"
                                />
                            </div>
                            <div className="mb-4">
                                <label className="block mb-2 font-medium">Số lượng</label>
                                <input
                                    type="number"
                                    name="qty"
                                    value={qty}
                                    onChange={(e) => setQty(e.target.value)}
                                    className="w-full border rounded px-3 py-2 focus:border-blue-400"
                                    min="0"
                                />
                            </div>
                            <div className="mb-4">
                                <label className="block mb-2 font-medium">Trạng thái</label>
                                <select
                                    name="status"
                                    value={status}
                                    onChange={(e) => setStatus(e.target.value)}
                                    className="w-full border rounded px-3 py-2 focus:border-blue-400"
                                >
                                    <option value="1">Hiển thị</option>
                                    <option value="0">Ẩn</option>
                                </select>
                            </div>
                            <div className="mb-4">
                                {/* SỬA LỖI 3: Đổi tên và id của input thành "thumbnail" */}
                                <label className="block mb-2 font-medium">Hình ảnh đại diện</label>
                                <input
                                    type="file"
                                    name="thumbnail"
                                    id="thumbnail"
                                    accept="image/*"
                                    className="w-full"
                                />
                            </div>
                            <button type="submit" className="mt-4 px-6 py-2 bg-blue-600 text-white rounded hover:bg-blue-700" disabled={submitting}>
                                {submitting ? 'Đang lưu...' : 'Lưu sản phẩm'}
                            </button>
                        </div>
                    </div>
                </div>
            </form>
        </div>
    );
}

export default Add;