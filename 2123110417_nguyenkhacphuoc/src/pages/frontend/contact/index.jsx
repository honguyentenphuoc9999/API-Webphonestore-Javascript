import React, { useState } from 'react';
import { FaMapMarkerAlt, FaPhoneAlt, FaEnvelope, FaClock, FaPaperPlane } from 'react-icons/fa';
import { Link } from 'react-router-dom';
import ContactServices from '../../../services/ContactServices';

const ContactPage = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    title: '',
    content: ''
  });
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState({ type: '', text: '' });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setMessage({ type: '', text: '' });

    try {
      const data = new FormData();
      data.append('name', formData.name);
      data.append('email', formData.email);
      data.append('phone', formData.phone);
      data.append('title', formData.title);
      data.append('content', formData.content);
      data.append('status', 1);
      data.append('created_by', 1); // Mặc định 1

      const result = await ContactServices.create(data);
      if (result && result.success) {
        setMessage({ type: 'success', text: 'Cảm ơn bạn! Yêu cầu liên hệ của bạn đã được gửi thành công.' });
        setFormData({ name: '', email: '', phone: '', title: '', content: '' });
      } else {
        setMessage({ type: 'error', text: result?.message || 'Có lỗi xảy ra khi gửi liên hệ.' });
      }
    } catch (error) {
      console.error("Lỗi gửi liên hệ:", error);
      setMessage({ type: 'error', text: 'Lỗi kết nối máy chủ. Vui lòng thử lại sau.' });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="bg-slate-50 min-h-screen pb-16">

      {/* Page Header Banner */}
      <div className="bg-indigo-600 py-16 text-center text-white">
        <div className="container mx-auto px-4">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">Liên hệ với chúng tôi</h1>
          <p className="text-indigo-100 max-w-2xl mx-auto text-lg">
            Chúng tôi luôn sẵn sàng lắng nghe và giải đáp mọi thắc mắc của bạn. Đừng ngần ngại để lại lời nhắn!
          </p>
        </div>
      </div>

      <div className="container mx-auto px-4 lg:px-8 -mt-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">

          {/* Thông tin liên hệ */}
          <div className="lg:col-span-1">
            <div className="bg-white rounded-2xl shadow-lg border border-slate-100 p-8 h-full">
              <h2 className="text-2xl font-bold text-slate-800 mb-8 border-b border-slate-100 pb-4">Thông tin liên lạc</h2>

              <div className="space-y-8">
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-full bg-indigo-50 flex items-center justify-center text-indigo-600 text-xl flex-shrink-0">
                    <FaMapMarkerAlt />
                  </div>
                  <div>
                    <h3 className="font-semibold text-slate-800 text-lg mb-1">Địa chỉ cửa hàng</h3>
                    <p className="text-slate-500 leading-relaxed">
                      Số 1 Võ Văn Ngân, Linh Chiểu, Thủ Đức, TP. HCM
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-full bg-emerald-50 flex items-center justify-center text-emerald-600 text-xl flex-shrink-0">
                    <FaPhoneAlt />
                  </div>
                  <div>
                    <h3 className="font-semibold text-slate-800 text-lg mb-1">Số điện thoại</h3>
                    <p className="text-slate-500 font-medium">0123 456 789</p>
                    <p className="text-slate-400 text-sm mt-1">Hỗ trợ 24/7 (Cả Lễ, Tết)</p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-full bg-sky-50 flex items-center justify-center text-sky-600 text-xl flex-shrink-0">
                    <FaEnvelope />
                  </div>
                  <div>
                    <h3 className="font-semibold text-slate-800 text-lg mb-1">Email liên hệ</h3>
                    <p className="text-slate-500">contact@techstore.vn</p>
                    <p className="text-slate-400 text-sm mt-1">Phản hồi nhanh chóng</p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-full bg-amber-50 flex items-center justify-center text-amber-600 text-xl flex-shrink-0">
                    <FaClock />
                  </div>
                  <div>
                    <h3 className="font-semibold text-slate-800 text-lg mb-1">Giờ làm việc</h3>
                    <p className="text-slate-500">Thứ 2 - Thứ 7: 8h00 - 21h00</p>
                    <p className="text-slate-500">Chủ nhật: 8h00 - 18h00</p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Form gửi tin nhắn */}
          <div className="lg:col-span-2">
            <div className="bg-white rounded-2xl shadow-lg border border-slate-100 p-8 h-full">
              <h2 className="text-2xl font-bold text-slate-800 mb-2">Gửi lời nhắn cho chúng tôi</h2>
              <p className="text-slate-500 mb-8">Vui lòng điền đầy đủ thông tin vào form dưới đây, chúng tôi sẽ liên hệ lại với bạn sớm nhất có thể.</p>

              {message.text && (
                <div className={`p-4 rounded-xl mb-6 text-sm font-medium border ${message.type === 'success' ? 'bg-green-50 text-green-700 border-green-200' : 'bg-red-50 text-red-700 border-red-200'}`}>
                  {message.text}
                </div>
              )}

              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-medium text-slate-700 mb-2">Họ & Tên *</label>
                    <input
                      type="text"
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                      className="w-full px-4 py-3 rounded-xl border border-slate-200 outline-none focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 transition-shadow bg-slate-50 focus:bg-white"
                      placeholder="Nhập họ tên của bạn"
                      required
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-slate-700 mb-2">Số điện thoại *</label>
                    <input
                      type="tel"
                      name="phone"
                      value={formData.phone}
                      onChange={handleChange}
                      className="w-full px-4 py-3 rounded-xl border border-slate-200 outline-none focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 transition-shadow bg-slate-50 focus:bg-white"
                      placeholder="Nhập số điện thoại (10 số)"
                      required
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-medium text-slate-700 mb-2">Email *</label>
                    <input
                      type="email"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      className="w-full px-4 py-3 rounded-xl border border-slate-200 outline-none focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 transition-shadow bg-slate-50 focus:bg-white"
                      placeholder="Nhập địa chỉ email"
                      required
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-slate-700 mb-2">Chủ đề *</label>
                    <input
                      type="text"
                      name="title"
                      list="contact-subjects"
                      value={formData.title}
                      onChange={handleChange}
                      className="w-full px-4 py-3 rounded-xl border border-slate-200 outline-none focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 transition-shadow bg-slate-50 focus:bg-white"
                      placeholder="Chọn hoặc nhập chủ đề"
                      required
                    />
                    <datalist id="contact-subjects">
                      <option value="Tư vấn mua hàng" />
                      <option value="Bảo hành / Đổi trả" />
                      <option value="Góp ý dịch vụ" />
                      <option value="Khiếu nại sản phẩm" />
                      <option value="Hợp tác kinh doanh" />
                    </datalist>
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-2">Nội dung *</label>
                  <textarea
                    name="content"
                    value={formData.content}
                    onChange={handleChange}
                    rows="5"
                    className="w-full px-4 py-3 rounded-xl border border-slate-200 outline-none focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 transition-shadow bg-slate-50 focus:bg-white resize-none"
                    placeholder="Nhập chi tiết nội dung bạn muốn gửi..."
                    required
                  ></textarea>
                </div>

                <div>
                  <button
                    type="submit"
                    disabled={loading}
                    className={`bg-indigo-600 text-white font-bold py-3.5 px-8 rounded-xl hover:bg-indigo-700 transition-colors shadow-lg shadow-indigo-600/30 flex items-center justify-center gap-2 w-full sm:w-auto ${loading ? 'opacity-70 cursor-not-allowed' : ''}`}
                  >
                    {loading ? (
                      <>
                        <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                        Đang gửi...
                      </>
                    ) : (
                      <>
                        <FaPaperPlane />
                        Gửi Yêu Cầu
                      </>
                    )}
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>

        {/* Bản đồ (Tích hợp Google Map nhúng) */}
        <div className="mt-12 bg-white rounded-2xl shadow-lg border border-slate-100 p-2 overflow-hidden h-[400px]">
          <iframe
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d15443.123!2d108.876!3d15.0!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMTXCsDAwJzAwLjAiTiAxMDjCsDUyJzMzLjYiRQ!5e0!3m2!1svi!2s!4v1714400000000!5m2!1svi!2s"
            width="100%"
            height="100%"
            style={{ border: 0, borderRadius: '0.75rem' }}
            allowFullScreen=""
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            title="Bản đồ vị trí TechStore"
          ></iframe>
        </div>
      </div>
    </div>
  );
};

export default ContactPage;