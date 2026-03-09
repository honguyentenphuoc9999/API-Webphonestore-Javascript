import React, { useState, useContext } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { FaEnvelope, FaLock, FaSignInAlt, FaFacebook, FaGoogle, FaEye, FaEyeSlash } from 'react-icons/fa';
import { AuthContext } from '../../../contexts/AuthContext';
import UserServices from '../../../services/UserServices';

const LoginPage = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);

  const { login } = useContext(AuthContext);
  const navigate = useNavigate();

  const handleLogin = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError(null);

    try {
      const data = new FormData();
      data.append('account', email);
      data.append('password', password);

      const result = await UserServices.login(data);

      if (result && result.success) {
        // Đăng nhập thành công
        login(result.user);

        // Kiểm tra phân quyền để chuyển hướng hợp lý
        if (result.user.roles === 'admin') {
          navigate('/admin');
        } else {
          // Người dùng bình thường chuyển về trang chủ hoặc profile
          navigate('/');
        }
      } else {
        setError(result?.message || 'Email hoặc mật khẩu không chính xác!');
      }
    } catch (err) {
      console.error("Lỗi đăng nhập:", err);
      const msg = err.response?.data?.message || 'Lỗi kết nối máy chủ. Vui lòng thử lại sau.';
      setError(msg);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="bg-slate-50 min-h-[80vh] flex items-center justify-center py-12 px-4">
      <div className="bg-white rounded-3xl shadow-xl shadow-indigo-600/10 border border-slate-100 p-8 md:p-10 max-w-md w-full relative overflow-hidden">
        {/* Decoration */}
        <div className="absolute top-0 left-0 w-full h-2 bg-gradient-to-r from-indigo-500 to-purple-500"></div>

        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold text-slate-800 mb-2">Chào mừng trở lại!</h1>
          <p className="text-slate-500">Đăng nhập để nhận nhiều tiện ích hơn</p>
        </div>

        {error && (
          <div className="bg-red-50 text-red-600 p-3 rounded-xl text-sm font-medium mb-6 text-center border border-red-100">
            {error}
          </div>
        )}

        <form onSubmit={handleLogin} className="space-y-5">
          <div>
            <label className="block text-sm font-medium text-slate-700 mb-2">Email hoặc Tên đăng nhập</label>
            <div className="relative">
              <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none text-slate-400">
                <FaEnvelope />
              </div>
              <input
                type="text"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full pl-11 pr-4 py-3 bg-slate-50 border border-slate-200 rounded-xl outline-none focus:border-indigo-500 focus:bg-white transition-colors text-slate-700"
                placeholder="Email hoặc username..."
              />
            </div>
          </div>

          <div>
            <div className="flex justify-between items-center mb-2">
              <label className="block text-sm font-medium text-slate-700">Mật khẩu</label>
              <Link to="/quen-mat-khau" className="text-xs font-semibold text-indigo-600 hover:text-indigo-800 transition-colors">Quên mật khẩu?</Link>
            </div>
            <div className="relative">
              <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none text-slate-400">
                <FaLock />
              </div>
              <input
                type={showPassword ? "text" : "password"}
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full pl-11 pr-12 py-3 bg-slate-50 border border-slate-200 rounded-xl outline-none focus:border-indigo-500 focus:bg-white transition-colors text-slate-700"
                placeholder="••••••••"
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute inset-y-0 right-0 pr-4 flex items-center text-slate-400 hover:text-slate-600 transition-colors focus:outline-none"
              >
                {showPassword ? <FaEyeSlash /> : <FaEye />}
              </button>
            </div>
          </div>

          <div className="pt-2">
            <button
              type="submit"
              disabled={loading}
              className={`w-full py-3.5 rounded-xl font-bold text-white flex justify-center items-center gap-2 transition-all shadow-lg ${loading ? 'bg-indigo-400 cursor-not-allowed shadow-none' : 'bg-indigo-600 hover:bg-indigo-700 hover:shadow-indigo-600/30 active:scale-[0.98]'}`}
            >
              <FaSignInAlt /> {loading ? 'Đang xử lý...' : 'Đăng Nhập'}
            </button>
          </div>
        </form>

        <div className="mt-8 relative flex items-center justify-center">
          <div className="absolute border-t border-slate-200 w-full top-1/2"></div>
          <span className="bg-white px-4 text-xs font-semibold text-slate-400 relative z-10 uppercase tracking-wider">Hoặc đăng nhập với</span>
        </div>

        <div className="grid grid-cols-2 gap-4 mt-6">
          <button className="flex items-center justify-center gap-2 w-full py-2.5 bg-white border border-slate-200 rounded-xl hover:bg-slate-50 transition-colors font-medium text-slate-600 text-sm">
            <FaGoogle className="text-red-500 text-lg" /> Google
          </button>
          <button className="flex items-center justify-center gap-2 w-full py-2.5 bg-white border border-slate-200 rounded-xl hover:bg-slate-50 transition-colors font-medium text-slate-600 text-sm">
            <FaFacebook className="text-blue-600 text-lg" /> Facebook
          </button>
        </div>

        <p className="mt-8 text-center text-sm text-slate-500">
          Chưa có tài khoản? <Link to="/dang-ky" className="font-bold text-indigo-600 hover:text-indigo-800 hover:underline transition-all">Đăng ký ngay</Link>
        </p>
      </div>
    </div>
  );
};

export default LoginPage;