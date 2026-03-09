// src\components\TopBar.jsx
import React from 'react';

const TopBar = () => {
  return (
    <div className="bg-[#8BC34A] text-white py-2">
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between text-sm">
          {/* Left side info */}
          <div className="flex items-center space-x-6">
            <div className="flex items-center">
              <i className="fas fa-phone-alt mr-2"></i>
              <span>Hotline: 08828009844</span>
            </div>
            <div className="flex items-center">
              <i className="fas fa-map-marker-alt mr-2"></i>
              <span>Địa chỉ: 268 Cầu Giấy, Quận Cầu Giấy, Hà Nội, Vietnam</span>
            </div>
          </div>
          {/* Right side login */}
          <div className="flex items-center">
            <i className="fas fa-user mr-2"></i>
            <span>Đăng nhập hoặc Đăng ký</span>
          </div>
        </div>
      </div>
    </div>
  );
};
export default TopBar;