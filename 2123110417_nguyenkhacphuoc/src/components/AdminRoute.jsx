import React, { useContext } from 'react';
import { Navigate, Outlet } from 'react-router-dom';
import { AuthContext } from '../contexts/AuthContext';

const AdminRoute = () => {
    const { user } = useContext(AuthContext);

    // Kiểm tra nếu chưa đăng nhập hoặc không phải role admin thì chuyển hướng về trang login chung
    if (!user || user.roles !== 'admin') {
        return <Navigate to="/dang-nhap" replace />;
    }

    // Nếu hợp lệ thì cho phép render (AdminLayout và các trang con)
    return <Outlet />;
};

export default AdminRoute;
