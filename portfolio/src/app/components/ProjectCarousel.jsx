"use client";

import { useState } from "react";
import Image from "next/image";
import styles from "../main/App.module.css";

export default function ProjectCarousel({ images, projectName }) {
  const [activeIndex, setActiveIndex] = useState(0);
  const activeImage = images[activeIndex];
  const hasMultipleImages = images.length > 1;

  function showPreviousImage() {
    setActiveIndex((currentIndex) =>
      currentIndex === 0 ? images.length - 1 : currentIndex - 1
    );
  }

  function showNextImage() {
    setActiveIndex((currentIndex) =>
      currentIndex === images.length - 1 ? 0 : currentIndex + 1
    );
  }

  return (
    <figure
      className={styles.projectCarousel}
      aria-label={`Imagens do projeto ${projectName}`}
    >
      <div className={styles.projectCarouselImage}>
        <Image
          src={activeImage.src}
          alt={activeImage.alt}
          fill
          sizes="(max-width: 900px) 100vw, 1080px"
          priority={activeIndex === 0}
        />

        {hasMultipleImages && (
          <div className={styles.carouselControls}>
            <button
              type="button"
              onClick={showPreviousImage}
              aria-label="Imagem anterior"
            >
              &lt;
            </button>
            <button
              type="button"
              onClick={showNextImage}
              aria-label="Próxima imagem"
            >
              &gt;
            </button>
          </div>
        )}
      </div>

      <figcaption className={styles.carouselCaption}>
        <span>{activeImage.caption || activeImage.alt}</span>
        {hasMultipleImages && (
          <div className={styles.carouselDots} aria-label="Selecionar imagem">
            {images.map((image, index) => (
              <button
                type="button"
                key={image.src}
                className={index === activeIndex ? styles.activeDot : undefined}
                onClick={() => setActiveIndex(index)}
                aria-label={`Mostrar imagem ${index + 1}`}
                aria-current={index === activeIndex}
              />
            ))}
          </div>
        )}
      </figcaption>
    </figure>
  );
}
