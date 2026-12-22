import React from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { useLocale } from "../../i18n/LocaleContext";
import { CupIcon } from "./QicNavIcons";
import "swiper/css";
import { useNavigate } from "react-router-dom";

const CAR_INSURANCE_PATH = "/car-insurance";

const getCardHref = (card, variant) => {
  if (variant === "visitors" || variant === "travel" || variant === "market") {
    return CAR_INSURANCE_PATH;
  }
  return card.ctaHref;
};

const MobileShortcutIcon = ({ type }) => {
  if (type === "renew") {
    return (
      <div className="bg-gradient-to-b from-[#6568f4] to-[#9fa2ff] rounded-full ">
        <svg
          width="60"
          height="60"
          viewBox="0 0 72 72"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <g data-figma-bg-blur-radius="4.1084">
            <g filter="url(#filter1_ddddd_479_615)">
              <path
                d="M44.1111 43.7819C43.0913 44.8779 41.898 45.7092 40.5311 46.2757C39.1642 46.8423 37.7349 47.1092 36.243 47.0765C34.7512 47.0438 33.3373 46.7426 32.0015 46.1728C30.6656 45.603 29.4641 44.7846 28.397 43.7174C28.0159 43.3363 27.6625 42.9464 27.3369 42.5479C27.0113 42.1493 26.7317 41.7238 26.4981 41.2714C26.1867 40.6681 25.7202 40.2199 25.0987 39.9267C24.4772 39.6335 23.8705 39.5923 23.2787 39.803C22.6504 40.0502 22.2218 40.4788 21.9928 41.0889C21.7639 41.6989 21.8051 42.3056 22.1165 42.9089C22.5058 43.663 22.9407 44.3715 23.4212 45.0343C23.9017 45.6972 24.4469 46.3336 25.0567 46.9434C26.5812 48.4679 28.3217 49.643 30.2782 50.4687C32.2348 51.2944 34.2573 51.7301 36.3459 51.7758C38.398 51.858 40.3757 51.5192 42.2789 50.7594C44.182 49.9996 45.864 48.9274 47.3248 47.5428L47.3665 49.4449C47.3812 50.1163 47.6172 50.6806 48.0746 51.138C48.5319 51.5953 49.0963 51.8313 49.7676 51.846C50.4389 51.8607 50.9935 51.6492 51.4312 51.2115C51.869 50.7737 52.0805 50.2192 52.0658 49.5478L51.909 42.387C51.8894 41.4919 51.5747 40.7395 50.9649 40.1296C50.3551 39.5198 49.6026 39.2051 48.7075 39.1855L41.5467 39.0287C40.8754 39.014 40.3208 39.2256 39.8831 39.6633C39.4453 40.1011 39.2338 40.6556 39.2485 41.3269C39.2632 41.9983 39.4992 42.5626 39.9566 43.02C40.4139 43.4773 40.9783 43.7133 41.6496 43.728L44.1111 43.7819ZM27.7779 28.2148C28.8358 27.1569 30.0573 26.3356 31.4425 25.7508C32.8276 25.166 34.2661 24.89 35.7579 24.9227C37.2497 24.9553 38.6636 25.2566 39.9994 25.8263C41.3353 26.3961 42.5368 27.2146 43.604 28.2818C43.9851 28.6629 44.3384 29.0527 44.664 29.4513C44.9896 29.8498 45.2692 30.2753 45.5028 30.7278C45.8142 31.331 46.2902 31.7888 46.9308 32.1011C47.5714 32.4133 48.1876 32.4641 48.7794 32.2534C49.4077 32.0062 49.8363 31.5776 50.0653 30.9675C50.2942 30.3574 50.253 29.7507 49.9416 29.1475C49.5523 28.3934 49.1078 27.6754 48.6083 26.9934C48.1087 26.3115 47.5541 25.6656 46.9443 25.0558C45.4198 23.5313 43.6975 22.3379 41.7774 21.4758C39.8573 20.6136 37.8157 20.1588 35.6526 20.1115C33.564 20.0657 31.5776 20.4323 29.6935 21.2112C27.8094 21.99 26.1559 23.0908 24.7333 24.5135L24.6892 22.4995C24.638 21.8647 24.3837 21.3186 23.9264 20.8612C23.469 20.4039 22.9047 20.1678 22.2333 20.1531C21.562 20.1384 21.0075 20.35 20.5697 20.7877C20.132 21.2255 19.9204 21.78 19.9351 22.4513L20.0919 29.6122C20.1115 30.5073 20.4262 31.2597 21.036 31.8695C21.6459 32.4793 22.3983 32.794 23.2934 32.8136L30.4542 32.9704C31.1256 32.9851 31.6801 32.7736 32.1179 32.3359C32.5556 31.8981 32.7671 31.3436 32.7524 30.6722C32.7377 30.0009 32.5017 29.4366 32.0444 28.9792C31.587 28.5219 31.0227 28.2858 30.3513 28.2711L27.7779 28.2148Z"
                fill="#E4E4FF"
              ></path>
            </g>
          </g>
          <defs>
            <clipPath
              id="bgblur_0_479_615_clip_path"
              transform="translate(4.1084 4.1084)"
            >
              <rect width="72" height="72" rx="36"></rect>
            </clipPath>
            <filter
              id="filter1_ddddd_479_615"
              x="15.0701"
              y="20.1074"
              width="39.4286"
              height="47.9543"
              filterUnits="userSpaceOnUse"
              color-interpolation-filters="sRGB"
            >
              <feFlood flood-opacity="0" result="BackgroundImageFix"></feFlood>
              <feColorMatrix
                in="SourceAlpha"
                type="matrix"
                values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0"
                result="hardAlpha"
              ></feColorMatrix>
              <feOffset dy="0.810753"></feOffset>
              <feGaussianBlur stdDeviation="0.405377"></feGaussianBlur>
              <feColorMatrix
                type="matrix"
                values="0 0 0 0 0.223529 0 0 0 0 0.243137 0 0 0 0 0.556863 0 0 0 0.29 0"
              ></feColorMatrix>
              <feBlend
                mode="normal"
                in2="BackgroundImageFix"
                result="effect1_dropShadow_479_615"
              ></feBlend>
              <feColorMatrix
                in="SourceAlpha"
                type="matrix"
                values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0"
                result="hardAlpha"
              ></feColorMatrix>
              <feOffset dy="1.62151"></feOffset>
              <feGaussianBlur stdDeviation="0.810753"></feGaussianBlur>
              <feColorMatrix
                type="matrix"
                values="0 0 0 0 0.223529 0 0 0 0 0.243137 0 0 0 0 0.556863 0 0 0 0.26 0"
              ></feColorMatrix>
              <feBlend
                mode="normal"
                in2="effect1_dropShadow_479_615"
                result="effect2_dropShadow_479_615"
              ></feBlend>
              <feColorMatrix
                in="SourceAlpha"
                type="matrix"
                values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0"
                result="hardAlpha"
              ></feColorMatrix>
              <feOffset dx="-0.810753" dy="4.86452"></feOffset>
              <feGaussianBlur stdDeviation="1.21613"></feGaussianBlur>
              <feColorMatrix
                type="matrix"
                values="0 0 0 0 0.223529 0 0 0 0 0.243137 0 0 0 0 0.556863 0 0 0 0.15 0"
              ></feColorMatrix>
              <feBlend
                mode="normal"
                in2="effect2_dropShadow_479_615"
                result="effect3_dropShadow_479_615"
              ></feBlend>
              <feColorMatrix
                in="SourceAlpha"
                type="matrix"
                values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0"
                result="hardAlpha"
              ></feColorMatrix>
              <feOffset dx="-0.810753" dy="8.10753"></feOffset>
              <feGaussianBlur stdDeviation="1.62151"></feGaussianBlur>
              <feColorMatrix
                type="matrix"
                values="0 0 0 0 0.223529 0 0 0 0 0.243137 0 0 0 0 0.556863 0 0 0 0.04 0"
              ></feColorMatrix>
              <feBlend
                mode="normal"
                in2="effect3_dropShadow_479_615"
                result="effect4_dropShadow_479_615"
              ></feBlend>
              <feColorMatrix
                in="SourceAlpha"
                type="matrix"
                values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0"
                result="hardAlpha"
              ></feColorMatrix>
              <feOffset dx="-1.62151" dy="12.9721"></feOffset>
              <feGaussianBlur stdDeviation="1.62151"></feGaussianBlur>
              <feColorMatrix
                type="matrix"
                values="0 0 0 0 0.223529 0 0 0 0 0.243137 0 0 0 0 0.556863 0 0 0 0.01 0"
              ></feColorMatrix>
              <feBlend
                mode="normal"
                in2="effect4_dropShadow_479_615"
                result="effect5_dropShadow_479_615"
              ></feBlend>
              <feBlend
                mode="normal"
                in="SourceGraphic"
                in2="effect5_dropShadow_479_615"
                result="shape"
              ></feBlend>
            </filter>
          </defs>
        </svg>
      </div>
    );
  }
  if (type === "claims") {
    return (
      <svg
        width="20"
        height="20"
        viewBox="0 0 24 24"
        fill="transparent"
        aria-hidden="true"
      >
        <path
          d="M13 2L4 14h7l-1 8 9-12h-7l1-8z"
          stroke="#6568F4"
          strokeWidth="1.8"
          strokeLinejoin="round"
        />
      </svg>
    );
  }
  return (
    <span className="text-[10px] font-bold leading-none text-qic-primary">
      qic app
    </span>
  );
};

const MobileHeroCard = ({ card, variant }) => {
  const navigate = useNavigate();
  const isCar = variant === "car";
  const isMarket = variant === "market";
  const title = card.mobileTitle || card.title;
  const subtitle =
    isCar && card.mobileSubtitle ? card.mobileSubtitle : card.subtitle;

  const cardHref = getCardHref(card, variant);

  const handleNavigate = () => {
    if (cardHref) navigate(cardHref);
  };

  return (
    <div
      role={cardHref ? "link" : undefined}
      tabIndex={cardHref ? 0 : undefined}
      onClick={cardHref ? handleNavigate : undefined}
      onKeyDown={
        cardHref
          ? (event) => {
              if (event.key === "Enter" || event.key === " ") {
                event.preventDefault();
                handleNavigate();
              }
            }
          : undefined
      }
      className={[
        "group relative block h-full overflow-hidden rounded-2xl",
        cardHref ? "cursor-pointer" : "no-underline",
        isCar
          ? "min-h-[220px] bg-[linear-gradient(183.37deg,#6568f4_36.73%,#c5ceff_103.71%)] text-white"
          : "min-h-[72px] bg-qic-bg-light",
        isMarket && "min-h-[96px]",
      ].join(" ")}
    >
      <div className="relative flex h-full flex-col p-3 text-start ">
        <div className="flex flex-col gap-2">
          <h3
            className={[
              "relative z-10 font-semibold",
              isCar ? "text-base text-white" : "text-xs text-qic-heading",
            ].join(" ")}
          >
            {title}
          </h3>
          {subtitle && (isCar || isMarket) && (
            <p
              className={[
                "relative z-10 mt-0.5 text-[10px] leading-snug",
                isCar ? "text-white" : "text-qic-body",
              ].join(" ")}
            >
              {subtitle}
            </p>
          )}
        </div>
        {isCar && card.cta && (
          <button
            type="button"
            className="relative z-10 mt-3 w-fit self-center  rounded-xl bg-white px-4 py-3 -ml-3 text-xs font-medium text-qic-dark"
            onClick={(event) => {
              event.stopPropagation();
              handleNavigate();
            }}
          >
            {card.cta}
          </button>
        )}

        <div className="pointer-events-none absolute inset-0 overflow-hidden">
          {(isCar && card.mobileImage) || card.image ? (
            <img
              src={isCar && card.mobileImage ? card.mobileImage : card.image}
              alt={title}
              className={[
                "absolute bottom-0 object-contain",
                isCar && "end-0 max-h-[72%] w-[88%] origin-bottom-end",
                variant === "visitors" &&
                  "end-0 max-h-[72%] w-[55%] origin-bottom-end",
                variant === "travel" &&
                  "end-0 max-h-[72%] w-[55%] origin-bottom-end",
                isMarket && "bottom-0 left-1/2 w-full -translate-x-1/2",
              ].join(" ")}
            />
          ) : null}
        </div>
      </div>
    </div>
  );
};

const HeroCard = ({ card, variant, className = "" }) => {
  const isCar = variant === "car";
  const isHealth = variant === "health";
  const isMarket = variant === "market";
  const isTravel = variant === "travel";
  const isVisitors = variant === "visitors";
  const isBgCover = isHealth || isMarket;
  const isProduct = isTravel || isVisitors;
  const navigate = useNavigate();
  const cardHref = getCardHref(card, variant);

  const handleNavigate = () => {
    if (cardHref) navigate(cardHref);
  };

  return (
    <div
      className={[
        "group relative h-full overflow-hidden rounded-3xl transition-colors duration-[250ms]",
        isCar &&
          "min-h-[300px] bg-[linear-gradient(183.37deg,#6568f4_36.73%,#c5ceff_103.71%)]",
        !isCar &&
          !isBgCover &&
          "min-h-[120px] bg-qic-bg-light hover:bg-qic-bg-light",
        isBgCover && "min-h-[120px] bg-qic-bg-light",
        cardHref && "cursor-pointer",
        className,
      ]
        .filter(Boolean)
        .join(" ")}
      onClick={cardHref ? handleNavigate : undefined}
    >
      <a href="#" className="block h-full no-underline text-inherit">
        {isBgCover && (
          <>
            <img
              src={card.image}
              alt=""
              aria-hidden="true"
              className="absolute inset-0 h-full w-full object-cover transition-transform duration-[250ms] ease-linear group-hover:scale-110"
            />
            {isMarket && (
              <div className="absolute inset-0 bg-gradient-to-b from-qic-bg-light/95 via-qic-bg-light/70 to-transparent" />
            )}
          </>
        )}

        <div className="relative flex h-full min-h-[inherit] flex-col p-6 text-start">
          <div className="relative z-10 flex h-full flex-col justify-between">
            <div className="flex flex-col gap-4">
              <h3
                className={[
                  "font-semibold transition-colors duration-[250ms]",
                  isCar && "text-xl text-white lg:text-[40px]",
                  isHealth && "text-xl text-white",
                  isMarket &&
                    "text-2xl text-qic-heading group-hover:text-[#494bb5]",
                  isProduct &&
                    "text-xl text-qic-heading group-hover:text-[#494bb5]",
                ]
                  .filter(Boolean)
                  .join(" ")}
              >
                {card.title}
              </h3>
              {card.subtitle && (
                <p
                  className={[
                    "mb-4 text-sm transition-colors duration-[250ms]",
                    isCar || isHealth
                      ? "text-white/90"
                      : "text-qic-body group-hover:text-qic-heading",
                  ].join(" ")}
                >
                  {card.subtitle}
                </p>
              )}
            </div>
            {card.cta && (
              <button
                type="button"
                className="self-start rounded-2xl bg-white px-6 py-3 text-base font-medium text-qic-dark cursor-pointer"
              >
                {card.cta}
              </button>
            )}
          </div>

          {!isBgCover && (
            <div className="pointer-events-none absolute inset-0 overflow-hidden">
              <img
                src={card.image}
                alt={card.title}
                className={[
                  "absolute bottom-0 end-0 object-contain transition-transform duration-[250ms] ease-linear",
                  isCar &&
                    "max-h-[85%] w-[60%] origin-bottom-end group-hover:scale-[1.008]",
                  isProduct &&
                    "max-h-[80%] w-[55%] origin-bottom-end group-hover:scale-110",
                  !isCar &&
                    !isProduct &&
                    "max-h-[75%] w-1/2 origin-bottom-end group-hover:scale-[1.008]",
                ].join(" ")}
              />
            </div>
          )}
        </div>
      </a>
    </div>
  );
};

const CategoryIcon = ({ product, newBadge, onClick }) => (
  <button
    type="button"
    onClick={onClick}
    className="group relative flex min-w-[72px] shrink-0 flex-col items-center gap-2 border-0 bg-transparent p-0 cursor-pointer"
  >
    <div className="relative flex h-14 w-14 items-center justify-center overflow-hidden rounded-2xl bg-qic-bg-light transition-colors duration-200 group-hover:bg-[#e8eaff]">
      {product.badge && (
        <span className="absolute end-0 top-0 rounded-md bg-[#ebf8cf] px-1.5 py-0.5 text-[9px] font-medium text-[#4c7318]">
          {product.badge === true ? newBadge : product.badge}
        </span>
      )}
      <img
        src={product.image}
        alt={product.title}
        className="h-10 object-contain transition-transform duration-[250ms] ease-linear group-hover:scale-105"
      />
    </div>
    <span className="text-center text-xs font-medium text-qic-heading transition-colors duration-200 group-hover:text-[#494bb5]">
      {product.title}
    </span>
  </button>
);

const MobileCategoryIcon = ({ product, newBadge, onClick }) => (
  <button
    type="button"
    onClick={onClick}
    className="group flex w-full flex-col items-center gap-1.5 border-0 bg-transparent p-0 cursor-pointer"
  >
    <div className="relative flex h-[72px] w-full items-center justify-center overflow-hidden rounded-2xl bg-qic-bg-light ">
      {product.badge && (
        <span className="absolute end-2 top-2 rounded-md bg-[#ebf8cf] px-1.5 py-0.5 text-[9px] font-medium text-[#4c7318]">
          {product.badge === true ? newBadge : product.badge}
        </span>
      )}
      <img
        src={product.image}
        alt={product.title}
        className="h-10 object-contain"
      />
    </div>
    <span className="text-center text-[10px] font-medium leading-tight text-qic-heading">
      {product.title}
    </span>
  </button>
);

const QicHero = () => {
  const navigate = useNavigate();
  const { dir, data } = useLocale();
  const { hero } = data;
  const { productCards, mobileShortcuts, moreProducts } = hero;

  const carCard = productCards.find((p) => p.id === "car");
  const healthCard = productCards.find((p) => p.id === "health");
  const marketCard = productCards.find((p) => p.id === "market");
  const travelCard = productCards.find((p) => p.id === "travel");
  const visitorsCard = productCards.find((p) => p.id === "visitors");

  return (
    <section className="bg-white py-4 pb-6 lg:py-6 lg:pb-8" dir={dir}>
      <div className="mx-auto w-full max-w-[1440px] px-4 md:px-8">
        <div className="mb-5 flex flex-col gap-2 lg:my-6 lg:flex-row lg:items-start lg:justify-between lg:gap-4">
          <h1 className="m-0 text-center text-[26px] font-semibold leading-tight text-qic-heading lg:text-start lg:text-4xl">
            {hero.title}
          </h1>
          <div className="hidden shrink-0 items-center gap-2 text-xs text-qic-body lg:flex">
            <CupIcon />
            <span>{hero.badge}</span>
          </div>
        </div>

        <div className="mb-5 grid grid-cols-3 gap-3 lg:hidden">
          {mobileShortcuts.map((item) => (
            <button
              key={item.label}
              type="button"
              className={[
                "flex flex-col items-center gap-2 border-0 bg-transparent p-0",
                item.icon === "renew" ? "cursor-pointer" : "",
              ].join(" ")}
              onClick={
                item.icon === "renew"
                  ? () => navigate(CAR_INSURANCE_PATH)
                  : undefined
              }
            >
              <div
                className={[
                  "flex h-14 w-14 items-center justify-center rounded-full",
                  item.icon === "app" ? "bg-[#eef0ff]" : "bg-[#e8eaff]",
                ].join(" ")}
              >
                <MobileShortcutIcon type={item.icon} />
              </div>
              <span className="text-center text-[11px] font-medium leading-tight text-qic-heading">
                {item.label}
              </span>
            </button>
          ))}
        </div>

        <div className="mb-4 grid grid-cols-[minmax(0,58%)_minmax(0,42%)] items-stretch gap-2 lg:hidden">
          <div>
            {carCard && <MobileHeroCard card={carCard} variant="car" />}
          </div>
          <div className="flex flex-col gap-2">
            {visitorsCard && (
              <MobileHeroCard card={visitorsCard} variant="visitors" />
            )}
            {travelCard && (
              <MobileHeroCard card={travelCard} variant="travel" />
            )}
            {marketCard && (
              <MobileHeroCard card={marketCard} variant="market" />
            )}
          </div>
        </div>

        <div className="mb-2 lg:hidden">
          <Swiper spaceBetween={8} slidesPerView={3.35} dir={dir}>
            {moreProducts.map((product) => (
              <SwiperSlide key={product.title} className="!h-auto">
                <MobileCategoryIcon
                  product={product}
                  newBadge={hero.newBadge}
                  onClick={() => navigate(CAR_INSURANCE_PATH)}
                />
              </SwiperSlide>
            ))}
          </Swiper>
        </div>

        <div className="hidden lg:mb-4 lg:grid lg:grid-cols-[1fr_380px] lg:items-stretch lg:gap-4">
          <div className="flex flex-col gap-4">
            {carCard && <HeroCard card={carCard} variant="car" />}
            <div className="grid grid-cols-2 gap-4">
              {travelCard && <HeroCard card={travelCard} variant="travel" />}
              {visitorsCard && (
                <HeroCard card={visitorsCard} variant="visitors" />
              )}
            </div>
          </div>

          <div className="flex h-full min-h-0 flex-col gap-4">
            {healthCard && (
              <HeroCard
                card={healthCard}
                variant="health"
                className="min-h-[200px] flex-1 lg:min-h-0"
              />
            )}
            {marketCard && (
              <HeroCard
                card={marketCard}
                variant="market"
                className="min-h-[200px] flex-1 lg:min-h-0"
              />
            )}
          </div>
        </div>

        <div className="hidden lg:flex lg:justify-center lg:items-center">
          <div className="my-6 flex w-10/12 flex-wrap items-center justify-center gap-x-5">
            {moreProducts.map((product) => (
              <CategoryIcon
                key={product.title}
                product={product}
                newBadge={hero.newBadge}
                onClick={() => navigate(CAR_INSURANCE_PATH)}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default QicHero;
