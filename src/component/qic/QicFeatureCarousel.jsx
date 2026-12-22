import React, { useRef, useState } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay } from "swiper/modules";
import { useLocale } from "../../i18n/LocaleContext";
import "swiper/css";

const ChevronUp = () => (
  <svg
    width="16"
    height="16"
    viewBox="0 0 24 24"
    fill="none"
    stroke="#2E2C3A"
    strokeWidth="2"
  >
    <path d="M18 15l-6-6-6 6" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

const ChevronDown = () => (
  <svg
    width="16"
    height="16"
    viewBox="0 0 24 24"
    fill="none"
    stroke="#2E2C3A"
    strokeWidth="2"
  >
    <path d="M6 9l6 6 6-6" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

const QicFeatureCarousel = () => {
  const swiperRef = useRef(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const { dir, data } = useLocale();
  const { featureSlides, carousel } = data;

  return (
    <section className="feature section-offset bg-white">
      <div className="qic-container">
        <div
          className="relative flex min-h-[120px] items-stretch overflow-hidden rounded-2xl bg-qic-bg-light lg:min-h-[200px] lg:rounded-3xl"
          dir="ltr"
        >
          <div className="flex w-10 shrink-0 flex-col items-center justify-center gap-2 border-r border-qic-primary/10 py-4 lg:w-14 lg:gap-3 lg:py-5">
            <button
              type="button"
              aria-label={carousel.prevSlide}
              onClick={() => swiperRef.current?.slidePrev()}
              className="flex h-8 w-8 items-center justify-center rounded-full transition-colors hover:bg-white/80"
            >
              <ChevronUp />
            </button>

            <div className="flex flex-col items-center gap-2 py-1">
              {featureSlides.map((slide, index) => (
                <button
                  key={slide.title}
                  type="button"
                  aria-label={`${carousel.goToSlide} ${index + 1}`}
                  onClick={() => swiperRef.current?.slideToLoop(index)}
                  className={[
                    "rounded-full transition-all duration-300",
                    activeIndex === index
                      ? "h-5 w-1 bg-qic-heading"
                      : "h-1 w-1 bg-qic-body/25 hover:bg-qic-body/40",
                  ].join(" ")}
                />
              ))}
            </div>

            <button
              type="button"
              aria-label={carousel.nextSlide}
              onClick={() => swiperRef.current?.slideNext()}
              className="flex h-8 w-8 items-center justify-center rounded-full transition-colors hover:bg-white/80"
            >
              <ChevronDown />
            </button>
          </div>

          <div className="relative min-h-[120px] flex-1 overflow-hidden lg:min-h-[160px]">
            <Swiper
              modules={[Autoplay]}
              direction="vertical"
              slidesPerView={1}
              loop
              speed={700}
              autoplay={{ delay: 4000, disableOnInteraction: false }}
              onSwiper={(swiper) => {
                swiperRef.current = swiper;
              }}
              onSlideChange={(swiper) => setActiveIndex(swiper.realIndex)}
              className="feature-vertical-swiper h-[120px] w-full lg:h-[200px]"
            >
              {featureSlides.map((slide) => (
                <SwiperSlide key={slide.title}>
                  <div
                    dir={dir}
                    className="feature-slide-content flex h-full w-full items-center justify-between gap-3 px-4 md:px-10 lg:gap-4 lg:px-6"
                  >
                    <div className="relative flex h-full w-[90px] shrink-0 items-center justify-center md:w-[140px] lg:w-[180px]">
                      <img
                        src={slide.image}
                        alt={slide.title}
                        loading="lazy"
                        className="max-h-[100px] w-auto object-contain md:max-h-[180px] lg:max-h-[200px] animate-pulse"
                      />
                    </div>
                    <p className="max-w-xl flex-1 text-start text-sm font-semibold leading-snug text-qic-heading lg:text-xl xl:text-3xl">
                      {slide.title}
                    </p>
                  </div>
                </SwiperSlide>
              ))}
            </Swiper>
          </div>
        </div>
      </div>
    </section>
  );
};

export default QicFeatureCarousel;
