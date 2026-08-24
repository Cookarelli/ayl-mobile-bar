"use client";

import Image from "next/image";
import { useState } from "react";

import { menuFilters, menuSections, menuVisualFeature, type MenuFilter } from "@/data/menu";

export function MenuExperience() {
  const [filter, setFilter] = useState<MenuFilter>("All");
  const sections = menuSections.filter((section) => filter === "All" || section.filter === filter);

  return (
    <>
      <div className="menu-controls" role="toolbar" aria-label="Filter menu items">
        {menuFilters.map((item) => (
          <button
            aria-pressed={filter === item}
            className={`menu-filter${filter === item ? " active" : ""}`}
            key={item}
            onClick={() => setFilter(item)}
            type="button"
          >
            {item}
          </button>
        ))}
      </div>

      <div className="editorial-menu" aria-live="polite">
        {sections.map((section) => (
          <div className="menu-story-group" key={section.id}>
            {section.id === "island-mix" && filter === "All" ? (
              <figure className="menu-visual-feature">
                <Image src={menuVisualFeature.image} alt={menuVisualFeature.imageAlt} width={4032} height={3024} />
                <figcaption>
                  <span>{menuVisualFeature.eyebrow}</span>
                  <strong>{menuVisualFeature.title}</strong>
                  <p>{menuVisualFeature.caption}</p>
                </figcaption>
              </figure>
            ) : null}
            <section className={`menu-story menu-story--${section.layout}`}>
              {section.image ? <div className="menu-story-media"><Image src={section.image.src} alt={section.image.alt} width={4032} height={3024} /></div> : null}
              <div className="menu-story-copy">
                <p className="menu-story-kicker">{section.subtitle}</p>
                <h2>{section.title}</h2>
                {section.description ? <p className="menu-story-description">{section.description}</p> : null}
                {section.itemLabel ? <p className="menu-item-label">{section.itemLabel}</p> : null}
                {section.items.length > 0 ? (
                  <div className="menu-story-items">
                    {section.items.map((item) => <span key={item}>{item}</span>)}
                  </div>
                ) : null}
              </div>
            </section>
          </div>
        ))}
      </div>
    </>
  );
}
