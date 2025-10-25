import { useEffect, useRef, useState } from "react";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { useInView } from "framer-motion";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import useScrambleText from "@/hooks/useScrambleText";
import { generateGibberish } from "@/utils/generateGibberish";

type Props = { text: string };

export default function useHeroScrollAnim({ text }: Props) {
  const heroRef = useRef<HTMLElement | null>(null);
  const containerRef = useRef<HTMLDivElement | null>(null);
  const textRef = useRef(null);
  const hasScrolled = useRef(false);
  const isInView = useInView(containerRef, { once: true, amount: 0.5 }); // Only once, when 50% in view
  const [delayScramble, setDelayScramble] = useState(false);

  const [scrambled, setScrambled] = useState("");
  const scrambledText = useScrambleText(
    scrambled,
    isInView,
    delayScramble ? 1200 : 0
  );

  useGSAP(() => {
    gsap.set(textRef.current, { filter: "blur(2.5px)" });

    if (isInView) {
      gsap.to(textRef.current, {
        filter: "blur(0px)",
        duration: 1.2,
        ease: "power2.out",
        delay: 0.8,
      });
    }
  }, [isInView]);

  useGSAP(() => {
    ScrollTrigger.create({
      trigger: containerRef.current,
      start: "top top",
      end: "bottom top", // pin until next section fully revealed
      pin: heroRef.current,
      pinSpacing: false,
      scrub: false,
      anticipatePin: 1,
      markers: false,
    });

    // ScrollTrigger for the zoom effect
    ScrollTrigger.create({
      trigger: heroRef.current,
      start: "top bottom", // Start zooming when the hero section enters the viewport
      end: "bottom top", // End when the section is fully scrolled out
      scrub: 1, // Scrub the scroll for smooth animation
      // markers: true,
      invalidateOnRefresh: true,
      onUpdate: (self) => {
        if (!hasScrolled.current) return;
        // Make the zoom more subtle and prevent distortion
        // const zoom = 1 + self.progress * 0.05; // Only 5% zoom (less aggressive)
        const zoom = 1 - self.progress * 0.05; // Only 5% zoom (less aggressive)
        gsap.to("[data-hero-background]", {
          scale: zoom,
        });
      },
    });
  }, []);

  useEffect(() => {
    if (isInView) {
      // Delay scramble text effect by 0.8 seconds when in view
      const delayTimer = setTimeout(() => {
        setDelayScramble(true);
        setScrambled(text); // Reset to the original text
      }, 800); // 0.8 seconds delay

      return () => clearTimeout(delayTimer);
    }
  }, [isInView]);

  useEffect(() => {
    // Initialize gibberish text only on the client side after mount
    const initialGibberish = text
      .split("")
      .map(() => generateGibberish(1))
      .join(""); // Generate gibberish for all characters
    setScrambled(initialGibberish);

    const scrollHandler = () => {
      hasScrolled.current = true;
    };

    window.addEventListener("scroll", scrollHandler, { once: true });

    return () => {
      window.removeEventListener("scroll", scrollHandler);
    };
  }, []);

  return {
    heroRef,
    containerRef,
    textRef,
    scrambledText,
    isInView,
  };
}
