"use client";
import { useState } from "react";

export default function Lessons({ lessons }) {
  const [open, setOpen] = useState(0);
  return (
    <div className="lessons">
      {lessons.map((l, i) => (
        <div key={l.title} className={"lesson" + (open === i ? " open" : "")}>
          <button aria-expanded={open === i} onClick={() => setOpen(open === i ? -1 : i)}>
            <span className="lnum">{i + 1}</span>
            <span className="ltitle">{l.title}</span>
            <span className="lmeta">{l.time}</span>
          </button>
          {open === i && (
            <ul>
              {l.topics.map((t) => (
                <li key={t}>{t}</li>
              ))}
            </ul>
          )}
        </div>
      ))}
    </div>
  );
}
