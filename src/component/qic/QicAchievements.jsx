import React from "react";
import { useLocale } from "../../i18n/LocaleContext";

const QicAchievements = () => {
  const { data } = useLocale();

  return (
    <section className="achievement bg-white py-6 lg:my-10 lg:py-12">
      <div className="qic-container">
        <div className="grid grid-cols-2 gap-4 lg:grid-cols-4 lg:gap-8">
          {data.achievements.map((item) => (
            <div key={item.label} className="flex flex-col items-center gap-2 text-center lg:gap-3">
              <img src={item.image} alt={item.label} className="h-14 object-contain lg:h-20" />
              <p className="text-xs font-medium text-qic-heading lg:text-sm">{item.label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default QicAchievements;
