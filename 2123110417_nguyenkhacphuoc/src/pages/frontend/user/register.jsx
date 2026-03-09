import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { FaEnvelope, FaLock, FaUserPlus, FaUser, FaPhoneAlt, FaMapMarkerAlt, FaEye, FaEyeSlash } from 'react-icons/fa';
import UserServices from '../../../services/UserServices';

const RegisterPage = () => {
  const [formData, setFormData] = useState({
    name: '',
    username: '',
    email: '',
    phone: '',
    address: '',
    password: '',
    confirmPassword: ''
  });
  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  const navigate = useNavigate();

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleRegister = async (e) => {
    e.preventDefault();

    if (formData.password.length < 6) {
      setError('Mật khẩu phải có ít nhất 6 ký tự.');
      return;
    }

    if (formData.password !== formData.confirmPassword) {
      setError('Mật khẩu xác nhận không khớp!');
      return;
    }

    setLoading(true);
    setError(null);

    try {
      const data = new FormData();
      data.append('name', formData.name);
      data.append('email', formData.email);
      data.append('username', formData.username);
      data.append('phone', formData.phone);
      data.append('address', formData.address);
      data.append('password', formData.password);
      data.append('roles', 'customer');
      data.append('status', '1');

      const result = await UserServices.create(data);

      if (result && result.success) {
        alert('Đăng ký thành công! Hãy đăng nhập để tiếp tục.');
        navigate('/dang-nhap');
      } else {
        setError(result?.message || 'Không thể đăng ký. Email của bạn có thể đã tồn tại.');
      }
    } catch (err) {
      console.error("Lỗi đăng ký:", err);
      const msg = err.response?.data?.message || 'Lỗi kết nối máy chủ. Vui lòng thử lại sau.';
      setError(msg);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="bg-slate-50 min-h-[90vh] flex items-center justify-center py-12 px-4">
      <div className="bg-white rounded-3xl shadow-xl shadow-indigo-600/10 border border-slate-100 p-8 md:p-10 max-w-lg w-full relative overflow-hidden">
        {/* Decoration */}
        <div className="absolute top-0 right-0 w-full h-2 bg-gradient-to-l from-indigo-500 to-purple-500"></div>

        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold text-slate-800 mb-2">Tạo tài khoản mới</h1>
          <p className="text-slate-500">Đăng ký thành viên để mua sắm dễ dàng hơn</p>
        </div>

        {error && (
          <div className="bg-red-50 text-red-600 p-3 rounded-xl text-sm font-medium mb-6 text-center border border-red-100">
            {error}
          </div>
        )}

        <form onSubmit={handleRegister} className="space-y-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1">Họ và Tên *</label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-slate-400"><FaUser /></div>
                <input type="text" name="name" required value={formData.name} onChange={handleChange} className="w-full pl-9 pr-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl outline-none focus:border-indigo-500 focus:bg-white transition-colors text-sm" placeholder="Nguyễn Văn A" />
              </div>
            </div>
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1">Tên đăng nhập *</label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-slate-400"><FaUser /></div>
                <input type="text" name="username" required value={formData.username} onChange={handleChange} className="w-full pl-9 pr-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl outline-none focus:border-indigo-500 focus:bg-white transition-colors text-sm" placeholder="username123" />
              </div>
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1">Email *</label>
            <div className="relative">
              <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-slate-400"><FaEnvelope /></div>
              <input type="email" name="email" required value={formData.email} onChange={handleChange} className="w-full pl-9 pr-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl outline-none focus:border-indigo-500 focus:bg-white transition-colors text-sm" placeholder="email@example.com" />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1">Số điện thoại *</label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-slate-400"><FaPhoneAlt /></div>
                <input type="tel" name="phone" required value={formData.phone} onChange={handleChange} className="w-full pl-9 pr-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl outline-none focus:border-indigo-500 focus:bg-white transition-colors text-sm" placeholder="09xxxxxxxxx" />
              </div>
            </div>
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1">Địa chỉ (Tùy chọn)</label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-slate-400"><FaMapMarkerAlt /></div>
                <input type="text" name="address" value={formData.address} onChange={handleChange} className="w-full pl-9 pr-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl outline-none focus:border-indigo-500 focus:bg-white transition-colors text-sm" placeholder="Số nhà, Tên đường..." />
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1">Mật khẩu *</label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-slate-400"><FaLock /></div>
                <input type={showPassword ? "text" : "password"} name="password" required minLength="6" value={formData.password} onChange={handleChange} className="w-full pl-9 pr-10 py-2.5 bg-slate-50 border border-slate-200 rounded-xl outline-none focus:border-indigo-500 focus:bg-white transition-colors text-sm" placeholder="Ít nhất 6 ký tự" />
                <button type="button" onClick={() => setShowPassword(!showPassword)} className="absolute inset-y-0 right-0 pr-3.5 flex items-center text-slate-400 hover:text-slate-600 focus:outline-none">
                  {showPassword ? <FaEyeSlash /> : <FaEye />}
                </button>
              </div>
            </div>
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1">Xác nhận MK *</label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-slate-400"><FaLock /></div>
                <input type={showConfirmPassword ? "text" : "password"} name="confirmPassword" required minLength="6" value={formData.confirmPassword} onChange={handleChange} className="w-full pl-9 pr-10 py-2.5 bg-slate-50 border border-slate-200 rounded-xl outline-none focus:border-indigo-500 focus:bg-white transition-colors text-sm" placeholder="Nhập lại mật khẩu" />
                <button type="button" onClick={() => setShowConfirmPassword(!showConfirmPassword)} className="absolute inset-y-0 right-0 pr-3.5 flex items-center text-slate-400 hover:text-slate-600 focus:outline-none">
                  {showConfirmPassword ? <FaEyeSlash /> : <FaEye />}
                </button>
              </div>
            </div>
          </div>

          <div className="pt-4">
            <button
              type="submit"
              disabled={loading}
              className={`w-full py-3.5 rounded-xl font-bold text-white flex justify-center items-center gap-2 transition-all shadow-lg ${loading ? 'bg-indigo-400 cursor-not-allowed shadow-none' : 'bg-indigo-600 hover:bg-indigo-700 hover:shadow-indigo-600/30 active:scale-[0.98]'}`}
            >
              <FaUserPlus /> {loading ? 'Đang xử lý...' : 'Đăng Ký Tài Khoản'}
            </button>
          </div>
        </form>

        <p className="mt-8 text-center text-sm text-slate-500">
          Đã có tài khoản? <Link to="/dang-nhap" className="font-bold text-indigo-600 hover:text-indigo-800 hover:underline transition-all">Đăng nhập ngay</Link>
        </p>
      </div>
    </div>
  );
};

export default RegisterPage;