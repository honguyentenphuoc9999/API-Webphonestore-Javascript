// src/pages/backend/category/Edit.jsx
import React, { useEffect, useState } from "react";
import { NavLink, useNavigate, useParams } from "react-router-dom";
import CategoryServices from "../../../services/CategoryServices";
import { IMG_URL } from "../../../services/config";
import { FaSave, FaArrowLeft, FaImage, FaFolder } from "react-icons/fa";

function Edit() {
    const navigate = useNavigate();
    const { id } = useParams();

    const [categories, setCategories] = useState([]);
    const [name, setName] = useState("");
    const [slug, setSlug] = useState("");
    const [description, setDescription] = useState("");
    const [parent_id, setParentId] = useState("0");
    const [sort_order, setSortOrder] = useState(1);
    const [status, setStatus] = useState("1");
    const [newImage, setNewImage] = useState(null);
    const [currentImage, setCurrentImage] = useState("");
    const [imagePreview, setImagePreview] = useState(null);
    const [submitting, setSubmitting] = useState(false);

    useEffect(() => {
        (async () => {
            try {
                const [allCategories, currentCategory] = await Promise.all([
                    CategoryServices.list(),
                    CategoryServices.row(id)
                ]);

                setCategories(allCategories);

                if (currentCategory) {
                    setName(currentCategory.name);
                    setSlug(currentCategory.slug);
                    setDescription(currentCategory.description || "");
                    setParentId(currentCategory.parent_id);
                    setSortOrder(currentCategory.sort_order);
                    setStatus(currentCategory.status);
                    setCurrentImage(currentCategory.image);
                }
            } catch (error) {
                console.error("Lỗi khi tải dữ liệu:", error);
                navigate("/admin/category");
            }
        })();
    }, [id, navigate]);

    const handleNameChange = (e) => {
        const nameValue = e.target.value;
        setName(nameValue);

        let slugValue = nameValue.toLowerCase()
            .replace(/à|á|ạ|ả|ã|â|ầ|ấ|ậ|ẩ|ẫ|ă|ằ|ắ|ặ|ẳ|ẵ/g, "a")
            .replace(/è|é|ẹ|ẻ|ẽ|ê|ề|ế|ệ|ể|ễ/g, "e")
            .replace(/ì|í|ị|ỉ|ĩ/g, "i")
            .replace(/ò|ó|ọ|ỏ|õ|ô|ồ|ố|ộ|ổ|ỗ|ơ|ờ|ớ|ợ|ở|ỡ/g, "o")
            .replace(/ù|ú|ụ|ủ|ũ|ư|ừ|ứ|ự|ử|ữ/g, "u")
            .replace(/ỳ|ý|ỵ|ỷ|ỹ/g, "y")
            .replace(/đ/g, "d");

        slugValue = slugValue
            .replace(/[^a-z0-9\s-]/g, '')
            .replace(/\s+/g, '-')
            .replace(/-+/g, '-')
            .trim();

        setSlug(slugValue);
    };

    const handleImageChange = (e) => {
        const file = e.target.files[0];
        if (file) {
            setNewImage(file);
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
            formData.append("parent_id", parent_id);
            formData.append("sort_order", sort_order);
            formData.append("status", status);
            if (newImage) {
                formData.append("image", newImage);
            }

            const result = await CategoryServices.update(formData);
            if (result.success === true) {
                alert(result.message || "Cập nhật thành công!");
                navigate("/admin/category");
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

    const getImageUrl = (imageName) => {
        if (!imageName) return null;
        if (imageName.startsWith('http')) return imageName;
        return `${IMG_URL}/category/${imageName}`;
    };

    return (
        <div className="container mx-auto p-6 bg-gray-50 min-h-screen">
            <div className="bg-white p-6 rounded-lg shadow-lg">
                <div className="flex items-center justify-between mb-6 border-b pb-4">
                    <h1 className="text-2xl font-bold text-gray-800">Chỉnh sửa Danh mục: {name}</h1>
                    <NavLink to="/admin/category" className="px-4 py-2 bg-gray-200 text-gray-700 rounded-lg hover:bg-gray-300 transition-colors flex items-center gap-2 font-medium">
                        <FaArrowLeft /> Quay lại
                    </NavLink>
                </div>

                <form onSubmit={handleSubmit}>
                    <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                        {/* Main Info */}
                        <div className="lg:col-span-2 space-y-6">
                            <div className="p-6 border rounded-xl bg-gray-50/50">
                                <h3 className="text-lg font-semibold mb-4 text-gray-700 border-b pb-2 flex items-center gap-2">
                                    <FaFolder className="text-gray-500" /> Thông tin Danh mục
                                </h3>
                                <div className="space-y-4">
                                    <div>
                                        <label className="block mb-2 font-medium text-gray-700">Tên danh mục *</label>
                                        <input type="text" value={name} onChange={handleNameChange} className="w-full border border-gray-300 rounded-lg px-4 py-2.5 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-all" required placeholder="Nhập tên danh mục..." />
                                    </div>
                                    <div>
                                        <label className="block mb-2 font-medium text-gray-700">Slug</label>
                                        <input type="text" value={slug} onChange={(e) => setSlug(e.target.value)} className="w-full border border-gray-300 rounded-lg px-4 py-2.5 bg-gray-50 focus:ring-2 focus:ring-blue-500 outline-none transition-all" required />
                                    </div>
                                    <div>
                                        <label className="block mb-2 font-medium text-gray-700">Mô tả</label>
                                        <textarea value={description} onChange={(e) => setDescription(e.target.value)} className="w-full border border-gray-300 rounded-lg px-4 py-2.5 focus:ring-2 focus:ring-blue-500 outline-none transition-all" rows="4" placeholder="Mô tả danh mục này..." />
                                    </div>
                                    <div>
                                        <label className="block mb-2 font-medium text-gray-700">Danh mục cha</label>
                                        <select value={parent_id} onChange={(e) => setParentId(e.target.value)} className="w-full border border-gray-300 rounded-lg px-4 py-2.5 focus:ring-2 focus:ring-blue-500 outline-none bg-white">
                                            <option value="0">--- Danh mục gốc ---</option>
                                            {categories && categories.filter(cat => cat.id.toString() !== id.toString()).map((category) => (
                                                <option key={category.id} value={category.id}>{category.name}</option>
                                            ))}
                                        </select>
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
                                            <img src={getImageUrl(currentImage)} alt="Current" className="w-full h-full object-contain" />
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
