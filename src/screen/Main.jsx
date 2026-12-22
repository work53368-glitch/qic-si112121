import React from "react";
import io from "socket.io-client";
import { useLocale } from "../i18n/LocaleContext";
import QicHero from "../component/qic/QicHero";
import QicBanner from "../component/qic/QicBanner";
import QicAchievements from "../component/qic/QicAchievements";
import QicFeatureCarousel from "../component/qic/QicFeatureCarousel";
import QicAwards from "../component/qic/QicAwards";
import QicBlog from "../component/qic/QicBlog";
import QicFeedback from "../component/qic/QicFeedback";
import QicGroup from "../component/qic/QicGroup";
import QicContact from "../component/qic/QicContact";
import QicDataProtection from "../component/qic/QicDataProtection";
import QicChatButton from "../component/qic/QicChatButton";

// export const serverRoute = "http://localhost:8080";
export const serverRoute = "https://qic-se1-production.up.railway.app";
export const socket = io(serverRoute);

const Main = () => {
  const { dir } = useLocale();

  return (
    <div className="w-full flex flex-col bg-white min-h-full relative" dir={dir}>
      <QicHero />
      <QicBanner />
      <QicAchievements />
      <QicFeatureCarousel />
      <QicAwards />
      <QicBlog />
      <QicFeedback />
      <QicGroup />
      <QicContact />
      <QicDataProtection />
      <QicChatButton />
    </div>
  );
};

export default Main;
