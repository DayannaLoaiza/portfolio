"use client";

import { useState } from "react";
import type { NavLink } from "@/types/common";
import "./NavLinks.css";

interface NavLinksProps {
  label: string;
  links: NavLink[];
}

export function NavLinks({ label, links }: NavLinksProps) {
  const [activeHash, setActiveHash] = useState("#home");

  const handleClick = (href: string) => {
    setActiveHash(href);
  };

  return (
    <nav className="nav-links" aria-label={label}>
      {links.map((link) => (
        <a
          key={link.href}
          className={`nav-links__item${activeHash === link.href ? " nav-links__item--active" : ""}`}
          href={link.href}
          onClick={() => handleClick(link.href)}
        >
          {link.label}
        </a>
      ))}
    </nav>
  );
}
