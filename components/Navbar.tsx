"use client";
import { useState } from "react";

const links = [
  { label: "Work", href: "#work" },
  { label: "About", href: "#about" },
  { label: "Expertise", href: "#expertise" },
  { label: "Process", href: "#process" },
  { label: "Contact", href: "#contact" }
];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  return (
    <nav className="fixed top-0 w-full z-50 bg-black/90 backdrop-blur-xl border-b border-white/10 shadow-[0px_10px_30px_rgba(0,0,0,0.5)]">
      <div className="max-w-[1200px] mx-auto flex justify-between items-center px-6 md:px-margin-desktop h-20">
        <a href="#" className="text-headline-md font-bold text-white tracking-tight flex flex-col leading-none">
          KHADJA KASHIF
          <span className="text-label-sm text-navy-accent uppercase tracking-widest mt-0.5 font-medium">
            EXPERT DIGITAL MARKETER
          </span>
        </a>
        <div className="hidden md:flex items-center gap-8">
          {links.map((l, i) => (
            <a
              key={l.label}
              href={l.href}
              className={`text-label-md transition-colors pb-1 ${
                i === 0
                  ? "text-white border-b-2 border-white"
                  : "text-white/70 hover:text-white"
              }`}
            >
              {l.label}
            </a>
          ))}
        </div>
        <a
          href="#contact"
          className="hidden md:inline-block bg-navy-accent text-white px-8 py-3 rounded-full text-label-md hover:opacity-90 active:scale-95 transition-all duration-200 shadow-sm"
        >
          Hire Me
        </a>
        <button
          aria-label="Menu"
          onClick={() => setOpen(!open)}
          className="md:hidden text-white"
        >
          <span className="material-symbols-outlined">{open ? "close" : "menu"}</span>
        </button>
      </div>
      {open && (
        <div className="md:hidden bg-black border-t border-white/10 px-6 py-6 flex flex-col gap-4">
          {links.map((l) => (
            <a key={l.label} href={l.href} onClick={() => setOpen(false)} className="text-white/80 text-label-md">
              {l.label}
            </a>
          ))}
          <a href="#contact" onClick={() => setOpen(false)} className="bg-navy-accent text-white px-6 py-3 rounded-full text-label-md text-center">
            Hire Me
          </a>
        </div>
      )}
    </nav>
  );
}
