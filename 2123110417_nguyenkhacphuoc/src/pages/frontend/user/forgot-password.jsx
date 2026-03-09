import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { FaEnvelope, FaKey } from 'react-icons/fa';

const ForgotPasswordPage = () => {
    const [email, setEmail] = useState('');
    const [loading, setLoading] = useState(false);
    const [message, setMessage] = useState(null);

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);
        setMessage(null);

        try {
            // Giả lập API gọi gửi email khôi phục mật khẩu 
            // Nếu PHPAPI có sẵn UserServices.forgotPassword thì sẽ dùng, hiện tại mock timeout
            await new Promise(resolve => setTimeout(resolve, 1500));

            setMessage({
                type: 'success',
                text: 'Hướng dẫn khôi phục mật khẩu đã được gửi đến email của bạn. Vui lòng kiểm tra hộp thư đến.'
            });
            setEmail(''); // clear form
        } catch (err) {
            setMessage({
                type: 'error',
                text: 'Lỗi hệ thống. Vui lòng thử lại sau.'
            });
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="bg-slate-50 min-h-[80vh] flex items-center justify-center py-12 px-4">
            <div className="bg-white rounded-3xl shadow-xl shadow-indigo-600/10 border border-slate-100 p-8 md:p-10 max-w-md w-full relative overflow-hidden">
                {/* Decoration */}
                <div className="absolute top-0 left-0 w-full h-2 bg-gradient-to-r from-teal-400 to-indigo-500"></div>

                <div className="text-center mb-8">
                    <div className="w-16 h-16 bg-indigo-50 text-indigo-600 rounded-full flex items-center justify-center mx-auto mb-4 border border-indigo-100">
                        <FaKey className="text-2xl" />
                    </div>
                    <h1 className="text-2xl font-bold text-slate-800 mb-2">Quên mật khẩu?</h1>
                    <p className="text-sm text-slate-500 max-w-sm mx-auto">Đừng lo lắng! Vui lòng nhập địa chỉ email liên kết với tài khoản của bạn, chúng tôi sẽ gửi liên kết đặt lại mật khẩu.</p>
                </div>

                {message && (
                    <div className={`p-4 rounded-xl text-sm font-medium mb-6 flex gap-2 border ${message.type === 'success' ? 'bg-green-50 text-green-700 border-green-200' : 'bg-red-50 text-red-700 border-red-200'}`}>
                        <span>{message.text}</span>
                    </div>
                )}

                <form onSubmit={handleSubmit} className="space-y-5">
                    <div>
                        <label className="block text-sm font-medium text-slate-700 mb-2">Email đăng ký</label>
                        <div className="relative">
                            <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none text-slate-400">
                                <FaEnvelope />
                            </div>
                            <input
                                type="email"
                                required
                                value={email}
                                onChange={(e) => setEmail(e.target.value)}
                                className="w-full pl-11 pr-4 py-3 bg-slate-50 border border-slate-200 rounded-xl outline-none focus:border-indigo-500 focus:bg-white transition-colors text-slate-700"
                                placeholder="name@example.com"
                            />
                        </div>
                    </div>

                    <div className="pt-2">
                        <button
                            type="submit"
                            disabled={loading || !email}
                            className={`w-full py-3.5 rounded-xl font-bold text-white flex justify-center items-center gap-2 transition-all shadow-lg ${loading || !email ? 'bg-indigo-400 cursor-not-allowed shadow-none' : 'bg-indigo-600 hover:bg-indigo-700 hover:shadow-indigo-600/30 active:scale-[0.98]'}`}
                        >
                            {loading ? 'Đang gửi yêu cầu...' : 'Gửi Yêu Cầu'}
                        </button>
                    </div>
                </form>

                <p className="mt-8 text-center text-sm font-medium text-slate-500">
                    <Link to="/dang-nhap" className="font-bold text-indigo-600 hover:text-indigo-800 transition-colors uppercase tracking-wide">← Quay lại đăng nhập</Link>
                </p>
            </div>
        </div>
    );
};

export default ForgotPasswordPage;
