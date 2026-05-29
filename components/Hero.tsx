"use client";
import { useEffect, useRef, useState } from "react";

type MediaKind = "image" | "video";

export default function Hero() {
  const [url, setUrl] = useState<string | null>(null);
  const [kind, setKind] = useState<MediaKind | null>(null);
  const [dragOver, setDragOver] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    fetch("/api/uploads")
      .then((r) => r.json())
      .then((data: Record<string, string>) => {
        if (data["hero"]) {
          const u = data["hero"];
          const ext = u.split(".").pop()?.toLowerCase() || "";
          setKind(["mp4", "mov", "webm"].includes(ext) ? "video" : "image");
          setUrl(u + "?t=" + Date.now());
        }
      })
      .catch(() => {});
  }, []);

  const handleFile = async (file: File | undefined) => {
    setError(null);
    if (!file) return;
    const isImage = file.type.startsWith("image/");
    const isVideo = file.type.startsWith("video/");
    if (!isImage && !isVideo) { setError("Please upload an image or video file."); return; }
    if (file.size > 200 * 1024 * 1024) { setError("File too large (max 200MB)."); return; }

    const form = new FormData();
    form.append("file", file);
    form.append("slot", "hero");
    const res = await fetch("/api/upload", { method: "POST", body: form });
    if (!res.ok) { setError("Upload failed"); return; }
    const { url: newUrl } = await res.json();
    setKind(isVideo ? "video" : "image");
    setUrl(newUrl + "?t=" + Date.now());
  };

  const remove = async (e: React.MouseEvent) => {
    e.stopPropagation();
    await fetch("/api/uploads?slot=hero", { method: "DELETE" });
    setUrl(null);
    setKind(null);
  };

  return (
    <section className="pt-40 pb-section-padding px-6 md:px-margin-desktop bg-black relative z-10">
      <div className="max-w-[1200px] mx-auto grid grid-cols-1 md:grid-cols-2 gap-gutter items-center">
        <div className="flex flex-col gap-8">
          <h1 className="text-headline-xl md:text-[56px] leading-tight text-white">
            Accelerating{" "}
            <span className="font-bold text-navy-accent animate-pulse-glow">Brand Growth</span>{" "}
            through Data-Driven Marketing
          </h1>
          <p className="text-body-lg text-white/80 max-w-lg">
            Specializing in high-performance digital ecosystems that transform traffic into
            measurable revenue and sustainable brand equity.
          </p>
          <div className="flex flex-wrap gap-4 items-center">
            <a href="#work" className="bg-navy-accent text-white px-10 py-4 rounded-full text-label-md hover:opacity-90 transition-opacity shadow-lg">
              View My Work
            </a>
            <a href="#contact" className="border border-white/30 text-white px-10 py-4 rounded-full text-label-md hover:bg-white/10 transition-colors">
              Let&apos;s connect
            </a>
          </div>
        </div>

        <div className="relative group">
          <div className="absolute -inset-4 bg-navy-accent/20 rounded-3xl blur-3xl group-hover:bg-navy-accent/30 transition-colors duration-500" />
          <input
            ref={inputRef}
            type="file"
            accept="image/*,video/*"
            className="hidden"
            onChange={(e) => handleFile(e.target.files?.[0])}
          />
          <div
            onDragOver={(e) => { e.preventDefault(); setDragOver(true); }}
            onDragLeave={() => setDragOver(false)}
            onDrop={(e) => { e.preventDefault(); setDragOver(false); handleFile(e.dataTransfer.files?.[0]); }}
            className={`relative rounded-3xl overflow-hidden border-[12px] shadow-2xl aspect-[4/5] bg-gradient-to-br from-navy-accent/40 via-black to-black transition-all ${
              dragOver ? "border-navy-accent ring-4 ring-navy-accent/40" : "border-white/10"
            }`}
          >
            {url && kind === "image" && <img src={url} alt="Hero" className="w-full h-full object-cover" />}
            {url && kind === "video" && <video src={url} autoPlay muted loop playsInline className="w-full h-full object-cover bg-black" />}
            {!url && (
              <button
                type="button"
                onClick={() => inputRef.current?.click()}
                className="absolute inset-0 w-full h-full flex flex-col items-center justify-center gap-4 text-white/80 hover:text-white border-2 border-dashed border-white/30 hover:border-navy-accent hover:bg-navy-accent/10 transition-colors"
              >
                <div className="w-20 h-20 rounded-full bg-white/10 backdrop-blur-md flex items-center justify-center">
                  <span className="material-symbols-outlined text-4xl" style={{ fontVariationSettings: '"FILL" 1' }}>add_photo_alternate</span>
                </div>
                <div className="text-center px-6">
                  <p className="text-headline-md font-semibold">Upload your photo</p>
                  <p className="text-body-md opacity-70 mt-1">Click or drop an image / video</p>
                  <p className="text-label-sm uppercase tracking-widest opacity-50 mt-3">JPG · PNG · MP4 · MOV</p>
                </div>
              </button>
            )}
            {url && (
              <div className="absolute top-4 right-4 flex gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                <button onClick={() => inputRef.current?.click()} className="w-10 h-10 rounded-full bg-white/90 text-navy-accent flex items-center justify-center hover:bg-white shadow" title="Replace">
                  <span className="material-symbols-outlined text-base">edit</span>
                </button>
                <button onClick={remove} className="w-10 h-10 rounded-full bg-white/90 text-red-600 flex items-center justify-center hover:bg-white shadow" title="Remove">
                  <span className="material-symbols-outlined text-base">delete</span>
                </button>
              </div>
            )}
          </div>
          {error && <p className="absolute -bottom-8 left-0 right-0 text-sm text-red-400 text-center">{error}</p>}
        </div>
      </div>
    </section>
  );
}
