// src/pages/backend/brand/Add.jsx
import React, { useState } from "react";
import { NavLink, useNavigate } from "react-router-dom";
import BrandServices from "../../../services/BrandServices";
// Không cần import slugify nữa

function Add() {
    const navigate = useNavigate();
    const [name, setName] = useState("");
    const [slug, setSlug] = useState("");
    const [description, setDescription] = useState("");
    const [sort_order, setSortOrder] = useState(1);
    const [status, setStatus] = useState("1");
    const [image, setImage] = useState(null);

    // Quay lại hàm tạo slug ban đầu
    const handleNameChange = (e) => {
        const nameValue = e.target.value;
        setName(nameValue);
        
        const slugValue = nameValue
            .toLowerCase()
            .replace(/[^a-z0-9\s-]/g, '') // Bỏ ký tự đặc biệt
            .replace(/\s+/g, '-')       // Thay khoảng trắng bằng gạch ngang
            .replace(/-+/g, '-')        // Bỏ gạch ngang thừa
            .trim();
        setSlug(slugValue);
    };

    // ... các hàm còn lại giữ nguyên ...
    // handleSubmit, handleImageChange, và phần return JSX giữ nguyên như trong các ví dụ trước
    // (Phần này không thay đổi)
    const handleImageChange = (e) => {
        if (e.target.files.length > 0) {
            setImage(e.target.files[0]);
        }
    };
    
    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            const formData = new FormData();
            formData.append("name", name);
            formData.append("slug", slug);
            formData.append("description", description);
            formData.append("sort_order", sort_order);
            formData.append("status", status);
            if (image) {
                formData.append("image", image);
            }
            
            const result = await BrandServices.create(formData);
            if (result.success === true) {
                alert(result.message || "Thêm thương hiệu thành công!");
                navigate("/admin/brand");
            } else {
                alert(result.message || "Thêm thương hiệu thất bại.");
            }
        } catch (error) {
            console.error("Lỗi khi thêm thương hiệu:", error);
            alert("Đã xảy ra lỗi khi thêm.");
        }
    };

    return (
        <div className="container mx-auto p-6 bg-white rounded shadow">
            <div className="flex items-center justify-between mb-4">
                <h1 className="text-xl font-bold">Thêm mới Thương hiệu</h1>
                <NavLink to="/admin/brand" className="px-4 py-2 bg-gray-200 rounded hover:bg-gray-300">
                    Quay lại
                </NavLink>
            </div>
            <form onSubmit={handleSubmit}>
                <div className="mb-3">
                    <label className="block mb-1 font-medium">Tên thương hiệu</label>
                    <input type="text" value={name} onChange={handleNameChange} className="w-full border rounded px-3 py-2" required />
                </div>
                <div className="mb-3">
                    <label className="block mb-1 font-medium">Slug</label>
                    <input type="text" value={slug} onChange={(e) => setSlug(e.target.value)} className="w-full border rounded px-3 py-2" required />
                </div>
                <div className="mb-3">
                    <label className="block mb-1 font-medium">Mô tả</label>
                    <textarea value={description} onChange={(e) => setDescription(e.target.value)} className="w-full border rounded px-3 py-2" rows="4" />
                </div>
                <div className="mb-3">
                    <label className="block mb-1 font-medium">Ảnh thương hiệu</label>
                    <input type="file" name="image" onChange={handleImageChange} accept="image/*" className="w-full" />
                </div>
                <div className="mb-3">
                    <label className="block mb-1 font-medium">Thứ tự sắp xếp</label>
                    <input type="number" value={sort_order} onChange={(e) => setSortOrder(e.target.value)} className="w-full border rounded px-3 py-2" />
                </div>
                <div className="mb-3">
                    <label className="block mb-1 font-medium">Trạng thái</label>
                    <select value={status} onChange={(e) => setStatus(e.target.value)} className="w-full border rounded px-3 py-2">
                        <option value="1">Hiển thị</option>
                        <option value="0">Ẩn</option>
                    </select>
                </div>
                <button type="submit" className="mt-4 px-6 py-2 bg-blue-600 text-white rounded hover:bg-blue-700">
                    Lưu
                </button>
            </form>
        </div>
    );
}

export default Add;