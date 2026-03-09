import React, { useState, useEffect } from 'react';
import { NavLink } from 'react-router-dom';
import { FaBars, FaChevronDown } from 'react-icons/fa';
import MenuServices from '../services/MenuServices';
import CategoryServices from '../services/CategoryServices';

const Menu = () => {
  const [menus] = useState([
    { id: 1, name: 'Trang chủ', link: '/' },
    { id: 2, name: 'Sản phẩm', link: '/san-pham' },
    { id: 3, name: 'Giới thiệu', link: '/gioi-thieu' },
    { id: 4, name: 'Tin tức', link: '/tin-tuc' },
    { id: 5, name: 'Liên hệ', link: '/lien-he' },
  ]);
  const [categories, setCategories] = useState([]);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const fetchCategories = async () => {
      try {
        const categoryRes = await CategoryServices.list();
        if (categoryRes && categoryRes.length > 0) {
          // Chỉ lấy các danh mục chính (status = 1 hoặc '1')
          const filteredCats = categoryRes.filter(c => c.status == 1);
          setCategories(filteredCats);
        }
      } catch (error) {
        console.error("Lỗi fetch categories:", error);
      }
    };
    fetchCategories();
  }, []);

  return (
    <nav className="relative">
      <div className="container mx-auto px-4 lg:px-8 relative z-40">

        {/* Nút Hamburger cho Mobile */}
        <div className="lg:hidden flex items-center justify-between pb-3">
          <button
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="flex items-center gap-2 px-4 py-2 bg-slate-100 rounded-lg text-slate-700 font-medium hover:bg-slate-200 transition-colors"
          >
            <FaBars /> Nhấn để mở Menu
          </button>
        </div>

        {/* Desktop Menu & Categories Dropdown */}
        <div className={`lg:flex items-center justify-start gap-8 ${isMobileMenuOpen ? 'flex flex-col w-full bg-white absolute top-full left-0 p-4 shadow-xl border-t border-slate-100 rounded-b-xl' : 'hidden lg:flex'}`}>

          {/* Danh mục sản phẩm (Hover Dropdown) */}
          <div className="group relative w-full lg:w-64 z-50">
            <div className="flex items-center justify-between px-5 py-3.5 bg-indigo-600 text-white rounded-lg lg:rounded-t-xl cursor-pointer shadow-md shadow-indigo-600/20 font-medium">
              <div className="flex items-center gap-3">
                <FaBars />
                <span>Danh mục sản phẩm</span>
              </div>
            </div>
            {/* Lưới danh mục sẽ hiện khi hover (Chỉ Desktop) */}
            <div className="absolute top-full left-0 w-full min-w-[280px] bg-white border border-slate-100 shadow-2xl rounded-b-xl opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-300 transform origin-top translate-y-2 group-hover:translate-y-0 z-50 before:content-[''] before:absolute before:-top-4 before:left-0 before:w-full before:h-4">
              <ul className="py-2">
                {categories.length > 0 ? (
                  categories.map((cat) => (
                    <li key={cat.id}>
                      <NavLink
                        to={`/danh-muc/${cat.slug}`}
                        className="block px-6 py-3 text-sm text-slate-600 hover:text-indigo-600 hover:bg-indigo-50/50 hover:pl-8 transition-all"
                        onClick={() => setIsMobileMenuOpen(false)}
                      >
                        {cat.name}
                      </NavLink>
                    </li>
                  ))
                ) : (
                  <li className="px-6 py-4 text-xs text-slate-400 italic">Đang tải danh mục...</li>
                )}
              </ul>
            </div>
          </div>

          {/* Các link Main Menu */}
          <ul className="flex flex-col lg:flex-row w-full lg:w-auto items-start lg:items-center gap-2 lg:gap-1">
            {menus.map((item) => (
              <li key={item.id} className="w-full lg:w-auto">
                <NavLink
                  to={item.link.startsWith('/') ? item.link : `/${item.link}`}
                  onClick={() => setIsMobileMenuOpen(false)}
                  className={({ isActive }) =>
                    `block px-5 py-3 lg:py-3.5 rounded-lg text-sm font-semibold transition-all ${isActive ? 'bg-indigo-50 text-indigo-700' : 'text-slate-600 hover:text-indigo-600 hover:bg-slate-50 relative after:absolute after:bottom-1 after:left-1/2 after:-translate-x-1/2 after:w-0 after:h-[2px] after:bg-indigo-600 after:transition-all after:duration-300 hover:after:w-4/5'}`
                  }
                >
                  {item.name}
                </NavLink>
              </li>
            ))}
          </ul>

        </div>
      </div>
    </nav>
  );
};

export default Menu;
