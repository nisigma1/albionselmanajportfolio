"use client";

import { useCallback, useEffect, useRef, type PointerEvent } from "react";

type LineSidebarItem = {
  href: string;
  label: string;
  sectionId: string;
};

type LineSidebarProps = {
  activeSection: string;
  items: LineSidebarItem[];
};

const smooth = (value: number) => value * value * (3 - 2 * value);

export function LineSidebar({ activeSection, items }: LineSidebarProps) {
  const listRef = useRef<HTMLUListElement>(null);
  const itemRefs = useRef<(HTMLLIElement | null)[]>([]);
  const targetsRef = useRef<number[]>([]);
  const currentRef = useRef<number[]>([]);
  const frameRef = useRef<number | null>(null);
  const lastFrameRef = useRef(0);

  const runFrame = useCallback((now: number) => {
    const elapsed = Math.min((now - lastFrameRef.current) / 1000, 0.05);
    lastFrameRef.current = now;
    const easing = 1 - Math.exp(-elapsed / 0.1);
    let moving = false;

    itemRefs.current.forEach((item, index) => {
      if (!item) return;
      const target = Math.max(targetsRef.current[index] ?? 0, activeSection === items[index]?.sectionId ? 1 : 0);
      const current = currentRef.current[index] ?? 0;
      const next = current + (target - current) * easing;
      const settled = Math.abs(target - next) < 0.002;
      const value = settled ? target : next;
      currentRef.current[index] = value;
      item.style.setProperty("--effect", value.toFixed(3));
      if (!settled) moving = true;
    });

    frameRef.current = moving ? requestAnimationFrame(runFrame) : null;
  }, [activeSection, items]);

  const startLoop = useCallback(() => {
    if (frameRef.current !== null) return;
    lastFrameRef.current = performance.now();
    frameRef.current = requestAnimationFrame(runFrame);
  }, [runFrame]);

  const handlePointerMove = useCallback((event: PointerEvent<HTMLUListElement>) => {
    const list = listRef.current;
    if (!list) return;
    const pointerY = event.clientY - list.getBoundingClientRect().top;

    itemRefs.current.forEach((item, index) => {
      if (!item) return;
      const center = item.offsetTop + item.offsetHeight / 2;
      const proximity = Math.max(0, 1 - Math.abs(pointerY - center) / 102);
      targetsRef.current[index] = smooth(proximity);
    });
    startLoop();
  }, [startLoop]);

  const handlePointerLeave = useCallback(() => {
    targetsRef.current = items.map(() => 0);
    startLoop();
  }, [items, startLoop]);

  useEffect(() => {
    startLoop();
  }, [activeSection, startLoop]);

  useEffect(() => () => {
    if (frameRef.current !== null) cancelAnimationFrame(frameRef.current);
  }, []);

  return (
    <nav className="line-sidebar" aria-label="Section navigation">
      <ul
        ref={listRef}
        className="line-sidebar__list"
        onPointerMove={handlePointerMove}
        onPointerLeave={handlePointerLeave}
      >
        {items.map((item, index) => (
          <li
            className="line-sidebar__item"
            key={item.sectionId}
            ref={(element) => { itemRefs.current[index] = element; }}
          >
            <span className="line-sidebar__marker" aria-hidden="true" />
            <a
              className="line-sidebar__label"
              href={item.href}
              aria-current={activeSection === item.sectionId ? "location" : undefined}
            >
              <span className="line-sidebar__index">{String(index + 1).padStart(2, "0")}</span>
              <span>{item.label}</span>
            </a>
          </li>
        ))}
      </ul>
    </nav>
  );
}
