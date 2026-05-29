const tools = [
  { label: "Data Analytics", value: 90 },
  { label: "Performance Marketing", value: 85 },
  { label: "Social Strategy", value: 92 },
  { label: "Content Optimization", value: 80 }
];

function Ring({ value }: { value: number }) {
  const circumference = 2 * Math.PI * 40;
  const offset = circumference - (value / 100) * circumference;
  return (
    <div className="relative w-24 h-24 flex items-center justify-center">
      <svg className="w-full h-full -rotate-90">
        <circle className="text-white/20" cx="48" cy="48" fill="transparent" r="40" stroke="currentColor" strokeWidth="6" />
        <circle
          className="stroke-tertiary-accent"
          cx="48"
          cy="48"
          fill="transparent"
          r="40"
          stroke="currentColor"
          strokeDasharray={circumference}
          strokeDashoffset={offset}
          strokeWidth="6"
          strokeLinecap="round"
        />
      </svg>
      <span className="absolute text-label-md text-tertiary-accent font-bold">{value}%</span>
    </div>
  );
}

export default function About() {
  return (
    <section
      className="px-6 md:px-margin-desktop bg-navy-accent relative z-20 text-white rounded-b-[80px] -mt-20 py-16 rounded-t-[80px]"
      id="about"
    >
      <div className="max-w-[1200px] mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">
          <div className="flex flex-col gap-10">
            <div className="space-y-4">
              <h2 className="text-headline-xl font-bold border-b border-white/20 pb-4">Hi, I&apos;m Khadija</h2>
              <p className="text-body-lg opacity-90">
                A results-driven marketing strategist bridging the gap between data science and creative storytelling.
              </p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div className="space-y-2">
                <span className="text-label-md uppercase tracking-widest inline-block bg-white text-black px-4 py-1 rounded">
                  Education
                </span>
                <p className="text-headline-md">BS Data Science (GCUF)</p>
              </div>
              <div className="space-y-2">
                <span className="text-label-md uppercase tracking-widest inline-block bg-white text-black px-4 py-1 rounded">
                  Experience
                </span>
                <p className="text-headline-md">3+ Years Expertise</p>
              </div>
            </div>
            <div className="space-y-6">
              <span className="text-label-md uppercase tracking-widest inline-block bg-white text-black px-4 py-1 rounded">
                Awards &amp; Certifications
              </span>
              <ul className="space-y-4">
                <li className="flex gap-4 items-start">
                  <span className="material-symbols-outlined mt-1 text-tertiary-accent">workspace_premium</span>
                  <div>
                    <p className="text-body-md font-bold">Critical Thinking in AI Era</p>
                    <p className="text-label-sm opacity-80">HP Foundation</p>
                  </div>
                </li>
                <li className="flex gap-4 items-start">
                  <span className="material-symbols-outlined mt-1 text-tertiary-accent">emoji_events</span>
                  <div>
                    <p className="text-body-md font-bold">20th International Kangaroo Linguistic 2023</p>
                    <p className="text-label-sm opacity-80">IKLC Achievement</p>
                  </div>
                </li>
              </ul>
            </div>
          </div>
          <div className="bg-white/10 backdrop-blur-md rounded-[40px] p-8 md:p-10 flex flex-col gap-10">
            <div>
              <h4 className="text-label-md uppercase tracking-widest opacity-70 mb-6">Tools Expertise</h4>
              <div className="grid grid-cols-2 gap-8">
                {tools.map((t) => (
                  <div key={t.label} className="flex flex-col items-center gap-3">
                    <Ring value={t.value} />
                    <span className="text-label-sm text-center">{t.label}</span>
                  </div>
                ))}
              </div>
            </div>
            <div className="space-y-4">
              <h4 className="text-label-md uppercase tracking-widest opacity-70">Tools Used</h4>
              <p className="text-body-md">Google Ads, Meta Business Suite, SEO Tools, Analytics, AI Content Tools</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
