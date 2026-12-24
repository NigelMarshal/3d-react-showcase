import gsap from "gsap";

import { ScrollTrigger } from "gsap/all";
gsap.registerPlugin(ScrollTrigger);

// For visitors who ask their system for less motion: things stand in their place at once and no video starts by itself
export const reduceMotion = window.matchMedia(
  "(prefers-reduced-motion: reduce)"
).matches;

export const animateWithGsap = (target, animationProps, scrollProps) => {
  if (reduceMotion) {
    gsap.set(target, animationProps);
    return;
  }

  gsap.to(target, {
    ...animationProps,
    scrollTrigger: {
      trigger: target,
      toggleActions: "restart reverse restart reverse",
      start: "top 85%",
      ...scrollProps,
    },
  });
};

export const animateWithGsapTimeline = (
  timeline,
  rotationRef,
  rotationState,
  firstTarget,
  secondTarget,
  animationProps
) => {
  if (reduceMotion) animationProps = { ...animationProps, duration: 0 };

  timeline.to(rotationRef.current.rotation, {
    y: rotationState,
    duration: reduceMotion ? 0 : 1,
    ease: "power2.inOut",
  });

  timeline.to(
    firstTarget,
    {
      ...animationProps,
      ease: "power2.inOut",
    },
    "<"
  );

  timeline.to(
    secondTarget,
    {
      ...animationProps,
      ease: "power2.inOut",
    },
    "<"
  );
};
