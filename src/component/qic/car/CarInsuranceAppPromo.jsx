import React from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay } from "swiper/modules";
import { useLocale } from "../../../i18n/LocaleContext";

import "swiper/css";

const PROMO_GRADIENT =
  "linear-gradient(332.61deg, #a5b5fe -5.62%, #e9c4f6 38.26%, #f1effa 77.43%)";

const PromoPicture = ({ webp, png, className = "", alt = "" }) => (
  <picture className={className}>
    {webp && <source srcSet={webp} type="image/webp" />}
    {png && <source srcSet={png} type="image/png" />}
    <img
      src={png || webp}
      alt={alt}
      loading="lazy"
      className="h-full w-full object-contain"
    />
  </picture>
);

const GradientCircle = ({ children, className = "" }) => (
  <div
    className={`coins-car-section__image relative aspect-square w-full overflow-hidden rounded-full ${className}`}
    style={{ background: PROMO_GRADIENT }}
  >
    {children}
  </div>
);

const CarInsuranceAppPromo = () => {
  const { dir, data } = useLocale();
  const { appPromo } = data.carInsurance;

  return (
    <section className="section-offset bg-qic-bg-light" dir={dir}>
      <div className="qic-container">
        <div className="coins-car-section__banner overflow-hidden rounded-3xl bg-[#f5f3fa] px-5 py-8 lg:px-10 lg:py-10">
          <div className="coins-car-section__content flex flex-col items-center gap-6 lg:flex-row lg:items-center lg:justify-between lg:gap-12">
            <div className="coins-car-section__text w-full text-center lg:max-w-xl lg:flex-1 lg:text-start">
              <h2 className="coins-car-section__title heading-4 mb-3 text-xl font-semibold text-qic-heading lg:text-2xl">
                {appPromo.title}
              </h2>
              <p className="text-regular m-0 text-sm leading-relaxed text-qic-body lg:text-base">
                {appPromo.subtitle}
              </p>
            </div>

            <div className="coins-car-section__images grid w-full max-w-[17.5rem] shrink-0 grid-cols-3 gap-3 sm:max-w-[20rem] sm:gap-4 lg:max-w-[22.5rem]">
              <GradientCircle className="flex items-center justify-center p-1.5 sm:p-2">
                <PromoPicture
                  webp={appPromo.images.appCoins.webp}
                  png={appPromo.images.appCoins.png}
                  className="h-full w-full"
                  alt=""
                />
              </GradientCircle>

              <GradientCircle className="flex items-center justify-center p-1.5 sm:p-2">
                <PromoPicture
                  webp={appPromo.images.coinsPrize.webp}
                  png={appPromo.images.coinsPrize.png}
                  className="h-full w-full"
                  alt=""
                />
              </GradientCircle>

              <GradientCircle>
                <Swiper
                  key={dir}
                  dir={dir}
                  modules={[Autoplay]}
                  slidesPerView={1}
                  loop={appPromo.images.prizes.length > 1}
                  speed={500}
                  autoplay={{ delay: 3500, disableOnInteraction: false }}
                  className="coins-car-section__prizes-swiper h-full w-full"
                >
                  {appPromo.images.prizes.map((prize) => (
                    <SwiperSlide
                      key={prize.png}
                      className="flex items-center justify-center p-1.5 sm:p-2"
                    >
                      <PromoPicture
                        webp={prize.webp}
                        png={prize.png}
                        className="coins-car-section__prize-item h-full w-full"
                        alt=""
                      />
                    </SwiperSlide>
                  ))}
                </Swiper>
              </GradientCircle>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default CarInsuranceAppPromo;
