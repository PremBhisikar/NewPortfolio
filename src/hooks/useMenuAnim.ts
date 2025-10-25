import { useState, useRef } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";

type Props = {
  isMenuOpen: boolean;
};

export default function useMenuAnim({ isMenuOpen }: Props) {
  const menuRef = useRef<HTMLDivElement | null>(null);
  const leftColRef = useRef<HTMLDivElement | null>(null);
  const rightColRef = useRef<HTMLDivElement | null>(null);

  const [isAnimating, setIsAnimating] = useState(false);

  // GSAP animation for menu open and close using clip-path and staggered animation for items
  useGSAP(() => {
    setIsAnimating(true); // Lock interaction during animation

    if (isMenuOpen) {
      // Menu slide in with clip-path (starts from top to reveal menu)
      gsap
        .timeline()
        .to(menuRef.current, {
          clipPath: "inset(0 0 0 0)", // This will reveal the menu
          duration: 0.5,
          ease: "power2.inOut",
        })
        .fromTo(
          Array.from(leftColRef.current!.children).slice(0, -1),
          { y: "100vh", opacity: 0 },
          {
            y: 0,
            opacity: 1,
            stagger: 0.2,
            duration: 0.5,
            ease: "power2.inOut",
          },
          "-=0.25"
        )
        .fromTo(
          Array.from(leftColRef.current!.children).at(-1)!,
          { y: "100vh", opacity: 0 },
          {
            y: 0,
            opacity: 1,
            delay: 0.2,
            duration: 0.5,
            ease: "power2.inOut",
          }
        )
        .fromTo(
          rightColRef.current,
          { y: "100vh", opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.5,
            // delay: 0.3,
            ease: "power2.inOut",
            onComplete: () => {
              setIsAnimating(false); // Unlock after all animations complete
            },
          }
        );
    } else {
      // Menu slide out using clip-path (starts closing from bottom)
      gsap
        .timeline()
        .fromTo(
          rightColRef.current,
          { y: 0, opacity: 1 },
          {
            y: "100vh",
            opacity: 0,
            duration: 0.5,
            ease: "power2.inOut",
          }
        )
        .fromTo(
          Array.from(leftColRef.current!.children).reverse(),
          { y: 0, opacity: 1 },
          {
            y: "100vh",
            opacity: 0,
            stagger: 0.2,
            duration: 0.5,
            // delay: 0.3,
            ease: "power2.inOut",
          }
        )
        .to(
          menuRef.current,
          {
            clipPath: "inset(0 0 100% 0)", // This will hide the menu by clipping the bottom
            duration: 0.5,
            ease: "power2.inOut",
            onComplete: () => {
              setIsAnimating(false); // Unlock after all animations complete
            },
          },
          "-=0.75"
        );
    }
  }, [isMenuOpen]);

  return { menuRef, leftColRef, rightColRef, isAnimating };
}
