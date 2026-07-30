import { useEffect, useRef } from "react";

const glowSize = 420;

export default function CursorGlow() {
  const glowRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const finePointerQuery = window.matchMedia("(pointer: fine) and (hover: hover)");
    const desktopViewportQuery = window.matchMedia("(min-width: 768px)");
    const reducedMotionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");

    if (
      !finePointerQuery.matches ||
      !desktopViewportQuery.matches ||
      reducedMotionQuery.matches
    ) {
      return;
    }

    const glow = glowRef.current;

    if (!glow) {
      return;
    }

    let targetX = window.innerWidth / 2;
    let targetY = window.innerHeight / 2;
    let currentX = targetX;
    let currentY = targetY;
    let animationFrame = 0;
    let visible = false;

    const render = () => {
      currentX += (targetX - currentX) * 0.16;
      currentY += (targetY - currentY) * 0.16;

      glow.style.transform = `translate3d(${currentX - glowSize / 2}px, ${
        currentY - glowSize / 2
      }px, 0)`;
      animationFrame = window.requestAnimationFrame(render);
    };

    const handlePointerMove = (event: PointerEvent) => {
      if (event.pointerType !== "mouse") {
        return;
      }

      targetX = event.clientX;
      targetY = event.clientY;

      if (!visible) {
        visible = true;
        currentX = targetX;
        currentY = targetY;
        glow.style.opacity = "1";
        animationFrame = window.requestAnimationFrame(render);
      }
    };

    const handlePointerLeave = () => {
      visible = false;
      glow.style.opacity = "0";
      window.cancelAnimationFrame(animationFrame);
      animationFrame = 0;
    };

    window.addEventListener("pointermove", handlePointerMove, { passive: true });
    document.addEventListener("mouseleave", handlePointerLeave);

    return () => {
      window.removeEventListener("pointermove", handlePointerMove);
      document.removeEventListener("mouseleave", handlePointerLeave);
      window.cancelAnimationFrame(animationFrame);
    };
  }, []);

  return <div ref={glowRef} className="cursor-glow" aria-hidden="true" />;
}
