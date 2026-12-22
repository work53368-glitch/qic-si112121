export const VEHICLE_TYPE_OPTIONS = [
  "Saloon",
  "SUV",
  "Coupe",
  "Hatchback",
  "Pickup",
  "Van",
  "Wagon",
];

export const REGISTRATION_YEAR_OPTIONS = Array.from(
  { length: 2026 - 1990 + 1 },
  (_, index) => String(2026 - index)
);
