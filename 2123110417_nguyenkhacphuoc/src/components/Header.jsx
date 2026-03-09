import React, { useState, useEffect, useContext } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { FaStore, FaSearch, FaShoppingCart, FaUserCircle } from 'react-icons/fa';
import Menu from './Menu';
import { CartContext } from '../contexts/CartContext';
import { AuthContext } from '../contexts/AuthContext';

const Header = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const { cartCount, cartTotal } = useContext(CartContext);
  const { user, logout } = useContext(AuthContext);
  const navigate = useNavigate();

  // Lắng nghe sự kiện scroll để làm mờ background
  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <header className={`sticky top-0 z-50 transition-all duration-300 ${isScrolled ? 'bg-white/90 backdrop-blur-md shadow-md py-2' : 'bg-white py-4'}`}>
      <div className="container mx-auto px-4 lg:px-8">
        <div className="flex flex-col lg:flex-row items-center justify-between gap-4 lg:gap-8">

          {/* Cột trái - Logo */}
          <div className="flex-shrink-0 flex items-center justify-center lg:justify-start w-full lg:w-auto">
            <Link to="/" className="flex items-center group">
              <div className="w-10 h-10 bg-indigo-600 text-white rounded-xl flex items-center justify-center mr-3 group-hover:bg-indigo-700 transition-colors shadow-lg shadow-indigo-600/30">
                <FaStore className="text-xl" />
              </div>
              <span className="font-bold text-2xl bg-gradient-to-r from-indigo-700 to-purple-600 bg-clip-text text-transparent group-hover:from-indigo-800 group-hover:to-purple-700">TechStore</span>
            </Link>
          </div>

          {/* Cột giữa - Thanh tìm kiếm */}
          <div className="flex-1 w-full max-w-2xl">
            <form className="relative flex items-center" onSubmit={(e) => {
              e.preventDefault();
              const keyword = e.target.searchKeyword.value.trim();
              if (keyword) {
                navigate(`/san-pham?search=${encodeURIComponent(keyword)}`);
              }
            }}>
              <input
                type="text"
                name="searchKeyword"
                placeholder="Bạn muốn tìm sản phẩm gì hôm nay?"
                className="w-full pl-5 pr-12 py-3 bg-slate-100/80 border-2 border-transparent focus:border-indigo-500 rounded-full text-slate-700 focus:bg-white focus:outline-none focus:ring-4 focus:ring-indigo-500/10 transition-all text-sm font-medium placeholder-slate-400"
              />
              <button type="submit" className="absolute right-2 top-1/2 -translate-y-1/2 p-2 bg-indigo-600 text-white rounded-full hover:bg-indigo-700 transition-colors shadow-sm focus:outline-none">
                <FaSearch className="text-sm" />
              </button>
            </form>
          </div>

          {/* Cột phải - Tiện ích */}
          <div className="flex items-center gap-6 justify-center lg:justify-end w-full lg:w-auto">
            {user ? (
              <div className="flex items-center gap-4">
                <Link to="/thong-tin" className="flex items-center gap-2 text-slate-600 hover:text-indigo-600 transition-colors font-medium text-sm group">
                  <FaUserCircle className="text-2xl text-indigo-500" />
                  <div className="hidden sm:block">
                    <p className="text-xs text-slate-500 mb-0.5">Xin chào,</p>
                    <p className="font-semibold leading-none">{user.name || user.username}</p>
                  </div>
                </Link>
              </div>
            ) : (
              <Link to="/dang-nhap" className="flex items-center gap-2 text-slate-600 hover:text-indigo-600 transition-colors font-medium text-sm group">
                <FaUserCircle className="text-2xl text-slate-400 group-hover:text-indigo-500 transition-colors" />
                <div className="hidden sm:block">
                  <p className="text-xs text-slate-500 mb-0.5">Tài khoản</p>
                  <p className="font-semibold leading-none">Đăng nhập</p>
                </div>
              </Link>
            )}

            <div className="h-8 w-[1px] bg-slate-200 hidden sm:block"></div>

            <Link to="/gio-hang" className="flex items-center gap-2 group cursor-pointer relative">
              <div className="relative p-2 bg-indigo-50 rounded-xl group-hover:bg-indigo-100 transition-colors">
                <FaShoppingCart className="text-indigo-600 text-xl" />
                <span className="absolute -top-1 -right-1 bg-red-500 text-white text-[10px] font-bold rounded-full h-5 w-5 flex items-center justify-center border-2 border-white shadow-sm">{cartCount}</span>
              </div>
              <div className="hidden sm:block text-sm">
                <p className="text-xs text-slate-500 mb-0.5">Giỏ hàng</p>
                <p className="font-semibold text-indigo-700">{new Intl.NumberFormat('vi-VN', { style: 'currency', currency: 'VND' }).format(cartTotal).replace('₫', 'đ')}</p>
              </div>
            </Link>
          </div>

        </div>
      </div>

      {/* Menu đặt ngay dưới header */}
      <div className={`transition-all duration-300 hidden lg:block ${isScrolled ? 'hidden' : 'block mt-4'}`}>
        <Menu />
      </div>
    </header>
  );
};

export default Header;