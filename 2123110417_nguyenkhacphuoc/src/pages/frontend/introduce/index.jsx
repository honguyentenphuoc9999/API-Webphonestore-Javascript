import React from 'react';
import { FaUsers, FaAward, FaTruck, FaHeadset, FaCheckCircle } from 'react-icons/fa';
import { Link } from 'react-router-dom';

const IntroducePage = () => {
  return (
    <div className="bg-slate-50 min-h-screen pb-16">

      {/* Hero Banner */}
      <div className="relative bg-indigo-900 overflow-hidden">
        <div className="absolute inset-0">
          <img
            src="https://images.unsplash.com/photo-1519389950473-47ba0277781c?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2070&q=80"
            alt="Công Nghệ Store Team"
            className="w-full h-full object-cover opacity-20"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-indigo-900 via-indigo-900/60 to-transparent"></div>
        </div>

        <div className="relative container mx-auto px-4 py-24 text-center">
          <div className="inline-block px-4 py-1.5 rounded-full bg-indigo-500/30 border border-indigo-400/30 text-indigo-200 text-sm font-semibold mb-6 backdrop-blur-sm">
            Câu chuyện của chúng tôi
          </div>
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-6 leading-tight">
            Đam mê công nghệ,<br />Kiến tạo tương lai
          </h1>
          <p className="text-xl text-indigo-100 max-w-2xl mx-auto leading-relaxed">
            Chúng tôi không chỉ bán sản phẩm, chúng tôi mang đến trải nghiệm đột phá và kết nối con người với thế giới số vô tận.
          </p>
        </div>
      </div>

      <div className="container mx-auto px-4 lg:px-8 -mt-12 relative z-10 mb-16">
        {/* Stats Cards */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6">
          <div className="bg-white rounded-2xl p-6 text-center shadow-lg border border-slate-100 transform hover:-translate-y-1 transition-transform">
            <div className="text-4xl lg:text-5xl font-extrabold text-transparent bg-clip-text bg-gradient-to-br from-indigo-600 to-purple-600 mb-2">5+</div>
            <div className="text-slate-500 font-medium">Năm kinh nghiệm</div>
          </div>
          <div className="bg-white rounded-2xl p-6 text-center shadow-lg border border-slate-100 transform hover:-translate-y-1 transition-transform">
            <div className="text-4xl lg:text-5xl font-extrabold text-transparent bg-clip-text bg-gradient-to-br from-indigo-600 to-purple-600 mb-2">10k+</div>
            <div className="text-slate-500 font-medium">Khách hàng tin dùng</div>
          </div>
          <div className="bg-white rounded-2xl p-6 text-center shadow-lg border border-slate-100 transform hover:-translate-y-1 transition-transform">
            <div className="text-4xl lg:text-5xl font-extrabold text-transparent bg-clip-text bg-gradient-to-br from-indigo-600 to-purple-600 mb-2">99%</div>
            <div className="text-slate-500 font-medium">Đánh giá hài lòng</div>
          </div>
          <div className="bg-white rounded-2xl p-6 text-center shadow-lg border border-slate-100 transform hover:-translate-y-1 transition-transform">
            <div className="text-4xl lg:text-5xl font-extrabold text-transparent bg-clip-text bg-gradient-to-br from-indigo-600 to-purple-600 mb-2">24/7</div>
            <div className="text-slate-500 font-medium">Hỗ trợ kỹ thuật</div>
          </div>
        </div>
      </div>

      {/* Về chúng tôi - 2 columns */}
      <div className="container mx-auto px-4 lg:px-8 py-12">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div>
            <h2 className="text-3xl lg:text-4xl font-bold text-slate-800 mb-6">Sứ mệnh của <span className="text-indigo-600">Công Nghệ Store</span></h2>
            <div className="prose prose-lg text-slate-600">
              <p>Được thành lập từ năm 2020, Công Nghệ Store mang trong mình khát vọng trở thành cầu nối cung cấp các sản phẩm công nghệ tiên tiến nhất đến tay người tiêu dùng Việt Nam với mức giá hợp lý và dịch vụ tận tâm nhất.</p>
              <p>Chúng tôi tập trung vào 3 giá trị cốt lõi:</p>
              <ul className="list-none pl-0 space-y-4 my-6">
                <li className="flex flex-start gap-3">
                  <FaCheckCircle className="text-indigo-500 mt-1 flex-shrink-0 text-xl" />
                  <span><strong>Sản phẩm chính hãng:</strong> 100% hàng hóa được nhập khẩu chính ngạch, có nguồn gốc xuất xứ rõ ràng.</span>
                </li>
                <li className="flex flex-start gap-3">
                  <FaCheckCircle className="text-indigo-500 mt-1 flex-shrink-0 text-xl" />
                  <span><strong>Dịch vụ xuất sắc:</strong> Trải nghiệm mua sắm tuyệt vời từ lúc chọn đồ đến hậu mãi bù bảo hành.</span>
                </li>
                <li className="flex flex-start gap-3">
                  <FaCheckCircle className="text-indigo-500 mt-1 flex-shrink-0 text-xl" />
                  <span><strong>Giá cả minh bạch:</strong> Cam kết luôn mang lại mức giá cạnh tranh nhất trên thị trường.</span>
                </li>
              </ul>
            </div>
            <Link to="/san-pham" className="inline-block mt-4 bg-indigo-600 text-white font-bold py-3.5 px-8 rounded-xl hover:bg-indigo-700 transition-colors shadow-lg shadow-indigo-600/30">
              Khám phá sản phẩm
            </Link>
          </div>
          <div className="relative">
            <div className="absolute inset-0 bg-indigo-100 rounded-[2rem] transform translate-y-6 -translate-x-6 -z-10"></div>
            <img
              src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2070&q=80"
              alt="Office workspace"
              className="rounded-[2rem] shadow-xl w-full object-cover h-[500px]"
            />
            {/* Decorative Badge */}
            <div className="absolute -bottom-6 -right-6 md:bottom-12 md:-left-12 bg-white p-6 rounded-2xl shadow-2xl border border-slate-100 flex items-center gap-4 max-w-xs animate-bounce" style={{ animationDuration: '3s' }}>
              <div className="w-16 h-16 rounded-full bg-emerald-100 flex items-center justify-center text-emerald-600 text-2xl flex-shrink-0">
                <FaAward />
              </div>
              <div>
                <h4 className="font-bold text-slate-800">Top 10 Đại lý</h4>
                <p className="text-slate-500 text-sm">Xuất sắc nhất 2023</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Why choose us */}
      <div className="bg-white py-20 mt-12 border-y border-slate-100">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-3xl font-bold text-slate-800 mb-4">Vì sao chọn chúng tôi?</h2>
            <p className="text-slate-600 text-lg">Chúng tôi luôn nỗ lực không ngừng để biến việc mua sắm đồ công nghệ trở thành một trải nghiệm thoải mái và tin cậy nhất.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
            <div className="p-6">
              <div className="w-20 h-20 mx-auto bg-indigo-50 rounded-2xl flex items-center justify-center text-indigo-600 text-3xl mb-6 shadow-sm transform -rotate-6 hover:rotate-0 transition-transform">
                <FaUsers />
              </div>
              <h3 className="text-xl font-bold text-slate-800 mb-3">Đội ngũ chuyên gia</h3>
              <p className="text-slate-600">Nhân viên tư vấn am hiểu sâu sắc về công nghệ, sẵn sàng giúp bạn tìm ra giải pháp tối ưu nhất.</p>
            </div>
            <div className="p-6">
              <div className="w-20 h-20 mx-auto bg-sky-50 rounded-2xl flex items-center justify-center text-sky-600 text-3xl mb-6 shadow-sm transform rotate-3 hover:rotate-0 transition-transform">
                <FaTruck />
              </div>
              <h3 className="text-xl font-bold text-slate-800 mb-3">Giao hàng Hỏa tốc</h3>
              <p className="text-slate-600">Mạng lưới vận chuyển toàn quốc nhận hàng chỉ từ 2-4 tiếng đối với nội thành và 1-3 ngày ngoại tỉnh.</p>
            </div>
            <div className="p-6">
              <div className="w-20 h-20 mx-auto bg-fuchsia-50 rounded-2xl flex items-center justify-center text-fuchsia-600 text-3xl mb-6 shadow-sm transform -rotate-3 hover:rotate-0 transition-transform">
                <FaHeadset />
              </div>
              <h3 className="text-xl font-bold text-slate-800 mb-3">Hỗ trợ trọn đời</h3>
              <p className="text-slate-600">Đồng hành cùng khách hàng trong suốt vòng đời sản phẩm. Phần mềm lỗi? Đã có chúng tôi lo.</p>
            </div>
          </div>
        </div>
      </div>

      {/* Call to action */}
      <div className="container mx-auto px-4 lg:px-8 py-20">
        <div className="bg-slate-900 rounded-3xl overflow-hidden shadow-2xl relative">
          {/* Background pattern */}
          <div className="absolute inset-0 opacity-10">
            <svg className="h-full w-full" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1440 320">
              <path fill="#ffffff" fillOpacity="1" d="M0,160L48,144C96,128,192,96,288,106.7C384,117,480,171,576,165.3C672,160,768,96,864,96C960,96,1056,160,1152,192C1248,224,1344,224,1392,224L1440,224L1440,320L1392,320C1344,320,1248,320,1152,320C1056,320,960,320,864,320C768,320,672,320,576,320C480,320,384,320,288,320C192,320,96,320,48,320L0,320Z"></path>
            </svg>
          </div>

          <div className="relative p-12 lg:p-20 text-center z-10">
            <h2 className="text-3xl md:text-5xl font-bold text-white mb-6">Bạn đã sẵn sàng nâng cấp góc làm việc?</h2>
            <p className="text-slate-400 text-lg mb-10 max-w-2xl mx-auto">Hàng ngàn sản phẩm công nghệ hot nhất với giá sập sàn đang chờ đón bạn ngay hôm nay.</p>
            <div className="flex flex-col sm:flex-row justify-center gap-4">
              <Link to="/san-pham" className="bg-indigo-500 hover:bg-indigo-600 text-white font-bold py-4 px-8 rounded-xl transition-colors shadow-lg shadow-indigo-600/30">
                Mua sắm ngay
              </Link>
              <Link to="/lien-he" className="bg-white/10 hover:bg-white/20 text-white font-bold py-4 px-8 rounded-xl transition-colors backdrop-blur-sm">
                Liên hệ tư vấn
              </Link>
            </div>
          </div>
        </div>
      </div>

    </div>
  );
};

export default IntroducePage;