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
    element.style.setProperty("--tilt-x", "0deg");
    element.style.setProperty("--tilt-y", "0deg");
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
      element.style.setProperty(
        "--tilt-x",
        `${y * rotationFactor * -direction}deg`,
      );
      element.style.setProperty(
        "--tilt-y",
        `${x * rotationFactor * direction}deg`,
      );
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
          "--tilt-x": "0deg",
          "--tilt-y": "0deg",
        } as CSSProperties
      }
    >
      {children}
    </div>
  );
}
