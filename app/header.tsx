"use client";

import Link from "next/link";
import Image from "next/image";
import { useRef, useState } from "react";
import { ArrowUpRight, Menu, X } from "lucide-react";
import { appUrl } from "./site";

export default function Header() {
  const [open, setOpen] = useState(false);
  const menu = useRef<HTMLButtonElement>(null);
  return (
    <header
      className="topbar"
      onKeyDown={(event) => {
        if (open && event.key === "Escape") {
          setOpen(false);
          menu.current?.focus();
        }
      }}
    >
      <div className="wrap top-row">
        <Link
          href="/"
          aria-label="LiftIt home"
          className="wordmark"
          onClick={() => setOpen(false)}
        >
          <Image src="/icon-192x192.png" alt="" width="40" height="40" />
          Lift<span>It</span>
          <small>.fit</small>
        </Link>
        <button
          ref={menu}
          aria-label="Menu"
          aria-expanded={open}
          aria-controls="primary"
          className="menu"
          onClick={() => setOpen(!open)}
        >
          {open ? <X /> : <Menu />}
        </button>
        <nav id="primary" className={open ? "expanded" : ""} aria-label="Main">
          {Object.entries({
            Features: "/#features",
            Tools: "/tools",
            Exercises: "/exercises",
            Install: "/install",
            Pricing: "/#pricing",
            FAQ: "/#faq",
          }).map(([title, href]) => (
            <Link key={href} href={href} onClick={() => setOpen(false)}>
              {title}
            </Link>
          ))}
        </nav>
        <a className="button small" href={appUrl}>
          Open app <ArrowUpRight size={17} />
        </a>
      </div>
    </header>
  );
}
