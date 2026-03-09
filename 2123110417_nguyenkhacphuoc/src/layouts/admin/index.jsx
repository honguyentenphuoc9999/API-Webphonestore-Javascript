import React from 'react';
import { Outlet } from 'react-router';
import Sidebar from './Sidebar';
import Footer from './Footer';
import Header from './Header';

const AdminLayout = () => {
  return (
    <div className='flex min-h-screen'>
      <Sidebar />
      <div className='flex flex-col flex-1'>
        <Header />
        <div className='flex-1 p-6 bg-gray-50'>
          <Outlet />
        </div>
        <Footer />
      </div>
    </div>
  );
};

export default AdminLayout;
