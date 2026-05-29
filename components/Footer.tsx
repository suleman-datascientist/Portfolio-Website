"use client";
import { useState } from "react";

const contactItems = [
  { icon: "mail", label: "Email", value: "khadijakashif917@gmail.com" },
  { icon: "phone_iphone", label: "Phone / WhatsApp", value: "+92 336 0779042" },
  { icon: "location_on", label: "Location", value: "Faisalabad, Pakistan • Remote OK" },
  { icon: "schedule", label: "Availability", value: "Open to PKT / flexible timezone roles" }
];

export default function Footer() {
  const [sent, setSent] = useState(false);
  return (
    <footer id="contact" className="bg-neutral-950 text-white py-section-padding px-6 md:px-margin-desktop relative overflow-hidden">
      <div className="max-w-[1200px] mx-auto">
        <div className="flex flex-col items-center text-center gap-4 mb-20">
          <span className="bg-navy-accent/10 border border-navy-accent/30 px-6 py-2 rounded-full text-label-md text-navy-accent uppercase tracking-widest font-semibold">
            Get in Touch
          </span>
          <h2 className="text-headline-xl md:text-[48px]">
            Let&apos;s work <span className="text-tertiary-accent font-bold italic">together</span>
          </h2>
        </div>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20">
          <div className="space-y-12">
            <p className="text-body-lg text-white/70 max-w-lg">
              I&apos;m currently <span className="text-white font-bold">open to freelancing opportunities</span> — one-off projects, ongoing retainers, or long-term contracts. Let&apos;s chat!
            </p>
            <div className="space-y-6">
              {contactItems.map((c) => (
                <div
                  key={c.label}
                  className="bg-neutral-900/50 border border-white/5 p-6 rounded-2xl flex items-center gap-6 hover:border-navy-accent/30 transition-colors"
                >
                  <div className="w-12 h-12 bg-white/5 rounded-xl flex items-center justify-center text-tertiary-accent">
                    <span className="material-symbols-outlined">{c.icon}</span>
                  </div>
                  <div>
                    <p className="text-xs uppercase tracking-widest text-white/40 mb-1">{c.label}</p>
                    <p className="text-body-md">{c.value}</p>
                  </div>
                </div>
              ))}
              <div className="bg-neutral-900/50 border border-white/5 p-6 rounded-2xl flex flex-col gap-4 hover:border-navy-accent/30 transition-colors mt-6">
                <p className="text-xs uppercase tracking-widest text-white/40">Connect on Socials</p>
                <div className="flex items-center gap-4">
                  <Social bg="#25D366" path="M.057 24l1.687-6.163a11.867 11.867 0 0 1-1.587-5.946C.16 5.335 5.495 0 12.05 0a11.817 11.817 0 0 1 8.413 3.488 11.824 11.824 0 0 1 3.48 8.414c-.003 6.557-5.338 11.892-11.893 11.892a11.9 11.9 0 0 1-5.688-1.448L.057 24z" title="WhatsApp" />
                  <Social bg="#1877F2" path="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" title="Facebook" />
                  <Social
                    gradient
                    path="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.791-4-4s1.791-4 4-4 4 1.791 4 4-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"
                    title="Instagram"
                  />
                  <Social bg="#0077B5" path="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z" title="LinkedIn" />
                  <Social bg="#000" path="M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.43.372.823 1.102.823 2.222 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12" title="GitHub" />
                </div>
              </div>
            </div>
          </div>
          <div className="bg-neutral-900/40 border border-white/5 rounded-[40px] p-8 md:p-10">
            <form
              className="space-y-6"
              onSubmit={(e) => {
                e.preventDefault();
                setSent(true);
                setTimeout(() => setSent(false), 4000);
              }}
            >
              <Field label="Your Name" placeholder="e.g. Sarah Johnson" type="text" required />
              <Field label="Your Email" placeholder="sarah@company.com" type="email" required />
              <div className="space-y-2">
                <label className="text-label-md text-white/60 uppercase tracking-widest text-xs">Opportunity Type</label>
                <select className="w-full bg-black/40 border border-white/10 rounded-xl px-6 py-4 focus:border-navy-accent focus:ring-0 outline-none transition-colors text-white">
                  <option className="bg-neutral-900">Select one...</option>
                  <option className="bg-neutral-900">Freelance Project</option>
                  <option className="bg-neutral-900">Full-time Role</option>
                  <option className="bg-neutral-900">Consulting</option>
                </select>
              </div>
              <div className="space-y-2">
                <label className="text-label-md text-white/60 uppercase tracking-widest text-xs">Message</label>
                <textarea
                  className="w-full bg-black/40 border border-white/10 rounded-xl px-6 py-4 focus:border-navy-accent focus:ring-0 outline-none transition-colors text-white placeholder:text-white/20"
                  placeholder="Tell me about the role or project..."
                  rows={4}
                  required
                />
              </div>
              <button
                type="submit"
                className="w-full bg-navy-accent text-white text-label-md uppercase tracking-widest py-5 rounded-xl hover:opacity-90 active:scale-[0.98] transition-all shadow-lg shadow-navy-accent/20 mt-4"
              >
                {sent ? "Message Sent ✓" : "Send Message"}
              </button>
            </form>
          </div>
        </div>
        <div className="mt-20 pt-8 border-t border-white/10 flex flex-col md:flex-row justify-between items-center gap-6">
          <p className="text-label-sm text-white/40 uppercase tracking-widest">
            © 2026 KHADJA KASHIF. All rights reserved.
          </p>
          <div className="flex items-center gap-6 text-white/40 text-label-sm">
            <a href="#" className="hover:text-navy-accent transition-colors">Privacy</a>
            <a href="#" className="hover:text-navy-accent transition-colors">Terms</a>
          </div>
        </div>
      </div>
    </footer>
  );
}

function Field({ label, ...rest }: { label: string } & React.InputHTMLAttributes<HTMLInputElement>) {
  return (
    <div className="space-y-2">
      <label className="text-label-md text-white/60 uppercase tracking-widest text-xs">{label}</label>
      <input
        {...rest}
        className="w-full bg-black/40 border border-white/10 rounded-xl px-6 py-4 focus:border-navy-accent focus:ring-0 outline-none transition-colors text-white placeholder:text-white/20"
      />
    </div>
  );
}

function Social({ bg, gradient, path, title }: { bg?: string; gradient?: boolean; path: string; title: string }) {
  const style = gradient
    ? { background: "linear-gradient(45deg,#f9ce34,#ee2a7b,#6228d7)" }
    : { background: bg };
  return (
    <a
      href="#"
      title={title}
      style={style}
      className="w-10 h-10 rounded-full flex items-center justify-center hover:scale-110 transition-transform shadow-lg"
    >
      <svg className="w-5 h-5 fill-white" viewBox="0 0 24 24">
        <path d={path} />
      </svg>
    </a>
  );
}
