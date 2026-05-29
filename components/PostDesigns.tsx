"use client";
import { useEffect, useRef, useState } from "react";

const SLOT_COUNT = 12;

export default function PostDesigns() {
  const [images, setImages] = useState<(string | null)[]>(Array(SLOT_COUNT).fill(null));
  const inputs = useRef<(HTMLInputElement | null)[]>([]);

  useEffect(() => {
    fetch("/api/uploads")
      .then((r) => r.json())
      .then((data: Record<string, string>) => {
        const next = Array(SLOT_COUNT).fill(null) as (string | null)[];
        for (let i = 0; i < SLOT_COUNT; i++) {
          if (data[`post-${i}`]) next[i] = data[`post-${i}`] + "?t=" + Date.now();
        }
        setImages(next);
      })
      .catch(() => {});
  }, []);

  const handleFile = async (index: number, file: File | undefined) => {
    if (!file) return;
    const form = new FormData();
    form.append("file", file);
    form.append("slot", `post-${index}`);
    const res = await fetch("/api/upload", { method: "POST", body: form });
    if (!res.ok) return;
    const { url } = await res.json();
    const next = [...images];
    next[index] = url + "?t=" + Date.now();
    setImages(next);
  };

  const removeImage = async (index: number) => {
    await fetch(`/api/uploads?slot=post-${index}`, { method: "DELETE" });
    const next = [...images];
    next[index] = null;
    setImages(next);
  };

  return (
    <section className="py-section-padding bg-white relative overflow-hidden">
      <div className="max-w-[1200px] mx-auto px-6 md:px-margin-desktop">
        <div className="flex flex-col items-center text-center gap-4 mb-20">
          <span className="px-6 py-2 rounded-full bg-primary text-on-primary text-label-md uppercase tracking-widest font-semibold">
            Graphics
          </span>
          <h2 className="text-headline-xl md:text-[48px] text-primary font-bold">
            Captivating Post <span className="text-tertiary-accent italic">Designs</span>
          </h2>
          <p className="text-body-lg text-on-surface-variant max-w-2xl mt-4">
            Upload your project images to showcase scroll-stopping social media visuals.
          </p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {images.map((src, i) => (
            <div
              key={i}
              className="relative aspect-square rounded-3xl overflow-hidden group shadow-md hover:shadow-2xl transition-shadow"
            >
              <input
                ref={(el) => { inputs.current[i] = el; }}
                type="file"
                accept="image/*"
                className="hidden"
                onChange={(e) => handleFile(i, e.target.files?.[0])}
              />

              {src ? (
                <>
                  <img
                    src={src}
                    alt={`Post design ${i + 1}`}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex items-end justify-between p-3">
                    <button
                      onClick={() => inputs.current[i]?.click()}
                      className="bg-white/90 text-navy-accent text-xs font-semibold uppercase tracking-widest px-3 py-2 rounded-full hover:bg-white transition"
                    >
                      Replace
                    </button>
                    <button
                      onClick={() => removeImage(i)}
                      className="w-9 h-9 rounded-full bg-white/90 text-red-600 hover:bg-white flex items-center justify-center transition"
                    >
                      <span className="material-symbols-outlined text-base">delete</span>
                    </button>
                  </div>
                </>
              ) : (
                <button
                  type="button"
                  onClick={() => inputs.current[i]?.click()}
                  className="w-full h-full flex flex-col items-center justify-center gap-2 border-2 border-dashed border-outline-variant/40 bg-surface-container-low hover:bg-primary/5 hover:border-navy-accent transition-colors text-on-surface-variant hover:text-navy-accent"
                >
                  <span className="material-symbols-outlined text-4xl">add_photo_alternate</span>
                  <span className="text-label-sm uppercase tracking-widest">Upload</span>
                  <span className="text-xs text-on-surface-variant/70">JPG, PNG, WEBP</span>
                </button>
              )}
            </div>
          ))}
        </div>

        {images.some((s) => s) && (
          <div className="flex justify-center mt-10">
            <button
              onClick={async () => {
                await Promise.all(
                  images.map((_, i) => fetch(`/api/uploads?slot=post-${i}`, { method: "DELETE" }))
                );
                setImages(Array(SLOT_COUNT).fill(null));
              }}
              className="text-sm text-secondary hover:text-navy-accent underline underline-offset-4 transition-colors"
            >
              Clear all uploads
            </button>
          </div>
        )}
      </div>
    </section>
  );
}
