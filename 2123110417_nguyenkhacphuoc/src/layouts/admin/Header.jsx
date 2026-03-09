import React, { useContext } from 'react';
import { AuthContext } from '../../contexts/AuthContext';
import { FaSignOutAlt, FaUserCircle } from 'react-icons/fa';
import { useNavigate } from 'react-router-dom';

const Header = () => {
  const { user, logout } = useContext(AuthContext);
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/dang-nhap');
  };

  return (
    <header className="bg-white shadow px-6 py-4 flex items-center justify-between z-10">
      <h1 className="text-2xl font-bold text-gray-800 tracking-tight">Trang Quản Trị</h1>

      <div className="flex items-center gap-6">
        <div className="flex items-center gap-3">
          <FaUserCircle className="text-3xl text-blue-600" />
          <div className="flex flex-col">
            <span className="text-sm text-gray-500 leading-none mb-1">Xin chào,</span>
            <span className="font-semibold text-gray-800 leading-none">
              {user ? user.name || user.username : 'Admin'}
            </span>
          </div>
        </div>

        <div className="h-8 w-px bg-gray-300"></div>

        <button
          onClick={handleLogout}
          className="flex items-center gap-2 text-gray-600 hover:text-red-600 font-medium transition-colors group"
        >
          <FaSignOutAlt className="text-xl group-hover:scale-110 transition-transform" />
          <span>Đăng xuất</span>
        </button>
      </div>
    </header>
  );
};

export default Header;
