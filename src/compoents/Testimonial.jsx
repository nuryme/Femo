import 'swiper/css';
import 'swiper/css/effect-fade';
import 'swiper/css/effect-coverflow';
import 'swiper/css/navigation';
import { Swiper, SwiperSlide } from "swiper/react";
import { EffectFade, Navigation, EffectCoverflow, Pagination, Controller } from 'swiper/modules';
import { useRef } from 'react';

export default function Testimonial() {
  const textSwiperRef = useRef(null);
  const imgSwiperRef = useRef(null);
  return (
    <div className="flex flex-col items-center justify-center text-center">
      <Swiper
        navigation={{
          nextEl: ".custom-next",
          prevEl: ".custom-prev",
        }}
        onSwiper={swiper => textSwiperRef.current = swiper}
        spaceBetween={30}
        effect={'fade'}
        loop={true}
        fadeEffect={{ crossFade: true }}
        modules={[EffectFade, Controller, Navigation]}
        className="mySwiper swiper_text w-full max-w-[800px]"
        controller={{ control: imgSwiperRef.current }}
      >
        <SwiperSlide className="swiper-slide_text">
          <div className='text-center flex justify-center'>
            <div className="max-w-[700px] w-full mx-auto text-white">
              <p className='mt-12 mb-8'>Lorem ipsum dolor sit amet, consectetuer adipiscing elit. Donec odio. Quisque volutpat mattis eros. Nullam malesuada erat ut turpis. Suspendisse urna nibh, viverra non, semper suscipit, posuere a, pede. Lorem ipsum dolor sit amet, consectetuer adipiscing elit.</p>
              <h5 className='text-primaryColor uppercase'>John Doe</h5>
              <p>CEO, Company</p>
            </div>
          </div>
        </SwiperSlide>
        <SwiperSlide className="swiper-slide_text">
          <div className='text-center flex justify-center'>
            <div className="max-w-[700px] w-full mx-auto text-white">
              <p className='mt-12 mb-8'>Had a massage at deep by the training student ,very professional ,very relaxing and felt very comfortable throughout the treatment ,the salon is always immaculately clean ,friendly and I would recommend this salon 100%</p>
              <h5 className='text-primaryColor uppercase'>cornelus william</h5>
              <p>CEO, Company</p>
            </div>
          </div>
        </SwiperSlide>
        <SwiperSlide className="swiper-slide_text">
          <div className='text-center flex justify-center'>
            <div className="max-w-[700px] w-full mx-auto text-white">
              <p className='mt-12 mb-8'>Lorem ipsum dolor sit amet, consectetuer adipiscing elit. Donec odio. Quisque volutpat mattis eros. Nullam malesuada erat ut turpis. Suspendisse urna nibh, viverra non, semper suscipit, posuere a, pede. Lorem ipsum dolor sit amet, consectetuer adipiscing elit.</p>
              <h5 className='text-primaryColor uppercase'>jessica william</h5>
              <p>CEO, Company</p>
            </div>
          </div>
        </SwiperSlide>
        <SwiperSlide className="swiper-slide_text">
          <div className='text-center flex justify-center'>
            <div className="max-w-[700px] w-full mx-auto text-white">
              <p className='mt-12 mb-8'>Had a massage at deep by the training student ,very professional ,very relaxing and felt very comfortable throughout the treatment ,the salon is always immaculately clean ,friendly and I would recommend this salon 100%</p>
              <h5 className='text-primaryColor uppercase'>cornelus william</h5>
              <p>CEO, Company</p>
            </div>
          </div>
        </SwiperSlide>
        <SwiperSlide className="swiper-slide_text">
          <div className='text-center flex justify-center'>
            <div className="max-w-[700px] w-full mx-auto text-white">
              <p className='mt-12 mb-8'>Had a massage at deep by the training student ,very professional ,very relaxing and felt very comfortable throughout the treatment ,the salon is always immaculately clean ,friendly and I would recommend this salon 100%</p>
              <h5 className='text-primaryColor uppercase'>cornelus william</h5>
              <p>CEO, Company</p>
            </div>
          </div>
        </SwiperSlide>
        <SwiperSlide className="swiper-slide_text">
          <div className='text-center flex justify-center'>
            <div className="max-w-[700px] w-full mx-auto text-white">
              <p className='mt-12 mb-8'>Had a massage at deep by the training student ,very professional ,very relaxing and felt very comfortable throughout the treatment ,the salon is always immaculately clean ,friendly and I would recommend this salon 100%</p>
              <h5 className='text-primaryColor uppercase'>cornelus william</h5>
              <p>CEO, Company</p>
            </div>
          </div>
        </SwiperSlide>
      </Swiper>

      <div className="testimonial_nav flex justify-between w-full max-w-[700px] mx-auto">
        <button className="custom-prev text-white text-4xl">‹</button>
        <button className="custom-next text-white text-4xl">›</button>
      </div>


      <Swiper
        navigation={{
          nextEl: ".custom-next",
          prevEl: ".custom-prev",
        }}
        onSwiper={swiper => imgSwiperRef.current = swiper}
        grabCursor={true}
        centeredSlides={true}
        slidesPerView={3}
        pagination={true}
        loop={true}
        controller={{ control: textSwiperRef.current }}
        modules={[Controller, Navigation]}
        className="mySwiper swiper_img max-w-[400px] mx-auto flex justify-center"
        style={{ padding: "50px 0" }}
      >
        <SwiperSlide className="swiper-slide_img">
          <img src="https://swiperjs.com/demos/images/nature-1.jpg" />
        </SwiperSlide>
        <SwiperSlide className="swiper-slide_img">
          <img src="https://swiperjs.com/demos/images/nature-2.jpg" />
        </SwiperSlide>
        <SwiperSlide className="swiper-slide_img">
          <img src="https://swiperjs.com/demos/images/nature-3.jpg" />
        </SwiperSlide>
        <SwiperSlide className="swiper-slide_img">
          <img src="https://swiperjs.com/demos/images/nature-4.jpg" />
        </SwiperSlide>
        <SwiperSlide className="swiper-slide_img">
          <img src="https://swiperjs.com/demos/images/nature-4.jpg" />
        </SwiperSlide>
        <SwiperSlide className="swiper-slide_img">
          <img src="https://swiperjs.com/demos/images/nature-4.jpg" />
        </SwiperSlide>
      </Swiper>

    </div>
  )
}
