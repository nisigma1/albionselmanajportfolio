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
  rotationFactor = 8,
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
    if (
      event.pointerType === "touch" ||
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      return;
    }

    const element = elementRef.current;
    if (!element) return;
    const bounds = element.getBoundingClientRect();
    const x = (event.clientX - bounds.left) / bounds.width - 0.5;
    const y = (event.clientY - bounds.top) / bounds.height - 0.5;
    const direction = reverse ? -1 : 1;

    window.cancelAnimationFrame(frameRef.current);
    frameRef.current = window.requestAnimationFrame(() => {
      const rotateX = y * rotationFactor * -direction;
      const rotateY = x * rotationFactor * direction;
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
      ref={elementRef}
      className={className}
      onPointerMove={handlePointerMove}
      onPointerLeave={reset}
      onPointerCancel={reset}
      style={
        {
          transform: "perspective(1100px) rotateX(0deg) rotateY(0deg)",
        } as CSSProperties
      }
    >
      {children}
    </div>
  );
}
