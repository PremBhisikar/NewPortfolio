import { useEffect, useRef, useState } from "react";
import { generateGibberish } from "@/utils/generateGibberish";

type Props = { line_1: string; line_2: string };

export default function useLetsTalkAnim({ line_1, line_2 }: Props) {
  const [text1, setText1] = useState(line_1);
  const [text2, setText2] = useState(line_2);
  const isHovering = useRef(false);
  const animationRef = useRef<number | null>(null);
  const frame = useRef(0);

  const animateText = (direction: "in" | "out") => {
    frame.current = 0;

    const animate = () => {
      frame.current++;
      const progress =
        direction === "in" ? frame.current / 20 : 1 - frame.current / 20;
      const length1 = Math.floor(progress * line_1.length);
      const length2 = Math.floor(progress * line_2.length);

      const newText1 = line_1
        .split("")
        .map((char, i) => generateGibberish(1))
        .join("");

      const newText2 = line_2
        .split("")
        .map((char, i) => generateGibberish(1))
        .join("");

      setText1(newText1);
      setText2(newText2);

      const isDone =
        direction === "in"
          ? length1 >= line_1.length && length2 >= line_2.length
          : length1 <= 0 && length2 <= 0;

      if (!isDone) {
        animationRef.current = requestAnimationFrame(animate);
      } else {
        setText1(line_1);
        setText2(line_2);
      }
    };

    animationRef.current = requestAnimationFrame(animate);
  };

  const handleMouseEnter = () => {
    isHovering.current = true;
    if (animationRef.current) cancelAnimationFrame(animationRef.current);
    animateText("in");
  };

  const handleMouseLeave = () => {
    isHovering.current = false;
    if (animationRef.current) cancelAnimationFrame(animationRef.current);
    animateText("out");
  };

  useEffect(() => {
    return () => {
      if (animationRef.current) cancelAnimationFrame(animationRef.current);
    };
  }, []);

  return {
    text1,
    text2,
    handleMouseEnter,
    handleMouseLeave,
    isHovering: isHovering.current,
  };
}
