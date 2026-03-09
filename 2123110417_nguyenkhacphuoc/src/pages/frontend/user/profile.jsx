import React, { useContext, useState, useEffect } from 'react';
import { Navigate, Link } from 'react-router-dom';
import { FaUserCircle, FaEnvelope, FaPhoneAlt, FaMapMarkerAlt, FaHistory, FaBoxOpen, FaEdit, FaSignOutAlt, FaChevronRight } from 'react-icons/fa';
import { AuthContext } from '../../../contexts/AuthContext';
import UserServices from '../../../services/UserServices';
import OrderServices from '../../../services/OrderServices';
import { IMG_URL } from '../../../services/config';

const ProfilePage = () => {
  const { user, login, logout } = useContext(AuthContext);
  const [activeTab, setActiveTab] = useState('info'); // 'info' | 'orders'
  const [orders, setOrders] = useState([]);
  const [loadingOrders, setLoadingOrders] = useState(false);
  const [selectedOrder, setSelectedOrder] = useState(null);
  const [showDetail, setShowDetail] = useState(false);
  const [loadingDetail, setLoadingDetail] = useState(false);

  // States for update form
  const [formData, setFormData] = useState({
    name: user?.name || '',
    phone: user?.phone || '',
    address: user?.address || ''
  });
  const [updateLoading, setUpdateLoading] = useState(false);
  const [message, setMessage] = useState({ type: '', text: '' });

  // Fetch order history
  useEffect(() => {
    if (user && activeTab === 'orders') {
      const fetchOrders = async () => {
        setLoadingOrders(true);
        try {
          // Lấy page=1 limit=50 tạm thời
          const response = await OrderServices.list(1, 50);
          if (response && response.orders) {
            // API list (order/read) hiện hiển thị tất cả, ta cần filter theo user_id để hiển thị của người đó
            const myOrders = response.orders.filter(o => String(o.user_id) === String(user.id));
            setOrders(myOrders);
          } else if (Array.isArray(response)) {
            const myOrders = response.filter(o => String(o.user_id) === String(user.id));
            setOrders(myOrders);
          }
        } catch (error) {
          console.error("Lỗi lấy danh sách đơn hàng:", error);
        } finally {
          setLoadingOrders(false);
        }
      };
      fetchOrders();
    }
  }, [user, activeTab]);

  if (!user) {
    return <Navigate to="/dang-nhap" replace />;
  }

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleUpdateInfo = async (e) => {
    e.preventDefault();
    setUpdateLoading(true);
    setMessage({ type: '', text: '' });

    try {
      const data = new FormData();
      data.append('id', user.id);
      data.append('name', formData.name);
      data.append('phone', formData.phone);
      data.append('address', formData.address);
      data.append('status', user.status !== undefined ? user.status : 1);

      // Giữ lại email và username không đổi (Yêu cầu bắt buộc từ API)
      data.append('email', user.email);
      data.append('username', user.username);
      data.append('roles', user.roles || 'customer');

      const result = await UserServices.update(data);
      if (result && result.success) {
        setMessage({ type: 'success', text: 'Cập nhật thông tin thành công!' });
        login({ ...user, name: formData.name, phone: formData.phone, address: formData.address });
      } else {
        setMessage({ type: 'error', text: result?.message || 'Có lỗi xảy ra khi cập nhật.' });
      }
    } catch (err) {
      console.error("Lỗi cập nhật:", err);
      setMessage({ type: 'error', text: 'Lỗi kết nối máy chủ.' });
    } finally {
      setUpdateLoading(false);
    }
  };

  const formatPrice = (price) => {
    return new Intl.NumberFormat('vi-VN', { style: 'currency', currency: 'VND' }).format(price).replace('₫', 'đ');
  };

  const getStatusBadge = (status) => {
    switch (Number(status)) {
      case 1: return <span className="bg-yellow-100 text-yellow-700 px-3 py-1 rounded-full text-xs font-semibold tracking-wide">Chờ xác nhận</span>;
      case 2: return <span className="bg-blue-100 text-blue-700 px-3 py-1 rounded-full text-xs font-semibold tracking-wide">Đang giao hàng</span>;
      case 3: return <span className="bg-green-100 text-green-700 px-3 py-1 rounded-full text-xs font-semibold tracking-wide">Thành công</span>;
      case 0: return <span className="bg-red-100 text-red-700 px-3 py-1 rounded-full text-xs font-semibold tracking-wide">Đã hủy</span>;
      default: return <span className="bg-slate-100 text-slate-700 px-3 py-1 rounded-full text-xs font-semibold tracking-wide">Khởi tạo</span>;
    }
  };

  const handleViewDetail = async (id) => {
    setSelectedOrder(null); // Reset dữ liệu cũ
    setLoadingDetail(true);
    setShowDetail(true);
    try {
      const result = await OrderServices.row(id);
      if (result) {
        setSelectedOrder(result);
      } else {
        console.error("API trả về null cho đơn hàng ID:", id);
      }
    } catch (error) {
      console.error("Lỗi lấy chi tiết đơn hàng:", error);
    } finally {
      setLoadingDetail(false);
    }
  };

  const handleCancelOrder = async (id) => {
    if (window.confirm('Bạn có chắc chắn muốn hủy đơn hàng này không?')) {
      try {
        const result = await OrderServices.cancel(id);
        if (result && result.success) {
          alert('Hủy đơn hàng thành công!');
          // Cập nhật lại danh sách đơn hàng
          setOrders(prev => prev.map(o => o.id === id ? { ...o, status: 0 } : o));
          // Cập nhật lại order đang chọn
          if (selectedOrder && selectedOrder.id === id) {
            setSelectedOrder({ ...selectedOrder, status: 0 });
          }
        } else {
          alert(result?.message || 'Không thể hủy đơn hàng này.');
        }
      } catch (error) {
        console.error("Lỗi hủy đơn hàng:", error);
        alert('Có lỗi xảy ra khi kết nối máy chủ.');
      }
    }
  };

  return (
    <div className="bg-slate-50 min-h-screen pb-16">
      <div className="bg-white border-b border-slate-200 py-4 mb-8">
        <div className="container mx-auto px-4 lg:px-8 flex items-center flex-wrap gap-2 text-sm text-slate-500">
          <Link to="/" className="hover:text-indigo-600 transition-colors">Trang chủ</Link>
          <FaChevronRight className="text-[10px]" />
          <span className="text-slate-800 font-medium">Tài khoản của tôi</span>
        </div>
      </div>

      <div className="container mx-auto px-4 lg:px-8">
        <div className="flex flex-col lg:flex-row gap-8">

          {/* Sidebar Sidebar Profile */}
          <div className="lg:w-1/4">
            <div className="bg-white rounded-2xl shadow-sm border border-slate-100 p-6 sticky top-24">
              <div className="flex flex-col items-center border-b border-slate-100 pb-6 mb-6">
                <FaUserCircle className="text-7xl text-indigo-500 mb-4 shadow-sm rounded-full" />
                <h2 className="text-xl font-bold text-slate-800 text-center">{user.name || user.username}</h2>
                <p className="text-sm text-slate-500 mt-1">{user.email}</p>
              </div>

              <nav className="flex flex-col gap-2">
                <button
                  onClick={() => setActiveTab('info')}
                  className={`flex items-center gap-3 px-4 py-3 rounded-xl transition-colors font-medium text-left ${activeTab === 'info' ? 'bg-indigo-50 text-indigo-700' : 'text-slate-600 hover:bg-slate-50'}`}
                >
                  <FaUserCircle className="text-lg" />
                  Thông tin cá nhân
                </button>
                <button
                  onClick={() => setActiveTab('orders')}
                  className={`flex items-center gap-3 px-4 py-3 rounded-xl transition-colors font-medium text-left ${activeTab === 'orders' ? 'bg-indigo-50 text-indigo-700' : 'text-slate-600 hover:bg-slate-50'}`}
                >
                  <FaHistory className="text-lg" />
                  Lịch sử đơn hàng
                </button>
                <button
                  onClick={logout}
                  className="flex items-center gap-3 px-4 py-3 rounded-xl transition-colors font-medium text-left text-red-600 hover:bg-red-50 mt-4 border border-red-100"
                >
                  <FaSignOutAlt className="text-lg" />
                  Đăng xuất
                </button>
              </nav>
            </div>
          </div>

          {/* Content Area */}
          <div className="lg:w-3/4">
            <div className="bg-white rounded-2xl shadow-sm border border-slate-100 overflow-hidden min-h-[500px]">

              {/* TAB: THÔNG TIN CÁ NHÂN */}
              {activeTab === 'info' && (
                <div className="p-6 md:p-8">
                  <h2 className="text-2xl font-bold text-slate-800 mb-6 flex items-center gap-3 border-b border-slate-100 pb-4">
                    <div className="p-2 bg-indigo-50 text-indigo-600 rounded-lg"><FaEdit /></div>
                    Cập nhật Thông tin
                  </h2>

                  {message.text && (
                    <div className={`p-4 rounded-xl mb-6 text-sm font-medium border ${message.type === 'success' ? 'bg-green-50 text-green-700 border-green-200' : 'bg-red-50 text-red-700 border-red-200'}`}>
                      {message.text}
                    </div>
                  )}

                  <form onSubmit={handleUpdateInfo} className="space-y-6 max-w-2xl">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <div>
                        <label className="block text-sm font-medium text-slate-700 mb-2">Họ và tên</label>
                        <div className="relative">
                          <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-slate-400"><FaUserCircle /></div>
                          <input type="text" name="name" value={formData.name} onChange={handleChange} required className="w-full pl-10 pr-4 py-3 bg-slate-50 border border-slate-200 rounded-xl outline-none focus:border-indigo-500 focus:bg-white transition-colors" />
                        </div>
                      </div>

                      <div>
                        <label className="block text-sm font-medium text-slate-700 mb-2">Email (Không thể thay đổi)</label>
                        <div className="relative">
                          <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-slate-400"><FaEnvelope /></div>
                          <input type="email" value={user.email} disabled className="w-full pl-10 pr-4 py-3 bg-slate-100 border border-slate-200 rounded-xl outline-none text-slate-500 cursor-not-allowed" />
                        </div>
                      </div>

                      <div>
                        <label className="block text-sm font-medium text-slate-700 mb-2">Số điện thoại</label>
                        <div className="relative">
                          <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-slate-400"><FaPhoneAlt /></div>
                          <input type="tel" name="phone" value={formData.phone} onChange={handleChange} required className="w-full pl-10 pr-4 py-3 bg-slate-50 border border-slate-200 rounded-xl outline-none focus:border-indigo-500 focus:bg-white transition-colors" />
                        </div>
                      </div>

                      <div className="md:col-span-2">
                        <label className="block text-sm font-medium text-slate-700 mb-2">Địa chỉ giao hàng mặc định</label>
                        <div className="relative">
                          <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-slate-400"><FaMapMarkerAlt /></div>
                          <input type="text" name="address" value={formData.address} onChange={handleChange} className="w-full pl-10 pr-4 py-3 bg-slate-50 border border-slate-200 rounded-xl outline-none focus:border-indigo-500 focus:bg-white transition-colors" />
                        </div>
                      </div>
                    </div>

                    <div className="pt-4 border-t border-slate-100">
                      <button
                        type="submit"
                        disabled={updateLoading}
                        className={`px-8 py-3 rounded-xl font-bold text-white transition-all shadow-lg ${updateLoading ? 'bg-indigo-400 shadow-none' : 'bg-indigo-600 hover:bg-indigo-700 hover:shadow-indigo-600/30 active:scale-95'}`}
                      >
                        {updateLoading ? 'Đang lưu...' : 'Lưu Thay Đổi'}
                      </button>
                    </div>
                  </form>
                </div>
              )}

              {/* TAB: LỊCH SỬ ĐƠN HÀNG */}
              {activeTab === 'orders' && (
                <div className="p-0">
                  <div className="p-6 md:p-8 border-b border-slate-100">
                    <h2 className="text-2xl font-bold text-slate-800 flex items-center gap-3">
                      <div className="p-2 bg-indigo-50 text-indigo-600 rounded-lg"><FaBoxOpen /></div>
                      Lịch sử Đơn hàng
                    </h2>
                  </div>

                  {loadingOrders ? (
                    <div className="p-12 flex flex-col items-center justify-center">
                      <div className="w-12 h-12 border-4 border-slate-200 border-t-indigo-600 rounded-full animate-spin"></div>
                      <p className="mt-4 text-slate-500 font-medium">Đang tải lịch sử...</p>
                    </div>
                  ) : orders.length === 0 ? (
                    <div className="p-12 flex flex-col items-center justify-center text-center">
                      <div className="w-24 h-24 bg-slate-50 rounded-full flex items-center justify-center mb-4 border border-slate-100">
                        <FaBoxOpen className="text-4xl text-slate-300" />
                      </div>
                      <h3 className="text-xl font-bold text-slate-800 mb-2">Chưa có đơn hàng nào</h3>
                      <p className="text-slate-500 max-w-sm mx-auto mb-6">Bạn chưa thực hiện giao dịch nào. Hãy khám phá các sản phẩm tại TechStore.</p>
                      <Link to="/san-pham" className="bg-indigo-600 text-white px-6 py-2.5 rounded-xl font-medium hover:bg-indigo-700 transition-colors shadow-lg shadow-indigo-600/30">
                        Bắt đầu mua sắm
                      </Link>
                    </div>
                  ) : (
                    <div className="divide-y divide-slate-100">
                      <div className="hidden md:grid grid-cols-12 gap-4 p-4 bg-slate-50 text-sm font-semibold text-slate-600 px-6 md:px-8">
                        <div className="col-span-2">Mã ĐH</div>
                        <div className="col-span-3">Ngày đặt</div>
                        <div className="col-span-3">Người nhận</div>
                        <div className="col-span-2 text-right">Tổng tiền</div>
                        <div className="col-span-2 text-center">Trạng thái</div>
                      </div>
                      {orders.map(order => (
                        <div
                          key={order.id}
                          onClick={() => handleViewDetail(order.id)}
                          className="p-6 md:px-8 grid grid-cols-1 md:grid-cols-12 gap-4 md:gap-4 items-center flex-col md:flex-row hover:bg-indigo-50/50 transition-all cursor-pointer border-b border-slate-100 last:border-0 group"
                        >
                          <div className="md:col-span-2 flex justify-between md:block">
                            <span className="md:hidden text-sm text-slate-500">Mã ĐH: </span>
                            <span className="font-bold text-indigo-600">#{order.id}</span>
                          </div>
                          <div className="md:col-span-3 flex justify-between md:block text-slate-600">
                            <span className="md:hidden text-sm text-slate-500">Ngày đặt: </span>
                            <span>{new Date(order.created_at).toLocaleDateString('vi-VN')}</span>
                          </div>
                          <div className="md:col-span-3 flex justify-between md:block text-slate-600 line-clamp-1">
                            <span className="md:hidden text-sm text-slate-500">Người nhận: </span>
                            <span>{order.name}</span>
                          </div>
                          <div
                            className="md:col-span-2 flex justify-between md:block text-right"
                          >
                            <span className="md:hidden text-sm text-slate-500 text-left">Tổng tiền: </span>
                            <span className="font-bold text-red-600 group-hover:scale-110 transition-transform inline-block">{formatPrice(order.total_amount || 0)}</span>
                          </div>
                          <div className="md:col-span-2 flex justify-between md:justify-center items-center mt-2 md:mt-0">
                            <span className="md:hidden text-sm text-slate-500">Trạng thái: </span>
                            {getStatusBadge(order.status)}
                          </div>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              )}

            </div>
          </div>
        </div>
      </div>

      {/* MODAL CHI TIẾT ĐƠN HÀNG */}
      {showDetail && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 md:p-6 bg-slate-900/60 backdrop-blur-sm">
          <div className="bg-white w-full max-w-4xl rounded-3xl shadow-2xl overflow-hidden flex flex-col max-h-[90vh]">
            {/* Header Modal */}
            <div className="p-6 md:px-8 border-b border-slate-100 flex justify-between items-center bg-white sticky top-0 z-10">
              <div>
                <h3 className="text-xl md:text-2xl font-bold text-slate-800">Chi tiết đơn hàng #{selectedOrder?.id}</h3>
                <p className="text-sm text-slate-500 mt-1">Đặt ngày {selectedOrder && new Date(selectedOrder.created_at).toLocaleDateString('vi-VN')}</p>
              </div>
              <button
                onClick={() => { setShowDetail(false); setSelectedOrder(null); }}
                className="w-10 h-10 rounded-full bg-slate-100 flex items-center justify-center text-slate-500 hover:bg-slate-200 transition-colors"
              >
                ✕
              </button>
            </div>

            {/* Nội dung Modal */}
            <div className="flex-1 overflow-y-auto p-6 md:p-8 space-y-8">
              {loadingDetail ? (
                <div className="py-20 flex flex-col items-center justify-center">
                  <div className="w-12 h-12 border-4 border-slate-200 border-t-indigo-600 rounded-full animate-spin"></div>
                  <p className="mt-4 text-slate-500">Đang tải chi tiết...</p>
                </div>
              ) : selectedOrder ? (
                <>
                  {/* Thông tin khách hàng & Trạng thái */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                    <div className="space-y-4">
                      <h4 className="font-bold text-slate-800 uppercase tracking-wider text-xs border-b border-slate-100 pb-2">Thông tin nhận hàng</h4>
                      <p className="text-slate-600 flex items-center gap-3"><FaUserCircle className="text-indigo-400" /> {selectedOrder.name}</p>
                      <p className="text-slate-600 flex items-center gap-3"><FaPhoneAlt className="text-indigo-400" /> {selectedOrder.phone}</p>
                      <p className="text-slate-600 flex items-center gap-3"><FaEnvelope className="text-indigo-400" /> {selectedOrder.email}</p>
                      <p className="text-slate-600 flex items-start gap-3"><FaMapMarkerAlt className="text-indigo-400 mt-1" /> {selectedOrder.address}</p>
                    </div>
                    <div className="space-y-4">
                      <h4 className="font-bold text-slate-800 uppercase tracking-wider text-xs border-b border-slate-100 pb-2">Trạng thái đơn hàng</h4>
                      <div className="flex items-center gap-3">
                        {getStatusBadge(selectedOrder.status)}
                      </div>
                      <div className="p-4 bg-slate-50 rounded-2xl border border-slate-100">
                        <p className="text-sm text-slate-500 leading-relaxed italic">
                          {selectedOrder.note || "Không có ghi chú cho đơn hàng này."}
                        </p>
                      </div>
                    </div>
                  </div>

                  {/* Danh sách sản phẩm */}
                  <div className="space-y-4">
                    <h4 className="font-bold text-slate-800 uppercase tracking-wider text-xs border-b border-slate-100 pb-2">Danh sách sản phẩm</h4>
                    <div className="overflow-x-auto">
                      <table className="w-full text-left">
                        <thead>
                          <tr className="text-sm font-semibold text-slate-500 border-b border-slate-100">
                            <th className="py-3 pr-4">Sản phẩm</th>
                            <th className="py-3 px-4 text-center">Số lượng</th>
                            <th className="py-3 px-4 text-right">Đơn giá</th>
                            <th className="py-3 pl-4 text-right">Thành tiền</th>
                          </tr>
                        </thead>
                        <tbody className="divide-y divide-slate-50">
                          {selectedOrder.items && selectedOrder.items.map(item => (
                            <tr key={item.id} className="text-sm">
                              <td className="py-4 pr-4">
                                <div className="flex items-center gap-3">
                                  <div className="w-14 h-14 bg-slate-100 rounded-lg flex-shrink-0 p-1 border border-slate-100">
                                    <img
                                      src={`${IMG_URL}product/${item.product_image}`}
                                      alt={item.product_name}
                                      className="w-full h-full object-contain mix-blend-multiply"
                                      onError={(e) => { e.target.src = 'https://cdn-icons-png.flaticon.com/512/3050/3050428.png' }}
                                    />
                                  </div>
                                  <span className="font-medium text-slate-700 line-clamp-2">{item.product_name}</span>
                                </div>
                              </td>
                              <td className="py-4 px-4 text-center font-medium text-slate-600">x{item.qty}</td>
                              <td className="py-4 px-4 text-right text-slate-600">{formatPrice(item.price)}</td>
                              <td className="py-4 pl-4 text-right font-bold text-slate-800">{formatPrice(item.amount)}</td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  </div>
                </>
              ) : (
                <div className="py-20 text-center text-slate-400">Không tìm thấy dữ liệu đơn hàng.</div>
              )}
            </div>

            {/* Footer Modal */}
            {selectedOrder && (
              <div className="p-6 md:px-8 bg-slate-50 border-t border-slate-100 flex flex-col md:flex-row justify-between items-center gap-4">
                <div className="flex gap-3">
                  {Number(selectedOrder.status) === 1 && (
                    <button
                      onClick={() => handleCancelOrder(selectedOrder.id)}
                      className="px-6 py-2 bg-red-50 text-red-600 border border-red-200 rounded-xl font-bold hover:bg-red-600 hover:text-white transition-all active:scale-95"
                    >
                      Hủy đơn hàng
                    </button>
                  )}
                  <div className="text-slate-500 text-sm italic hidden md:flex items-center">Cảm ơn bạn đã tin tưởng TechStore!</div>
                </div>
                <div className="flex items-center gap-6">
                  <span className="text-slate-600 font-medium">Tổng thanh toán:</span>
                  <span className="text-3xl font-bold text-red-600">{formatPrice(selectedOrder.total_amount || 0)}</span>
                </div>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
};

export default ProfilePage;
