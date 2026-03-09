import React, { useEffect, useState } from "react";
import { NavLink, useNavigate, useParams } from "react-router-dom";
import BannerServices from "../../../services/BannerServices";
import { IMG_URL } from "../../../services/config";
import { FaSave, FaArrowLeft, FaImage, FaBullhorn } from "react-icons/fa";

function Edit() {
    let navigate = useNavigate();
    const { id } = useParams();

    // State để lưu trữ thông tin banner
    const [name, setName] = useState("");
    const [link, setLink] = useState("");
    const [description, setDescription] = useState("");
    const [position, setPosition] = useState("slideshow");
    const [sort_order, setSortOrder] = useState("");
    const [status, setStatus] = useState("1");
    const [currentImage, setCurrentImage] = useState("");
    const [imagePreview, setImagePreview] = useState(null);
    const [submitting, setSubmitting] = useState(false);

    useEffect(() => {
        (async () => {
            try {
                const item = await BannerServices.row(id);
                if (item) {
                    setName(item.name || "");
                    setLink(item.link || "");
                    setDescription(item.description || "");
                    setPosition(item.position || "slideshow");
                    setSortOrder(item.sort_order || "");
                    setStatus(item.status || "1");
                    setCurrentImage(item.image || "");
                }
            } catch (error) {
                console.error("Lỗi khi tải thông tin banner:", error);
                navigate("/admin/banner");
            }
        })();
    }, [id, navigate]);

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
            const banner = new FormData();
            banner.append("id", id);
            banner.append("name", name);
            banner.append("link", link);
            banner.append("description", description);
            banner.append("position", position);
            banner.append("sort_order", sort_order || 0);
            banner.append("status", status);

            const imageInput = document.getElementById("image");
            if (imageInput && imageInput.files.length > 0) {
                banner.append("image", imageInput.files[0]);
            }

            const result = await BannerServices.update(banner);
            if (result && result.success !== false) {
                alert(result.message || "Cập nhật banner thành công!");
                navigate("/admin/banner");
            } else {
                alert("Cập nhật banner thất bại: " + (result?.message || "Lỗi không xác định"));
            }
        } catch (error) {
            console.error("Lỗi khi cập nhật banner:", error);
            alert("Cập nhật banner thất bại: " + (error.response?.data?.message || "Lỗi không xác định"));
        } finally {
            setSubmitting(false);
        }
    };

    return (
        <div className="container mx-auto p-6 bg-gray-50 min-h-screen">
            <div className="bg-white p-6 rounded-lg shadow-lg">
                <div className="flex items-center justify-between mb-6 border-b pb-4">
                    <h1 className="text-2xl font-bold text-gray-800 flex items-center gap-3">
                        <FaBullhorn className="text-gray-500" /> Chỉnh sửa Banner: {name}
                    </h1>
                    <NavLink to="/admin/banner" className="px-4 py-2 bg-gray-200 text-gray-700 rounded-lg hover:bg-gray-300 transition-colors flex items-center gap-2 font-medium">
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
                                        <label className="block mb-2 font-medium text-gray-700">Tên banner *</label>
                                        <input type="text" name="name" value={name} onChange={(e) => setName(e.target.value)} className="w-full border border-gray-300 rounded-lg px-4 py-2.5 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-all" required placeholder="Nhập tên banner..." />
                                    </div>
                                    <div>
                                        <label className="block mb-2 font-medium text-gray-700">Đường dẫn (Link)</label>
                                        <input type="text" name="link" value={link} onChange={(e) => setLink(e.target.value)} className="w-full border border-gray-300 rounded-lg px-4 py-2.5 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-all" placeholder="https://..." />
                                    </div>
                                    <div>
                                        <label className="block mb-2 font-medium text-gray-700">Mô tả</label>
                                        <textarea name="description" value={description} onChange={(e) => setDescription(e.target.value)} className="w-full border border-gray-300 rounded-lg px-4 py-2.5 focus:ring-2 focus:ring-blue-500 outline-none transition-all" rows="4" placeholder="Mô tả về banner này..." />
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
                                            <img src={imagePreview} alt="Preview" className="w-full h-full object-cover" />
                                        ) : currentImage ? (
                                            <img src={`${IMG_URL}/banner/${currentImage}`} alt="Current" className="w-full h-full object-cover" />
                                        ) : (
                                            <div className="text-gray-400 flex flex-col items-center">
                                                <FaImage className="text-4xl mb-2" />
                                                <span>Chưa có ảnh</span>
                                            </div>
                                        )}
                                        <div className="absolute inset-0 bg-black bg-opacity-40 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                                            <span className="text-white font-medium">Nhấn để thay đổi</span>
                                        </div>
                                        <input type="file" name="image" id="image" onChange={handleImageChange} accept="image/*" className="absolute inset-0 w-full h-full opacity-0 cursor-pointer" />
                                    </div>
                                    <p className="text-xs text-gray-500 text-center">Định dạng hỗ trợ: JPG, PNG, WEBP. Tối đa 2MB.</p>
                                </div>
                            </div>

                            <div className="p-6 border rounded-xl bg-gray-50/50">
                                <h3 className="text-lg font-semibold mb-4 text-gray-700 border-b pb-2">Cấu hình hiển thị</h3>
                                <div className="space-y-4">
                                    <div>
                                        <label className="block mb-2 font-medium text-gray-700">Vị trí</label>
                                        <select name="position" value={position} onChange={(e) => setPosition(e.target.value)} className="w-full border border-gray-300 rounded-lg px-4 py-2.5 focus:ring-2 focus:ring-blue-500 outline-none bg-white">
                                            <option value="slideshow">Slideshow</option>
                                            <option value="ads">Quảng cáo (Ads)</option>
                                        </select>
                                    </div>
                                    <div>
                                        <label className="block mb-2 font-medium text-gray-700">Thứ tự sắp xếp</label>
                                        <input type="number" name="sort_order" value={sort_order} onChange={(e) => setSortOrder(e.target.value)} className="w-full border border-gray-300 rounded-lg px-4 py-2.5 focus:ring-2 focus:ring-blue-500 outline-none" min="0" />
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