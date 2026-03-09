// src/App.jsx

import React from 'react';
import { Routes, Route } from 'react-router-dom';

// === LAYOUTS ===
import SiteLayout from './layouts/site';
import AdminLayout from './layouts/admin';

// === FRONTEND PAGES ===
import HomePage from './pages/frontend/home';
import ProductListPage from './pages/frontend/product';
import ProductDetailPage from './pages/frontend/product/detail';
import IntroducePage from './pages/frontend/introduce';
import PostPage from './pages/frontend/post';
import PostDetailPage from './pages/frontend/post/detail';
import ContactPage from './pages/frontend/contact';

// User & Cart Pages
import CartPage from './pages/frontend/cart';
import CheckoutPage from './pages/frontend/cart/checkout';
import LoginPage from './pages/frontend/user/login';
import RegisterPage from './pages/frontend/user/register';
import ProfilePage from './pages/frontend/user/profile';
import ForgotPasswordPage from './pages/frontend/user/forgot-password';

// === ADMIN PAGES ===
// === ADMIN PAGES ===
// Protection
import AdminRoute from './components/AdminRoute';

// Dashboard
import Dashboard from './pages/backend/dashboard';

// Banner
import BannerList from './pages/backend/banner/List';
import BannerAdd from './pages/backend/banner/Add';
import BannerEdit from './pages/backend/banner/Edit';

// Brand
import BrandList from './pages/backend/brand/List';
import BrandAdd from './pages/backend/brand/Add';
import BrandEdit from './pages/backend/brand/Edit';

// Category
import CategoryList from './pages/backend/category/List';
import CategoryAdd from './pages/backend/category/Add';
import CategoryEdit from './pages/backend/category/Edit';

// Product
import ProductList from './pages/backend/product/List';
import ProductAdd from './pages/backend/product/Add';
import ProductEdit from './pages/backend/product/Edit';
import ProductShow from './pages/backend/product/Show';

// Order
import OrderList from './pages/backend/order/List';
import OrderAdd from './pages/backend/order/Add';
import OrderEdit from './pages/backend/order/Edit';
import OrderShow from './pages/backend/order/Show';

// User
import UserList from './pages/backend/user/List';
import UserAdd from './pages/backend/user/Add';
import UserEdit from './pages/backend/user/Edit';
import UserShow from './pages/backend/user/Show';

// Post
import PostList from './pages/backend/post/List';
import PostAdd from './pages/backend/post/Add';
import PostEdit from './pages/backend/post/Edit';
import PostShow from './pages/backend/post/Show';

// Topic
import TopicList from './pages/backend/topic/List';
import TopicAdd from './pages/backend/topic/Add';
import TopicEdit from './pages/backend/topic/Edit';
import TopicShow from './pages/backend/topic/Show';

// Menu
import MenuList from './pages/backend/menu/List';
import MenuAdd from './pages/backend/menu/Add';
import MenuEdit from './pages/backend/menu/Edit';
import MenuShow from './pages/backend/menu/Show';

// Contact
import ContactList from './pages/backend/contact/List';
import ContactShow from './pages/backend/contact/Show';
import ContactAdd from './pages/backend/contact/Add';
import ContactEdit from './pages/backend/contact/Edit';


function App() {
  return (
    <Routes>
      <Route path="/" element={<SiteLayout />}>
        <Route index element={<HomePage />} />
        <Route path="/san-pham" element={<ProductListPage />} />
        <Route path="/danh-muc/:slug" element={<ProductListPage />} />
        <Route path="/san-pham/:slug" element={<ProductDetailPage />} />
        <Route path="/gioi-thieu" element={<IntroducePage />} />
        <Route path="/tin-tuc" element={<PostPage />} />
        <Route path="/tin-tuc/:slug" element={<PostDetailPage />} />
        <Route path="/lien-he" element={<ContactPage />} />

        {/* User & Cart Routes */}
        <Route path="/gio-hang" element={<CartPage />} />
        <Route path="/thanh-toan" element={<CheckoutPage />} />
        <Route path="/dang-nhap" element={<LoginPage />} />
        <Route path="/dang-ky" element={<RegisterPage />} />
        <Route path="/quen-mat-khau" element={<ForgotPasswordPage />} />
        <Route path="/thong-tin" element={<ProfilePage />} />
      </Route>

      {/* === TUYẾN ĐƯỜNG CHO TRANG QUẢN TRỊ (ADMIN) ĐƯỢC BẢO VỆ BỞI ADMINROUTE === */}
      <Route path="/admin" element={<AdminRoute />}>
        <Route element={<AdminLayout />}>
          <Route index element={<Dashboard />} />

          {/* --- Quản lý Banner --- */}
          <Route path="banner" element={<BannerList />} />
          <Route path="banner/add" element={<BannerAdd />} />
          <Route path="banner/edit/:id" element={<BannerEdit />} />

          {/* --- Quản lý Brand --- */}
          <Route path="brand" element={<BrandList />} />
          <Route path="brand/add" element={<BrandAdd />} />
          <Route path="brand/edit/:id" element={<BrandEdit />} />

          {/* --- Quản lý Category --- */}
          <Route path="category" element={<CategoryList />} />
          <Route path="category/add" element={<CategoryAdd />} />
          <Route path="category/edit/:id" element={<CategoryEdit />} />

          {/* --- Quản lý Product --- */}
          <Route path="product" element={<ProductList />} />
          <Route path="product/add" element={<ProductAdd />} />
          <Route path="product/edit/:id" element={<ProductEdit />} />
          <Route path="product/show/:id" element={<ProductShow />} />

          {/* --- Quản lý Order --- */}
          <Route path="order" element={<OrderList />} />
          <Route path="order/add" element={<OrderAdd />} />
          <Route path="order/edit/:id" element={<OrderEdit />} />
          <Route path="order/show/:id" element={<OrderShow />} />

          {/* --- Quản lý User --- */}
          <Route path="user" element={<UserList />} />
          <Route path="user/add" element={<UserAdd />} />
          <Route path="user/edit/:id" element={<UserEdit />} />
          <Route path="user/show/:id" element={<UserShow />} />

          {/* --- Quản lý Post --- */}
          <Route path="post" element={<PostList />} />
          <Route path="post/add" element={<PostAdd />} />
          <Route path="post/edit/:id" element={<PostEdit />} />
          <Route path="post/show/:id" element={<PostShow />} />

          {/* --- Quản lý Topic --- */}
          <Route path="topic" element={<TopicList />} />
          <Route path="topic/add" element={<TopicAdd />} />
          <Route path="topic/edit/:id" element={<TopicEdit />} />
          <Route path="topic/show/:id" element={<TopicShow />} />

          {/* --- Quản lý Menu --- */}
          <Route path="menu" element={<MenuList />} />
          <Route path="menu/add" element={<MenuAdd />} />
          <Route path="menu/edit/:id" element={<MenuEdit />} />
          <Route path="menu/show/:id" element={<MenuShow />} />

          {/* --- Quản lý Contact --- */}
          <Route path="contact" element={<ContactList />} />
          <Route path="contact/add" element={<ContactAdd />} />
          <Route path="contact/show/:id" element={<ContactShow />} />
          <Route path="contact/edit/:id" element={<ContactEdit />} />


        </Route>
      </Route>
    </Routes>
  );
}

export default App;