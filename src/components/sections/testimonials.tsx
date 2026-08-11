import { testimonilasData } from "@utils/fackData/testimonilasData"
import { Swiper, SwiperSlide } from "swiper/react"
import 'swiper/css';
import SectionTitle from "@components/ui/sectionTitle"

import { Autoplay, Navigation } from "swiper/modules";
import SlideUp from "@utils/animations/slideUp";

const Testimonials = () => {
    return (
        <section className="testimonials-area" id="VoicesofTrust">
            <div className="container">
                 <div className="row">
                                    <div className="col-xl-12 col-lg-12">
                                        <SectionTitle>
                                            {/* <SectionTitle.Name>Services</SectionTitle.Name> */}
                                            <SectionTitle.Title> Voices of <span>Trust</span></SectionTitle.Title>
                                        </SectionTitle>
                                    </div>
                                </div>
                <div className="row">
                    <SlideUp className="col-lg-12">
                        <Swiper
                            navigation={{
                                nextEl: ".testimonial-next",
                                prevEl: ".testimonial-prev"
                            }}
                            loop
                            autoplay={{
                                delay:1500,
                            }}
                            speed={1000}
                            breakpoints={{
                                768:{
                                    slidesPerView:2
                                }
                            }}
                            spaceBetween={30}
                            modules={[Navigation, Autoplay]}
                        >
                            {
                                testimonilasData.map(({ id, name, review }) => {
                                    return (
                                        <SwiperSlide key={id}>
                                            <div className="testimonials-wrap">
                                                <div className="testimonial-item">
                                                    <div className="text">{review}</div>
                                                    {/* <div className="author">
                                                        <img src={img} alt="Author" />
                                                    </div> */}
                                                    <div className="testi-des">
                                                        <h5>{name}</h5>
                                                        <h4>⭐⭐⭐⭐⭐</h4>
                                                        {/* <span>{position}</span> */}
                                                    </div>
                                                </div>
                                            </div>
                                        </SwiperSlide>
                                    )
                                })
                            }
                        </Swiper>
                        <div className="slider-arrows wow fadeInUp delay-0-6s text-center pt-40">
                            <button className="testimonial-prev testimonial-arrow"><i className="ri-arrow-left-s-line" /></button>
                            <button className="testimonial-next testimonial-arrow"><i className="ri-arrow-right-s-line" /></button>
                        </div>
                    </SlideUp>
                </div>
            </div>
        </section>

    )
}

export default Testimonials