// File: src/pages/frontend/home/Slider.jsx
import React, { useEffect, useState } from "react";
import Slider from "react-slick";
import BannerServices from "../../../services/BannerServices";
import { IMG_URL } from "../../../services/config";

const HomeSlider = () => {
    const [banners, setBanners] = useState([]);

    useEffect(() => {
        const fetchBanners = async () => {
            try {
                const data = await BannerServices.list();
                if (Array.isArray(data)) {
                    setBanners(data.filter(b => b.position === 'slider'));
                } else {
                    setBanners([]);
                }
            } catch (error) {
                console.error("Lỗi khi lấy banner:", error);
                setBanners([]);
            }
        };
        fetchBanners();
    }, []);

    const settings = {
        dots: true,
        infinite: true,
        speed: 800,
        slidesToShow: 1,
        slidesToScroll: 1,
        autoplay: true,
        autoplaySpeed: 4000,
        arrows: false,
        appendDots: dots => (
            <div style={{ bottom: "20px" }}>
                <ul className="m-0"> {dots} </ul>
            </div>
        ),
        customPaging: i => (
            <div className="w-2.5 h-2.5 bg-white/50 rounded-full hover:bg-white transition-all duration-300"></div>
        )
    };

    if (banners.length === 0) return null;

    return (
        <div className="w-full bg-slate-50 py-6">
            <div className="container mx-auto px-4 lg:px-8">
                <div className="rounded-2xl overflow-hidden shadow-2xl shadow-indigo-600/10 relative group">
                    <Slider {...settings}>
                        {banners.map((banner) => (
                            <div key={banner.id} className="relative outline-none">
                                <a href={banner.link || '#'} target="_blank" rel="noopener noreferrer" className="block outline-none">
                                    <img
                                        src={banner.image?.startsWith('http') ? banner.image : `${IMG_URL}banner/${banner.image}`}
                                        alt={banner.name}
                                        className="w-full h-[200px] md:h-[300px] lg:h-[400px] object-cover object-center"
                                    />
                                    {/* Lớp phủ gradient nhẹ để hình ảnh có chiều sâu */}
                                    <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent"></div>
                                </a>
                            </div>
                        ))}
                    </Slider>

                    {/* Hiệu ứng Shine nhẹ trên ảnh khi đưa chuột vào */}
                    <div className="absolute inset-0 bg-white/0 group-hover:bg-white/5 transition-colors duration-500 pointer-events-none"></div>
                </div>
            </div>
        </div>
    );
};

export default HomeSlider;