import React from "react";



const CarShortInfo = ({ carDetails }) => {
  const title = `${carDetails.make} ${carDetails.model}, ${carDetails.modelYear}`;

  return (
    <div className="car-short-info flex items-center justify-center  ">
      <div className="car-short-info__content border border-gray-300 rounded-full p-2 w-fit!">
        <div className="car-short-info__content-title">{title}</div>
      </div>
    </div>
  );
};

export default CarShortInfo;
