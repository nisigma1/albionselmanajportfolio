"use client";

import {
  useEffect,
  useRef,
  type CSSProperties,
  type PointerEvent,
  type ReactNode,
} from "react";

type TiltProps = {
  children: ReactNode;
  className?: string;
  isReverse?: boolean;
  isRevese?: boolean;
  rotationFactor?: number;
};

export function Tilt({
  children,
  className,
  isReverse,
  isRevese,
  rotationFactor = 4,
}: TiltProps) {
  const elementRef = useRef<HTMLDivElement>(null);
  const frameRef = useRef(0);
  const reverse = isReverse ?? isRevese ?? false;

  const reset = () => {
    window.cancelAnimationFrame(frameRef.current);
    const element = elementRef.current;
    if (!element) return;
    element.style.transform =
      "perspective(1100px) rotateX(0deg) rotateY(0deg)";
  };

  const handlePointerMove = (event: PointerEvent<HTMLDivElement>) => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      return;
    }

    const element = elementRef.current;
    if (!element) return;
    // Measure the stationary wrapper so the animation cannot amplify itself.
    const bounds = event.currentTarget.getBoundingClientRect();
    if (!bounds.width || !bounds.height) return;
    const x = Math.max(-0.5, Math.min(0.5, (event.clientX - bounds.left) / bounds.width - 0.5));
    const y = Math.max(-0.5, Math.min(0.5, (event.clientY - bounds.top) / bounds.height - 0.5));
    const direction = reverse ? -1 : 1;
    const strength = rotationFactor * (event.pointerType === "touch" ? 0.5 : 1);

    window.cancelAnimationFrame(frameRef.current);
    frameRef.current = window.requestAnimationFrame(() => {
      const rotateX = y * strength * -direction;
      const rotateY = x * strength * direction;
      element.style.transform =
        `perspective(1100px) rotateX(${rotateX}deg) rotateY(${rotateY}deg)`;
    });
  };

  useEffect(
    () => () => {
      window.cancelAnimationFrame(frameRef.current);
    },
    [],
  );

  return (
    <div
      className={className}
      onPointerDown={handlePointerMove}
      onPointerMove={handlePointerMove}
      onPointerUp={reset}
      onPointerLeave={reset}
      onPointerCancel={reset}
      style={{ touchAction: "pan-y pinch-zoom" }}
    >
      <div
        ref={elementRef}
        className="tilt-surface"
        style={
          {
            transform: "perspective(1100px) rotateX(0deg) rotateY(0deg)",
          } as CSSProperties
        }
      >
        {children}
      </div>
    </div>
  );
}
