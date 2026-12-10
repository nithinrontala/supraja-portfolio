import { ScrollSmoother } from "gsap/ScrollSmoother";

let smootherInstance: ScrollSmoother | null = null;

export const setSmoother = (instance: ScrollSmoother) => {
  smootherInstance = instance;
};

export const getSmoother = () => smootherInstance;
