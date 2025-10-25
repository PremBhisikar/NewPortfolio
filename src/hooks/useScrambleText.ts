// import { useEffect, useState } from "react";

// const CHARS =
//   "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789!@#$%^&*()_+-=";

// function generateGibberish(length: number) {
//   return Array.from(
//     { length },
//     () => CHARS[Math.floor(Math.random() * CHARS.length)]
//   ).join("");
// }

// export default function useScrambleText(
//   text: string,
//   isActive: boolean,
//   duration = 1000
// ) {
//   const [displayedText, setDisplayedText] = useState(text);

//   useEffect(() => {
//     if (!isActive) return;

//     let frame = 0;
//     const totalFrames = 20;
//     const frameDuration = duration / totalFrames;

//     const interval = setInterval(() => {
//       frame++;
//       const progress = frame / totalFrames;

//       const scrambled = text
//         .split("")
//         .map((char, i) => {
//           if (char === " ") return " ";
//           return i < Math.floor(progress * text.length)
//             ? char
//             : generateGibberish(1);
//         })
//         .join("");

//       setDisplayedText(scrambled);

//       if (frame === totalFrames) {
//         clearInterval(interval);
//         setDisplayedText(text); // Reset to original
//       }
//     }, frameDuration);

//     return () => clearInterval(interval);
//   }, [isActive, text, duration]);

//   return displayedText;
// }

// -----------------------

import { useEffect, useState } from "react";

const CHARS =
  "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789!@#$%^&*()_+-=";

function generateGibberish(length: number) {
  return Array.from(
    { length },
    () => CHARS[Math.floor(Math.random() * CHARS.length)]
  ).join("");
}

export default function useScrambleText(
  text: string,
  isActive: boolean,
  duration = 1000
) {
  const [displayedText, setDisplayedText] = useState(text);

  useEffect(() => {
    if (!isActive) return;

    let frame = 0;
    const totalFrames = 20;
    const frameDuration = duration / totalFrames;

    const interval = setInterval(() => {
      frame++;
      const progress = frame / totalFrames;

      // const scrambled = text
      //   .split("")
      //   .map((char, i) => {
      //     if (char === " ") return " ";
      //     return i < Math.floor(progress * text.length)
      //       ? char
      //       : generateGibberish(1);
      //   })
      //   .join("");
      const scrambled = text
        .split("")
        .map(() => generateGibberish(1)) // Generate gibberish for all characters
        .join("");

      setDisplayedText(scrambled);

      if (frame === totalFrames) {
        clearInterval(interval);
        setDisplayedText(text); // Reset to original
      }
    }, frameDuration);

    return () => clearInterval(interval);
  }, [isActive, text, duration]);

  return displayedText;
}
