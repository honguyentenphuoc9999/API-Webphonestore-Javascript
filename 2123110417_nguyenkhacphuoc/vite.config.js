import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react-swc'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],

  // =================================================================
  // BẠN CẦN THÊM KHỐI `server` NÀY VÀO
  // =================================================================
  server: {
    proxy: {
      // Bất kỳ request nào trong code React của bạn bắt đầu bằng '/api'
      // sẽ được chuyển tiếp đến server PHP
      '/api': {
        // Địa chỉ của server backend PHP (XAMPP, WAMP, ...)
        target: 'http://localhost/PHPAPI',

        // Cần thiết để server ảo có thể nhận request từ các nguồn khác
        changeOrigin: true,

        // Viết lại đường dẫn: xóa '/api' ở đầu trước khi gửi đi
        // Ví dụ: request '/api/product/read.php' sẽ trở thành '/product/read.php'
        rewrite: (path) => path.replace(/^\/api/, ''),
      }
    }
  }
  // =================================================================
})