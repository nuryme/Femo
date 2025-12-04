import Banner from "../compoents/Banner";
import { Link } from "react-router";
import { Rating } from '@smastrom/react-rating'
import Testimonial from "../compoents/Testimonial";
import Heading from "../compoents/shared/Heading";
import { Navigation } from 'swiper/modules';
import { Swiper, SwiperSlide } from 'swiper/react';

import 'swiper/css';
import 'swiper/css/navigation';



export default function Home() {
  return (
    <div>
      <Banner />

      <div className="pagePadding flex justify-between text-center py-12 border-b border-[#E5E5E5]">
        <div className="flex flex-col items-center">
          <div className="bg-secondaryColor w-[70px] h-[70px] rounded-full mb-8">
            <img src="https://demo.fieldthemes.com/fami/modules/ftchtmlblock/images/img1.png" alt="" />
          </div>
          <h5 className="sectionHeading mb-5">free shipping</h5>
          <p className="text-[15px] font-lora">Lorem ipsum dolor sit amet, consectetuer adipiscing elit, sed diam</p>
        </div>
        <div className="flex flex-col items-center">
          <div className="bg-secondaryColor w-[70px] h-[70px] rounded-full mb-8">
            <img src="https://demo.fieldthemes.com/fami/modules/ftchtmlblock/images/img1.png" alt="" />
          </div>
          <h5 className="sectionHeading mb-5">free shipping</h5>
          <p className="text-[15px] font-lora">Lorem ipsum dolor sit amet, consectetuer adipiscing elit, sed diam</p>
        </div>
        <div className="flex flex-col items-center">
          <div className="bg-secondaryColor w-[70px] h-[70px] rounded-full mb-8">
            <img src="https://demo.fieldthemes.com/fami/modules/ftchtmlblock/images/img1.png" alt="" />
          </div>
          <h5 className="sectionHeading mb-5">free shipping</h5>
          <p className="text-[15px] font-lora">Lorem ipsum dolor sit amet, consectetuer adipiscing elit, sed diam</p>
        </div>
        <div className="flex flex-col items-center">
          <div className="bg-secondaryColor w-[70px] h-[70px] rounded-full mb-8">
            <img src="https://demo.fieldthemes.com/fami/modules/ftchtmlblock/images/img1.png" alt="" />
          </div>
          <h5 className="sectionHeading mb-5">free shipping</h5>
          <p className="text-[15px] font-lora">Lorem ipsum dolor sit amet, consectetuer adipiscing elit, sed diam</p>
        </div>
      </div>

      <div className="pagePadding py-[100px] text-center">
        <div>
          <Heading sub_title="Cras ornare tristique elit." title="Featured Products"></Heading>
          <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 gap-8">
            <div className="flex flex-col justify-center gap-4 group">
              <div className="relative">
                <div className="absolute top-2.5 left-2.5 min-w-[50px] h-[26px] bg-secondaryColor rounded-md flex items-center justify-center">
                  <p className="text-white">New</p>
                </div>
                <img className="border border-secondaryColor/15" src="https://demo.fieldthemes.com/fami/51-home_default/nullam-malesuada.jpg" alt="" />
                <div className=" space-y-4 bottom-5 left-0 opacity-0 group-hover:opacity-100 group-hover:left-5 transition-all duration-500  absolute ">
                  <div className="w-10 h-10 bg-secondaryColor rounded-full flex items-center justify-center">
                    <Link to=""><i className="fa-solid fa-magnifying-glass text-white text-[14px]"></i></Link>
                  </div>
                  <div className="w-10 h-10 bg-secondaryColor rounded-full flex  items-center justify-center">
                    <Link to=""><i className="fa-regular fa-heart text-white text-[14px]"></i></Link>
                  </div>
                  <div className="w-10 h-10 bg-secondaryColor rounded-full flex items-center justify-center">
                    <Link to=""><i className="fa-solid fa-magnifying-glass text-white text-[14px]"></i></Link>
                  </div>
                  <div className="w-10 h-10 bg-secondaryColor rounded-full flex items-center justify-center">
                    <Link to=""><i className="fa-solid fa-magnifying-glass text-white text-[14px]"></i></Link>
                  </div>
                </div>

              </div>
              <div className="flex flex-col items-center gap-2">
                <Link to=""><p>Nullam malesuada</p></Link>
                <Rating
                  style={{ maxWidth: 80 }}
                  value={3}
                  readOnly
                />
                <h4 className="font-bold">$120.00</h4>
              </div>
            </div>
            <div className="flex flex-col justify-center gap-4 group">
              <div className="relative">
                <div className="absolute top-[10px] left-[10px] min-w-[50px] h-[26px] bg-secondaryColor rounded-md flex items-center justify-center">
                  <p className="text-white">New</p>
                </div>
                <img className="border border-secondaryColor/15" src="https://demo.fieldthemes.com/fami/51-home_default/nullam-malesuada.jpg" alt="" />
                <div className=" space-y-4 bottom-5 left-0 opacity-0 group-hover:opacity-100 group-hover:left-5 transition-all duration-500  absolute ">
                  <div className="w-10 h-10 bg-secondaryColor rounded-full flex items-center justify-center">
                    <Link to=""><i className="fa-solid fa-magnifying-glass text-white text-[14px]"></i></Link>
                  </div>
                  <div className="w-10 h-10 bg-secondaryColor rounded-full flex  items-center justify-center">
                    <Link to=""><i className="fa-regular fa-heart text-white text-[14px]"></i></Link>
                  </div>
                  <div className="w-10 h-10 bg-secondaryColor rounded-full flex items-center justify-center">
                    <Link to=""><i className="fa-solid fa-magnifying-glass text-white text-[14px]"></i></Link>
                  </div>
                  <div className="w-10 h-10 bg-secondaryColor rounded-full flex items-center justify-center">
                    <Link to=""><i className="fa-solid fa-magnifying-glass text-white text-[14px]"></i></Link>
                  </div>
                </div>

              </div>
              <div className="flex flex-col items-center gap-2">
                <Link to=""><p>Nullam malesuada</p></Link>
                <Rating
                  style={{ maxWidth: 80 }}
                  value={3}
                  readOnly
                />
                <h4 className="font-bold">$120.00</h4>
              </div>
            </div>
            <div className="flex flex-col justify-center gap-4 group">
              <div className="relative">
                <div className="absolute top-[10px] left-[10px] min-w-[50px] h-[26px] bg-secondaryColor rounded-md flex items-center justify-center">
                  <p className="text-white">New</p>
                </div>
                <img className="border border-secondaryColor/15" src="https://demo.fieldthemes.com/fami/51-home_default/nullam-malesuada.jpg" alt="" />
                <div className=" space-y-4 bottom-5 left-0 opacity-0 group-hover:opacity-100 group-hover:left-5 transition-all duration-500  absolute ">
                  <div className="w-10 h-10 bg-secondaryColor rounded-full flex items-center justify-center">
                    <Link to=""><i className="fa-solid fa-magnifying-glass text-white text-[14px]"></i></Link>
                  </div>
                  <div className="w-10 h-10 bg-secondaryColor rounded-full flex  items-center justify-center">
                    <Link to=""><i className="fa-regular fa-heart text-white text-[14px]"></i></Link>
                  </div>
                  <div className="w-10 h-10 bg-secondaryColor rounded-full flex items-center justify-center">
                    <Link to=""><i className="fa-solid fa-magnifying-glass text-white text-[14px]"></i></Link>
                  </div>
                  <div className="w-10 h-10 bg-secondaryColor rounded-full flex items-center justify-center">
                    <Link to=""><i className="fa-solid fa-magnifying-glass text-white text-[14px]"></i></Link>
                  </div>
                </div>

              </div>
              <div className="flex flex-col items-center gap-2">
                <Link to=""><p>Nullam malesuada</p></Link>
                <Rating
                  style={{ maxWidth: 80 }}
                  value={3}
                  readOnly
                />
                <h4 className="font-bold">$120.00</h4>
              </div>
            </div>
            <div className="flex flex-col justify-center gap-4 group">
              <div className="relative">
                <div className="absolute top-[10px] left-[10px] min-w-[50px] h-[26px] bg-secondaryColor rounded-md flex items-center justify-center">
                  <p className="text-white">New</p>
                </div>
                <img className="border border-secondaryColor/15" src="https://demo.fieldthemes.com/fami/51-home_default/nullam-malesuada.jpg" alt="" />
                <div className=" space-y-4 bottom-5 left-0 opacity-0 group-hover:opacity-100 group-hover:left-5 transition-all duration-500  absolute ">
                  <div className="w-10 h-10 bg-secondaryColor rounded-full flex items-center justify-center">
                    <Link to=""><i className="fa-solid fa-magnifying-glass text-white text-[14px]"></i></Link>
                  </div>
                  <div className="w-10 h-10 bg-secondaryColor rounded-full flex  items-center justify-center">
                    <Link to=""><i className="fa-regular fa-heart text-white text-[14px]"></i></Link>
                  </div>
                  <div className="w-10 h-10 bg-secondaryColor rounded-full flex items-center justify-center">
                    <Link to=""><i className="fa-solid fa-magnifying-glass text-white text-[14px]"></i></Link>
                  </div>
                  <div className="w-10 h-10 bg-secondaryColor rounded-full flex items-center justify-center">
                    <Link to=""><i className="fa-solid fa-magnifying-glass text-white text-[14px]"></i></Link>
                  </div>
                </div>

              </div>
              <div className="flex flex-col items-center gap-2">
                <Link to=""><p>Nullam malesuada</p></Link>
                <Rating
                  style={{ maxWidth: 80 }}
                  value={3}
                  readOnly
                />
                <h4 className="font-bold">$120.00</h4>
              </div>
            </div>
            <div className="flex flex-col justify-center gap-4 group">
              <div className="relative">
                <div className="absolute top-[10px] left-[10px] min-w-[50px] h-[26px] bg-secondaryColor rounded-md flex items-center justify-center">
                  <p className="text-white">New</p>
                </div>
                <img className="border border-secondaryColor/15" src="https://demo.fieldthemes.com/fami/51-home_default/nullam-malesuada.jpg" alt="" />
                <div className=" space-y-4 bottom-5 left-0 opacity-0 group-hover:opacity-100 group-hover:left-5 transition-all duration-500  absolute ">
                  <div className="w-10 h-10 bg-secondaryColor rounded-full flex items-center justify-center">
                    <Link to=""><i className="fa-solid fa-magnifying-glass text-white text-[14px]"></i></Link>
                  </div>
                  <div className="w-10 h-10 bg-secondaryColor rounded-full flex  items-center justify-center">
                    <Link to=""><i className="fa-regular fa-heart text-white text-[14px]"></i></Link>
                  </div>
                  <div className="w-10 h-10 bg-secondaryColor rounded-full flex items-center justify-center">
                    <Link to=""><i className="fa-solid fa-magnifying-glass text-white text-[14px]"></i></Link>
                  </div>
                  <div className="w-10 h-10 bg-secondaryColor rounded-full flex items-center justify-center">
                    <Link to=""><i className="fa-solid fa-magnifying-glass text-white text-[14px]"></i></Link>
                  </div>
                </div>

              </div>
              <div className="flex flex-col items-center gap-2">
                <Link to=""><p>Nullam malesuada</p></Link>
                <Rating
                  style={{ maxWidth: 80 }}
                  value={3}
                  readOnly
                />
                <h4 className="font-bold">$120.00</h4>
              </div>
            </div>
            <div className="flex flex-col justify-center gap-4 group">
              <div className="relative">
                <div className="absolute top-[10px] left-[10px] min-w-[50px] h-[26px] bg-secondaryColor rounded-md flex items-center justify-center">
                  <p className="text-white">New</p>
                </div>
                <img className="border border-secondaryColor/15" src="https://demo.fieldthemes.com/fami/51-home_default/nullam-malesuada.jpg" alt="" />
                <div className=" space-y-4 bottom-5 left-0 opacity-0 group-hover:opacity-100 group-hover:left-5 transition-all duration-500  absolute ">
                  <div className="w-10 h-10 bg-secondaryColor rounded-full flex items-center justify-center">
                    <Link to=""><i className="fa-solid fa-magnifying-glass text-white text-[14px]"></i></Link>
                  </div>
                  <div className="w-10 h-10 bg-secondaryColor rounded-full flex  items-center justify-center">
                    <Link to=""><i className="fa-regular fa-heart text-white text-[14px]"></i></Link>
                  </div>
                  <div className="w-10 h-10 bg-secondaryColor rounded-full flex items-center justify-center">
                    <Link to=""><i className="fa-solid fa-magnifying-glass text-white text-[14px]"></i></Link>
                  </div>
                  <div className="w-10 h-10 bg-secondaryColor rounded-full flex items-center justify-center">
                    <Link to=""><i className="fa-solid fa-magnifying-glass text-white text-[14px]"></i></Link>
                  </div>
                </div>

              </div>
              <div className="flex flex-col items-center gap-2">
                <Link to=""><p>Nullam malesuada</p></Link>
                <Rating
                  style={{ maxWidth: 80 }}
                  value={3}
                  readOnly
                />
                <h4 className="font-bold">$120.00</h4>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="bg-[url('https://demo.fieldthemes.com/fami/themes/fami_theme1/assets/field-css/bg_testimo.jpg')] text-center py-24 bg-cover bg-center">
        <i className="fa-solid fa-quote-left text-primaryColor text-4xl "></i>
        <Testimonial />
      </div>

      <div className="pagePadding grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3  py-[100px] ">
        <div className="w-full arrival_img relative"><img src="https://demo.fieldthemes.com/fami/modules/ftchtmlblock/images/img5.jpg" alt="" />
        </div>
        <div className="flex flex-col gap-6 -mt-2">
          <h3 className="sectionHeading">best sellers</h3>
          <hr className="w-[50px] -mt-2 h-0.5 bg-primaryColor border-none" />
          <div className="flex gap-4 items-center w-full group">
            <div className="border w-fit border-secondaryColor/10 relative">
              <img src="https://demo.fieldthemes.com/fami/49-small_default/cras-ornare-tristique-elit.jpg" alt="" />
              <img className="absolute top-0 left-0 hidden group-hover:block group-hover:rotate-0 transition-all duration-600 ease-in-out -rotate-90" src="https://demo.fieldthemes.com/fami/50-small_default/cras-ornare-tristique-elit.jpg" alt="" />
            </div>
            <div className="flex flex-col gap-2">
              <p>Nullam malesuada</p>
              <Rating
                style={{ maxWidth: 80 }}
                value={3}
                readOnly
              />
              <h4 className="font-bold">$120.00</h4>
            </div>
          </div>
          <div className="flex gap-4 items-center w-full group">
            <div className="border w-fit border-secondaryColor/10 relative group transition-all duration-600 ease-in-out">
              <img src="https://demo.fieldthemes.com/fami/49-small_default/cras-ornare-tristique-elit.jpg" alt="" />
              <img className="absolute top-0 left-0 hidden group-hover:block" src="https://demo.fieldthemes.com/fami/50-small_default/cras-ornare-tristique-elit.jpg" alt="" />
            </div>
            <div className="flex flex-col gap-2">
              <p>Nullam malesuada</p>
              <Rating
                style={{ maxWidth: 80 }}
                value={3}
                readOnly
              />
              <h4 className="font-bold">$120.00</h4>
            </div>
          </div>
          <div className="flex gap-4 items-center w-full group">
            <div className="border w-fit border-secondaryColor/10 relative group transition-all duration-600 ease-in-out">
              <img src="https://demo.fieldthemes.com/fami/49-small_default/cras-ornare-tristique-elit.jpg" alt="" />
              <img className="absolute top-0 left-0 hidden group-hover:block" src="https://demo.fieldthemes.com/fami/50-small_default/cras-ornare-tristique-elit.jpg" alt="" />
            </div>
            <div className="flex flex-col gap-2">
              <p>Nullam malesuada</p>
              <Rating
                style={{ maxWidth: 80 }}
                value={3}
                readOnly
              />
              <h4 className="font-bold">$120.00</h4>
            </div>
          </div>
        </div>
        <div className="flex flex-col gap-6 -mt-2">
          <h3 className="sectionHeading">top rates</h3>
          <hr className="w-[50px] -mt-2 h-0.5 bg-primaryColor border-none" />
          <div className="flex gap-4 items-center w-full group">
            <div className="border w-fit border-secondaryColor/10 relative group transition-all duration-600 ease-in-out">
              <img src="https://demo.fieldthemes.com/fami/49-small_default/cras-ornare-tristique-elit.jpg" alt="" />
              <img className="absolute top-0 left-0 hidden group-hover:block" src="https://demo.fieldthemes.com/fami/50-small_default/cras-ornare-tristique-elit.jpg" alt="" />
            </div>
            <div className="flex flex-col gap-2">
              <p>Nullam malesuada</p>
              <Rating
                style={{ maxWidth: 80 }}
                value={3}
                readOnly
              />
              <h4 className="font-bold">$120.00</h4>
            </div>
          </div>
          <div className="flex gap-4 items-center w-full group">
            <div className="border w-fit border-secondaryColor/10 relative group transition-all duration-600 ease-in-out">
              <img src="https://demo.fieldthemes.com/fami/49-small_default/cras-ornare-tristique-elit.jpg" alt="" />
              <img className="absolute top-0 left-0 hidden group-hover:block" src="https://demo.fieldthemes.com/fami/50-small_default/cras-ornare-tristique-elit.jpg" alt="" />
            </div>
            <div className="flex flex-col gap-2">
              <p>Nullam malesuada</p>
              <Rating
                style={{ maxWidth: 80 }}
                value={3}
                readOnly
              />
              <h4 className="font-bold">$120.00</h4>
            </div>
          </div>
          <div className="flex gap-4 items-center w-full group">
            <div className="border w-fit border-secondaryColor/10 relative group transition-all duration-600 ease-in-out">
              <img src="https://demo.fieldthemes.com/fami/49-small_default/cras-ornare-tristique-elit.jpg" alt="" />
              <img className="absolute top-0 left-0 hidden group-hover:block" src="https://demo.fieldthemes.com/fami/50-small_default/cras-ornare-tristique-elit.jpg" alt="" />
            </div>
            <div className="flex flex-col gap-2">
              <p>Nullam malesuada</p>
              <Rating
                style={{ maxWidth: 80 }}
                value={3}
                readOnly
              />
              <h4 className="font-bold">$120.00</h4>
            </div>
          </div>
        </div>
      </div>

      <div className="pagePadding flex justify-between">
        <div className="relative group">
          <img className=" transition-all duration-600 ease-in-out" src="https://demo.fieldthemes.com/fami/modules/ftchtmlblock/images/img6.png" alt="" />
          <div className="absolute top-[90px] left-[30px]">
            <h3 className="sectionHeading">new collection</h3>
            <h5 className="sectionHeading text-[#666]">from 20$</h5>
          </div>
        </div>
        <div className="relative">
          <img src="https://demo.fieldthemes.com/fami/modules/ftchtmlblock/images/img7.png" alt="" />
          <div className="absolute top-[90px] left-[30px]">
            <h3 className="sectionHeading">new collection</h3>
            <h5 className="sectionHeading text-[#666]">from 20$</h5>
          </div>
        </div>
      </div>

      <div className="pagePadding text-center py-[80px] recent">
        <Heading sub_title="Cras ornare tristique elit." title="Latest from the blog" />

        <Swiper
          breakpoints={{
            769: {
              slidesPerView: 2,
              slidesPerGroup: 2,
            },
          }}
          spaceBetween={30}
          navigation={{
            clickable: true,
          }}
          modules={[Navigation]}
          className="mySwiper"
        >
          <SwiperSlide>
            <img src="https://demo.fieldthemes.com/fami/modules/smartblog/images/4-home-default.jpg" alt="" />

            <div className="space-y-4 mt-8">
              <h6 className="text-base font-lora sectionHeading">Lorem ipsum dolor sit amet, consectetuer adipiscing elit.</h6>
              <p>February 17, 2025</p>
              <hr className="w-[50px] h-0.5 bg-primaryColor border-none" />
              <p className="font-lora">
                Lorem ipsum dolor sit amet, consectetuer adipiscing elit. Donec odio. Quisque volutpat mattis eros. Nullam malesuada erat ut turpis. Suspendisse urna nibh, viverra non, semper suscipit, posuere a, pede.
              </p>
              <Link><button className="primaryBtn mt-4">read more</button></Link>
            </div>
          </SwiperSlide>
          <SwiperSlide>
            <img src="https://demo.fieldthemes.com/fami/modules/smartblog/images/4-home-default.jpg" alt="" />

            <div className="space-y-4 mt-8">
              <h6 className="text-base font-lora sectionHeading">Lorem ipsum dolor sit amet, consectetuer adipiscing elit.</h6>
              <p>February 17, 2025</p>
              <hr className="w-[50px] h-0.5 bg-primaryColor border-none" />
              <p className="font-lora">
                Lorem ipsum dolor sit amet, consectetuer adipiscing elit. Donec odio. Quisque volutpat mattis eros. Nullam malesuada erat ut turpis. Suspendisse urna nibh, viverra non, semper suscipit, posuere a, pede.
              </p>
              <Link><button className="primaryBtn mt-4">read more</button></Link>
            </div>
          </SwiperSlide>
          <SwiperSlide>
            <img src="https://demo.fieldthemes.com/fami/modules/smartblog/images/4-home-default.jpg" alt="" />

            <div className="space-y-4 mt-8">
              <h6 className="text-base font-lora sectionHeading">Lorem ipsum dolor sit amet, consectetuer adipiscing elit.</h6>
              <p>February 17, 2025</p>
              <hr className="w-[50px] h-0.5 bg-primaryColor border-none" />
              <p className="font-lora">
                Lorem ipsum dolor sit amet, consectetuer adipiscing elit. Donec odio. Quisque volutpat mattis eros. Nullam malesuada erat ut turpis. Suspendisse urna nibh, viverra non, semper suscipit, posuere a, pede.
              </p>
              <Link><button className="primaryBtn mt-4">read more</button></Link>
            </div>
          </SwiperSlide>
          <SwiperSlide>
            <img src="https://demo.fieldthemes.com/fami/modules/smartblog/images/4-home-default.jpg" alt="" />

            <div className="space-y-4 mt-8">
              <h6 className="text-base font-lora sectionHeading">Lorem ipsum dolor sit amet, consectetuer adipiscing elit.</h6>
              <p>February 17, 2025</p>
              <hr className="w-[50px] h-0.5 bg-primaryColor border-none" />
              <p className="font-lora">
                Lorem ipsum dolor sit amet, consectetuer adipiscing elit. Donec odio. Quisque volutpat mattis eros. Nullam malesuada erat ut turpis. Suspendisse urna nibh, viverra non, semper suscipit, posuere a, pede.
              </p>
              <Link><button className="primaryBtn mt-4">read more</button></Link>
            </div>
          </SwiperSlide>
        </Swiper>
      </div>

      <div className="pagePadding border-y border-secondaryColor/10">
        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 py-16">
          <img src="https://demo.fieldthemes.com/fami/img/m/3-stores_default.jpg" alt="" />
          <img src="https://demo.fieldthemes.com/fami/img/m/3-stores_default.jpg" alt="" />
          <img src="https://demo.fieldthemes.com/fami/img/m/3-stores_default.jpg" alt="" />
          <img src="https://demo.fieldthemes.com/fami/img/m/3-stores_default.jpg" alt="" />
          <img src="https://demo.fieldthemes.com/fami/img/m/3-stores_default.jpg" alt="" />
          <img src="https://demo.fieldthemes.com/fami/img/m/3-stores_default.jpg" alt="" />
        </div>
      </div>

    </div>
  )
}
