// src/pages/backend/brand/Edit.jsx
import React, { useEffect, useState } from "react";
import { NavLink, useNavigate, useParams } from "react-router-dom";
import BrandServices from "../../../services/BrandServices";
import { IMG_URL } from "../../../services/config";
import { FaSave, FaArrowLeft, FaImage } from "react-icons/fa";

function Edit() {
    const navigate = useNavigate();
    const { id } = useParams();
    const [name, setName] = useState("");
    const [slug, setSlug] = useState("");
    const [description, setDescription] = useState("");
    const [sort_order, setSortOrder] = useState(1);
    const [status, setStatus] = useState("1");
    const [image, setImage] = useState(null);
    const [currentImage, setCurrentImage] = useState("");
    const [imagePreview, setImagePreview] = useState(null);
    const [submitting, setSubmitting] = useState(false);

    useEffect(() => {
        (async () => {
            try {
                const item = await BrandServices.row(id);
                if (item) {
                    setName(item.name);
                    setSlug(item.slug);
                    setDescription(item.description || "");
                    setSortOrder(item.sort_order);
                    setStatus(item.status);
                    setCurrentImage(item.image);
                }
            } catch (error) {
                console.error("Failed to fetch brand data:", error);
                navigate("/admin/brand");
            }
        })();
    }, [id, navigate]);

    const handleNameChange = (e) => {
        const nameValue = e.target.value;
        setName(nameValue);

        const slugValue = nameValue
            .toLowerCase()
            .replace(/[^a-z0-9\s-]/g, '')
            .replace(/\s+/g, '-')
            .replace(/-+/g, '-')
            .trim();
        setSlug(slugValue);
    };

    const handleImageChange = (e) => {
        const file = e.target.files[0];
        if (file) {
            setImage(file);
            setImagePreview(URL.createObjectURL(file));
        }
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setSubmitting(true);
        try {
            const formData = new FormData();
            formData.append("id", id);
            formData.append("name", name);
            formData.append("slug", slug);
            formData.append("description", description);
            formData.append("sort_order", sort_order);
            formData.append("status", status);
            if (image) {
                formData.append("image", image);
            }

            const result = await BrandServices.update(formData);
            if (result.success === true) {
                alert(result.message || "Cập nhật thương hiệu thành công!");
                navigate("/admin/brand");
            } else {
                alert(result.message || "Cập nhật thương hiệu thất bại.");
            }
        } catch (error) {
            console.error("Lỗi khi cập nhật thương hiệu:", error);
            alert("Đã xảy ra lỗi khi cập nhật.");
        } finally {
            setSubmitting(false);
        }
    };

    return (
        <div className="container mx-auto p-6 bg-gray-50 min-h-screen">
            <div className="bg-white p-6 rounded-lg shadow-lg">
                <div className="flex items-center justify-between mb-6 border-b pb-4">
                    <h1 className="text-2xl font-bold text-gray-800">Chỉnh sửa Thương hiệu: {name}</h1>
                    <NavLink to="/admin/brand" className="px-4 py-2 bg-gray-200 text-gray-700 rounded-lg hover:bg-gray-300 transition-colors flex items-center gap-2 font-medium">
                        <FaArrowLeft /> Quay lại
                    </NavLink>
                </div>

                <form onSubmit={handleSubmit}>
                    <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                        {/* Main Info */}
                        <div className="lg:col-span-2 space-y-6">
                            <div className="p-6 border rounded-xl bg-gray-50/50">
                                <h3 className="text-lg font-semibold mb-4 text-gray-700 border-b pb-2">Thông tin chung</h3>
                                <div className="space-y-4">
                                    <div>
                                        <label className="block mb-2 font-medium text-gray-700">Tên thương hiệu *</label>
                                        <input type="text" value={name} onChange={handleNameChange} className="w-full border border-gray-300 rounded-lg px-4 py-2.5 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-all" required placeholder="Nhập tên thương hiệu..." />
                                    </div>
                                    <div>
                                        <label className="block mb-2 font-medium text-gray-700">Slug</label>
                                        <input type="text" value={slug} onChange={(e) => setSlug(e.target.value)} className="w-full border border-gray-300 rounded-lg px-4 py-2.5 bg-gray-50 focus:ring-2 focus:ring-blue-500 outline-none transition-all" required />
                                    </div>
                                    <div>
                                        <label className="block mb-2 font-medium text-gray-700">Mô tả</label>
                                        <textarea value={description} onChange={(e) => setDescription(e.target.value)} className="w-full border border-gray-300 rounded-lg px-4 py-2.5 focus:ring-2 focus:ring-blue-500 outline-none transition-all" rows="5" placeholder="Mô tả về thương hiệu này..." />
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* Sidebar Info */}
                        <div className="space-y-6">
                            <div className="p-6 border rounded-xl bg-gray-50/50">
                                <h3 className="text-lg font-semibold mb-4 text-gray-700 border-b pb-2 flex items-center gap-2"><FaImage /> Hình ảnh</h3>
                                <div className="flex flex-col items-center">
                                    <div className="w-full h-48 border-2 border-dashed border-gray-300 rounded-lg overflow-hidden flex items-center justify-center bg-gray-100 mb-4 relative group">
                                        {imagePreview ? (
                                            <img src={imagePreview} alt="Preview" className="w-full h-full object-contain" />
                                        ) : currentImage ? (
                                            <img src={`${IMG_URL}/brand/${currentImage}`} alt="Current" className="w-full h-full object-contain" />
                                        ) : (
                                            <div className="text-gray-400 flex flex-col items-center">
                                                <FaImage className="text-4xl mb-2" />
                                                <span>Chưa có ảnh</span>
                                            </div>
                                        )}
                                        <div className="absolute inset-0 bg-black bg-opacity-40 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                                            <span className="text-white font-medium">Nhấn để thay đổi</span>
                                        </div>
                                        <input type="file" onChange={handleImageChange} accept="image/*" className="absolute inset-0 w-full h-full opacity-0 cursor-pointer" />
                                    </div>
                                    <p className="text-xs text-gray-500 text-center">Định dạng hỗ trợ: JPG, PNG, WEBP. Tối đa 2MB.</p>
                                </div>
                            </div>

                            <div className="p-6 border rounded-xl bg-gray-50/50">
                                <h3 className="text-lg font-semibold mb-4 text-gray-700 border-b pb-2">Cấu hình</h3>
                                <div className="space-y-4">
                                    <div>
                                        <label className="block mb-2 font-medium text-gray-700">Thứ tự sắp xếp</label>
                                        <input type="number" value={sort_order} onChange={(e) => setSortOrder(e.target.value)} className="w-full border border-gray-300 rounded-lg px-4 py-2.5 focus:ring-2 focus:ring-blue-500 outline-none" min="1" />
                                    </div>
                                    <div>
                                        <label className="block mb-2 font-medium text-gray-700">Trạng thái</label>
                                        <select value={status} onChange={(e) => setStatus(e.target.value)} className="w-full border border-gray-300 rounded-lg px-4 py-2.5 focus:ring-2 focus:ring-blue-500 outline-none bg-white">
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
