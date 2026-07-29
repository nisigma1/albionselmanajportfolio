"use client";

import { useEffect, useRef } from "react";

type ParticleShape = "circle" | "capsule";

type AntigravityProps = {
  count?: number;
  magnetRadius?: number;
  ringRadius?: number;
  waveSpeed?: number;
  waveAmplitude?: number;
  particleSize?: number;
  lerpSpeed?: number;
  color?: string;
  autoAnimate?: boolean;
  particleVariance?: number;
  rotationSpeed?: number;
  depthFactor?: number;
  pulseSpeed?: number;
  particleShape?: ParticleShape;
  fieldStrength?: number;
};

type Particle = {
  x: number;
  y: number;
  targetX: number;
  targetY: number;
  size: number;
  phase: number;
  depth: number;
  angle: number;
};

export function Antigravity({
  count = 330,
  magnetRadius = 14,
  ringRadius = 12,
  waveSpeed = 1,
  waveAmplitude = 1.9,
  particleSize = 2,
  lerpSpeed = 0.1,
  color,
  autoAnimate = false,
  particleVariance = 1,
  rotationSpeed = 0,
  depthFactor = 1,
  pulseSpeed = 3,
  particleShape = "capsule",
  fieldStrength = 10,
}: AntigravityProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) {
      return;
    }

    const context = canvas.getContext("2d");
    if (!context) {
      return;
    }

    let frameId = 0;
    let lastFrameTime = 0;
    let width = 0;
    let height = 0;
    let time = 0;
    let previousTime = 0;
    let isVisible = true;
    let particles: Particle[] = [];
    const pointer = {
      active: false,
      x: 0,
      y: 0,
    };

    let particleColor =
      color ||
      getComputedStyle(canvas).getPropertyValue("--particle-field").trim() ||
      "#446d34";
    const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    const createParticles = () => {
      const effectiveCount = width < 620 ? Math.min(count, 72) : count;
      particles = Array.from({ length: effectiveCount }, (_, index) => {
        const goldenAngle = Math.PI * (3 - Math.sqrt(5));
        const radius = Math.sqrt((index + 0.5) / effectiveCount);
        const theta = index * goldenAngle;
        const targetX = width / 2 + Math.cos(theta) * radius * width * 0.46;
        const targetY = height / 2 + Math.sin(theta) * radius * height * 0.46;
        const variance = 1 + (Math.sin(index * 12.9898) * 0.5 + 0.5) * particleVariance;

        return {
          x: targetX,
          y: targetY,
          targetX,
          targetY,
          size: particleSize * variance,
          phase: index * 0.37,
          depth: 0.55 + (index % 17) / 17,
          angle: theta,
        };
      });
    };

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      width = Math.max(1, rect.width);
      height = Math.max(1, rect.height);
      const ratio = Math.min(window.devicePixelRatio || 1, 1.5);
      canvas.width = Math.floor(width * ratio);
      canvas.height = Math.floor(height * ratio);
      context.setTransform(ratio, 0, 0, ratio, 0, 0);
      createParticles();
    };

    const setPointer = (clientX: number, clientY: number) => {
      const rect = canvas.getBoundingClientRect();
      pointer.active = true;
      pointer.x = clientX - rect.left;
      pointer.y = clientY - rect.top;
    };

    const handlePointerMove = (event: PointerEvent) => {
      setPointer(event.clientX, event.clientY);
    };

    const handlePointerLeave = () => {
      pointer.active = false;
    };

    const drawCapsule = (particle: Particle, alpha: number) => {
      const length = particle.size * 3.15;
      const radius = particle.size * 0.78;
      context.save();
      context.translate(particle.x, particle.y);
      context.rotate(particle.angle);
      context.globalAlpha = alpha;
      context.fillStyle = particleColor;
      context.beginPath();
      context.roundRect(-length / 2, -radius, length, radius * 2, radius);
      context.fill();
      context.restore();
    };

    const drawCircle = (particle: Particle, alpha: number) => {
      context.globalAlpha = alpha;
      context.fillStyle = particleColor;
      context.beginPath();
      context.arc(particle.x, particle.y, particle.size, 0, Math.PI * 2);
      context.fill();
    };

    const render = (timestamp = 0) => {
      if (!isVisible || document.hidden) {
        frameId = 0;
        previousTime = 0;
        return;
      }

      if (timestamp - lastFrameTime < 32) {
        frameId = window.requestAnimationFrame(render);
        return;
      }
      lastFrameTime = timestamp;

      const elapsed = previousTime
        ? Math.min((timestamp - previousTime) / 1000, 0.032)
        : 0.016;
      previousTime = timestamp;
      time += elapsed;
      context.clearRect(0, 0, width, height);
      context.globalCompositeOperation = "source-over";

      const orbitX = width / 2 + Math.cos(time * waveSpeed * 0.8) * width * 0.16;
      const orbitY = height / 2 + Math.sin(time * waveSpeed * 0.66) * height * 0.16;
      const magnetX = autoAnimate ? orbitX : pointer.x;
      const magnetY = autoAnimate ? orbitY : pointer.y;
      const magnetActive = autoAnimate || pointer.active;
      const influenceRadius = Math.max(width, height) * (magnetRadius / 100);
      const ringDistance = Math.min(width, height) * (ringRadius / 100);

      for (const particle of particles) {
        const wave =
          Math.sin(time * pulseSpeed + particle.phase) *
          waveAmplitude *
          particle.depth *
          depthFactor;
        let desiredX =
          particle.targetX +
          Math.cos(particle.phase + time * rotationSpeed) * wave;
        let desiredY =
          particle.targetY +
          Math.sin(particle.phase + time * rotationSpeed) * wave;

        if (magnetActive) {
          const dx = desiredX - magnetX;
          const dy = desiredY - magnetY;
          const distance = Math.hypot(dx, dy) || 1;

          if (distance < influenceRadius) {
            const force = (1 - distance / influenceRadius) * fieldStrength;
            const ringPull = (ringDistance - distance) * 0.08;
            desiredX += (dx / distance) * force * ringPull;
            desiredY += (dy / distance) * force * ringPull;
            particle.angle = Math.atan2(dy, dx);
          }
        }

        particle.x += (desiredX - particle.x) * lerpSpeed;
        particle.y += (desiredY - particle.y) * lerpSpeed;

        const alpha =
          0.28 +
          Math.sin(time * pulseSpeed + particle.phase) * 0.13 +
          particle.depth * 0.34;

        if (particleShape === "capsule") {
          drawCapsule(particle, alpha);
        } else {
          drawCircle(particle, alpha);
        }
      }

      context.globalAlpha = 1;
      frameId = window.requestAnimationFrame(render);
    };

    const drawStillFrame = () => {
      render();
      window.cancelAnimationFrame(frameId);
      frameId = 0;
    };

    const handleResize = () => {
      resize();
      if (prefersReducedMotion) {
        drawStillFrame();
      }
    };

    const startAnimation = () => {
      if (prefersReducedMotion || frameId || !isVisible || document.hidden) {
        return;
      }
      previousTime = 0;
      lastFrameTime = 0;
      frameId = window.requestAnimationFrame(render);
    };

    const handleVisibilityChange = () => {
      if (document.hidden) {
        window.cancelAnimationFrame(frameId);
        frameId = 0;
        previousTime = 0;
        lastFrameTime = 0;
      } else {
        startAnimation();
      }
    };

    const intersectionObserver = new IntersectionObserver(
      ([entry]) => {
        isVisible = entry?.isIntersecting ?? true;
        if (isVisible) {
          startAnimation();
        } else {
          window.cancelAnimationFrame(frameId);
          frameId = 0;
          previousTime = 0;
          lastFrameTime = 0;
        }
      },
      { rootMargin: "160px" },
    );

    const themeObserver = new MutationObserver(() => {
      if (!color) {
        particleColor =
          getComputedStyle(canvas).getPropertyValue("--particle-field").trim() ||
          particleColor;
      }
    });

    resize();
    canvas.addEventListener("pointermove", handlePointerMove);
    canvas.addEventListener("pointerleave", handlePointerLeave);
    window.addEventListener("resize", handleResize);
    document.addEventListener("visibilitychange", handleVisibilityChange);
    intersectionObserver.observe(canvas);
    themeObserver.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ["data-theme"],
    });
    if (prefersReducedMotion) {
      drawStillFrame();
    } else {
      startAnimation();
    }

    return () => {
      window.cancelAnimationFrame(frameId);
      canvas.removeEventListener("pointermove", handlePointerMove);
      canvas.removeEventListener("pointerleave", handlePointerLeave);
      window.removeEventListener("resize", handleResize);
      document.removeEventListener("visibilitychange", handleVisibilityChange);
      intersectionObserver.disconnect();
      themeObserver.disconnect();
    };
  }, [
    autoAnimate,
    color,
    count,
    depthFactor,
    fieldStrength,
    lerpSpeed,
    magnetRadius,
    particleShape,
    particleSize,
    particleVariance,
    pulseSpeed,
    ringRadius,
    rotationSpeed,
    waveAmplitude,
    waveSpeed,
  ]);

  return <canvas ref={canvasRef} className="antigravity-canvas" aria-hidden="true" />;
}
