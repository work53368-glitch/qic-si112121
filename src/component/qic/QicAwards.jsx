import React from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { useLocale } from "../../i18n/LocaleContext";
import "swiper/css";

const AwardCard = ({ award }) => (
  <div className="qic-card flex h-full flex-col gap-2 bg-qic-bg-light lg:gap-3">
    <img
      src="/qic/awards/qic-awards.png"
      alt="award"
      className="w-full object-contain"
    />
    <h4 className="px-3 text-sm font-semibold leading-snug text-qic-heading lg:text-lg">
      {award.title}
    </h4>
    <p className="w-full px-3 pb-3 text-xs text-qic-body lg:w-2/3 lg:text-base">
      {award.subtitle}
    </p>
  </div>
);

const QicAwards = () => {
  const { dir, data } = useLocale();
  const { awards } = data;

  return (
    <section className="awards section-offset bg-white" dir={dir}>
      <div className="qic-container">
        <h2 className="mb-6 text-start text-xl font-semibold text-qic-heading lg:mb-10 lg:text-3xl">
          {awards.title}
        </h2>

        <div className="lg:hidden">
          <Swiper spaceBetween={12} slidesPerView={1.15}>
            {awards.items.map((award) => (
              <SwiperSlide key={award.title}>
                <AwardCard award={award} />
              </SwiperSlide>
            ))}
          </Swiper>
        </div>

        <div className="hidden grid-cols-4 gap-4 lg:grid">
          {awards.items.map((award) => (
            <AwardCard key={award.title} award={award} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default QicAwards;
