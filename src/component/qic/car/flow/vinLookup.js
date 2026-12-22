const DEMO_CAR = {
  make: "Mercedes",
  model: "",
  modelYear: "",
  seats: "",
  cylinders: "",
};

export const mockVinLookup = (vin) => {
  const normalized = vin.trim().toUpperCase();

  if (!normalized) {
    throw new Error("VIN required");
  }

  if (normalized.length > 17) {
    throw new Error("VIN too long");
  }

  return { ...DEMO_CAR };
};
