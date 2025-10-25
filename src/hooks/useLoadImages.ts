import { useEffect, useRef, useState } from "react";

type Props = {
  images: string[];
  delay?: number;
};

export default function useLoadImages({ images, delay = 500 }: Props) {
  const timeoutsRef = useRef<NodeJS.Timeout[]>([]);
  const [imagesLoaded, setImagesLoaded] = useState<boolean[]>(
    new Array(images.length).fill(false)
  );

  useEffect(() => {
    const loadImage = (src: string, index: number) => {
      const img = new Image();

      const handleImageLoad = () => {
        const timeout = setTimeout(
          () =>
            setImagesLoaded((prevImagesLoaded) =>
              prevImagesLoaded.map((imageLoaded, idx) =>
                index === idx ? true : imageLoaded
              )
            ),
          delay
        );

        timeoutsRef.current.push(timeout);
      };

      if (img.complete) {
        handleImageLoad();
      } else {
        img.onload = () => {
          handleImageLoad();
        };
      }
      img.src = src;
    };

    images.forEach((image, idx) => loadImage(image, idx));

    return () => {
      timeoutsRef.current.forEach(clearTimeout);
      timeoutsRef.current = [];
    };
  }, [images, delay]);

  return { imagesLoaded };
}
