import { SignedIn, SignedOut, SignInButton, SignUpButton, UserButton } from "@clerk/nextjs";
import { InstagramIcon, LinkedinIcon, XIcon, YoutubeIcon } from "lucide-react";
import Link from "next/link";

export default function LandingPage() {
  return (
    <div className="min-h-screen bg-[#fafaf9] text-[#0f0f0e] font-['Georgia',_serif] selection:bg-black selection:text-white">

      {/* ── Nav ── */}
      <header className="fixed top-0 left-0 right-0 z-50">
        <div className="max-w-[1200px] mx-auto px-6 h-[58px] flex items-center justify-between">
          <span className="text-[15px] font-semibold tracking-[-0.02em] font-sans">
            Linq<span className="text-[#1a5cf8]">AI</span>
          </span>
          <nav className="hidden md:flex items-center gap-8">
            {["Platform", "Workflow", "Security", "Pricing"].map((item) => (
              <a
                key={item}
                href="#"
                className="text-[13.5px] text-[#6b6b68] hover:text-[#0f0f0e] transition-colors duration-150 font-sans tracking-[-0.01em]"
              >
                {item}
              </a>
            ))}
          </nav>
          <div className="flex items-center gap-3">

  <SignedOut>
    <SignInButton mode="redirect">
      <button className="text-[13px] text-[#6b6b68] hover:text-[#0f0f0e] transition-colors font-sans font-medium tracking-[-0.01em]">
        Sign in
      </button>
    </SignInButton>

    <SignUpButton mode="redirect">
      <button className="bg-[#0f0f0e] text-white text-[13px] px-4 py-[7px] rounded-[5px] hover:bg-[#2a2a28] transition-colors font-sans font-medium tracking-[-0.01em]">
        Create account
      </button>
    </SignUpButton>
  </SignedOut>

  <SignedIn>
    <UserButton afterSignOutUrl="/" />
  </SignedIn>

</div>
        </div>
      </header>

      <main>
        {/* ── 1. Hero ── */}
        <section className="pt-[140px] pb-[120px] px-6">
          <div className="max-w-[1200px] mx-auto">
            <div className="max-w-[760px]">
              <p className="text-[12px] tracking-[0.08em] uppercase text-[#1a5cf8] mb-7 font-sans font-medium">
                Publishing Infrastructure
              </p>
              <h1 className="text-[clamp(3rem,6.5vw,5.2rem)] leading-[1.04] tracking-[-0.04em] font-normal mb-7 text-[#0f0f0e]">
                Publishing infrastructure<br />
                for teams that post<br />
                <em className="text-[#6b6b68] not-italic" style={{ fontStyle: "italic" }}>at scale.</em>
              </h1>
              <p className="text-[18px] text-[#6b6b68] leading-[1.6] max-w-[480px] mb-10 font-sans font-normal tracking-[-0.01em]">
                Generate, approve, schedule, and auto-publish across every platform — from a single system built for professional media teams.
              </p>
              <div className="flex items-center gap-3 flex-wrap">
                <a
                  href="#cta"
                  className="bg-[#0f0f0e] text-white text-[14px] px-6 py-[11px] rounded-[6px] hover:bg-[#2a2a28] transition-all duration-150 font-sans font-medium tracking-[-0.01em] inline-flex items-center gap-2"
                >
                  Request a demo
                  <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
                    <path d="M2.5 7h9M7.5 3l4 4-4 4" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round"/>
                  </svg>
                </a>
                <a
                  href="#how"
                  className="text-[14px] text-[#0f0f0e] px-6 py-[11px] rounded-[6px] border border-[#e2e2df] hover:border-[#c4c4c0] bg-white transition-all duration-150 font-sans font-medium tracking-[-0.01em]"
                >
                  See how it works
                </a>
              </div>
            </div>

            {/* Proof strip */}
            <div className="mt-20 pt-8 border-t border-[#e8e8e4] flex items-center gap-10 flex-wrap">
              {[
                "20+ posts/day, no bottleneck",
                "Instagram · LinkedIn · Twitter/X · YouTube",
                "Role-based editorial control",
              ].map((item) => (
                <div key={item} className="flex items-center gap-2.5">
                  <div className="w-1.5 h-1.5 rounded-full bg-[#1a5cf8]" />
                  <span className="text-[13px] text-[#8a8a85] font-sans tracking-[-0.005em]">
                    {item}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ── 2. Problem ── */}
        <section id="problem" className="py-[120px] px-6 bg-[#0f0f0e]">
          <div className="max-w-[1200px] mx-auto">
            <p className="text-[12px] tracking-[0.08em] uppercase text-[#555552] mb-8 font-sans font-medium">
              The bottleneck
            </p>
            <h2 className="text-[clamp(2rem,4vw,3.2rem)] leading-[1.1] tracking-[-0.035em] font-normal text-white mb-20 max-w-[520px]">
              Most teams are limited<br />
              by the tools they use.
            </h2>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-px bg-[#1e1e1c] border border-[#1e1e1c] rounded-[8px] overflow-hidden">
              {[
                {
                  n: "01",
                  title: "Manual repurposing",
                  body: "The same story rewritten four times, by hand, for four platforms. Every day. That time disappears with nothing to show for it.",
                },
                {
                  n: "02",
                  title: "Approval in the wrong place",
                  body: "Feedback lives in Slack threads and email chains. No version history. No audit trail. No enforced deadline.",
                },
                {
                  n: "03",
                  title: "Missed windows",
                  body: "A breaking story with a 20-minute delay isn't minor. At high frequency, delayed publishing is a direct loss in traffic, reach, and credibility.",
                },
                {
                  n: "04",
                  title: "No feedback loop",
                  body: "Teams publish and move on. Without integrated analytics, there's no systematic way to learn what performs and improve the next post.",
                },
              ].map(({ n, title, body }) => (
                <div
                  key={n}
                  className="bg-[#0f0f0e] p-8 md:p-10 hover:bg-[#141412] transition-colors duration-200"
                >
                  <span className="text-[11px] tracking-[0.06em] font-sans text-[#3a3a38] font-medium mb-4 block">
                    {n}
                  </span>
                  <h3 className="text-[17px] font-sans font-medium text-white mb-3 tracking-[-0.02em]">
                    {title}
                  </h3>
                  <p className="text-[14.5px] text-[#5a5a57] leading-[1.65] font-sans tracking-[-0.005em]">
                    {body}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ── 3. How It Works ── */}
        <section id="how" className="py-[120px] px-6">
          <div className="max-w-[1200px] mx-auto">
            <p className="text-[12px] tracking-[0.08em] uppercase text-[#1a5cf8] mb-8 font-sans font-medium">
              Workflow
            </p>
            <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-20">
              <h2 className="text-[clamp(2rem,4vw,3.2rem)] leading-[1.1] tracking-[-0.035em] font-normal max-w-[440px]">
                Brief to published<br />
                in minutes.
              </h2>
              <p className="text-[15px] text-[#6b6b68] max-w-[320px] leading-[1.65] font-sans tracking-[-0.01em] md:text-right">
                A linear workflow that handles volume without creating operational debt.
              </p>
            </div>

            <div className="relative">
              {/* Connector line desktop */}
              <div className="hidden md:block absolute top-[22px] left-[22px] right-[22px] h-px bg-[#e2e2df] z-0" />

              <div className="grid grid-cols-1 md:grid-cols-4 gap-8 relative z-10">
                {[
                  {
                    step: "01",
                    title: "Upload",
                    desc: "Video, images, copy, or a raw brief. Any format.",
                  },
                  {
                    step: "02",
                    title: "Generate",
                    desc: "AI produces platform-specific drafts — format, tone, and character limits handled automatically.",
                  },
                  {
                    step: "03",
                    title: "Approve",
                    desc: "Editors review in a structured queue. Version history and deadline gates included.",
                  },
                  {
                    step: "04",
                    title: "Publish",
                    desc: "Scheduled delivery across all channels simultaneously. Auto-publish on exact timing.",
                  },
                ].map(({ step, title, desc }) => (
                  <div key={step} className="flex flex-col gap-5">
                    <div className="w-11 h-11 rounded-full bg-white border border-[#e2e2df] flex items-center justify-center flex-shrink-0 shadow-[0_1px_3px_rgba(0,0,0,0.06)]">
                      <span className="text-[11px] font-sans font-semibold text-[#0f0f0e] tracking-[0.02em]">
                        {step}
                      </span>
                    </div>
                    <div>
                      <h3 className="text-[16px] font-sans font-semibold text-[#0f0f0e] mb-2 tracking-[-0.02em]">
                        {title}
                      </h3>
                      <p className="text-[13.5px] text-[#6b6b68] leading-[1.6] font-sans tracking-[-0.005em]">
                        {desc}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="mt-16 pt-8 border-t border-[#e8e8e4] flex items-start gap-4">
              <div className="w-1.5 h-1.5 rounded-full bg-[#1a5cf8] mt-[6px] flex-shrink-0" />
              <p className="text-[14px] text-[#6b6b68] font-sans tracking-[-0.005em] leading-[1.6]">
                Post-publish — performance data feeds back into the system automatically. LinqAI surfaces what's working so the next brief starts smarter.
              </p>
            </div>
          </div>
        </section>

        {/* ── 4. Multi-Platform ── */}
        <section id="platforms" className="py-[120px] px-6 bg-[#f4f4f1]">
          <div className="max-w-[1200px] mx-auto">
            <p className="text-[12px] tracking-[0.08em] uppercase text-[#9a9a96] mb-8 font-sans font-medium">
              Channels
            </p>
            <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-16">
              <h2 className="text-[clamp(2rem,4vw,3.2rem)] leading-[1.1] tracking-[-0.035em] font-normal max-w-[480px]">
                Every platform version<br />
                <span className="italic text-[#6b6b68]">built differently.</span>
              </h2>
              <p className="text-[15px] text-[#6b6b68] max-w-[340px] leading-[1.65] font-sans tracking-[-0.01em]">
                LinqAI doesn't resize content. It re-engineers each version for its destination — format, tone, and structure recalibrated per platform.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-px bg-[#e4e4e0] border border-[#e4e4e0] rounded-[8px] overflow-hidden">
              {[
                {
                  platform: "Instagram",
                  abbr: <InstagramIcon />,
                  color: "bg-gradient-to-br from-[#f09433] to-[#cc2366]",
                  items: ["Hook-first captions", "Hashtag blocks", "Reels metadata", "Alt text generation"],
                },
                {
                  platform: "LinkedIn",
                  abbr: <LinkedinIcon />,
                  color: "bg-[#0077b5]",
                  items: ["Long-form structure", "Voice calibration", "Engagement closers", "Company page support"],
                },
                {
                  platform: "Twitter / X",
                  abbr: <XIcon />,
                  color: "bg-[#111]",
                  items: ["280-char enforcement", "Thread generation", "Link-preview aware", "Breaking news mode"],
                },
                {
                  platform: "YouTube",
                  abbr: <YoutubeIcon/>,
                  color: "bg-[#ff0000]",
                  items: ["SEO-first titles", "Chapter timestamps", "Tag clustering", "Transcript-based desc"],
                },
              ].map(({ platform, abbr, color, items }) => (
                <div
                  key={platform}
                  className="bg-[#fafaf9] p-7 flex flex-col gap-5 hover:bg-white transition-colors duration-200"
                >
                  <div
                    className={`w-8 h-8 rounded-[6px] ${color} flex items-center justify-center`}
                  >
                    <span className="text-white text-[11px] font-bold font-sans">
                      {abbr}
                    </span>
                  </div>
                  <div>
                    <h3 className="text-[15px] font-sans font-semibold text-[#0f0f0e] mb-4 tracking-[-0.02em]">
                      {platform}
                    </h3>
                    <ul className="space-y-2">
                      {items.map((item) => (
                        <li
                          key={item}
                          className="text-[12.5px] text-[#7a7a77] font-sans tracking-[-0.005em] flex items-center gap-2"
                        >
                          <span className="w-[3px] h-[3px] rounded-full bg-[#c4c4c0] flex-shrink-0" />
                          {item}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ── 5. Security ── */}
        <section id="security" className="py-[120px] px-6">
          <div className="max-w-[1200px] mx-auto">
            <p className="text-[12px] tracking-[0.08em] uppercase text-[#9a9a96] mb-8 font-sans font-medium">
              Security & Control
            </p>
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-start">
              <div>
                <h2 className="text-[clamp(2rem,4vw,3.2rem)] leading-[1.1] tracking-[-0.035em] font-normal mb-6">
                  Enterprise-grade<br />
                  by default.
                </h2>
                <p className="text-[16px] text-[#6b6b68] leading-[1.65] font-sans tracking-[-0.01em] max-w-[360px]">
                  Built for organizations where access control, audit trails, and data integrity are non-negotiable requirements — not premium add-ons.
                </p>
                <a
                  href="#cta"
                  className="mt-8 inline-flex items-center gap-2 text-[13.5px] font-sans font-medium text-[#1a5cf8] hover:text-[#0e47c4] transition-colors tracking-[-0.01em]"
                >
                  Talk to enterprise sales
                  <svg width="13" height="13" viewBox="0 0 13 13" fill="none">
                    <path d="M2 6.5h9M7 3l3.5 3.5L7 10" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round"/>
                  </svg>
                </a>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
                {[
                  {
                    title: "Encrypted storage",
                    desc: "All content and credentials encrypted at rest and in transit.",
                  },
                  {
                    title: "Role-based access",
                    desc: "Writers, editors, publishers, and admins — each scoped precisely.",
                  },
                  {
                    title: "Full audit trail",
                    desc: "Every action timestamped and attributed. Complete accountability.",
                  },
                  {
                    title: "Private deployment",
                    desc: "VPC and self-hosted options available for enterprise customers.",
                  },
                  {
                    title: "API token vault",
                    desc: "Platform credentials isolated, rotatable, and scoped per channel.",
                  },
                  {
                    title: "SSO & SAML",
                    desc: "Identity management integration across large team environments.",
                  },
                ].map(({ title, desc }) => (
                  <div key={title} className="border-t border-[#e8e8e4] pt-5">
                    <h3 className="text-[14px] font-sans font-semibold text-[#0f0f0e] mb-1.5 tracking-[-0.015em]">
                      {title}
                    </h3>
                    <p className="text-[13px] text-[#8a8a85] leading-[1.6] font-sans tracking-[-0.005em]">
                      {desc}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* ── 6. Final CTA ── */}
        <section id="cta" className="py-[140px] px-6 bg-[#0f0f0e]">
          <div className="max-w-[1200px] mx-auto">
            <div className="max-w-[660px]">
              <h2 className="text-[clamp(2.4rem,5vw,4.2rem)] leading-[1.06] tracking-[-0.04em] font-normal text-white mb-6">
                Built for teams that<br />
                can't afford to slow down.
              </h2>
              <p className="text-[17px] text-[#555552] leading-[1.65] mb-10 font-sans tracking-[-0.01em] max-w-[420px]">
                If your team publishes at volume across multiple platforms and the current process is the bottleneck — LinqAI is built for exactly that.
              </p>
              <div className="flex items-center gap-3 flex-wrap">
                <a
                  href="#"
                  className="bg-white text-[#0f0f0e] text-[14px] px-6 py-[12px] rounded-[6px] hover:bg-[#f0f0ee] transition-all duration-150 font-sans font-semibold tracking-[-0.015em] inline-flex items-center gap-2"
                >
                  Request a demo
                  <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
                    <path d="M2.5 7h9M7.5 3l4 4-4 4" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round"/>
                  </svg>
                </a>
                <a
                  href="#"
                  className="text-[14px] text-[#555552] px-6 py-[12px] rounded-[6px] border border-[#2a2a28] hover:border-[#404040] hover:text-[#888] transition-all duration-150 font-sans font-medium tracking-[-0.01em]"
                >
                  See platform walkthrough
                </a>
              </div>
              <p className="mt-7 text-[12px] text-[#3a3a38] font-sans tracking-[0.01em]">
                No commitment. Onboarding within 48 hours. Enterprise SLA available on request.
              </p>
            </div>

            <div className="mt-20 pt-10 border-t border-[#1e1e1c] grid grid-cols-1 sm:grid-cols-3 gap-8">
              {[
                { stat: "4", label: "Platforms. One workflow." },
                { stat: "∞", label: "Posts per day. No bottleneck." },
                { stat: "48h", label: "Onboarding SLA." },
              ].map(({ stat, label }) => (
                <div key={stat}>
                  <div className="text-[3.2rem] leading-none tracking-[-0.05em] text-white mb-2 font-normal">
                    {stat}
                  </div>
                  <p className="text-[13.5px] text-[#555552] font-sans tracking-[-0.005em]">
                    {label}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>
      </main>

      {/* ── Footer ── */}
      <footer className="bg-[#0f0f0e] border-t border-[#1a1a18] px-6 py-8">
        <div className="max-w-[1200px] mx-auto flex items-center justify-between flex-wrap gap-4">
          <span className="text-[14px] font-semibold text-white tracking-[-0.02em] font-sans">
            Linq<span className="text-[#1a5cf8]">AI</span>
          </span>
          <p className="text-[12.5px] text-[#3a3a38] font-sans">
            © {new Date().getFullYear()} LinqAI, Inc.
          </p>
          <div className="flex items-center gap-6">
            {["Privacy", "Terms", "Security", "Status"].map((item) => (
              <a
                key={item}
                href="#"
                className="text-[12.5px] text-[#3a3a38] hover:text-[#666662] transition-colors font-sans"
              >
                {item}
              </a>
            ))}
          </div>
        </div>
      </footer>
    </div>
  );
}