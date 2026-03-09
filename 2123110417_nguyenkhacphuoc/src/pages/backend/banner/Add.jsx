import React, { useEffect, useState } from "react";
import { NavLink, useNavigate } from "react-router";
import BannerServices from "../../../services/BannerServices";

function Add() {
    let navigate = useNavigate();
    const [banners, setBanners] = useState([]);
    const [name, setName] = useState("");
    const [link, setLink] = useState("");
    const [description, setDescription] = useState("");
    const [position, setPosition] = useState("slideshow");
    const [sort_order, setSortOrder] = useState("");
    const [status, setStatus] = useState("1");
    useEffect(() => {
        (async () => {
            setBanners(await BannerServices.list());
        })();
    }, []);
    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            const banner = new FormData();
            banner.append("name", name);
            banner.append("link", link);
            banner.append("description", description);
            banner.append("position", position);
            banner.append("sort_order", sort_order)
            banner.append("status", status)
            const imageInput = e.target.querySelector('input[name="image"]');
            if (imageInput && imageInput.files.length > 0) {
                banner.append("image", imageInput.files[0]);
            }
            const result = await BannerServices.create(banner);
            if (result && result.success !== false) {
                alert("Thêm banner thành công!");
                navigate("/admin/banner");
            } else {
                alert("Thêm banner thất bại: " + (result?.message || "Lỗi không xác định"));
            }
        } catch (error) {
            console.error("Lỗi khi thêm banner:", error);
            alert("Thêm banner thất bại: " + (error.response?.data?.message || "Lỗi không xác định"));
        }
    };
    return (
        <div className="container mx-auto p-6 bg-white rounded shadow">
            <div className="flex items-center justify-between bg-white shadow">
                <h1 className="text-xl font-bold">Thêm mới Banner</h1>
                <NavLink to="/admin/banner" className="px-4 py-2 bg-gray-200 rounded hover:bg-gray-300">
                    Quay lại
                </NavLink>
            </div>
            <form onSubmit={handleSubmit}>
                <div className="flex gap-4">
                    <div className="basis-9/12">
                        <div className="mb-3">
                            <label className="block mb-1 font-medium">Tên banner</label>
                            <input
                                type="text"
                                name="name"
                                value={name}
                                onChange={(e) => setName(e.target.value)}
                                className="w-full border rounded px-3 py-2 focus:border-blue-400" required
                            />
                        </div>
                        <div className="mb-3">
                            <label className="block mb-1 font-medium">Link</label>
                            <input
                                type="text"
                                name="link"
                                value={link}
                                onChange={(e) => setLink(e.target.value)}
                                className="w-full border rounded px-3 py-2 focus:border-blue-400"
                            />
                        </div>
                        <div className="mb-3">
                            <label className="block mb-1 font-medium">Mô tả</label>
                            <textarea
                                name="description"
                                value={description}
                                onChange={(e) => setDescription(e.target.value)}
                                className="w-full border rounded px-3 py-2 focus:border-blue-400"
                            />
                        </div>
                        <div className="mb-3">
                            <label className="block mb-1 font-medium">Ảnh banner</label>
                            <input
                                type="file"
                                name="image"
                                id="image"
                                accept="image/*"
                                className="w-full"
                            />
                        </div>
                        <div className="mb-3">
                            <label className="block mb-1 font-medium">Vị trí</label>
                            <select
                                name="position"
                                value={position}
                                onChange={(e) => setPosition(e.target.value)}
                                className="w-full border rounded px-3 py-2 focus:border-blue-400"
                            >
                                <option value="slideshow">Slideshow</option>
                                <option value="ads">Ads</option>
                            </select>
                        </div>
                        <div className="mb-3">
                            <label className="block mb-1 font-medium">Thứ tự sắp xếp</label>
                            <input
                                type="number"
                                name="sort_order"
                                value={sort_order}
                                onChange={(e) => setSortOrder(e.target.value)}
                                className="w-full border rounded px-3 py-2 focus:border-blue-400"
                            />
                        </div>
                        <div className="mb-3">
                            <label className="block mb-1 font-medium">Trạng thái</label>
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
                        <button
                            type="submit"
                            className="mt-4 px-6 py-2 bg-blue-600 text-white rounded hover:bg-blue-700"
                        >
                            Lưu
                        </button>
                    </div>
                </div>
            </form>
        </div>
    );
}

export default Add;