import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export const useFadeInOnScroll = () => {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const element = ref.current;
    if (!element) return;
    gsap.from(element, {
      opacity: 0,
      y: 50,
      duration: 0.8,
      scrollTrigger: {
        trigger: element,
        start: "top 80%",
        toggleActions: "play none none none",
      },
    });
    return () => {
      ScrollTrigger.getAll().forEach((t) => t.kill());
    };
  }, []);
  return ref;
};

export const useCountAnimation = (target: number, duration: number = 2) => {
  const ref = useRef<HTMLHeadingElement>(null);
  const [hasAnimated, setHasAnimated] = useState(false);
  useEffect(() => {
    const element = ref.current;
    if (!element || target === 0 || hasAnimated) return;
    const obj = { value: 0 };
    gsap.to(obj, {
      value: target,
      duration,
      ease: "power2.out",
      onUpdate: () => {
        if (element) element.textContent = Math.floor(obj.value).toLocaleString();
      },
      scrollTrigger: {
        trigger: element,
        start: "top 80%",
        toggleActions: "play none none none",
        once: true,
      },
      onComplete: () => setHasAnimated(true),
    });
    return () => {
      ScrollTrigger.getAll().forEach((t) => t.kill());
    };
  }, [target, duration, hasAnimated]);
  return ref;
};

export const useStaggerAnimation = (selector: string, stagger: number = 0.2) => {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const container = ref.current;
    if (!container) return;
    const elements = container.querySelectorAll(selector);
    gsap.from(elements, {
      opacity: 0,
      y: 30,
      duration: 0.6,
      stagger,
      scrollTrigger: {
        trigger: container,
        start: "top 80%",
        toggleActions: "play none none none",
      },
    });
    return () => {
      ScrollTrigger.getAll().forEach((t) => t.kill());
    };
  }, [selector, stagger]);
  return ref;
};

export const useFloatingAnimation = (duration = 3, distance = 20) => {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const element = ref.current;
    if (!element) return;
    gsap.to(element, {
      y: -distance,
      duration,
      repeat: -1,
      yoyo: true,
      ease: "sine.inOut",
    });
  }, [duration, distance]);
  return ref;
};
