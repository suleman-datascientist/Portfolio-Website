const skills = [
  {
    icon: "📱",
    title: "Social Media Management",
    items: [
      "Content calendars & scheduling",
      "Platform management",
      "Multi-channel strategy",
      "Community engagement & moderation",
      "Influencer partnership management"
    ]
  },
  {
    icon: "✍️",
    title: "Content & Copywriting",
    items: [
      "Compelling social copy",
      "App store listings",
      "Email communications",
      "SEO-optimized blog writing",
      "Brand voice & tone development"
    ]
  },
  {
    icon: "💰",
    title: "Paid Advertising",
    items: [
      "Meta & LinkedIn Ads",
      "Targeted campaigns",
      "Budget & A/B testing",
      "Conversion rate optimization (CRO)",
      "Retargeting & funnel strategy"
    ]
  },
  {
    icon: "🎨",
    title: "Graphic Design (Canva)",
    items: [
      "Visual content creation",
      "Promotional graphics",
      "Social media templates",
      "Presentation & pitch deck design",
      "Brand identity kits (Canva-based)"
    ]
  },
  {
    icon: "🔍",
    title: "SEO & B2B Marketing",
    items: [
      "Keyword research",
      "Competitor analysis",
      "Lead generation",
      "On-page & technical SEO audits",
      "LinkedIn outbound automation"
    ]
  },
  {
    icon: "💡",
    title: "Strategy & Planning",
    items: [
      "Brand positioning",
      "Content audits",
      "Retention strategy",
      "Competitor benchmarking",
      "Market trend forecasting"
    ]
  }
];

export default function Skills() {
  return (
    <section id="expertise" className="py-section-padding bg-white relative z-0">
      <div className="max-w-[1200px] mx-auto px-6 md:px-margin-desktop">
        <div className="flex flex-col items-center text-center gap-4 mb-20">
          <span className="bg-navy-accent text-white px-8 py-3 rounded-full text-label-md shadow-sm">
            Skills &amp; Expertise
          </span>
          <h2 className="text-headline-xl md:text-[48px] text-primary font-bold">
            What I bring to your <span className="text-tertiary-accent italic">brand</span>
          </h2>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-gutter">
          {skills.map((s) => (
            <div
              key={s.title}
              className="rounded-3xl flex flex-col items-start text-left gap-4 hover:-translate-y-2 transition-all duration-300 shadow-2xl border border-white/10 p-8 bg-[#1c1b1b] hover:scale-[1.02] hover:shadow-[0px_40px_80px_rgba(0,0,0,0.25)] aspect-square"
            >
              <span className="text-5xl">{s.icon}</span>
              <h3 className="text-headline-md font-bold text-white">{s.title}</h3>
              <ul className="text-white/70 space-y-1 text-sm list-none">
                {s.items.map((it) => (
                  <li key={it} className="flex items-start">
                    <span className="text-tertiary-accent mr-2">•</span>
                    {it}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
