// src/components/Footer.jsx
import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { FaMapMarkerAlt, FaPhoneAlt, FaEnvelope, FaFacebook, FaTwitter, FaInstagram, FaYoutube, FaStore } from 'react-icons/fa';
import BrandServices from '../services/BrandServices';
import { IMG_URL } from '../services/config';

const Footer = () => {
  const [brands, setBrands] = useState([]);

  useEffect(() => {
    const fetchBrands = async () => {
      try {
        const result = await BrandServices.list();
        if (result) {
          setBrands(result);
        }
      } catch (error) {
        console.error("Lỗi fetch brands footer:", error);
      }
    };
    fetchBrands();
  }, []);

  return (
    <footer className="bg-slate-900 text-slate-300 pt-16 pb-8 border-t-[6px] border-indigo-600">
      <div className="container mx-auto px-4 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10">

          {/* Cột 1: Thông tin thương hiệu (Chiếm 4 cột) */}
          <div className="lg:col-span-4 pr-4">
            <Link to="/" className="flex items-center mb-6 group">
              <div className="w-10 h-10 bg-indigo-600 text-white rounded-xl flex items-center justify-center mr-3 group-hover:bg-indigo-700 transition-colors shadow-lg shadow-indigo-600/30">
                <FaStore className="text-xl" />
              </div>
              <span className="font-bold text-2xl text-white">TechStore</span>
            </Link>
            <p className="mb-6 text-sm leading-relaxed text-slate-400">
              TechStore là hệ thống bán lẻ các sản phẩm công nghệ uy tín hàng đầu.
              Chúng tôi cam kết mang đến những thiết bị chất lượng, chính hãng với dịch vụ hậu mãi tốt nhất cho mọi khách hàng.
            </p>
            <div className="flex space-x-4 mb-8">
              <a href="#" className="w-10 h-10 rounded-full bg-slate-800 flex items-center justify-center hover:bg-indigo-600 hover:text-white transition-all text-slate-400">
                <FaFacebook />
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-slate-800 flex items-center justify-center hover:bg-sky-500 hover:text-white transition-all text-slate-400">
                <FaTwitter />
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-slate-800 flex items-center justify-center hover:bg-pink-600 hover:text-white transition-all text-slate-400">
                <FaInstagram />
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-slate-800 flex items-center justify-center hover:bg-red-600 hover:text-white transition-all text-slate-400">
                <FaYoutube />
              </a>
            </div>

            {/* Mục Thương hiệu Đối tác */}
            <div className="mt-4">
              <h4 className="text-white text-xs font-bold uppercase tracking-widest mb-4 opacity-70">Thương hiệu đối tác</h4>
              <div className="flex flex-wrap gap-4 items-center">
                {brands.length > 0 ? (
                  brands.map(brand => (
                    <img
                      key={brand.id}
                      src={`${IMG_URL}brand/${brand.thumbnail}`}
                      alt={brand.name}
                      title={brand.name}
                      className="h-6 grayscale hover:grayscale-0 opacity-60 hover:opacity-100 transition-all cursor-pointer"
                      onError={(e) => { e.target.style.display = 'none'; }}
                    />
                  ))
                ) : (
                  <span className="text-[10px] text-slate-600">Samsung, Apple, Oppo, Xiaomi...</span>
                )}
              </div>
            </div>
          </div>

          {/* Cột 2: Thông tin liên hệ (Chiếm 3 cột) */}
          <div className="lg:col-span-3">
            <h3 className="text-white text-base font-bold mb-6 uppercase tracking-wider relative inline-block after:content-[''] after:absolute after:-bottom-2 after:left-0 after:w-12 after:h-1 after:bg-indigo-600 after:rounded-full">Liên hệ</h3>
            <ul className="space-y-4 text-sm mt-8">
              <li className="flex items-start">
                <div className="mt-1 w-8 flex-shrink-0 text-indigo-400"><FaMapMarkerAlt className="text-lg" /></div>
                <span className="text-slate-400">268 Cầu Giấy, Phường Quan Hoa, Quận Cầu Giấy, Hà Nội</span>
              </li>
              <li className="flex items-center">
                <div className="w-8 flex-shrink-0 text-indigo-400"><FaPhoneAlt className="text-lg" /></div>
                <span className="text-slate-400 font-semibold text-white">1900 6868</span>
              </li>
              <li className="flex items-center">
                <div className="w-8 flex-shrink-0 text-indigo-400"><FaEnvelope className="text-lg" /></div>
                <a href="mailto:support@techstore.vn" className="text-slate-400 hover:text-white transition-colors">
                  support@techstore.vn
                </a>
              </li>
            </ul>
          </div>

          {/* Cột 3: Chính sách & Hỗ trợ (Chiếm 2 cột) */}
          <div className="lg:col-span-2">
            <h3 className="text-white text-base font-bold mb-6 uppercase tracking-wider relative inline-block after:content-[''] after:absolute after:-bottom-2 after:left-0 after:w-12 after:h-1 after:bg-indigo-600 after:rounded-full">Chính sách</h3>
            <ul className="space-y-3 mt-8">
              <li><Link to="/" className="text-sm text-slate-400 hover:text-indigo-400 hover:pl-2 transition-all">Chính sách bảo mật</Link></li>
              <li><Link to="/" className="text-sm text-slate-400 hover:text-indigo-400 hover:pl-2 transition-all">Chính sách đổi trả</Link></li>
              <li><Link to="/" className="text-sm text-slate-400 hover:text-indigo-400 hover:pl-2 transition-all">Chính sách vận chuyển</Link></li>
              <li><Link to="/" className="text-sm text-slate-400 hover:text-indigo-400 hover:pl-2 transition-all">Điều khoản dịch vụ</Link></li>
              <li><Link to="/" className="text-sm text-slate-400 hover:text-indigo-400 hover:pl-2 transition-all">Quy định thanh toán</Link></li>
            </ul>
          </div>

          {/* Cột 4: Đăng ký nhận tin (Chiếm 3 cột) */}
          <div className="lg:col-span-3">
            <h3 className="text-white text-base font-bold mb-6 uppercase tracking-wider relative inline-block after:content-[''] after:absolute after:-bottom-2 after:left-0 after:w-12 after:h-1 after:bg-indigo-600 after:rounded-full">Đăng ký nhận tin</h3>
            <p className="text-sm text-slate-400 mt-8 mb-4">Nhận thông tin các chương trình khuyến mãi sớm nhất từ chúng tôi.</p>
            <form className="relative flex items-center" onSubmit={(e) => e.preventDefault()}>
              <input
                type="email"
                placeholder="Nhập email của bạn..."
                className="w-full pl-4 pr-12 py-3 bg-slate-800 border border-slate-700 rounded-lg text-slate-300 focus:outline-none focus:border-indigo-500 focus:bg-slate-700 transition-all text-sm"
              />
              <button type="submit" className="absolute right-2 top-1/2 -translate-y-1/2 p-2 bg-indigo-600 text-white rounded-md hover:bg-indigo-700 transition-colors shadow-sm focus:outline-none">
                <FaEnvelope />
              </button>
            </form>
          </div>

        </div>
      </div>

      {/* Footer Bottom */}
      <div className="container mx-auto px-4 lg:px-8 mt-12 pt-6 border-t border-slate-800">
        <div className="flex flex-col md:flex-row justify-between items-center text-xs lg:text-sm text-slate-500 font-medium">
          <p>&copy; 2026 TechStore. Thiết kế bởi Nguyễn Khắc Phước.</p>
          <div className="flex items-center gap-6 mt-4 md:mt-0">
            <img src="https://id-live-01.slatic.net/original/61fd094e9f357e6c41b8a95638c4b22c.jpg" alt="Visa" className="h-4 brightness-110 hover:scale-110 transition-all rounded-sm" />
            <img src="https://id-live-01.slatic.net/original/84c25f6e3a68028ff0739916668383a1.jpg" alt="MasterCard" className="h-6 brightness-110 hover:scale-110 transition-all rounded-sm" />
            <img src="https://id-live-01.slatic.net/original/038379c381d6365b9347d4ac0360a80e.jpg" alt="JCB" className="h-6 brightness-110 hover:scale-110 transition-all rounded-sm" />
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;