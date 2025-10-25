import { useEffect, useRef, useState } from "react";
import gsap from "gsap";

type Props = {};

export default function useGreetingMarqueeAnim() {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const translateXRef = useRef<string | number>(0);
  const [scrollDirection, setScrollDirection] = useState("right-to-left");

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 0) {
        setScrollDirection("left-to-right");
      } else {
        setScrollDirection("right-to-left");
      }
    };

    window.addEventListener("scroll", handleScroll);

    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  useEffect(() => {
    // console.log("trigger");
    const ctx = gsap.context(() => {
      // GSAP for infinite marquee animation
      gsap.set(".marquee", { x: `${translateXRef.current}%` });
      // gsap.fromTo(
      //   ".marquee",
      //   {
      //     // x: "0%",
      //     x: `${translateXRef.current}%`,
      //   },
      //   {
      //     x: scrollDirection === "left-to-right" ? "-100%" : "100%",
      //     duration: 60, // faster or slower
      //     repeat: -1,
      //     ease: "linear",
      //     repeatDelay: 0,
      //     onUpdate: () => {
      //       // This will get the current x transform value in pixels
      //       const currentX = gsap.getProperty(".marquee", "x");
      //       translateXRef.current = +currentX;
      //       // console.log("Current X:", currentX, translateXRef.current);
      //     },
      //   }
      // );
      gsap.to(".marquee", {
        x: scrollDirection === "left-to-right" ? "-100%" : "100%",
        duration: 60, // faster or slower
        repeat: -1,
        ease: "linear",
        repeatDelay: 0,
        onUpdate: () => {
          // This will get the current x transform value in pixels
          const currentX = gsap.getProperty(".marquee", "x");
          // translateXRef.current = +currentX;
          // console.log("Current X:", currentX, translateXRef.current);
        },
      });
    }, containerRef);

    return () => {
      translateXRef.current = +gsap.getProperty(".marquee", "x");
      ctx.revert();
    };
  }, [scrollDirection]);

  return { containerRef, scrollDirection };
}
