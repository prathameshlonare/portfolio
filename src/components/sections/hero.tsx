"use client";

import React, { useEffect, useRef, useState } from "react";
import { ViewportType } from "@/components/anti-ux/viewport-type";
import { MonoLabel } from "@/components/anti-ux/mono-label";
import { NeoButton } from "@/components/anti-ux/neo-button";

import { LazyGlobe } from "@/components/animated/lazy-globe";
import { GsapHeroEntrance } from "@/components/animated/gsap-hero-entrance";
import { Terminal, Cloud, ShieldCheck, FileDown, Copy, Check } from "lucide-react";
import { TransitionLink } from "@/components/layout/transition-link";

export function Hero() {
  const [copied, setCopied] = useState(false);
  // Mount the globe only at md and up. Below that it is hidden by CSS,
  // so mounting it would only spend visitor data and battery on an
  // invisible canvas (plus its idle chunk warm-up).
  const [showGlobe, setShowGlobe] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia("(min-width: 768px)");
    const update = () => setShowGlobe(mq.matches);
    const raf = requestAnimationFrame(update);
    mq.addEventListener("change", update);
    return () => {
      cancelAnimationFrame(raf);
      mq.removeEventListener("change", update);
    };
  }, []);
  const copyTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(
    () => () => {
      if (copyTimer.current) clearTimeout(copyTimer.current);
    },
    []
  );

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText("prathameshlonare9@gmail.com");
    } catch {
      return;
    }
    setCopied(true);
    if (copyTimer.current) clearTimeout(copyTimer.current);
    copyTimer.current = setTimeout(() => setCopied(false), 2000);
  };
  return (
    <GsapHeroEntrance>
      <section className="w-full max-w-7xl mx-auto px-3 sm:px-4 md:px-6 lg:px-8 py-8 md:py-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          {/* Left rail */}
          <div className="hidden lg:flex lg:col-span-1 items-stretch justify-start" aria-hidden="true">
            <span className="font-mono text-[10px] font-bold tracking-[0.3em] text-zinc-500 [writing-mode:vertical-rl] rotate-180 border-l-2 border-[#1A1A2E] pl-1.5">
              PORTFOLIO 2026 / IST / AKOT
            </span>
          </div>
          {/* Left Column: Typography & Content */}
          <div className="lg:col-span-6 flex flex-col gap-5 md:gap-6 relative z-10 min-w-0">
            <div className="flex items-center gap-3 gsap-badge">
              <MonoLabel className="text-[#FF6B35] flex items-center gap-2 bg-amber-100 border border-[#1A1A2E] px-2.5 py-1 md:px-3 shadow-[2px_2px_0px_#1A1A2E] text-[10px] md:text-xs">
                <span className="w-2 h-2 md:w-2.5 md:h-2.5 rounded-full bg-emerald-500"></span>
                OPEN TO WORK: REPLIES IN 24H IST
              </MonoLabel>
            </div>

            <div className="flex flex-col min-w-0">
              <ViewportType as="h1" className="text-[var(--text-hero)]">PRATHAMESH</ViewportType>
              <ViewportType as="div" className="text-[#FF6B35] text-[var(--text-hero)]">LONARE</ViewportType>
            </div>

            <div className="text-base sm:text-lg md:text-[var(--text-lead)] font-bold text-[#1A1A2E] leading-snug gsap-tagline">
              I make cloud deploys{" "}
              <em className="not-italic bg-[#FF6B35] text-white px-1.5 py-0.5 md:px-2 md:py-0.5 border-2 border-[#1A1A2E] shadow-[2px_2px_0px_#1A1A2E] inline-block">
                boring &amp; predictable.
              </em>
            </div>

            <p className="text-sm md:text-lg font-medium text-zinc-700 max-w-xl leading-relaxed gsap-tagline">
              Cloud &amp; DevOps Engineer building reproducible AWS infrastructure with Terraform and GitHub Actions. Focused on least-privilege IAM, automated S3/CloudFront static delivery, and event-driven serverless backends.
            </p>

            {/* Identity line: role, location, remote, direct email */}
            <div className="flex flex-wrap items-center gap-x-3 gap-y-2 font-mono text-[11px] font-bold text-zinc-600">
              <span>DEVOPS ENGINEER · INDIA (IST) · REMOTE</span>
              <span className="inline-flex items-center gap-1.5">
                <a
                  href="mailto:prathameshlonare9@gmail.com"
                  className="text-[#1A1A2E] underline decoration-[#FF6B35] decoration-2 underline-offset-2 transition-colors hover:text-[#FF6B35]"
                >
                  prathameshlonare9@gmail.com
                </a>
                <button
                  type="button"
                  onClick={copyEmail}
                  aria-label="Copy email address"
                  title="Copy email address"
                  className="inline-flex min-h-[28px] min-w-[28px] items-center justify-center border-2 border-[#1A1A2E] bg-white text-[#1A1A2E] shadow-[2px_2px_0px_#1A1A2E] transition-colors hover:bg-[#FF6B35] hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FF6B35]"
                >
                  {copied ? <Check className="w-3.5 h-3.5 text-emerald-600" /> : <Copy className="w-3.5 h-3.5" />}
                </button>
                {copied && <span className="text-emerald-600">Copied</span>}
              </span>
            </div>

            {/* Proof strip: real case-study outcomes, each linking to its study */}
            <div className="grid grid-cols-3 gap-3 border-t-2 border-[#1A1A2E]/15 pt-4">
              <TransitionLink
                href="/work/#aws-three-tier-iac"
                className="group block focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FF6B35]"
              >
                <span className="block whitespace-nowrap font-sans text-base font-black text-[#1A1A2E] sm:text-xl md:text-2xl">50</span>
                <span className="mt-0.5 block font-mono text-[9px] font-bold leading-snug text-zinc-600 transition-colors group-hover:text-[#FF6B35] md:text-[10px]">
                  AWS resources verified live, torn down to $0
                </span>
              </TransitionLink>
              <TransitionLink
                href="/work/#dorm-dish"
                className="group block focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FF6B35]"
              >
                <span className="block whitespace-nowrap font-sans text-base font-black text-[#1A1A2E] sm:text-xl md:text-2xl">$15+/mo</span>
                <span className="mt-0.5 block font-mono text-[9px] font-bold leading-snug text-zinc-600 transition-colors group-hover:text-[#FF6B35] md:text-[10px]">
                  idle cost cut to $0.00/mo
                </span>
              </TransitionLink>
              <TransitionLink
                href="/work/#online-voting-system"
                className="group block focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FF6B35]"
              >
                <span className="block whitespace-nowrap font-sans text-base font-black text-[#1A1A2E] sm:text-xl md:text-2xl">500+</span>
                <span className="mt-0.5 block font-mono text-[9px] font-bold leading-snug text-zinc-600 transition-colors group-hover:text-[#FF6B35] md:text-[10px]">
                  students voted, zero downtime
                </span>
              </TransitionLink>
            </div>

            {/* Monospace Stack Chips */}
            <div className="flex flex-wrap gap-1.5 md:gap-2 pt-2 gsap-tagline">
              {["AWS Lambda", "Terraform", "Docker", "GitHub Actions", "DynamoDB", "CloudFront"].map(
                (tech) => (
                  <span
                    key={tech}
                    className="font-mono text-[10px] md:text-xs font-bold text-[#1A1A2E] bg-white border-2 border-[#1A1A2E] px-2 py-1 md:px-2.5 shadow-[2px_2px_0px_#FF6B35]"
                  >
                    {tech}
                  </span>
                )
              )}
            </div>

            {/* Action CTAs */}
            <div className="flex flex-col sm:flex-row gap-3 pt-4 gsap-cta">
              <TransitionLink href="/work/" className="w-full sm:w-auto">
                <NeoButton variant="primary" className="w-full sm:w-auto text-sm font-mono tracking-wider justify-center">
                  SEE THE WORK
                </NeoButton>
              </TransitionLink>
              <TransitionLink href="/contact/" className="w-full sm:w-auto">
                <NeoButton variant="secondary" className="w-full sm:w-auto text-sm font-mono tracking-wider justify-center">
                  <Terminal className="w-4 h-4" /> GET IN TOUCH
                </NeoButton>
              </TransitionLink>
              <a
                href="https://drive.google.com/uc?export=download&id=1bwj41m9DzgKIYDoDX3lLXMpvirutykSz"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Download resume, PDF"
                className="w-full sm:w-auto flex items-center justify-center gap-2 font-mono text-xs font-bold text-[#1A1A2E] px-2 py-2.5 underline decoration-[#FF6B35] decoration-2 underline-offset-4 transition-colors hover:text-[#FF6B35] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FF6B35]"
              >
                <FileDown className="w-4 h-4" /> RESUME (PDF)
              </a>
            </div>
          </div>

          {/* Right Column: 3D Canvas Globe */}
          <div className="lg:col-span-5 flex flex-col gap-3 md:gap-4 gsap-globe relative z-0 overflow-hidden">
            <div className="hidden md:block">{showGlobe && <LazyGlobe />}</div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 md:gap-3">
              <div className="bg-white border-2 border-[#1A1A2E] shadow-[2px_2px_0px_#1A1A2E] md:shadow-[3px_3px_0px_#1A1A2E] p-2.5 md:p-3 flex items-center gap-2.5">
                <Cloud className="w-4 h-4 md:w-5 md:h-5 text-[#FF6B35] shrink-0" />
                <div className="min-w-0">
                  <div className="font-mono text-[10px] md:text-xs font-extrabold text-[#1A1A2E] truncate">AWS ARCHITECTURE</div>
                  <div className="font-mono text-[9px] md:text-[10px] text-zinc-500 truncate">Multi-AZ ALB + EC2 + RDS</div>
                </div>
              </div>
              <div className="bg-white border-2 border-[#1A1A2E] shadow-[2px_2px_0px_#1A1A2E] md:shadow-[3px_3px_0px_#1A1A2E] p-2.5 md:p-3 flex items-center gap-2.5">
                <ShieldCheck className="w-4 h-4 md:w-5 md:h-5 text-[#7C3AED] shrink-0" />
                <div className="min-w-0">
                  <div className="font-mono text-[10px] md:text-xs font-extrabold text-[#1A1A2E] truncate">DEPLOY AUTOMATION</div>
                  <div className="font-mono text-[9px] md:text-[10px] text-zinc-500 truncate">GitHub Actions CI/CD to AWS</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </GsapHeroEntrance>
  );
}
