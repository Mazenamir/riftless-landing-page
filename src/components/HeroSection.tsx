import { useEffect, useRef, useState } from 'react';
import {
  AlertCircle,
  ArrowLeft,
  BarChart3,
  BellRing,
  Bot,
  CheckCircle2,
  Database,
  FileSpreadsheet,
} from 'lucide-react';
import { BRAND_CONFIG, buildWhatsAppUrl } from '../config/brand';
import {
  CORE_SERVICES,
  HERO_PIPELINE_NODES,
  PAIN_SOLUTION_ROWS,
  PROCESS_STEPS,
  type CoreService,
} from '../data/content';

const WORDMARK_CHARS = ['R', 'i', 'f', 't', 'l', 'e', 's', 's', '.'];

function getServiceIcon(id: CoreService['id']) {
  switch (id) {
    case 'ai-support':
      return <Bot size={22} aria-hidden="true" />;
    case 'crm-sync':
      return <Database size={22} aria-hidden="true" />;
    case 'auto-invoicing':
      return <FileSpreadsheet size={22} aria-hidden="true" />;
    case 'smart-followup':
      return <BellRing size={22} aria-hidden="true" />;
    default:
      return <BarChart3 size={22} aria-hidden="true" />;
  }
}

export function HeroSection() {
  const slidingRef = useRef<HTMLDivElement>(null);
  const lineARef = useRef<HTMLHeadingElement>(null);
  const lineBRef = useRef<HTMLHeadingElement>(null);
  const [activeNode, setActiveNode] = useState(0);

  // Auto-cycle live 5-node pipeline in the typographic Hero
  useEffect(() => {
    const timer = window.setInterval(() => {
      setActiveNode((prev) => (prev + 1) % HERO_PIPELINE_NODES.length);
    }, 2000);
    return () => window.clearInterval(timer);
  }, []);

  // Smooth scroll-linked horizontal sliding in opposite directions (60fps lerp)
  useEffect(() => {
    let targetOffset = 0;
    let currentOffset = 0;
    let rafId = 0;

    const computeTarget = () => {
      const wrap = slidingRef.current;
      if (!wrap) return;
      const rect = wrap.getBoundingClientRect();
      const vh = window.innerHeight || 900;
      const progress = Math.min(1.2, Math.max(-0.2, (vh - rect.top) / (vh + rect.height)));
      targetOffset = (progress - 0.5) * 460;
    };

    const tick = () => {
      currentOffset += (targetOffset - currentOffset) * 0.14;
      lineARef.current?.style.setProperty('--slide-x', `${currentOffset.toFixed(1)}px`);
      lineBRef.current?.style.setProperty('--slide-x', `${(-currentOffset).toFixed(1)}px`);
      if (Math.abs(targetOffset - currentOffset) > 0.3) {
        rafId = window.requestAnimationFrame(tick);
      } else {
        rafId = 0;
      }
    };

    const onScroll = () => {
      computeTarget();
      if (!rafId) {
        rafId = window.requestAnimationFrame(tick);
      }
    };

    computeTarget();
    currentOffset = targetOffset;
    lineARef.current?.style.setProperty('--slide-x', `${currentOffset.toFixed(1)}px`);
    lineBRef.current?.style.setProperty('--slide-x', `${(-currentOffset).toFixed(1)}px`);

    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });
    return () => {
      window.cancelAnimationFrame(rafId);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, []);

  return (
    <section id="top" className="band-lavender" data-nav-tone="light">
      {/* First Screen: Typographic Punch — Bubbly Ultra Wordmark + Hook + Live 5-Node Bar (No Hero Image) */}
      <div className="opening-screen clau-container">
        <h1 className="wordmark-sculpture" aria-label="Riftless.">
          {WORDMARK_CHARS.map((char, idx) => (
            <span
              key={`${char}-${idx}`}
              className="bubble-rise-wrap"
              style={{ ['--char-i' as string]: idx }}
              aria-hidden="true"
            >
              <span className="bubble-letter">{char}</span>
            </span>
          ))}
        </h1>

        <div className="hero-typo-statement clau-enter" style={{ ['--enter-order' as string]: 2 }}>
          <div className="hero-statement-right">
            <h2 className="hero-hook-heading">
              شركتك شغالة ليك… ولا إنت اللي شغال عندها؟
            </h2>
            <p className="lead-voice" style={{ maxWidth: '54ch' }}>
              <strong>{BRAND_CONFIG.tagline}</strong> أنظمة أوتوميشن وذكاء اصطناعي تشيل عنك
              الرسايل المتكررة، الفواتير، الـ CRM، ومتابعة العملاء في {BRAND_CONFIG.serviceRegion}.
            </p>
          </div>

          <div className="hero-statement-actions">
            <a
              href={buildWhatsAppUrl()}
              target="_blank"
              rel="noopener noreferrer"
              className="hero-cta-ink"
            >
              <span>ابعتلنا كلمة «{BRAND_CONFIG.triggerWord}» ↗</span>
            </a>
            <a href="#projects" className="clau-link lead-voice">
              شوف المشاريع الحقيقية ↓
            </a>
          </div>
        </div>

        {/* Live Interactive 5-Node Automation Flow Bar */}
        <div
          className="hero-flow-strip clau-enter"
          style={{ ['--enter-order' as string]: 3 }}
          aria-label="خطوات عمل سيستم ريفتلس التلقائي"
        >
          {HERO_PIPELINE_NODES.map((node, index) => (
            <button
              key={node.id}
              type="button"
              className="hero-flow-node"
              data-active={index === activeNode}
              onClick={() => setActiveNode(index)}
            >
              <div className="hero-flow-node-top">
                <span className="hero-flow-num">0{index + 1}</span>
                <span className="hero-flow-dot" aria-hidden="true" />
              </div>
              <strong className="hero-flow-title">{node.label}</strong>
              <span className="hero-flow-sub">{node.sub}</span>
            </button>
          ))}
        </div>
      </div>

      {/* Sliding Oversized Discipline Lines separated by 4px Ink Rule */}
      <div ref={slidingRef} className="sliding-wrap" aria-label="تخصصات ريفتلس">
        <h2 ref={lineARef} className="sliding-line sliding-line-a">
          رد فوري بالـ AI — تسجيل CRM تلقائي — أوتوميشن — رد فوري بالـ AI
        </h2>
        <div className="clau-container">
          <hr className="sliding-rule" />
        </div>
        <h2 ref={lineBRef} className="sliding-line sliding-line-b">
          فواتير في ميعادها — متابعة عملاء — تقارير جاهزة — فواتير في ميعادها
        </h2>
      </div>

      {/* Bio / Story Column */}
      <div id="story" className="bio-section clau-container">
        <div className="bio-grid">
          <div aria-hidden="true" />
          <div className="bio-column">
            <p className="lead-voice" data-reveal style={{ ['--reveal-delay' as string]: 0 }}>
              أغلب أصحاب الشركات الصغيرة والمتوسطة بيقضوا يومهم في نفس الدوامة: رد على نفس الرسايل،
              نقل بيانات من شيت لشيت، فواتير بتتأخر، ومتابعة عملاء بتتنسى.
            </p>

            <p className="lead-voice" data-reveal style={{ ['--reveal-delay' as string]: 1 }}>
              إحنا في <strong>Riftless</strong> بنبني سيستم أوتوميشن وذكاء اصطناعي يشتغل بدالك
              24/7 — يرد، يسجّل، يبعت، يتابع، ويطلّع تقارير جاهزة قدامك.
            </p>
          </div>
        </div>
      </div>

      {/* Executive Redesign of "إزاي؟": Part 1 (Before -> After Matrix) + Part 2 (Systems & 3-Step Process) */}
      <div id="services" className="info-section clau-container">
        <div className="how-header" data-reveal="heading">
          <h2 className="chapter-sculpture">إزاي؟</h2>
          <p className="lead-voice" style={{ maxWidth: '48ch' }}>
            نفس الشغل اليومي… بس فرق السما والأرض لما السيستم يستلم التكرار بدالك.
          </p>
        </div>

        {/* Part 1: Before -> After High-Contrast Comparison Matrix */}
        <div className="ba-matrix">
          <div className="ba-matrix-head" aria-hidden="true">
            <span className="ba-badge ba-badge-before">من غير أوتوميشن // BEFORE</span>
            <span className="ba-badge ba-badge-after">مع سيستم Riftless // AFTER</span>
          </div>

          <div className="ba-matrix-rows">
            {PAIN_SOLUTION_ROWS.map((row, index) => (
              <article
                key={row.id}
                className="ba-row-card"
                data-reveal
                style={{ ['--reveal-delay' as string]: index }}
              >
                <div className="ba-cell-before">
                  <div className="ba-cell-label">
                    <AlertCircle size={18} color="#D93850" aria-hidden="true" />
                    <span>المشكلة اليومية</span>
                  </div>
                  <h3 className="ba-cell-title">{row.pain}</h3>
                  <p className="ba-cell-desc">{row.beforeDetail}</p>
                </div>

                <div className="ba-cell-arrow" aria-hidden="true">
                  <ArrowLeft size={20} />
                </div>

                <div className="ba-cell-after">
                  <div className="ba-cell-label ba-cell-label-green">
                    <CheckCircle2 size={18} color="#5CD987" aria-hidden="true" />
                    <span>سيستم Riftless</span>
                  </div>
                  <h3 className="ba-cell-title">{row.solution}</h3>
                  <p className="ba-cell-desc">{row.afterDetail}</p>
                </div>
              </article>
            ))}
          </div>
        </div>

        {/* Part 2A: Modular Core Systems Cards */}
        <div className="systems-block">
          <div className="subblock-head" data-reveal>
            <span className="subblock-tag">CORE SYSTEMS</span>
            <h3 className="subblock-title">الأنظمة اللي بنبنيها لشركتك</h3>
          </div>

          <div className="systems-editorial-grid">
            {CORE_SERVICES.map((service, idx) => (
              <article
                key={service.id}
                className={`system-editorial-card ${idx < 2 ? 'sys-span-6' : idx < 4 ? 'sys-span-6' : 'sys-span-12'}`}
                data-reveal
                style={{ ['--reveal-delay' as string]: idx % 3 }}
              >
                <div className="system-card-top">
                  <div className="system-icon-pill">{getServiceIcon(service.id)}</div>
                  <span className="system-code-tag">0{idx + 1}</span>
                </div>
                <h4 className="system-card-title">{service.title}</h4>
                <p className="system-card-summary">{service.summary}</p>
                <div className="system-highlights">
                  {service.highlights.map((item) => (
                    <span key={item} className="system-chip">
                      {item}
                    </span>
                  ))}
                </div>
              </article>
            ))}
          </div>
        </div>

        {/* Part 2B: 3-Step Execution Process Strip */}
        <div className="process-block">
          <div className="subblock-head" data-reveal>
            <span className="subblock-tag">PROCESS // 03 STEPS</span>
            <h3 className="subblock-title">من الزحمة للسيستم في 3 خطوات</h3>
          </div>

          <div className="process-cards-grid">
            {PROCESS_STEPS.map((step, idx) => (
              <article
                key={step.number}
                className="process-dark-card"
                data-reveal
                style={{ ['--reveal-delay' as string]: idx }}
              >
                <span className="process-big-num">{step.number}</span>
                <h4 className="process-card-title">{step.title}</h4>
                <p className="process-card-desc">{step.description}</p>
                <div className="process-card-deliverable">{step.deliverable}</div>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
