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

const CoinsBanner = ({ slide, isRtl }) => (
  <div className="banner-slide-content qic-gradient-hero relative flex h-full min-h-[140px] flex-row items-center justify-between gap-3 overflow-hidden p-4 lg:min-h-[200px] lg:gap-6 lg:p-8">
    <div className="relative z-10 flex shrink-0 items-center gap-1 lg:gap-2">
      <img
        src={slide.image}
        alt="coins"
        className="h-20 object-contain lg:h-32"
      />
      <img
        src="/qic/banners/coins-prize.png"
        alt="prize"
        className="hidden h-14 object-contain lg:block lg:h-20"
      />
    </div>
    <div
      className={[
        "relative z-10 flex flex-1 flex-col justify-end text-white",
        isRtl ? "items-end" : "items-start",
      ].join(" ")}
    >
      <h2 className="mb-1 text-sm font-semibold leading-snug lg:mb-2 lg:text-2xl">
        {slide.title}
      </h2>
      <p className="mb-2 hidden text-xs text-white/90 lg:mb-4 lg:block lg:text-sm">
        {slide.subtitle}
      </p>
      <button
        type="button"
        className="qic-btn-white hidden text-xs lg:inline-flex lg:text-sm"
      >
        {slide.cta}
      </button>
    </div>
    <img
      src="/qic/banners/coins-blurred.png"
      alt=""
      className="absolute start-0 top-0 h-full object-cover opacity-30"
    />
  </div>
);

const SchoolBanner = ({ slide, isRtl }) => (
  <div className="banner-slide-content flex h-full min-h-[140px] flex-row items-center justify-between gap-3 bg-qic-bg-light p-4 lg:min-h-[200px] lg:gap-6 lg:p-8">
    <img
      src={slide.image}
      alt="school fees"
      className="h-20 shrink-0 object-contain lg:h-40"
    />
    <div
      className={[
        "flex min-w-0 flex-1 flex-col justify-center",
        isRtl ? "items-end text-end" : "items-start text-start",
      ].join(" ")}
    >
      <h2 className="mb-1 text-sm font-semibold leading-snug text-qic-heading lg:mb-2 lg:text-2xl">
        {slide.title}
      </h2>
      <p className="text-xs leading-relaxed text-qic-body lg:mb-4 lg:text-sm">
        {slide.subtitle}
      </p>
      <button
        type="button"
        className="qic-btn-primary mt-2 hidden text-xs lg:inline-flex lg:text-sm"
      >
        {slide.cta}
      </button>
    </div>
  </div>
);

const BannerSlide = ({ slide, isRtl }) => {
  if (slide.type === "coins")
    return <CoinsBanner slide={slide} isRtl={isRtl} />;
  return <SchoolBanner slide={slide} isRtl={isRtl} />;
};

const QicBanner = () => {
  const swiperRef = useRef(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const { isRtl, data } = useLocale();
  const { banner, carousel } = data;

  const goToSlide = (index) => {
    const swiper = swiperRef.current;
    if (!swiper) return;
    swiper.slideTo(index);
  };

  return (
    <section className="coins-top-banner top-banner my-4 py-2 lg:my-10 lg:py-4">
      <div className="qic-container">
        <div
          className="relative flex min-h-[140px] items-stretch overflow-hidden rounded-2xl bg-qic-bg-light lg:min-h-[200px] lg:rounded-3xl"
          dir="ltr"
        >
          <div className="relative z-10 flex w-10 shrink-0 flex-col items-center justify-center gap-2 border-r border-qic-primary/10 bg-qic-bg-light py-4 lg:w-14 lg:gap-3 lg:py-5">
            <button
              type="button"
              aria-label={carousel.prevSlide}
              onClick={() => swiperRef.current?.slidePrev()}
              className="flex h-7 w-7 items-center justify-center rounded-full transition-colors hover:bg-white/80 lg:h-8 lg:w-8"
            >
              <ChevronUp />
            </button>

            <div className="flex flex-col items-center gap-2 py-1">
              {banner.slides.map((slide, index) => (
                <button
                  key={slide.id}
                  type="button"
                  aria-label={`${carousel.goToSlide} ${slide.label}`}
                  onClick={() => goToSlide(index)}
                  className={[
                    "rounded-full transition-all duration-300",
                    activeIndex === index
                      ? "h-4 w-1 bg-qic-heading lg:h-5"
                      : "h-1 w-1 bg-qic-body/25 hover:bg-qic-body/40",
                  ].join(" ")}
                />
              ))}
            </div>

            <button
              type="button"
              aria-label={carousel.nextSlide}
              onClick={() => swiperRef.current?.slideNext()}
              className="flex h-7 w-7 items-center justify-center rounded-full transition-colors hover:bg-white/80 lg:h-8 lg:w-8"
            >
              <ChevronDown />
            </button>
          </div>

          <div className="relative min-h-[140px] flex-1 overflow-hidden lg:min-h-[200px]">
            <Swiper
              modules={[Autoplay]}
              direction="vertical"
              slidesPerView={1}
              rewind
              speed={700}
              observer
              observeParents
              resizeObserver
              autoplay={{ delay: 5000, disableOnInteraction: false }}
              onSwiper={(swiper) => {
                swiperRef.current = swiper;
              }}
              onSlideChange={(swiper) => setActiveIndex(swiper.activeIndex)}
              className="banner-vertical-swiper !h-[140px] w-full lg:!h-[200px]"
            >
              {banner.slides.map((slide) => (
                <SwiperSlide key={slide.id} className="!h-full">
                  <BannerSlide slide={slide} isRtl={isRtl} />
                </SwiperSlide>
              ))}
            </Swiper>
          </div>
        </div>
      </div>
    </section>
  );
};

export default QicBanner;
