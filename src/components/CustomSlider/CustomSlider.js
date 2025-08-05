import React from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";
import { Navigation, Autoplay } from "swiper/modules";
import images from "../../assets/images/images";
import Image from "../Image/Image";
import "./CustomSlider.scss";
import { FaCaretLeft } from "react-icons/fa6";
import { FaCaretRight } from "react-icons/fa";
import useResponsive from "../../hooks/useResponsive";

const CustomSlider = ({ dataImg }) => {
  const isDesktop = useResponsive("up", "md");

  return (
    <div className="wrapper">
      <Swiper
        modules={[Navigation,Autoplay]}
        slidesPerView={isDesktop ? 5 : 2}
        loop
        autoplay={{
          delay: 1500, 
          disableOnInteraction: false, 
        }}
        navigation={{
          nextEl: ".swiper-button-next",
          prevEl: ".swiper-button-prev",
        }}
      >
        <SwiperSlide className="swiper-slide">
          <Image
            src={images.sliderAboutUs3}
            alt="image slider"
            className="slider-image"
          />
        </SwiperSlide>
        <SwiperSlide className="swiper-slide">
          <Image
            src={images.sliderAboutUs1}
            alt="image slider"
            className="slider-image"
          />
        </SwiperSlide>
        <SwiperSlide className="swiper-slide">
          <Image
            src={images.sliderAboutUs6}
            alt="image slider"
            className="slider-image"
          />
        </SwiperSlide>
        <SwiperSlide className="swiper-slide">
          <Image
            src={images.sliderAboutUs4}
            alt="image slider"
            className="slider-image"
          />
        </SwiperSlide>
        <SwiperSlide className="swiper-slide">
          <Image
            src={images.sliderAboutUs7}
            alt="image slider"
            className="slider-image"
            />
        </SwiperSlide>
        <SwiperSlide className="swiper-slide">
          <Image
            src={images.sliderAboutUs5}
            alt="image slider"
            className="slider-image"
          />
        </SwiperSlide>
        <SwiperSlide className="swiper-slide">
          <Image
            src={images.sliderAboutUs9}
            alt="image slider"
            className="slider-image"
          />
        </SwiperSlide>
        <SwiperSlide className="swiper-slide">
          <Image
            src={images.sliderAboutUs8}
            alt="image slider"
            className="slider-image"
          />
        </SwiperSlide>
        <SwiperSlide className="swiper-slide">
          <Image
            src={images.sliderAboutUs2}
            alt="image slider"
            className="slider-image"
          />
        </SwiperSlide>
      </Swiper>

      <FaCaretLeft className="swiper-button-prev" />
      <FaCaretRight className="swiper-button-next" />
    </div>
  );
};

export default CustomSlider;
