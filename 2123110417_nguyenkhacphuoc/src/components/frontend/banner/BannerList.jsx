import Slider from "react-slick";
import { useEffect, useState } from "react";
import BannerServices from "../../../services/BannerServices";
import { IMG_URL } from "../../../services/config";

const BannerList = () => {
    const [banners, setBanners] = useState([]);

    useEffect(() => {
        (async () => {
            try {
                const data = await BannerServices.list();
                setBanners(data);
            } catch (error) {
                console.error("Lỗi khi lấy banner:", error);
            }
        })();
    }, []);

    const settings = {
        dots: true, 
        infinite: true,
        speed: 500,
        slidesToShow: 1,
        slidesToScroll: 1,
        autoplay: true,
        autoplaySpeed: 2000, 
        arrows: false, 
    };

    return (
        <div className="max-w-[1200px] mx-auto">
            <Slider {...settings}>
                {banners.map((banner, index) => (
                    <div key={index}>
                        <a href={banner.link} target="_blank" rel="noopener noreferrer">
                            <img
                                src={`${IMG_URL}${banner.image}`}
                                alt={banner.name}
                                style={{
                                    width: "100%",
                                    height: "auto",
                                    maxHeight: "400px",
                                    objectFit: "cover",
                                    borderRadius: "8px"
                                }}
                            />

                        </a>
                    </div>
                ))}
            </Slider>
        </div>
    );
};

export default BannerList;
