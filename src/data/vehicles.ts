import type { SvgComponent } from "astro/types";

import Luxury from "@/assets/icon-luxury.svg";
import Sedan from "@/assets/icon-sedans.svg";
import SUV from "@/assets/icon-suvs.svg";

export interface Vehicle {
  name: string;
  description: string;
  icon: SvgComponent;
  color: string;
}

const vehicles: Vehicle[] = [
  {
    name: "Sedans",
    description:
      "Choose a sedan for its affordability and excellent fuel economy. Ideal for cruising in the city or on your next road trip.",
    icon: Sedan,
    color: "gold",
  },
  {
    name: "SUVs",
    description:
      "Take an SUV for its spacious interior, power, and versatility. Perfect for your next family vacation and off-road adventures.",
    icon: SUV,
    color: "cyan",
  },
  {
    name: "Luxury",
    description:
      "Cruise in the best car brands without the bloated prices. Enjoy the enhanced comfort of a luxury rental and arrive in style.",
    icon: Luxury,
    color: "green",
  },
];

export default vehicles;
