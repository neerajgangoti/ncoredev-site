"use client";
import { useEffect, useState } from "react";
import Image from "next/image";
import { WhatsAppIcon } from "./Icons";

const links = [
  { id: "learn", label: "What you learn" },
  { id: "courses", label: "Courses" },
  { id: "modules", label: "Modules" },
  { id: "contact", label: "Contact" },
];

export default function Nav({ waHref }) {
  const [active, setActive] = useState("");

  useEffect(() => {
    const onScroll = () => {
      if (window.scrollY < 200) return setActive("");
      let current = "";
      for (const l of links) {
        const el = document.getElementById(l.id);
        if (el && el.getBoundingClientRect().top <= 140) current = l.id;
      }
      setActive(current);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header className="nav">
      <a href="#top" className="brand" onClick={() => setActive("")}>
        <Image src="/logo.png" alt="NCoreDev" width={170} height={52} priority />
      </a>
      <nav>
        {links.map((l) => (
          <a key={l.id} href={`#${l.id}`} onClick={() => setActive(l.id)} className={active === l.id ? "active" : ""} aria-current={active === l.id ? "true" : undefined}>
            {l.label}
          </a>
        ))}
      </nav>
      <a className="btn sm" href={waHref}><WhatsAppIcon size={18} /> WhatsApp us</a>
    </header>
  );
}
