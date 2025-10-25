import { useRef, useEffect } from "react";
import gsap from "gsap";
import SplitType from "split-type";

type Props = {};

export default function useServicesSectionAnim() {
  const textRef = useRef<HTMLParagraphElement | null>(null);
  const imageRef = useRef<HTMLImageElement | null>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // 1. TEXT REVEAL ANIMATION
      if (textRef.current) {
        const split = new SplitType(textRef.current, {
          types: "chars",
          tagName: "span",
        });
        gsap.set(split.chars, {
          opacity: 0.2,
          // filter: "blur(2px)",
          // y: 20,
          display: "inline",
          whiteSpace: "pre-wrap",
        });
        gsap.fromTo(
          split.chars,
          {
            opacity: 0.2,
            // filter: "blur(2px)",
            // y: 20,
          },
          {
            opacity: 1,
            // filter: "blur(0px)",
            // y: 0,
            stagger: 0.02,
            duration: 0.6,
            ease: "power3.out",
            scrollTrigger: {
              trigger: textRef.current,
              start: "top 80%",
              // toggleActions: "play none none none",
              scrub: 1,
              invalidateOnRefresh: true,
            },
          }
        );
      }

      // 2. IMAGE MASK ANIMATION
      if (imageRef.current) {
        gsap
          .matchMedia()
          .add("(width >= 64rem)", () => {
            gsap.fromTo(
              imageRef.current,
              {
                webkitMaskSize: "0%",
                maskSize: "0%",
              },
              {
                webkitMaskSize: "80%",
                maskSize: "80%",
                ease: "power2.out",
                scrollTrigger: {
                  trigger: imageRef.current,
                  start: "top 90%",
                  end: "50% top",
                  // markers: true,
                  // toggleActions: "play none none none",
                  scrub: 1,
                  invalidateOnRefresh: true,
                },
              }
            );
          })
          .add("(width < 64rem)", () => {
            gsap.fromTo(
              imageRef.current,
              {
                webkitMaskSize: "0%",
                maskSize: "0%",
              },
              {
                webkitMaskSize: "100%",
                maskSize: "100%",
                ease: "power2.out",
                scrollTrigger: {
                  trigger: imageRef.current,
                  start: "top 90%",
                  // toggleActions: "play none none none",
                  scrub: 1,
                  invalidateOnRefresh: true,
                },
              }
            );
          });
      }
    });

    return () => ctx.revert();
  }, []);

  return { textRef, imageRef };
}
