// File: src/pages/frontend/home/index.jsx

import React from "react";
import './Home.css';

// Import các section của trang chủ
import HomeSlider from './Slider'; // << SỬA LẠI: Import file slider đã sửa
import ProductNew from './ProductNew.jsx'; 
import ProductSale from './ProductSale.jsx'; 
import CategoryList from './CategoryList';
import PostNew from './PostNew';

const HomePage = () => {
  return (
    <>
      <HomeSlider /> {/* << SỬ DỤNG COMPONENT ĐÃ IMPORT */}
      <ProductNew />
      <ProductSale />
      <CategoryList />
      <PostNew />
    </>
  )
};

export default HomePage;