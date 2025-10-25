import { useRef } from "react";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";

type Props = {};

export default function useProjectSectionAnim() {
  const headerRef = useRef<HTMLDivElement | null>(null);
  const containerRef = useRef<HTMLDivElement | null>(null);
  const horizontalRef = useRef<HTMLDivElement | null>(null);

  useGSAP(() => {
    const horizontalElement = horizontalRef.current;
    const totalScrollWidth = horizontalElement?.scrollWidth || 0;
    const viewportWidth = window.innerWidth;

    if (!horizontalElement) return;

    gsap.to(horizontalElement, {
      x: () => `-${totalScrollWidth - viewportWidth}px`,
      ease: "none",
      scrollTrigger: {
        trigger: containerRef.current,
        start: "top top",
        end: () => `+=${horizontalElement.scrollWidth - window.innerWidth}`, // scroll distance
        pin: true,
        scrub: 1,
        anticipatePin: 1,
        // Add this for smoother transitions
        invalidateOnRefresh: true,
      },
    });

    // Animate header up slightly on scroll
    gsap.to(headerRef.current, {
      y: -40,
      ease: "none",
      scrollTrigger: {
        trigger: containerRef.current,
        start: "top top",
        end: "bottom top",
        scrub: 1,
        invalidateOnRefresh: true,
      },
    });
  }, []);

  // useLayoutEffect(() => {
  //   const ctx = gsap.context(() => {
  //     const horizontalElement = horizontalRef.current;
  //     const totalScrollWidth = horizontalElement?.scrollWidth || 0;
  //     const viewportWidth = window.innerWidth;

  //     if (!horizontalElement) return;

  //     gsap
  //       .matchMedia()
  //       .add("(min-width: 1024px)", () => {
  //         gsap.to(horizontalElement, {
  //           x: () => `-${totalScrollWidth - viewportWidth}px`,
  //           ease: "none",
  //           scrollTrigger: {
  //             trigger: containerRef.current,
  //             start: "top top",
  //             end: () =>
  //               `+=${horizontalElement.scrollWidth - window.innerWidth}`, // scroll distance
  //             pin: true,
  //             scrub: 1,
  //             anticipatePin: 1,
  //             // Add this for smoother transitions
  //             invalidateOnRefresh: true,
  //           },
  //         });

  //         // Animate header up slightly on scroll
  //         gsap.to(headerRef.current, {
  //           y: -40,
  //           ease: "none",
  //           scrollTrigger: {
  //             trigger: containerRef.current,
  //             start: "top top",
  //             end: "bottom top",
  //             scrub: 1,
  //             invalidateOnRefresh: true,
  //           },
  //         });
  //       })
  //       .add("(max-width: 1023px)", () => {
  //         // Reset transformations set by GSAP on smaller screens for smaller screens
  //         gsap.set(horizontalElement, { clearProps: "all" });
  //         gsap.set(headerRef.current, { clearProps: "all" });
  //       });
  //   });

  //   return () => ctx.revert();
  // }, []);

  return { headerRef, containerRef, horizontalRef };
}
