// src/pages/backend/category/Add.jsx
import React, { useEffect, useState } from "react";
import { NavLink, useNavigate } from "react-router-dom";
import CategoryServices from "../../../services/CategoryServices";

function Add() {
    const navigate = useNavigate();
    const [categories, setCategories] = useState([]);
    const [name, setName] = useState("");
    const [slug, setSlug] = useState("");
    const [description, setDescription] = useState("");
    const [parent_id, setParentId] = useState("0");
    const [sort_order, setSortOrder] = useState(1);
    const [status, setStatus] = useState("1");
    const [image, setImage] = useState(null);

    useEffect(() => {
        (async () => {
            setCategories(await CategoryServices.list());
        })();
    }, []);

    // Sửa lỗi: Cập nhật hàm tạo slug để hỗ trợ tiếng Việt
    const handleNameChange = (e) => {
        const nameValue = e.target.value;
        setName(nameValue);
        
        // Chuyển đổi chuỗi có dấu thành không dấu
        let slugValue = nameValue.toLowerCase()
            .replace(/à|á|ạ|ả|ã|â|ầ|ấ|ậ|ẩ|ẫ|ă|ằ|ắ|ặ|ẳ|ẵ/g, "a")
            .replace(/è|é|ẹ|ẻ|ẽ|ê|ề|ế|ệ|ể|ễ/g, "e")
            .replace(/ì|í|ị|ỉ|ĩ/g, "i")
            .replace(/ò|ó|ọ|ỏ|õ|ô|ồ|ố|ộ|ổ|ỗ|ơ|ờ|ớ|ợ|ở|ỡ/g, "o")
            .replace(/ù|ú|ụ|ủ|ũ|ư|ừ|ứ|ự|ử|ữ/g, "u")
            .replace(/ỳ|ý|ỵ|ỷ|ỹ/g, "y")
            .replace(/đ/g, "d");

        // Xóa các ký tự đặc biệt còn lại
        slugValue = slugValue
            .replace(/[^a-z0-9\s-]/g, '') // Bỏ ký tự đặc biệt không phải là chữ, số, khoảng trắng hoặc gạch ngang
            .replace(/\s+/g, '-')          // Thay khoảng trắng bằng gạch ngang
            .replace(/-+/g, '-')           // Bỏ gạch ngang thừa
            .trim();                       // Xóa khoảng trắng/gạch ngang ở đầu và cuối
            
        setSlug(slugValue);
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            const formData = new FormData();
            formData.append("name", name);
            formData.append("slug", slug);
            formData.append("description", description);
            formData.append("parent_id", parent_id);
            formData.append("sort_order", sort_order);
            formData.append("status", status);
            if (image) {
                formData.append("image", image);
            }
            
            const result = await CategoryServices.create(formData);
            if (result.success === true) {
                alert(result.message || "Thêm danh mục thành công!");
                navigate("/admin/category");
            } else {
                alert(result.message || "Thêm thất bại.");
            }
        } catch (error) {
            console.error("Lỗi khi thêm danh mục:", error);
            alert("Đã có lỗi xảy ra khi thêm danh mục.");
        }
    };

    return (
        <div className="container mx-auto p-6 bg-white rounded shadow">
            <div className="flex items-center justify-between mb-6">
                <h1 className="text-xl font-bold">Thêm mới Danh mục</h1>
                <NavLink to="/admin/category" className="px-4 py-2 bg-gray-200 rounded hover:bg-gray-300">Quay lại</NavLink>
            </div>
            <form onSubmit={handleSubmit}>
                <div className="mb-3">
                    <label className="block mb-1 font-medium">Tên danh mục *</label>
                    <input type="text" value={name} onChange={handleNameChange} className="w-full border rounded px-3 py-2" required />
                </div>
                <div className="mb-3">
                    <label className="block mb-1 font-medium">Slug</label>
                    <input type="text" value={slug} onChange={(e) => setSlug(e.target.value)} className="w-full border rounded px-3 py-2" />
                </div>
                <div className="mb-3">
                    <label className="block mb-1 font-medium">Mô tả</label>
                    <textarea value={description} onChange={(e) => setDescription(e.target.value)} className="w-full border rounded px-3 py-2" rows="4" />
                </div>
                <div className="mb-3">
                    <label className="block mb-1 font-medium">Danh mục cha</label>
                    <select value={parent_id} onChange={(e) => setParentId(e.target.value)} className="w-full border rounded px-3 py-2">
                        <option value="0">Danh mục gốc</option>
                        {categories && categories.map((category) => (
                            <option key={category.id} value={category.id}>{category.name}</option>
                        ))}
                    </select>
                </div>
                <div className="mb-3">
                    <label className="block mb-1 font-medium">Hình ảnh</label>
                    <input type="file" onChange={(e) => setImage(e.target.files[0])} accept="image/*" className="w-full" />
                </div>
                <div className="mb-3">
                    <label className="block mb-1 font-medium">Thứ tự sắp xếp</label>
                    <input type="number" value={sort_order} onChange={(e) => setSortOrder(e.target.value)} className="w-full border rounded px-3 py-2" min="1" />
                </div>
                <div className="mb-3">
                    <label className="block mb-1 font-medium">Trạng thái</label>
                    <select value={status} onChange={(e) => setStatus(e.target.value)} className="w-full border rounded px-3 py-2">
                        <option value="1">Hiển thị</option>
                        <option value="0">Ẩn</option>
                    </select>
                </div>
                <button type="submit" className="mt-4 px-6 py-2 bg-blue-600 text-white rounded hover:bg-blue-700">Lưu</button>
            </form>
        </div>
    );
}

export default Add;
