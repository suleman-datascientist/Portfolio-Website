"use client";
import { useEffect, useRef, useState } from "react";

const brands = [
  { name: "Dosa Delight", tag: "Traditional Food Restaurant", location: "Noida, India", icon: "location_on", desc: "Authentic traditional cuisine experience. Elevated their digital presence through mouth-watering content and local dining engagement.", chip: "bg-orange-500/10 text-orange-700" },
  { name: "Tech Brando", tag: "E-commerce", location: "Global Store", icon: "public", desc: "Scaling a digital storefront with high-conversion landing pages and strategic performance marketing for tech enthusiasts.", chip: "bg-blue-500/10 text-blue-700" },
  { name: "Xpert Group FZE LLC", tag: "E-commerce", location: "Middle East Market", icon: "language", desc: "Managing multi-channel e-commerce operations with a focus on supply chain visibility and automated customer acquisition.", chip: "bg-purple-500/10 text-purple-700" },
  { name: "Whatsell-Ai", tag: "E-chat Platform", location: "AI Solutions", icon: "bolt", desc: "Empowering sales through AI-driven conversational commerce. Streamlining customer interactions into measurable revenue.", chip: "bg-yellow-500/10 text-yellow-700" },
  { name: "Marketrategist", tag: "Software House", location: "Tech Agency", icon: "code", desc: "Bridging software development and marketing strategy. Building high-performance custom tools for modern brands.", chip: "bg-red-500/10 text-red-700" },
  { name: "Al-Naseer", tag: "Bakery Brand", location: "Local Market", icon: "location_on", desc: "Trusted bakery tradition meets modern digital branding. Expanding local reach through community-focused social campaigns.", chip: "bg-green-500/10 text-green-700" }
];

export default function Brands() {
  const [logos, setLogos] = useState<(string | null)[]>(Array(brands.length).fill(null));
  const inputs = useRef<(HTMLInputElement | null)[]>([]);

  useEffect(() => {
    fetch("/api/uploads")
      .then((r) => r.json())
      .then((data: Record<string, string>) => {
        const next = Array(brands.length).fill(null) as (string | null)[];
        for (let i = 0; i < brands.length; i++) {
          if (data[`brand-${i}`]) next[i] = data[`brand-${i}`] + "?t=" + Date.now();
        }
        setLogos(next);
      })
      .catch(() => {});
  }, []);

  const handleFile = async (i: number, file: File | undefined) => {
    if (!file || !file.type.startsWith("image/")) return;
    const form = new FormData();
    form.append("file", file);
    form.append("slot", `brand-${i}`);
    const res = await fetch("/api/upload", { method: "POST", body: form });
    if (!res.ok) return;
    const { url } = await res.json();
    const next = [...logos];
    next[i] = url + "?t=" + Date.now();
    setLogos(next);
  };

  const removeLogo = async (i: number, e: React.MouseEvent) => {
    e.stopPropagation();
    await fetch(`/api/uploads?slot=brand-${i}`, { method: "DELETE" });
    const next = [...logos];
    next[i] = null;
    setLogos(next);
  };

  return (
    <section id="work" className="py-section-padding bg-white relative overflow-hidden">
      <div className="max-w-[1200px] mx-auto px-6 md:px-margin-desktop">
        <div className="flex flex-col items-center text-center gap-4 mb-20">
          <span className="bg-navy-accent text-white px-8 py-3 rounded-full text-label-md shadow-sm">
            Impact &amp; Results
          </span>
          <h2 className="text-headline-xl md:text-[48px] text-primary font-bold">
            Brands I&apos;ve <span className="text-tertiary-accent italic">Grown</span>
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 pt-16">
          {brands.map((b, i) => (
            <div
              key={b.name}
              className="bg-surface-container-low rounded-3xl p-8 pt-16 border border-outline-variant/20 flex flex-col h-full hover:shadow-xl transition-shadow relative"
            >
              <input
                ref={(el) => { inputs.current[i] = el; }}
                type="file"
                accept="image/*"
                className="hidden"
                onChange={(e) => handleFile(i, e.target.files?.[0])}
              />
              <button
                type="button"
                onClick={() => inputs.current[i]?.click()}
                title={logos[i] ? "Replace logo" : "Upload logo"}
                className="group absolute left-1/2 -translate-x-1/2 -top-12 w-24 h-24 rounded-full bg-white border border-outline-variant/30 shadow-md flex items-center justify-center overflow-hidden hover:border-navy-accent hover:shadow-lg transition-all"
              >
                {logos[i] ? (
                  <>
                    <img src={logos[i] as string} alt={`${b.name} logo`} className="w-full h-full object-cover" />
                    <span className="absolute inset-0 flex items-center justify-center bg-black/50 text-white opacity-0 group-hover:opacity-100 transition-opacity">
                      <span className="material-symbols-outlined">edit</span>
                    </span>
                    <span
                      onClick={(e) => removeLogo(i, e)}
                      role="button"
                      aria-label="Remove logo"
                      className="absolute -top-1 -right-1 w-7 h-7 rounded-full bg-white shadow border border-outline-variant/40 text-red-600 items-center justify-center hidden group-hover:flex hover:bg-red-50"
                    >
                      <span className="material-symbols-outlined text-base">close</span>
                    </span>
                  </>
                ) : (
                  <div className="flex flex-col items-center justify-center text-on-surface-variant group-hover:text-navy-accent transition-colors">
                    <span className="material-symbols-outlined text-3xl">add_a_photo</span>
                    <span className="text-[9px] uppercase tracking-widest mt-0.5">Logo</span>
                  </div>
                )}
              </button>

              <div className="flex justify-center mb-4">
                <span className={`${b.chip} text-[10px] font-bold uppercase tracking-widest px-3 py-1 rounded-full`}>
                  {b.tag}
                </span>
              </div>
              <h3 className="text-headline-md mb-2">{b.name}</h3>
              <div className="flex items-center gap-1 text-secondary text-sm mb-4">
                <span className="material-symbols-outlined text-sm text-tertiary-accent">{b.icon}</span>
                <span>{b.location}</span>
              </div>
              <p className="text-body-md text-secondary mb-6 flex-grow">{b.desc}</p>
              <a href="#" className="text-navy-accent font-bold text-sm flex items-center gap-2 hover:gap-3 transition-all">
                View Project <span className="material-symbols-outlined text-sm text-tertiary-accent">arrow_forward</span>
              </a>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
