type LineSidebarItem = {
  href: string;
  label: string;
  sectionId: string;
};

type LineSidebarProps = {
  activeSection: string;
  items: readonly LineSidebarItem[];
};

export function LineSidebar({ activeSection, items }: LineSidebarProps) {
  return (
    <nav className="line-sidebar" aria-label="Section navigation">
      <ul className="line-sidebar__list">
        {items.map((item, index) => {
          return (
            <li className="line-sidebar__item" key={item.sectionId}>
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
