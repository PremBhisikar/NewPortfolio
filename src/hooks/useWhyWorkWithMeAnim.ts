import { useRef } from "react";
import { useGSAP } from "@gsap/react";
import { ScrollTrigger } from "gsap/ScrollTrigger";

type Props = {};

export default function useWhyWorkWithMeAnim() {
  const sectionRef = useRef<HTMLElement | null>(null);

  useGSAP(() => {
    const trigger = ScrollTrigger.create({
      trigger: sectionRef.current,
      start: "top center",
      end: "bottom center",
      onEnter: () => document.body.classList.add("dark"),
      onLeaveBack: () => document.body.classList.remove("dark"),
    });

    return () => {
      trigger.kill();
      document.body.classList.remove("dark");
    };
  }, []);

  return { sectionRef };
}
