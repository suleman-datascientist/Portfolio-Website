"use client";
import { useEffect, useRef, useState } from "react";

function useCount(target: number, duration = 2000, decimals = 0, start = false) {
  const [val, setVal] = useState(0);
  useEffect(() => {
    if (!start) return;
    let raf = 0;
    let s: number | null = null;
    const step = (t: number) => {
      if (s === null) s = t;
      const p = Math.min((t - s) / duration, 1);
      setVal(p * target);
      if (p < 1) raf = requestAnimationFrame(step);
    };
    raf = requestAnimationFrame(step);
    return () => cancelAnimationFrame(raf);
  }, [target, duration, start]);
  return val.toLocaleString(undefined, {
    minimumFractionDigits: decimals,
    maximumFractionDigits: decimals
  });
}

const avatars = [
  "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=160&h=160&fit=crop",
  "https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=160&h=160&fit=crop",
  "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=160&h=160&fit=crop",
  "https://images.unsplash.com/photo-1502685104226-ee32379fefbe?w=160&h=160&fit=crop"
];

export default function Performance() {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const obs = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            setVisible(true);
            obs.disconnect();
          }
        });
      },
      { threshold: 0.2 }
    );
    if (ref.current) obs.observe(ref.current);
    return () => obs.disconnect();
  }, []);

  const hours = useCount(124.5, 2000, 1, visible);
  const members = useCount(4, 1500, 0, visible);

  return (
    <section className="py-section-padding bg-surface-container-low relative overflow-hidden" id="strategic-performance">
      <div className="max-w-[1200px] mx-auto px-6 md:px-margin-desktop">
        <div className="flex flex-col items-center text-center gap-4 mb-16">
          <span className="px-6 py-2 rounded-full bg-navy-accent text-white text-label-md uppercase tracking-widest">
            Performance
          </span>
          <h2 className="text-headline-xl md:text-[48px] text-primary font-bold">
            Strategic <span className="text-tertiary-accent italic">Performance</span>
          </h2>
        </div>
        <div
          ref={ref}
          className={`max-w-4xl mx-auto bg-white rounded-[32px] border border-outline-variant/30 shadow-2xl p-8 md:p-12 ${
            visible ? "dashboard-visible" : "dashboard-hidden"
          }`}
        >
          <div className="flex justify-between items-center mb-10">
            <h3 className="text-headline-md text-primary font-bold">Marketing Activities</h3>
            <button className="w-10 h-10 flex items-center justify-center rounded-xl border border-outline-variant/30 text-secondary hover:bg-surface-container-high transition-colors">
              <span className="material-symbols-outlined">filter_list</span>
            </button>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-12">
            <div className="bg-surface-container-lowest border border-outline-variant/20 p-8 rounded-3xl">
              <p className="text-label-md text-secondary uppercase tracking-wider mb-2">CRO</p>
              <div className="flex items-baseline gap-2 mb-6">
                <span className="text-5xl font-bold text-primary tabular-nums">{hours}</span>
                <span className="text-xl text-secondary">%</span>
              </div>
              <div className="h-3 w-full bg-surface-container-high rounded-full overflow-hidden flex mb-6">
                <div
                  className="h-full bg-navy-accent transition-all duration-[2000ms] ease-out"
                  style={{ width: visible ? "45%" : "0%" }}
                />
                <div
                  className="h-full bg-tertiary-accent transition-all duration-[2000ms] ease-out delay-100"
                  style={{ width: visible ? "35%" : "0%" }}
                />
                <div
                  className="h-full bg-secondary-container transition-all duration-[2000ms] ease-out delay-200"
                  style={{ width: visible ? "20%" : "0%" }}
                />
              </div>
              <div className="flex flex-wrap gap-4">
                <Legend color="bg-navy-accent" label="Strategy" />
                <Legend color="bg-tertiary-accent" label="Creative" />
                <Legend color="bg-secondary-container" label="Execution" />
              </div>
            </div>
            <div className="bg-surface-container-lowest border border-outline-variant/20 p-8 rounded-3xl flex flex-col justify-between">
              <div>
                <p className="text-label-md text-secondary uppercase tracking-wider mb-2">FOLLOWERS</p>
                <div className="flex items-baseline gap-2">
                  <span className="text-5xl font-bold text-primary tabular-nums">{members}</span>
                  <span className="text-xl text-secondary">Millions</span>
                </div>
              </div>
              <div className="flex items-center mt-8">
                <div className="flex -space-x-4">
                  {avatars.map((src, i) => (
                    <div key={i} className="w-14 h-14 rounded-full border-4 border-white bg-surface-container-high overflow-hidden">
                      <img alt="Follower" className="w-full h-full object-cover" src={src} />
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
          <div className="bg-navy-accent rounded-[24px] p-8 flex flex-col md:flex-row items-center justify-between gap-6 overflow-hidden relative">
            <div className="absolute top-0 right-0 w-32 h-32 bg-white/5 rounded-full blur-2xl -translate-y-1/2 translate-x-1/2" />
            <h4 className="text-white text-2xl font-bold relative z-10">Boost your campaign performance</h4>
            <a
              href="#contact"
              className="bg-white text-navy-accent px-8 py-4 rounded-full font-bold flex items-center gap-2 hover:scale-105 transition-transform active:scale-95 shadow-lg relative z-10"
            >
              Start Now
              <span className="material-symbols-outlined">arrow_forward</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

function Legend({ color, label }: { color: string; label: string }) {
  return (
    <div className="flex items-center gap-2">
      <div className={`w-3 h-3 rounded-full ${color}`} />
      <span className="text-sm text-secondary">{label}</span>
    </div>
  );
}
