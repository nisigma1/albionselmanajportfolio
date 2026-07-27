"use client";

import { useRef, useState, type CSSProperties, type PointerEvent } from "react";

type LineSidebarItem = {
  href: string;
  label: string;
  sectionId: string;
};

type LineSidebarProps = {
  activeSection: string;
  items: readonly LineSidebarItem[];
};

const smooth = (value: number) => value * value * (3 - 2 * value);

export function LineSidebar({ activeSection, items }: LineSidebarProps) {
  const listRef = useRef<HTMLUListElement>(null);
  const itemRefs = useRef<(HTMLLIElement | null)[]>([]);
  const [effects, setEffects] = useState<number[]>(() => items.map(() => 0));

  const handlePointerMove = (event: PointerEvent<HTMLUListElement>) => {
    const list = listRef.current;
    if (!list) return;
    const pointerY = event.clientY - list.getBoundingClientRect().top;

    setEffects(items.map((_, index) => {
      const item = itemRefs.current[index];
      if (!item) return 0;
      const center = item.offsetTop + item.offsetHeight / 2;
      return smooth(Math.max(0, 1 - Math.abs(pointerY - center) / 102));
    }));
  };

  return (
    <nav className="line-sidebar" aria-label="Section navigation">
      <ul
        ref={listRef}
        className="line-sidebar__list"
        onPointerMove={handlePointerMove}
        onPointerLeave={() => setEffects(items.map(() => 0))}
      >
        {items.map((item, index) => {
          const effect = Math.max(effects[index] ?? 0, activeSection === item.sectionId ? 1 : 0);
          const style = { "--effect": effect.toFixed(3) } as CSSProperties;

          return (
            <li
              className="line-sidebar__item"
              key={item.sectionId}
              ref={(element) => { itemRefs.current[index] = element; }}
              style={style}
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
          );
        })}
      </ul>
    </nav>
  );
}
