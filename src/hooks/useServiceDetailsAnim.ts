import { useLayoutEffect, useRef } from "react";
import gsap from "gsap";

type Props = {
  services: {
    phase: string;
    title: string;
    description: string;
    bullets: string[];
    image: string;
  }[];
};

export default function useServiceDetailsAnim({ services }: Props) {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const imageContainerRef = useRef<HTMLDivElement | null>(null);

  // useGSAP(
  //   () => {
  //     services.forEach((_, index) => {
  //       const triggerEl = document.querySelector(`#service-${index}`);
  //       const imageEl = imageContainerRef.current!.querySelector(
  //         `.image-${index}`
  //       ) as HTMLImageElement;

  //       if (index !== 0) {
  //         gsap.set(imageEl, {
  //           clipPath: "inset(100% 0% 0% 0%)",
  //           opacity: 1,
  //         });
  //       } else {
  //         gsap.set(imageEl, {
  //           clipPath: "inset(0% 0% 0% 0%)",
  //           opacity: 1,
  //         });
  //       }

  //       gsap.to(imageEl, {
  //         clipPath: "inset(0% 0% 0% 0%)",
  //         duration: 1.2,
  //         ease: "power2.out",
  //         scrollTrigger: {
  //           trigger: triggerEl,
  //           start: "top center",
  //           end: "bottom center",
  //           scrub: 1,
  //           // toggleActions: "play reverse play reverse",
  //           // toggleActions: "play none none none",
  //           // onEnter: () => {
  //           //   gsap.to(imageEl, {
  //           //     clipPath: "inset(0% 0% 0% 0%)",
  //           //     duration: 1.2,
  //           //     ease: "power2.out",
  //           //   });
  //           // },
  //           // onEnterBack: () => {
  //           //   gsap.to(imageEl, {
  //           //     clipPath: "inset(0% 0% 0% 0%)",
  //           //     duration: 1.2,
  //           //     ease: "power2.out",
  //           //   });
  //           // },
  //         },
  //       });
  //     });
  //   },
  //   { scope: containerRef }
  // );

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      gsap
        .matchMedia()
        .add("(min-width: 1024px)", () => {
          services.forEach((_, index) => {
            const triggerEl = document.querySelector(`#service-${index}`);
            const imageEl = imageContainerRef.current!.querySelector(
              `.image-${index}`
            ) as HTMLImageElement;

            if (index !== 0) {
              gsap.set(imageEl, {
                clipPath: "inset(100% 0% 0% 0%)",
                opacity: 1,
              });
            } else {
              gsap.set(imageEl, {
                clipPath: "inset(0% 0% 0% 0%)",
                opacity: 1,
              });
            }

            gsap.to(imageEl, {
              clipPath: "inset(0% 0% 0% 0%)",
              duration: 1.2,
              ease: "power2.out",
              scrollTrigger: {
                trigger: triggerEl,
                start: "top center",
                end: "bottom center",
                scrub: 1,
              },
            });
          });
        })
        .add("(max-width: 1023px)", () => {
          // Reset transformations set by GSAP on smaller screens for smaller screens
          services.forEach((_, index) => {
            const imageEl = imageContainerRef.current!.querySelector(
              `.image-${index}`
            ) as HTMLImageElement;

            gsap.set(imageEl, { clearProps: "all" });
          });
        });
    }, containerRef);

    return () => ctx.revert();
  }, [services]);

  return { containerRef, imageContainerRef };
}
