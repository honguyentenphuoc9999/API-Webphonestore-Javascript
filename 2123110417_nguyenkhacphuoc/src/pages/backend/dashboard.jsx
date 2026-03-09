// src/pages/backend/dashboard.jsx

import React, { useEffect, useState } from 'react';
import { FaBoxOpen, FaUsers, FaShoppingCart, FaListAlt, FaArrowRight } from 'react-icons/fa';
import { Link } from 'react-router-dom';
import ProductServices from '../../services/ProductServices';
import CategoryServices from '../../services/CategoryServices';
import UserServices from '../../services/UserServices';

function Dashboard() {
  const [stats, setStats] = useState({
    products: 0,
    categories: 0,
    users: 0,
    loading: true
  });

  useEffect(() => {
    const fetchStats = async () => {
      try {
        // Fetch dữ liệu song song để tối ưu tốc độ
        const [productRes, categoryRes, userRes] = await Promise.all([
          ProductServices.list(1, 1), // Chỉ lấy trang đầu để đếm tổng
          CategoryServices.list(),
          UserServices.list()
        ]);

        setStats({
          products: productRes?.pagination?.total || 0,
          categories: categoryRes?.length || 0,
          users: userRes?.length || 0,
          loading: false
        });
      } catch (error) {
        console.error("Lỗi khi tải thống kê:", error);
        setStats(prev => ({ ...prev, loading: false }));
      }
    };

    fetchStats();
  }, []);

  const StatCard = ({ title, count, icon, color, bgColor, link }) => (
    <div className="bg-white rounded-xl shadow-sm hover:shadow-md transition-shadow p-6 flex flex-col relative overflow-hidden group">
      <div className="flex justify-between items-start mb-4">
        <div>
          <p className="text-gray-500 text-sm font-medium uppercase tracking-wider mb-1">{title}</p>
          <h3 className="text-3xl font-bold text-gray-800">
            {stats.loading ? (
              <div className="h-8 w-16 bg-gray-200 animate-pulse rounded"></div>
            ) : count}
          </h3>
        </div>
        <div className={`p-4 rounded-full ${bgColor} ${color} transition-transform group-hover:scale-110`}>
          {icon}
        </div>
      </div>
      <Link
        to={link}
        className="mt-auto flex items-center text-sm font-medium text-blue-600 hover:text-blue-800 transition-colors"
      >
        Xem chi tiết <FaArrowRight className="ml-1 text-xs" />
      </Link>
    </div>
  );

  return (
    <div className="min-h-full">
      {/* Header Widget */}
      <div className="bg-white rounded-xl shadow-sm p-6 mb-6 border-l-4 border-blue-600 flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold text-gray-800">Tổng quan Hệ thống</h2>
          <p className="text-gray-500 mt-1">Xin chào! Dưới đây là tóm tắt hoạt động của cửa hàng TechStore.</p>
        </div>
        <div className="hidden sm:block">
          <div className="px-4 py-2 bg-blue-50 text-blue-700 rounded-lg font-semibold border border-blue-100">
            Admin Portal
          </div>
        </div>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        <StatCard
          title="Tổng Sản phẩm"
          count={stats.products}
          icon={<FaBoxOpen className="text-2xl" />}
          color="text-emerald-600"
          bgColor="bg-emerald-100"
          link="/admin/product"
        />
        <StatCard
          title="Danh mục"
          count={stats.categories}
          icon={<FaListAlt className="text-2xl" />}
          color="text-purple-600"
          bgColor="bg-purple-100"
          link="/admin/category"
        />
        <StatCard
          title="Khách hàng"
          count={stats.users}
          icon={<FaUsers className="text-2xl" />}
          color="text-amber-600"
          bgColor="bg-amber-100"
          link="/admin/user"
        />
        <StatCard
          title="Đơn hàng"
          count={"---"} // Chưa có API đếm đơn hàng chuẩn, tạm để ---
          icon={<FaShoppingCart className="text-2xl" />}
          color="text-rose-600"
          bgColor="bg-rose-100"
          link="/admin/order"
        />
      </div>

      {/* Thêm phần nội dung Quick Links hoặc biểu đồ sau này */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-white rounded-xl shadow-sm p-6">
          <h3 className="text-lg font-bold text-gray-800 mb-4 border-b pb-2">Truy cập nhanh</h3>
          <div className="grid grid-cols-2 gap-4">
            <Link to="/admin/product/add" className="p-4 border rounded-lg hover:bg-gray-50 text-center transition-colors">
              <FaBoxOpen className="mx-auto text-2xl text-blue-500 mb-2" />
              <span className="font-medium text-gray-700 text-sm">Thêm Sản phẩm</span>
            </Link>
            <Link to="/admin/category/add" className="p-4 border rounded-lg hover:bg-gray-50 text-center transition-colors">
              <FaListAlt className="mx-auto text-2xl text-purple-500 mb-2" />
              <span className="font-medium text-gray-700 text-sm">Thêm Danh mục</span>
            </Link>
          </div>
        </div>

        <div className="bg-white rounded-xl shadow-sm p-6 flex items-center justify-center flex-col text-center">
          <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mb-4">
            <span className="text-xl font-bold text-blue-600">NKP</span>
          </div>
          <h3 className="text-lg font-bold text-gray-800">nguyenkhacphuoc_2123110417</h3>
          <p className="text-gray-500 mt-1">Phiên bản Hệ thống Quản trị v1.0</p>
        </div>
      </div>
    </div>
  );
}

export default Dashboard;