// src/pages/backend/menu/Add.jsx
import React, { useState } from "react";
import { NavLink, useNavigate } from "react-router-dom";
import MenuServices from "../../../services/MenuServices";
import { FaBars, FaSave, FaLink, FaSortNumericDown, FaFileAlt, FaMapPin, FaList, FaTag } from "react-icons/fa";

function Add() {
    const navigate = useNavigate();
    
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

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            const menuData = new FormData();
            menuData.append("name", name);
            menuData.append("link", link);
            menuData.append("position", position);
            menuData.append("description", description);
            menuData.append("sort_order", sort_order || "0");
            menuData.append("parent_id", parent_id);
            menuData.append("image", image);
            menuData.append("table_id", table_id);
            menuData.append("type", type);
            menuData.append("status", status);
            // created_by, updated_by would be set on the backend
            
            const result = await MenuServices.create(menuData);
            if (result && result.success !== false) {
                alert("Thêm menu thành công!");
                navigate("/admin/menu");
            } else {
                alert("Thêm menu thất bại: " + (result?.message || "Lỗi không xác định"));
            }
        } catch (error) {
            console.error("Lỗi khi thêm menu:", error);
            alert("Thêm menu thất bại: " + (error.response?.data?.message || "Lỗi không xác định"));
        }
    };

    return (
        <div className="container mx-auto p-6">
            <div className="bg-white rounded-lg shadow-lg overflow-hidden">
                <div className="bg-gradient-to-r from-blue-600 to-indigo-600 text-white p-6">
                    <div className="flex items-center justify-between">
                        <div className="flex items-center gap-4">
                            <FaBars className="w-8 h-8" />
                            <div>
                                <h1 className="text-2xl font-bold">Thêm mới Menu</h1>
                                <p className="text-blue-100">Tạo menu mới cho hệ thống</p>
                            </div>
                        </div>
                        <NavLink to="/admin/menu" className="bg-white text-blue-600 hover:bg-blue-50 font-semibold py-2 px-4 rounded-lg">Quay lại</NavLink>
                    </div>
                </div>

                <form onSubmit={handleSubmit} className="p-6">
                    <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                        {/* Main Content */}
                        <div className="lg:col-span-2 space-y-6">
                            <div className="bg-gray-50 rounded-lg p-6">
                                <h3 className="text-lg font-semibold mb-6 text-gray-800"><FaLink className="mr-3 text-blue-600" />Thông tin Menu</h3>
                                <div className="space-y-4">
                                    <div>
                                        <label className="flex items-center mb-2 font-medium"><FaBars className="mr-2"/>Tên menu *</label>
                                        <input type="text" value={name} onChange={(e) => setName(e.target.value)} className="w-full border rounded-lg p-3" placeholder="Nhập tên menu" required />
                                    </div>
                                    <div>
                                        <label className="flex items-center mb-2 font-medium"><FaLink className="mr-2"/>Đường dẫn *</label>
                                        <input type="text" value={link} onChange={(e) => setLink(e.target.value)} className="w-full border rounded-lg p-3" placeholder="/lien-he" required />
                                    </div>
                                     <div>
                                        <label className="flex items-center mb-2 font-medium"><FaFileAlt className="mr-2"/>Mô tả</label>
                                        <textarea value={description} onChange={(e) => setDescription(e.target.value)} className="w-full border rounded-lg p-3" rows="4" placeholder="Mô tả chi tiết..."></textarea>
                                    </div>
                                </div>
                            </div>
                            <div className="bg-gray-50 rounded-lg p-6">
                                <h3 className="text-lg font-semibold mb-6 text-gray-800"><FaList className="mr-3 text-blue-600" />Chi tiết liên kết</h3>
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                     <div>
                                        <label className="flex items-center mb-2 font-medium"><FaTag className="mr-2"/>Loại Menu</label>
                                        <select value={type} onChange={(e) => setType(e.target.value)} className="w-full border rounded-lg p-3">
                                            <option value="custom">Tùy chỉnh</option>
                                            <option value="brand">Thương hiệu</option>
                                            <option value="category">Danh mục</option>
                                            <option value="post">Bài viết</option>
                                        </select>
                                    </div>
                                     <div>
                                        <label className="flex items-center mb-2 font-medium"><FaTag className="mr-2"/>ID Bảng</label>
                                        <input type="number" value={table_id} onChange={(e) => setTableId(e.target.value)} className="w-full border rounded-lg p-3" placeholder="ID liên kết (nếu có)" />
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* Sidebar */}
                        <div className="space-y-6">
                            <div className="bg-gray-50 rounded-lg p-6">
                                <h3 className="text-lg font-semibold mb-4 text-gray-800"><FaSave className="mr-3 text-green-600" />Cài đặt</h3>
                                <div>
                                    <label className="block mb-2 font-medium">Trạng thái</label>
                                    <select value={status} onChange={(e) => setStatus(e.target.value)} className="w-full border rounded-lg p-3">
                                        <option value="1">Hoạt động</option>
                                        <option value="0">Tạm dừng</option>
                                    </select>
                                </div>
                                 <div className="mt-4">
                                    <label className="flex items-center mb-2 font-medium"><FaMapPin className="mr-2"/>Vị trí</label>
                                    <select value={position} onChange={(e) => setPosition(e.target.value)} className="w-full border rounded-lg p-3">
                                        <option value="main_menu">Main Menu</option>
                                        <option value="footer_menu">Footer Menu</option>
                                    </select>
                                </div>
                                <div className="mt-4">
                                    <label className="flex items-center mb-2 font-medium"><FaList className="mr-2"/>Menu cha</label>
                                    <input type="number" value={parent_id} onChange={(e) => setParentId(e.target.value)} className="w-full border rounded-lg p-3" placeholder="0" />
                                </div>
                                <div className="mt-4">
                                    <label className="flex items-center mb-2 font-medium"><FaSortNumericDown className="mr-2"/>Thứ tự sắp xếp</label>
                                    <input type="number" value={sort_order} onChange={(e) => setSortOrder(e.target.value)} className="w-full border rounded-lg p-3" placeholder="0" min="0" />
                                </div>
                            </div>
                             <div className="bg-gray-50 rounded-lg p-6">
                                <h3 className="text-lg font-semibold mb-4 text-gray-800">Hình ảnh</h3>
                                <input type="file" onChange={(e) => setImage(e.target.files[0])} className="w-full text-sm text-slate-500 file:mr-4 file:py-2 file:px-4 file:rounded-full file:border-0 file:text-sm file:font-semibold file:bg-blue-50 file:text-blue-700 hover:file:bg-blue-100"/>
                            </div>
                            <div className="space-y-3">
                                <button type="submit" className="w-full px-6 py-3 bg-gradient-to-r from-blue-600 to-indigo-600 text-white rounded-lg"><FaSave className="mr-2 inline" />Lưu Menu</button>
                                <NavLink to="/admin/menu" className="w-full block text-center px-6 py-3 bg-gray-600 text-white rounded-lg">Hủy</NavLink>
                            </div>
                        </div>
                    </div>
                </form>
            </div>
        </div>
    );
}

export default Add;