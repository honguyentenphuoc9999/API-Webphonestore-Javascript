// src/pages/backend/menu/Edit.jsx
import React, { useEffect, useState } from "react";
import { NavLink, useNavigate, useParams } from "react-router-dom";
import MenuServices from "../../../services/MenuServices";
import { FaSave, FaLink, FaSortNumericDown, FaFileAlt, FaMapPin, FaList, FaTag, FaBars, FaArrowLeft } from "react-icons/fa";

function Edit() {
    const navigate = useNavigate();
    const { id } = useParams();

    const [name, setName] = useState("");
    const [link, setLink] = useState("");
    const [position, setPosition] = useState("main_menu");
    const [description, setDescription] = useState("");
    const [sort_order, setSortOrder] = useState("");
    const [parent_id, setParentId] = useState("0");
    const [image, setImage] = useState(null);
    const [table_id, setTableId] = useState("");
    const [type, setType] = useState("custom");
    const [status, setStatus] = useState("1");
    const [submitting, setSubmitting] = useState(false);

    useEffect(() => {
        (async () => {
            try {
                const menuData = await MenuServices.row(id);
                if (menuData) {
                    setName(menuData.name || "");
                    setLink(menuData.link || "");
                    setPosition(menuData.position || "main_menu");
                    setDescription(menuData.description || "");
                    setSortOrder(menuData.sort_order || "");
                    setParentId(menuData.parent_id || "0");
                    setTableId(menuData.table_id || "");
                    setType(menuData.type || "custom");
                    setStatus(menuData.status == 0 ? "0" : "1");
                }
            } catch (error) {
                console.error("Error fetching menu:", error);
                alert("Không thể tải thông tin menu!");
            }
        })();
    }, [id]);

    const handleSubmit = async (e) => {
        e.preventDefault();
        setSubmitting(true);
        try {
            const menuData = new FormData();
            menuData.append("id", id);
            menuData.append("name", name);
            menuData.append("link", link);
            menuData.append("position", position);
            menuData.append("description", description);
            menuData.append("sort_order", sort_order || "0");
            menuData.append("parent_id", parent_id);
            if (image) menuData.append("image", image);
            menuData.append("table_id", table_id);
            menuData.append("type", type);
            menuData.append("status", status);

            const result = await MenuServices.update(menuData);
            if (result && result.success !== false) {
                alert("Cập nhật menu thành công!");
                navigate("/admin/menu");
            } else {
                alert("Cập nhật menu thất bại: " + (result?.message || "Lỗi không xác định"));
            }
        } catch (error) {
            console.error("Lỗi khi cập nhật menu:", error);
            alert("Cập nhật menu thất bại: " + (error.response?.data?.message || "Lỗi không xác định"));
        } finally {
            setSubmitting(false);
        }
    };

    return (
        <div className="container mx-auto p-6 bg-gray-50 min-h-screen">
            <div className="bg-white p-6 rounded-lg shadow-lg overflow-hidden">
                <div className="flex items-center justify-between mb-6 border-b pb-4">
                    <h1 className="text-2xl font-bold text-gray-800 flex items-center gap-3">
                        <FaBars className="text-gray-500" /> Chỉnh sửa Menu: {name}
                    </h1>
                    <NavLink to="/admin/menu" className="px-4 py-2 bg-gray-200 text-gray-700 rounded-lg hover:bg-gray-300 transition-colors flex items-center gap-2 font-medium">
                        <FaArrowLeft /> Quay lại
                    </NavLink>
                </div>

                <form onSubmit={handleSubmit}>
                    <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                        {/* Main Content */}
                        <div className="lg:col-span-2 space-y-6">
                            <div className="bg-gray-50/50 rounded-xl p-6 border border-gray-200">
                                <h3 className="text-lg font-semibold mb-6 text-gray-700 border-b pb-2 flex items-center"><FaLink className="mr-3 text-gray-500" />Thông tin Menu</h3>
                                <div className="space-y-4">
                                    <div>
                                        <label className="block mb-2 font-medium text-gray-700">Tên menu *</label>
                                        <input type="text" value={name} onChange={(e) => setName(e.target.value)} className="w-full border border-gray-300 rounded-lg px-4 py-2.5 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-all" placeholder="Nhập tên menu" required />
                                    </div>
                                    <div>
                                        <label className="block mb-2 font-medium text-gray-700">Đường dẫn *</label>
                                        <input type="text" value={link} onChange={(e) => setLink(e.target.value)} className="w-full border border-gray-300 rounded-lg px-4 py-2.5 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-all" placeholder="/lien-he" required />
                                    </div>
                                    <div>
                                        <label className="block mb-2 font-medium text-gray-700">Mô tả</label>
                                        <textarea value={description} onChange={(e) => setDescription(e.target.value)} className="w-full border border-gray-300 rounded-lg px-4 py-2.5 focus:ring-2 focus:ring-blue-500 flex items-center transition-all" rows="4" placeholder="Mô tả chi tiết..."></textarea>
                                    </div>
                                </div>
                            </div>
                            <div className="bg-gray-50/50 rounded-xl p-6 border border-gray-200">
                                <h3 className="text-lg font-semibold mb-6 text-gray-700 border-b pb-2 flex items-center"><FaList className="mr-3 text-gray-500" />Chi tiết liên kết</h3>
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                    <div>
                                        <label className="block mb-2 font-medium text-gray-700">Loại Menu</label>
                                        <select value={type} onChange={(e) => setType(e.target.value)} className="w-full border border-gray-300 rounded-lg px-4 py-2.5 focus:ring-2 focus:ring-blue-500 outline-none bg-white">
                                            <option value="custom">Tùy chỉnh</option>
                                            <option value="brand">Thương hiệu</option>
                                            <option value="category">Danh mục</option>
                                            <option value="post">Bài viết</option>
                                        </select>
                                    </div>
                                    <div>
                                        <label className="block mb-2 font-medium text-gray-700">ID Bảng liên kết</label>
                                        <input type="number" value={table_id} onChange={(e) => setTableId(e.target.value)} className="w-full border border-gray-300 rounded-lg px-4 py-2.5 focus:ring-2 focus:ring-blue-500 outline-none" min="0" placeholder="ID (nếu có)" />
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* Sidebar */}
                        <div className="space-y-6">
                            <div className="bg-gray-50/50 rounded-xl p-6 border border-gray-200">
                                <h3 className="text-lg font-semibold mb-4 text-gray-700 border-b pb-2 flex items-center"><FaMapPin className="mr-3 text-gray-500" />Cài đặt</h3>
                                <div className="space-y-4">
                                    <div>
                                        <label className="block mb-2 font-medium text-gray-700">Menu cha (ID)</label>
                                        <input type="number" value={parent_id} onChange={(e) => setParentId(e.target.value)} className="w-full border border-gray-300 rounded-lg px-4 py-2.5 focus:ring-2 focus:ring-blue-500 outline-none" placeholder="0 là cao nhất" min="0" />
                                    </div>
                                    <div>
                                        <label className="block mb-2 font-medium text-gray-700">Vị trí hiển thị</label>
                                        <select value={position} onChange={(e) => setPosition(e.target.value)} className="w-full border border-gray-300 rounded-lg px-4 py-2.5 focus:ring-2 focus:ring-blue-500 outline-none bg-white">
                                            <option value="main_menu">Main Menu</option>
                                            <option value="footer_menu">Footer Menu</option>
                                        </select>
                                    </div>
                                    <div>
                                        <label className="block mb-2 font-medium text-gray-700">Thứ tự sắp xếp</label>
                                        <input type="number" value={sort_order} onChange={(e) => setSortOrder(e.target.value)} className="w-full border border-gray-300 rounded-lg px-4 py-2.5 focus:ring-2 focus:ring-blue-500 outline-none" placeholder="0" min="0" />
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

                    <div className="mt-8 flex justify-end border-t pt-6 gap-3">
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