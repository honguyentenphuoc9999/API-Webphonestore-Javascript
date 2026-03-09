// src/layouts/admin/Sidebar.jsx

import React from 'react';
import { NavLink, Link } from 'react-router-dom';
import {
    FaTachometerAlt,
    FaImages,
    FaTags,
    FaBoxOpen,
    FaUsers,
    FaShoppingCart,
    FaListAlt,
    FaBars,
    FaNewspaper,
    FaBookmark,
    FaEnvelope,
    FaStore
} from 'react-icons/fa';

const Sidebar = () => {
    // Custom Active State styles for NavLink
    const navLinkClass = ({ isActive }) => isActive
        ? 'flex items-center px-4 py-3 mb-1 rounded-xl bg-gradient-to-r from-blue-600 to-indigo-600 text-white shadow-lg shadow-blue-500/30 transition-all duration-300 font-medium'
        : 'flex items-center px-4 py-3 mb-1 rounded-xl text-slate-400 hover:bg-slate-800 hover:text-white transition-all duration-300 group font-medium';

    return (
        <aside className="w-68 bg-slate-900 border-r border-slate-800 text-white min-h-screen flex flex-col relative z-20 transition-all duration-300">
            {/* Branding */}
            <div className="p-6 sticky top-0 bg-slate-900/95 backdrop-blur z-10 border-b border-slate-800">
                <Link to="/admin" className="flex items-center gap-3 group">
                    <div className="w-10 h-10 bg-gradient-to-br from-blue-500 to-indigo-600 rounded-xl flex items-center justify-center shadow-lg shadow-blue-500/20 group-hover:scale-105 transition-transform">
                        <FaStore className="text-xl text-white" />
                    </div>
                    <div>
                        <h2 className="text-xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-white to-slate-400 leading-tight tracking-tight">TechStore</h2>
                        <p className="text-[10px] text-blue-400 font-semibold uppercase tracking-widest mt-0.5">Admin Portal</p>
                    </div>
                </Link>
            </div>

            {/* Navigation Links */}
            <div className="flex-1 overflow-y-auto overflow-x-hidden p-4 scrollbar-thin scrollbar-thumb-slate-700 scrollbar-track-slate-900">

                {/* Section: MAIN */}
                <div className="mb-6">
                    <p className="px-4 text-xs font-semibold text-slate-500 uppercase tracking-wider mb-2">Tổng quan</p>
                    <ul className="space-y-1">
                        <li>
                            <NavLink to="/admin" end className={navLinkClass}>
                                <FaTachometerAlt className="mr-3 text-lg opacity-80 group-hover:opacity-100 group-hover:scale-110 transition-all" />
                                <span className="whitespace-nowrap">Dashboard</span>
                            </NavLink>
                        </li>
                    </ul>
                </div>

                {/* Section: E-COMMERCE */}
                <div className="mb-6">
                    <p className="px-4 text-xs font-semibold text-slate-500 uppercase tracking-wider mb-2">Cửa hàng</p>
                    <ul className="space-y-1">
                        <li>
                            <NavLink to="/admin/order" className={navLinkClass}>
                                <FaShoppingCart className="mr-3 text-lg opacity-80 group-hover:opacity-100 group-hover:scale-110 transition-all" />
                                <span className="whitespace-nowrap">Đơn hàng</span>
                            </NavLink>
                        </li>
                        <li>
                            <NavLink to="/admin/product" className={navLinkClass}>
                                <FaBoxOpen className="mr-3 text-lg opacity-80 group-hover:opacity-100 group-hover:scale-110 transition-all" />
                                <span className="whitespace-nowrap">Sản phẩm</span>
                            </NavLink>
                        </li>
                        <li>
                            <NavLink to="/admin/category" className={navLinkClass}>
                                <FaListAlt className="mr-3 text-lg opacity-80 group-hover:opacity-100 group-hover:scale-110 transition-all" />
                                <span className="whitespace-nowrap">Danh mục</span>
                            </NavLink>
                        </li>
                        <li>
                            <NavLink to="/admin/brand" className={navLinkClass}>
                                <FaTags className="mr-3 text-lg opacity-80 group-hover:opacity-100 group-hover:scale-110 transition-all" />
                                <span className="whitespace-nowrap">Thương hiệu</span>
                            </NavLink>
                        </li>
                    </ul>
                </div>

                {/* Section: SYSTEM */}
                <div className="mb-6">
                    <p className="px-4 text-xs font-semibold text-slate-500 uppercase tracking-wider mb-2">Hệ thống</p>
                    <ul className="space-y-1">
                        <li>
                            <NavLink to="/admin/user" className={navLinkClass}>
                                <FaUsers className="mr-3 text-lg opacity-80 group-hover:opacity-100 group-hover:scale-110 transition-all" />
                                <span className="whitespace-nowrap">Người dùng</span>
                            </NavLink>
                        </li>
                        <li>
                            <NavLink to="/admin/banner" className={navLinkClass}>
                                <FaImages className="mr-3 text-lg opacity-80 group-hover:opacity-100 group-hover:scale-110 transition-all" />
                                <span className="whitespace-nowrap">Banner Slider</span>
                            </NavLink>
                        </li>
                        <li>
                            <NavLink to="/admin/menu" className={navLinkClass}>
                                <FaBars className="mr-3 text-lg opacity-80 group-hover:opacity-100 group-hover:scale-110 transition-all" />
                                <span className="whitespace-nowrap">Menu Điều hướng</span>
                            </NavLink>
                        </li>
                    </ul>
                </div>

                {/* Section: CONTENT */}
                <div className="mb-4">
                    <p className="px-4 text-xs font-semibold text-slate-500 uppercase tracking-wider mb-2">Nội dung</p>
                    <ul className="space-y-1">
                        <li>
                            <NavLink to="/admin/post" className={navLinkClass}>
                                <FaNewspaper className="mr-3 text-lg opacity-80 group-hover:opacity-100 group-hover:scale-110 transition-all" />
                                <span className="whitespace-nowrap">Bài viết / Tin tức</span>
                            </NavLink>
                        </li>
                        <li>
                            <NavLink to="/admin/topic" className={navLinkClass}>
                                <FaBookmark className="mr-3 text-lg opacity-80 group-hover:opacity-100 group-hover:scale-110 transition-all" />
                                <span className="whitespace-nowrap">Chủ đề bài viết</span>
                            </NavLink>
                        </li>
                        <li>
                            <NavLink to="/admin/contact" className={navLinkClass}>
                                <FaEnvelope className="mr-3 text-lg opacity-80 group-hover:opacity-100 group-hover:scale-110 transition-all" />
                                <span className="whitespace-nowrap">Hộp thư Liên hệ</span>
                            </NavLink>
                        </li>
                    </ul>
                </div>
            </div>

            {/* Version Info Footer */}
            <div className="p-4 border-t border-slate-800 text-center">
                <p className="text-xs text-slate-500">v1.0.0 &copy; 2026</p>
            </div>
        </aside>
    );
};

export default Sidebar;
