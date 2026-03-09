import React from 'react';

const Dashboard = () => {
  return (
    <div>
      <h1 className="text-2xl font-bold mb-4">Dashboard</h1>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {/* Card ví dụ */}
        <div className="bg-white p-6 rounded-lg shadow">
          <h2 className="text-lg font-semibold text-gray-700">Tổng sản phẩm</h2>
          <p className="text-3xl font-bold mt-2">1,250</p>
        </div>
        <div className="bg-white p-6 rounded-lg shadow">
          <h2 className="text-lg font-semibold text-gray-700">Tổng đơn hàng</h2>
          <p className="text-3xl font-bold mt-2">350</p>
        </div>
        <div className="bg-white p-6 rounded-lg shadow">
          <h2 className="text-lg font-semibold text-gray-700">Doanh thu</h2>
          <p className="text-3xl font-bold mt-2">$15,800</p>
        </div>
        <div className="bg-white p-6 rounded-lg shadow">
          <h2 className="text-lg font-semibold text-gray-700">Người dùng mới</h2>
          <p className="text-3xl font-bold mt-2">82</p>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;