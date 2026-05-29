export default function CTA() {
  return (
    <section className="py-section-padding px-6 md:px-margin-desktop bg-white">
      <div className="max-w-[1200px] mx-auto bg-primary-container/5 rounded-[60px] p-12 md:p-20 text-center flex flex-col items-center gap-8 relative overflow-hidden border border-outline-variant/30">
        <div className="absolute top-0 left-0 w-64 h-64 bg-navy-accent/10 rounded-full -translate-x-1/2 -translate-y-1/2 blur-3xl" />
        <div className="absolute bottom-0 right-0 w-64 h-64 bg-tertiary-accent/10 rounded-full translate-x-1/2 translate-y-1/2 blur-3xl" />
        <h2 className="text-headline-xl md:text-[48px] font-bold relative z-10">
          Ready to <span className="text-navy-accent">Elevate</span> your Brand?
        </h2>
        <p className="text-body-lg text-secondary max-w-xl relative z-10">
          Let&apos;s collaborate to build a marketing engine that doesn&apos;t just look good, but delivers exceptional results.
        </p>
        <a
          href="#contact"
          className="bg-navy-accent text-white px-12 py-5 rounded-full text-headline-md hover:scale-105 transition-all duration-300 shadow-xl relative z-10"
        >
          Start a Project
        </a>
      </div>
    </section>
  );
}
