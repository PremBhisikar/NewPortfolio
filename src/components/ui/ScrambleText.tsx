"use client";

import React, { ElementType, useEffect, useRef, useState } from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/utils/cn";

// Constants
const CHARS =
  "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789!@#$%^&*()_+-=";

function generateGibberish(length: number) {
  return Array.from(
    { length },
    () => CHARS[Math.floor(Math.random() * CHARS.length)]
  ).join("");
}

const buttonVariants = cva(
  "cursor-pointer relative inline-flex items-center text-sm font-[550] uppercase tracking-[1px] fill-white text-white bg-transparent pb-[5px] transition-colors",
  {
    variants: {
      size: {
        small: "text-sm",
        medium: "text-base",
        large: "text-lg",
      },
      variant: {
        primary: "bg-transparent text-white hover:bg-transparent",
        outlined:
          "border-b border-[#FFFFFF30] text-white hover:border-[#E06100]",
      },
    },
    defaultVariants: {
      size: "medium",
      variant: "primary",
    },
  }
);

type AsProp<T extends ElementType> = {
  as?: T;
};

type PropsToOmit<T extends ElementType, P> = keyof (AsProp<T> & P);

type PolymorphicComponentProps<
  T extends ElementType,
  Props = {}
> = React.PropsWithChildren<Props & AsProp<T>> &
  Omit<React.ComponentPropsWithoutRef<T>, PropsToOmit<T, Props>>;

type ScrambleTextBaseProps = {
  text: string;
  variant?: VariantProps<typeof buttonVariants>["variant"];
  size?: VariantProps<typeof buttonVariants>["size"];
  scrambleOnHoverDuration?: number;
  className?: string;
};

type ScrambleTextProps<T extends ElementType> = PolymorphicComponentProps<
  T,
  ScrambleTextBaseProps
>;

const ScrambleText = <T extends ElementType = "button">({
  as,
  text,
  variant = "outlined",
  size = "medium",
  scrambleOnHoverDuration = 1000,
  className = "",
  ...rest
}: ScrambleTextProps<T>) => {
  const Component = as || "button";

  const [displayText, setDisplayText] = useState("");
  const isHovering = useRef(false);
  const animationRef = useRef<number | null>(null);
  const frame = useRef(0);
  const elapsed = useRef(0);
  const speedFactor = 5;

  const animateText = (direction: "in" | "out") => {
    frame.current = 0;
    elapsed.current = 0;

    const totalFrames = 5;
    let isScramblingComplete = false;

    const animate = () => {
      elapsed.current += 1;

      if (elapsed.current < speedFactor) {
        animationRef.current = requestAnimationFrame(animate);
        return;
      }

      elapsed.current = 0;

      const progress =
        direction === "in"
          ? frame.current / totalFrames
          : 1 - frame.current / totalFrames;

      const length = Math.floor(progress * text.length);

      const scrambled = text
        .split("")
        .map(() => generateGibberish(1))
        .join("");

      setDisplayText(scrambled);

      if (progress >= 1) {
        isScramblingComplete = true;
      }

      if (isScramblingComplete) {
        setDisplayText(text);
      }

      if (frame.current < totalFrames) {
        frame.current++;
        animationRef.current = requestAnimationFrame(animate);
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
    setDisplayText(text);
  }, [text]);

  return (
    <Component
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
      className={cn(buttonVariants({ variant, size }), className)}
      {...rest}
    >
      <span className="invisible">{text}</span>
      <span className="absolute inset-0 text-nowrap overflow-hidden">
        {displayText}
      </span>
    </Component>
  );
};

export default ScrambleText;
