import { useEffect, useRef, useState } from "react";
import { useReducedMotion } from "motion/react";

export function useProjectCarousel(activeCategory) {
    const [canScrollLeft, setCanScrollLeft] = useState(false);
    const [canScrollRight, setCanScrollRight] = useState(false);

    const carouselRef = useRef(null);
    const reduceMotion = useReducedMotion();

    function updateScrollButtons() {
        const carousel = carouselRef.current;

        if (!carousel) return;

        setCanScrollLeft(carousel.scrollLeft > 2);

        setCanScrollRight(
            carousel.scrollLeft + carousel.clientWidth <
            carousel.scrollWidth - 2
        );
    }

    function scrollProjects(direction) {
        const carousel = carouselRef.current;

        if (!carousel) return;

        const cards = Array.from(carousel.children);

        if (!cards.length) return;

        const offsets = cards.map(
            (card) => card.offsetLeft - cards[0].offsetLeft
        );

        const currentPosition = carousel.scrollLeft;

        const target = direction > 0
            ? offsets.find((offset) => offset > currentPosition + 2)
            : [...offsets].reverse().find(
                (offset) => offset < currentPosition - 2
            );

        carousel.scrollTo({
            left: target ?? (
                direction > 0
                    ? carousel.scrollWidth - carousel.clientWidth
                    : 0
            ),
            behavior: reduceMotion ? "instant" : "smooth",
        });
    }

    useEffect(() => {
        const carousel = carouselRef.current;

        if (!carousel) return;

        carousel.scrollLeft = 0;

        updateScrollButtons();

        const observer = new ResizeObserver(updateScrollButtons);

        observer.observe(carousel);

        Array.from(carousel.children).forEach(
            (child) => observer.observe(child)
        );

        carousel.addEventListener(
            "scroll",
            updateScrollButtons,
            {passive: true}
        );

        return () => {
            observer.disconnect();

            carousel.removeEventListener(
                "scroll",
                updateScrollButtons
            );
        };
    }, [activeCategory]);

    return { carouselRef, canScrollLeft, canScrollRight, scrollProjects };
}
