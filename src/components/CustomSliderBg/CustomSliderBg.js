import React from "react";
import { Swiper, SwiperSlide } from "swiper/react";

import "swiper/css";
import "swiper/css/pagination";
import "swiper/css/navigation";

import "./CustomSliderBg.scss";

import { Pagination, Autoplay, Navigation } from "swiper/modules";
import images from "../../assets/images/images";
import Image from "../Image/Image";

const CustomSliderBg = () => {
  return (
    <>
      <Swiper
        pagination={true}
        navigation={{
          nextEl: '.swiper-button-next',
          prevEl: '.swiper-button-prev',
        }}
        modules={[Pagination, Navigation, Autoplay]}
        autoplay={{
          delay: 3000, 
          disableOnInteraction: false, 
        }}
        className="mySwiper"
      >
        <SwiperSlide className="swiper-slide">
          <Image alt="Slider" src={images.slider} />
        </SwiperSlide>
        <SwiperSlide>
          <Image alt="Slider" src={images.slider1} />
        </SwiperSlide>
        <SwiperSlide>
          <Image alt="Slider" src={images.slider2} />
        </SwiperSlide>
        <SwiperSlide>
          <Image alt="Slider" src={images.slider3} />
        </SwiperSlide>
        <SwiperSlide>
          <Image alt="Slider" src={images.slider4} />
        </SwiperSlide>
      </Swiper>
    </>
  );
};

export default CustomSliderBg;
