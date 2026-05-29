"use client";
import { useEffect, useRef, useState } from "react";

type MediaKind = "image" | "video";

export default function Showreel() {
  const [url, setUrl] = useState<string | null>(null);
  const [kind, setKind] = useState<MediaKind | null>(null);
  const [dragOver, setDragOver] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    fetch("/api/uploads")
      .then((r) => r.json())
      .then((data: Record<string, string>) => {
        if (data["showreel"]) {
          const u = data["showreel"];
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
    form.append("slot", "showreel");
    const res = await fetch("/api/upload", { method: "POST", body: form });
    if (!res.ok) { setError("Upload failed"); return; }
    const { url: newUrl } = await res.json();
    setKind(isVideo ? "video" : "image");
    setUrl(newUrl + "?t=" + Date.now());
  };

  const remove = async () => {
    await fetch("/api/uploads?slot=showreel", { method: "DELETE" });
    setUrl(null);
    setKind(null);
  };

  return (
    <section className="py-section-padding px-6 md:px-margin-desktop bg-white">
      <div className="max-w-[1200px] mx-auto">
        <div className="flex justify-between items-end mb-16">
          <div className="flex flex-col gap-4">
            <span className="text-label-md text-navy-accent tracking-widest uppercase">Hello !</span>
            <h2 className="text-headline-xl md:text-[48px] font-bold text-primary">Welcome</h2>
          </div>
          {url && (
            <div className="hidden md:flex gap-3">
              <button onClick={() => inputRef.current?.click()} className="px-5 py-2 rounded-full border border-outline-variant/40 text-sm hover:bg-surface-container-low transition">
                Replace
              </button>
              <button onClick={remove} className="px-5 py-2 rounded-full bg-red-500/10 text-red-600 text-sm hover:bg-red-500/20 transition">
                Remove
              </button>
            </div>
          )}
        </div>

        <input ref={inputRef} type="file" accept="image/*,video/*" className="hidden" onChange={(e) => handleFile(e.target.files?.[0])} />

        <div
          onDragOver={(e) => { e.preventDefault(); setDragOver(true); }}
          onDragLeave={() => setDragOver(false)}
          onDrop={(e) => { e.preventDefault(); setDragOver(false); handleFile(e.dataTransfer.files?.[0]); }}
          className={`relative aspect-video rounded-[40px] overflow-hidden border shadow-2xl transition-all ${
            dragOver ? "border-navy-accent ring-4 ring-navy-accent/30 scale-[1.01]" : "border-white/50"
          }`}
        >
          {url && kind === "image" && <img src={url} alt="Project showcase" className="w-full h-full object-cover" />}
          {url && kind === "video" && <video src={url} controls playsInline className="w-full h-full object-cover bg-black" />}
          {!url && (
            <button
              type="button"
              onClick={() => inputRef.current?.click()}
              className="w-full h-full flex flex-col items-center justify-center gap-4 bg-gradient-to-br from-surface-container-low to-surface-container-high border-2 border-dashed border-outline-variant/40 hover:border-navy-accent hover:bg-primary/5 transition-colors group"
            >
              <div className="w-24 h-24 rounded-full bg-white shadow-2xl flex items-center justify-center group-hover:scale-110 transition-transform">
                <span className="material-symbols-outlined text-navy-accent text-5xl" style={{ fontVariationSettings: '"FILL" 1' }}>upload</span>
              </div>
              <div className="text-center">
                <p className="text-headline-md font-semibold text-primary">Upload your showreel</p>
                <p className="text-body-md text-on-surface-variant mt-2">Click to browse or drag &amp; drop a video or image here</p>
                <p className="text-label-sm text-on-surface-variant/70 uppercase tracking-widest mt-3">MP4 · MOV · WEBM · JPG · PNG · up to 200MB</p>
              </div>
            </button>
          )}
        </div>

        {error && <p className="mt-4 text-sm text-red-600 text-center">{error}</p>}

        {url && (
          <div className="md:hidden flex gap-3 mt-6 justify-center">
            <button onClick={() => inputRef.current?.click()} className="px-5 py-2 rounded-full border border-outline-variant/40 text-sm">Replace</button>
            <button onClick={remove} className="px-5 py-2 rounded-full bg-red-500/10 text-red-600 text-sm">Remove</button>
          </div>
        )}
      </div>
    </section>
  );
}
