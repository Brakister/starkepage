"use client";

import { useEffect, useRef, useState, useCallback, useMemo, memo } from "react";
import { flushSync } from "react-dom";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Link from "next/link";
import {
  LanguageProvider,
  useLanguage,
  heroWords,
  sectionTitles,
  tabs as translatedTabs,
  type TabId,
  vehicleBrands,
  productLines,
  manufacturerLogoFiles,
  manufacturerCarouselBrands,
  locations,
  companyRoadmap,
  companyChapters,
  companyOperations,
  corporatePillars,
  applicationCriteria,
  productContexts,
  operationalJourney,
  logisticsCoverage,
  commonQuestions,
  serviceSteps,
} from "./i18n";

const INSTAGRAM = "https://www.instagram.com/starkepremiumparts/";
const WHATSAPP_PT = "https://wa.me/5511952063102?text=Ol%C3%A1%2C%20gostaria%20de%20falar%20com%20um%20especialista%20da%20St%C3%A4rke%20Parts.";
const WHATSAPP_EN = "https://wa.me/5511952063102?text=Hello%2C%20I%27d%20like%20to%20talk%20to%20a%20St%C3%A4rke%20Parts%20specialist.";

function CarouselArrow({ direction }: { direction: "previous" | "next" }) {
  return <svg className={`carousel-arrow carousel-arrow--${direction}`} viewBox="0 0 28 26" aria-hidden="true">
    <path className="carousel-arrow__depth" d="M4 14.5h18M16 8.5l6 6-6 6" />
    <path className="carousel-arrow__face" d="M4 12.5h18M16 6.5l6 6-6 6" />
  </svg>;
}

function trackEvent(name: string, detail: Record<string, string> = {}) {
  if (typeof window === "undefined") return;
  const analyticsWindow = window as typeof window & { dataLayer?: Array<Record<string, string>> };
  analyticsWindow.dataLayer?.push({ event: name, ...detail });
  window.dispatchEvent(new CustomEvent("starke:analytics", { detail: { event: name, ...detail } }));
}

const routes: Record<TabId, string> = {
  institucional: "/empresa",
  aplicacoes: "/montadoras",
  produtos: "/produtos",
  fabricantes: "/fabricantes",
  estrutura: "/unidades",
  logistica: "/logistica",
  atendimento: "/atendimento",
};

const vehicleBrandLogoFiles: Record<string, string> = {
  Porsche: "/vehicle-logos/porsche.svg",
  BMW: "/vehicle-logos/bmw.svg",
  "Mercedes-Benz": "/vehicle-logos/mercedes-benz.svg",
  Audi: "/vehicle-logos/audi.svg",
  "Land Rover": "/vehicle-logos/land-rover.svg",
  Volvo: "/vehicle-logos/volvo.svg",
  Jaguar: "/vehicle-logos/logo-jaguar.png",
  MINI: "/vehicle-logos/mini.svg",
  Ferrari: "/vehicle-logos/ferrari.svg",
  Lamborghini: "/vehicle-logos/lamborghini.svg",
"VW Premium": "/vehicle-logos/volkswagen.svg",
};

function HeroBackdrop() {
  const rootRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const img = gsap.utils.toArray<HTMLElement>(".hero-backdrop__img")[0];
      gsap.fromTo(img,
        { scale: 1.08, opacity: 0.72 },
        { scale: 1, opacity: 1, duration: 1.35, ease: "power2.out", clearProps: "willChange" }
      );
      gsap.fromTo(".hero-backdrop__scrim",
        { opacity: 0 },
        { opacity: 1, duration: 1.6, ease: "power2.out", delay: 0.4 }
      );
    }, rootRef);
    return () => ctx.revert();
  }, []);

  return (
    <div className="hero-backdrop" ref={rootRef} aria-hidden="true">
      <div className="hero-backdrop__img" />
      <div className="hero-backdrop__scrim" />
    </div>
  );
}

function RotatingWord() {
  const { lang } = useLanguage();
  const [idx, setIdx] = useState(0);
  const accentRef = useRef<HTMLSpanElement>(null);
  const words = heroWords[lang];
  const widest = words.reduce((a, b) => (b.length > a.length ? b : a));
  const activeIdx = idx % words.length;

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const timer = setInterval(() => {
      setIdx((i) => (i + 1) % words.length);
    }, 2400);
    return () => clearInterval(timer);
  }, [words.length]);

  useEffect(() => {
    const el = accentRef.current;
    if (!el || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const ctx = gsap.context(() => {
      gsap.fromTo(el.querySelectorAll(".invite-letter"),
        { yPercent: 110, rotationX: -75 },
        { yPercent: 0, rotationX: 0, duration: 0.5, stagger: 0.045, ease: "power3.out", clearProps: "transform" }
      );
    }, el);
    return () => ctx.revert();
  }, [idx, lang]);

  return <span className="invite-accent-group">
    <span className="invite-fade--accent" ref={accentRef} key={`${lang}-${activeIdx}`} aria-label={words[activeIdx]}>
      {Array.from(words[activeIdx]).map((letter, charIndex) => <span className="invite-letter" aria-hidden="true" key={charIndex}>{letter === " " ? "\u00a0" : letter}</span>)}
    </span>
    <span className="invite-accent-ghost" aria-hidden="true">{widest}</span>
  </span>;
}

function HeroInvite({ showQuote }: { showQuote: boolean }) {
  const cardRef = useRef<HTMLDivElement>(null);
  const { t } = useLanguage();

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ defaults: { ease: "power4.out" } });
      tl.fromTo(".hero-line",
        { opacity: 0, y: 18 },
        { opacity: 1, y: 0, duration: 0.75, stagger: 0.12, clearProps: "opacity,transform" },
        0
      );
      tl.fromTo(".hero-card__foot",
        { opacity: 0, y: 22 },
        { opacity: 1, y: 0, duration: 1.0 },
        0.95
      );
      tl.from(".hero-card__foot .hero-rule", { scaleY: 0, transformOrigin: "bottom", duration: 0.85, ease: "power3.out" }, 1.05);
    }, cardRef);
    return () => ctx.revert();
  }, []);

  return (
    <div className="hero-card" id="hero-title" ref={cardRef}>
      <h1 className="hero-title">
        <span className="hero-line"><RotatingWord /></span>
        <span className="hero-line">{t("hero.line2")}</span>
        <span className="hero-line hero-line--red">{t("hero.line3")}</span>
      </h1>
      <div className="hero-card__foot">
        {showQuote && <a className="hero-quote" href="/atendimento#cotacao">{t("hero.quote")}</a>}
        <span className="hero-rule" />
        <span className="hero-hint">{t("hero.hint")}</span>
      </div>
    </div>
  );
}

function HeroMarkOne() {
  return <svg className="hero-mark hero-mark--tr" viewBox="0 0 89.68 155.95" aria-hidden="true" xmlns="http://www.w3.org/2000/svg">
    <polygon fill="#fbbb00" points=".25 56.15 45.35 56.15 1.93 0 .25 2.13 .25 56.15" />
    <polygon fill="none" stroke="#666665" strokeWidth="0.5" points="70.24 155.7 26.82 99.56 .25 133.21 .25 155.7 70.24 155.7" />
    <polyline fill="#981b1d" points="89.68 0 45.35 56.15 1.93 0 89.68 0" />
    <polyline fill="#4e4a4c" points="45.37 56.14 22.53 85.06 .16 56.14 45.37 56.14" />
    <polyline fill="#666665" points=".2 56.18 22.52 85.13 .2 113.47 .2 56.18" />
    <polyline fill="#fbbb00" points="45.33 56.15 67.65 85.09 45.33 113.44 45.33 56.15" />
    <polyline fill="none" stroke="#666665" strokeWidth="0.5" points="82.32 27.81 60 56.76 82.32 85.11 82.32 27.81" />
  </svg>;
}

function InstagramIcon() {
  return <svg className="instagram-icon" viewBox="0 0 24 24" aria-hidden="true"><defs><linearGradient id="instagram-gradient" x1="3" y1="21" x2="21" y2="3" gradientUnits="userSpaceOnUse"><stop stopColor="#ffcc55" /><stop offset=".28" stopColor="#ff543e" /><stop offset=".52" stopColor="#c837ab" /><stop offset=".78" stopColor="#7553d6" /><stop offset="1" stopColor="#2b65c8" /></linearGradient></defs><rect className="instagram-icon-bg" x="1.5" y="1.5" width="21" height="21" rx="6" /><rect className="instagram-icon-camera" x="6" y="6" width="12" height="12" rx="3.5" /><circle className="instagram-icon-lens" cx="12" cy="12" r="3" /><circle className="instagram-icon-dot" cx="16.4" cy="7.7" r=".9" /></svg>;
}

function WhatsAppBadge() {
  return <svg className="whatsapp-icon" viewBox="0 0 24 24" aria-hidden="true"><path className="whatsapp-icon-bg" d="M20.7 11.8a8.7 8.7 0 0 1-12.9 7.7l-4.6 1.3 1.4-4.5a8.7 8.7 0 1 1 16.1-4.5Z" /><path className="whatsapp-icon-phone" d="M8.1 7.7c.2-.4.4-.4.7-.4h.4c.2 0 .4 0 .5.4l.8 1.9c.1.3 0 .5-.1.7l-.6.8c-.2.2-.1.4 0 .6.7 1.2 1.7 2.2 3 2.8.2.1.4.1.6-.1l.8-1c.2-.2.4-.3.7-.2l1.9.9c.3.1.4.3.4.5 0 .3-.2 1.5-.8 2.1-.5.6-1.3.9-2.1.9-.6 0-1.4-.2-2.4-.6-1.1-.5-2.4-1.2-3.6-2.4-1-1-1.8-2.1-2.3-3.2-.5-1-.7-1.9-.7-2.6 0-.7.3-1.5.8-2.1Z" /></svg>;
}

function WhatsAppIcon({ className = "" }: { className?: string }) {
  return <svg className={`whatsapp-icon ${className}`} viewBox="0 0 24 24" aria-hidden="true"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 0 1-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 0 1-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 0 1 2.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0 0 12.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 0 0 5.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 0 0-3.48-8.413Z" /></svg>;
}

function ProductContextIcon({ index }: { index: number }) {
  const paths = [
    <><path d="M12 3v3M12 18v3M3 12h3M18 12h3" /><circle cx="12" cy="12" r="4" /><path d="m5.6 5.6 2.1 2.1m8.6 8.6 2.1 2.1m0-12.8-2.1 2.1m-8.6 8.6-2.1 2.1" /></>,
    <><path d="m14.7 6.3 3-3a4 4 0 0 1-5.2 5.2L6 15l-2 5 5-2 6.5-6.5a4 4 0 0 1 5.2-5.2l-3 3" /></>,
    <><path d="M12 3 4.5 6v5.3c0 4.5 3.1 7.9 7.5 9.7 4.4-1.8 7.5-5.2 7.5-9.7V6L12 3Z" /><path d="m8.5 12 2.2 2.2 4.8-5" /></>,
    <><rect x="4" y="4" width="16" height="16" rx="3" /><path d="M9 9h6v6H9zM9 1v3M15 1v3M9 20v3M15 20v3M1 9h3M20 9h3M1 15h3M20 15h3" /></>,
  ];
  return <svg className="product-context-icon" viewBox="0 0 24 24" aria-hidden="true" focusable="false">{paths[index]}</svg>;
}

function VehicleQuoteForm() {
  const { lang, t } = useLanguage();
  const submit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const name = String(data.get("name") || "").trim();
    const brand = String(data.get("brand") || "").trim();
    const model = String(data.get("model") || "").trim();
    const year = String(data.get("year") || "").trim();
    const chassis = String(data.get("chassis") || "").trim();
    const part = String(data.get("part") || "").trim();
    const message = lang === "en"
      ? [
          `Hello! My name is ${name} and I'd like to request a quote.`,
          "",
          "Vehicle details:",
          `Automaker: ${brand}`,
          `Model: ${model}`,
          `Year: ${year}`,
          ...(chassis ? [`Vehicle chassis (VIN): ${chassis}`] : []),
          "",
          `Part needed: ${part}`,
        ].join("\n")
      : [
          `Olá! Meu nome é ${name} e gostaria de solicitar um orçamento.`,
          "",
          "Dados do veículo:",
          `Montadora: ${brand}`,
          `Modelo: ${model}`,
          `Ano: ${year}`,
          ...(chassis ? [`Chassi do veículo: ${chassis}`] : []),
          "",
          `Peça procurada: ${part}`,
        ].join("\n");
    trackEvent("quote_submit", { source: "vehicle_form", brand: String(data.get("brand") || "") });
    window.open(`https://wa.me/5511952063102?text=${encodeURIComponent(message)}`, "_blank", "noopener,noreferrer");
  };

  return <section className="vehicle-quote" id="cotacao" aria-labelledby="vehicle-quote-title" tabIndex={-1}>
    <div className="vehicle-quote__intro"><Eyebrow light>{t("quote.eyebrow")}</Eyebrow><h4 id="vehicle-quote-title">{t("quote.title")}</h4><p>{t("quote.text")}</p></div>
    <form className="vehicle-quote__form" onSubmit={submit}>
      <label><span>{t("quote.name")}</span><input name="name" autoComplete="name" required /></label>
      <label><span>{t("quote.brand")}</span><select name="brand" required defaultValue=""><option value="" disabled>{t("quote.select")}</option>{vehicleBrands.map(brand => <option key={brand.name}>{brand.name}</option>)}</select></label>
      <label><span>{t("quote.model")}</span><input name="model" required /></label>
      <label><span>{t("quote.year")}</span><input name="year" inputMode="numeric" pattern="[0-9]{4}" maxLength={4} required /></label>
      <label><span>{t("quote.engine")}</span><input name="chassis" /></label>
      <label><span>{t("quote.part")}</span><input name="part" required /></label>
      <button className="button button--yellow" type="submit">{t("quote.submit")} <span>↗</span></button>
      <small>{t("quote.note")}</small>
    </form>
  </section>;
}

function BrazilFlag() {
  return <svg className="language-flag" viewBox="0 0 28 20" aria-hidden="true"><rect width="28" height="20" rx="2" fill="#229e45" /><path d="m14 3 10 7-10 7-10-7Z" fill="#f7d229" /><path d="M10.3 9.1c2.8-.7 5.3-.3 7.5 1.1" fill="none" stroke="#fff" strokeWidth=".65" /><circle cx="14" cy="10" r="4.2" fill="#244aa5" /></svg>;
}

function UnitedStatesFlag() {
  return <svg className="language-flag" viewBox="0 0 28 20" aria-hidden="true"><rect width="28" height="20" rx="2" fill="#fff" /><path d="M0 0h28v2H0zm0 4h28v2H0zm0 4h28v2H0zm0 4h28v2H0zm0 4h28v2H0z" fill="#d52b3f" /><path d="M0 0h12v11H0Z" fill="#23488f" /><path d="M2 2h1v1H2zm3 0h1v1H5zm3 0h1v1H8zM2 5h1v1H2zm3 0h1v1H5zm3 0h1v1H8zM2 8h1v1H2zm3 0h1v1H5zm3 0h1v1H8z" fill="#fff" /></svg>;
}

function Eyebrow({ children, light = false }: { children: React.ReactNode; light?: boolean }) {
  return <p className={`eyebrow ${light ? "" : "eyebrow--dark"}`}><span />{children}</p>;
}

function PanelHeading({ kicker, title, text }: { kicker: string; title: string; text: string }) {
  return <div className="panel-heading"><Eyebrow>{kicker}</Eyebrow><h3>{title}</h3><p>{text}</p></div>;
}

function StoryIntro() {
  const { lang, t } = useLanguage();
  const WHATSAPP = lang === "en" ? WHATSAPP_EN : WHATSAPP_PT;
  const storyRef = useRef<HTMLElement>(null);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    const root = storyRef.current;
    if (!root) return;

    const mm = gsap.matchMedia();
    mm.add("(prefers-reduced-motion: no-preference)", () => {
      const ctx = gsap.context(() => {
        const videoIntro = root.querySelector(".story-slide--n1 .institutional-video__intro");
        const videoFrame = root.querySelector(".story-slide--n1 .institutional-video__frame");
        if (videoIntro && videoFrame) {
          const vtl = gsap.timeline({
            scrollTrigger: { trigger: ".story-slide--n1", start: "top 75%", once: true },
            defaults: { ease: "power3.out" },
          });
          vtl
            .fromTo(videoIntro.querySelector(".eyebrow"), { x: -24, opacity: 0 }, { x: 0, opacity: 1, duration: 0.6 })
            .fromTo(videoIntro.querySelector("h2"), { y: 32, clipPath: "inset(0 0 100% 0)", opacity: 0 }, { y: 0, clipPath: "inset(0 0 0% 0)", opacity: 1, duration: 0.95, ease: "power4.out", clearProps: "clipPath" }, "-=0.35")
            .fromTo(videoIntro.querySelector("p"), { y: 18, opacity: 0 }, { y: 0, opacity: 1, duration: 0.65 }, "-=0.5")
            .fromTo(videoFrame, { y: 36, scale: 0.96, opacity: 0 }, { y: 0, scale: 1, opacity: 1, duration: 0.9, ease: "power3.out" }, "-=0.65");
        }

        const slides = gsap.utils.toArray<HTMLElement>(".story-slide--n2, .story-slide--n3, .story-slide--n4", root);
        slides.forEach((slide) => {
          const copy = slide.querySelector(".story-channel__copy");
          const card = slide.querySelector(".story-channel__card");
          if (!copy || !card) return;

          const eyebrow = copy.querySelector(".eyebrow");
          const heading = copy.querySelector("h3");
          const text = copy.querySelector(".story-channel__text");
          const actions = copy.querySelectorAll(".story-channel__actions > *");
          const tags = copy.querySelectorAll(".story-channel__tags > span");
          const cardItems = card.querySelectorAll(".story-channel__card-head, .story-chat-card__main, .story-chat-card__bubble, .story-chat-card__quick, .story-chat-card__foot, .story-ml__brand, .story-ml__metrics > div, figcaption");

          const tl = gsap.timeline({
            scrollTrigger: {
              trigger: slide,
              start: "top 74%",
              once: true,
            },
            defaults: { ease: "power3.out" },
          });

          if (eyebrow) {
            tl.fromTo(eyebrow, { x: -24, opacity: 0 }, { x: 0, opacity: 1, duration: 0.55 });
          }
          if (heading) {
            tl.fromTo(
              heading,
              { y: 34, clipPath: "inset(0 0 100% 0)", opacity: 0 },
              { y: 0, clipPath: "inset(0 0 0% 0)", opacity: 1, duration: 0.95, ease: "power4.out", clearProps: "clipPath" },
              "-=0.35"
            );
          }
          if (text) {
            tl.fromTo(text, { y: 20, opacity: 0 }, { y: 0, opacity: 1, duration: 0.65 }, "-=0.55");
          }
          if (actions.length) {
            tl.fromTo(actions, { y: 18, opacity: 0 }, { y: 0, opacity: 1, duration: 0.55, stagger: 0.08 }, "-=0.45");
          }
          if (tags.length) {
            tl.fromTo(tags, { y: 12, scale: 0.92, opacity: 0 }, { y: 0, scale: 1, opacity: 1, duration: 0.45, stagger: 0.07, ease: "back.out(1.4)" }, "-=0.35");
          }

          tl.fromTo(
            card,
            { y: 42, scale: 0.95, opacity: 0 },
            { y: 0, scale: 1, opacity: 1, duration: 0.9, ease: "power3.out", clearProps: "transform" },
            0.12
          );

          if (cardItems.length) {
            tl.fromTo(
              cardItems,
              { y: 16, opacity: 0 },
              { y: 0, opacity: 1, duration: 0.5, stagger: 0.07 },
              0.38
            );
          }
        });

        const storeImg = root.querySelector(".store-showcase__visual > img");
        if (storeImg) {
          gsap.fromTo(
            storeImg,
            { yPercent: -5, scale: 1.08 },
            {
              yPercent: 5,
              scale: 1.04,
              ease: "none",
              scrollTrigger: {
                trigger: ".story-slide--n4",
                start: "top bottom",
                end: "bottom top",
                scrub: 0.8,
              },
            }
          );
        }
      }, root);

      return () => ctx.revert();
    });

    return () => mm.revert();
  }, []);

  const handleCardPointerMove = useCallback((event: React.PointerEvent<HTMLElement>) => {
    if (event.pointerType !== "mouse") return;
    const card = event.currentTarget;
    const rect = card.getBoundingClientRect();
    const px = (event.clientX - rect.left) / rect.width;
    const py = (event.clientY - rect.top) / rect.height;
    card.style.setProperty("--mx", `${(px * 100).toFixed(2)}%`);
    card.style.setProperty("--my", `${(py * 100).toFixed(2)}%`);
    card.style.setProperty("--rx", `${((px - 0.5) * 6).toFixed(2)}deg`);
    card.style.setProperty("--ry", `${((0.5 - py) * 5).toFixed(2)}deg`);
  }, []);

  const handleCardPointerLeave = useCallback((event: React.PointerEvent<HTMLElement>) => {
    const card = event.currentTarget;
    card.style.setProperty("--mx", "50%");
    card.style.setProperty("--my", "50%");
    card.style.setProperty("--rx", "0deg");
    card.style.setProperty("--ry", "0deg");
  }, []);

  return <section className="story-intro" ref={storyRef} aria-label={t("intro.aria")}>
    <div className="story-intro__pin">
      <article className="story-slide story-slide--n1">
        <InstitutionalVideoSection />
      </article>

      <article className="story-slide story-slide--n2">
        <div className="story-channel story-contact">
          <div className="story-channel__copy story-contact__col story-appear">
            <Eyebrow light>{t("intro2.eyebrow")}</Eyebrow>
            <h3 dangerouslySetInnerHTML={{ __html: t("intro2.title") }} />
            <p className="story-channel__text story-contact__text">{t("intro2.text")}</p>
            <div className="story-channel__actions">
              <a className="story-channel__cta story-channel__cta--whatsapp" href={WHATSAPP} target="_blank" rel="noreferrer" aria-label={t("intro2.whatsapp")}>
                <WhatsAppIcon />
                {t("intro2.whatsapp")}
                <span aria-hidden="true">↗</span>
              </a>
              <a className="story-channel__pill-link" href={INSTAGRAM} target="_blank" rel="noreferrer">
                <InstagramIcon />
                @starkepremiumparts
                <span aria-hidden="true">↗</span>
              </a>
            </div>
            <div className="story-channel__tags">
              <span>{t("intro2.tag1")}</span>
              <span>{t("intro2.tag2")}</span>
              <span>{t("intro2.tag3")}</span>
            </div>
          </div>

          <div
            className="story-channel__card story-chat-card story-appear"
            onPointerMove={handleCardPointerMove}
            onPointerLeave={handleCardPointerLeave}
          >
            <div className="story-channel__card-head">
              <span className="story-channel__live story-channel__live--green"><i aria-hidden="true" />{t("intro2.live")}</span>
              <span className="story-channel__card-kicker">WHATSAPP</span>
            </div>
            <div className="story-chat-card__main">
              <div className="story-chat-card__icon" aria-hidden="true">
                <WhatsAppIcon />
              </div>
              <div className="story-chat-card__identity">
                <strong>Starke Parts</strong>
                <small>{t("intro2.phoneLabel")}</small>
              </div>
            </div>
            <div className="story-chat-card__bubble" aria-hidden="true">
              <span className="story-chat-card__typing"><i /><i /><i /></span>
              <p>{t("intro2.previewMsg")}</p>
            </div>
            <a className="story-chat-card__quick" href={WHATSAPP} target="_blank" rel="noreferrer">
              <span>{t("intro2.cardAction")}</span>
              <span aria-hidden="true">↗</span>
            </a>
            <div className="story-chat-card__foot">
              <a className="story-contact__handle" href={INSTAGRAM} target="_blank" rel="noreferrer"><InstagramIcon />@starkepremiumparts <span>↗</span></a>
              <span className="story-contact__note">{t("intro2.note")}</span>
            </div>
          </div>
        </div>
      </article>

      <article className="story-slide story-slide--n3">
        <div className="story-channel story-ml">
          <div className="story-channel__copy story-ml__content story-appear">
            <Eyebrow light>{t("intro4.eyebrow")}</Eyebrow>
            <h3 dangerouslySetInnerHTML={{ __html: t("intro4.title") }} />
            <p className="story-channel__text">{t("intro4.text")}</p>
            <div className="story-channel__actions">
              <a className="story-channel__cta" href="https://www.mercadolivre.com.br/pagina/starkeparts2600" target="_blank" rel="noreferrer">
                <svg className="story-ml__icon" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true"><path d="M21 12a9 9 0 0 1-9 9m9-9a9 9 0 0 0-9-9m9 9H3m9 9a9 9 0 0 1-9-9m9 9c1.66 0 3-4.03 3-9s-1.34-9-3-9m0 18c-1.66 0-3-4.03-3-9s1.34-9 3-9m-9 9a9 9 0 0 1 9-9" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" /></svg>
                {t("intro4.cta")}
                <span aria-hidden="true">↗</span>
              </a>
              <span className="story-channel__domain">mercadolivre.com.br</span>
            </div>
            <div className="story-channel__tags">
              <span>{t("intro4.tag1")}</span>
              <span>{t("intro4.tag2")}</span>
              <span>{t("intro4.tag3")}</span>
            </div>
          </div>

          <div
            className="story-channel__card story-ml__card story-appear"
            onPointerMove={handleCardPointerMove}
            onPointerLeave={handleCardPointerLeave}
          >
            <div className="story-channel__card-head">
              <span className="story-channel__live"><i aria-hidden="true" />{t("intro4.badge")}</span>
              <span className="story-channel__card-kicker">{t("intro4.cardTag")}</span>
            </div>
            <div className="story-ml__brand">
              <div className="story-ml__logo-wrap">
                <img src="/mercadolivre.png" alt="Mercado Livre" className="story-ml__logo" loading="lazy" decoding="async" />
              </div>
              <div className="story-ml__brand-copy">
                <strong>{t("intro4.cardTitle")}</strong>
                <p>{t("intro4.cardText")}</p>
              </div>
            </div>
            <div className="story-ml__metrics">
              <div><strong>{t("intro4.metric1Value")}</strong><span>{t("intro4.metric1Label")}</span></div>
              <div><strong>{t("intro4.metric2Value")}</strong><span>{t("intro4.metric2Label")}</span></div>
              <div><strong>{t("intro4.metric3Value")}</strong><span>{t("intro4.metric3Label")}</span></div>
            </div>
          </div>
        </div>
      </article>

      <article className="story-slide story-slide--n4" aria-labelledby="store-title">
        <div className="story-channel store-showcase">
          <div className="story-channel__copy store-showcase__copy story-appear">
            <Eyebrow light>{t("store.eyebrow")}</Eyebrow>
            <h3 id="store-title">{t("store.title")}<br /><em>{t("store.titleAccent")}</em></h3>
            <p className="story-channel__text">{t("store.text")}</p>
            <div className="story-channel__actions">
              <a className="story-channel__cta store-showcase__cta" href="https://loja.starkeparts.com" target="_blank" rel="noreferrer">
                <svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M5 7h14l1 14H4L5 7Z" /><path d="M8 8V6a4 4 0 0 1 8 0v2" /></svg>
                {t("store.cta")}
                <span aria-hidden="true">↗</span>
              </a>
              <a className="story-channel__domain story-channel__domain--link" href="https://loja.starkeparts.com" target="_blank" rel="noreferrer">
                loja.starkeparts.com
              </a>
            </div>
            <div className="story-channel__tags store-showcase__categories" aria-label={t("store.categories")}>
              <span>{t("store.brakes")}</span><span>{t("store.suspension")}</span><span>{t("store.filters")}</span>
            </div>
          </div>
          <figure
            className="story-channel__card store-showcase__visual story-appear"
            onPointerMove={handleCardPointerMove}
            onPointerLeave={handleCardPointerLeave}
          >
            <div className="store-showcase__top">
              <span className="story-channel__live store-showcase__badge"><i aria-hidden="true" />{t("store.badge")}</span>
              <span className="store-showcase__live-tag">{t("store.liveTag")}</span>
            </div>
            <img src="/autoparts-hero.webp" alt={t("store.imageAlt")} loading="lazy" decoding="async" width="1672" height="941" />
            <figcaption>
              <span>STÄRKE PARTS</span>
              <strong>{t("store.caption")}</strong>
              <small>PREMIUM AUTOMOTIVE</small>
            </figcaption>
          </figure>
        </div>
      </article>
    </div>
  </section>;
}

const MemoStoryIntro = memo(StoryIntro);

function HeroSection({ showQuote }: { showQuote: boolean }) {
  return <section className="hero" aria-labelledby="hero-title"><HeroBackdrop /><HeroInvite showQuote={showQuote} /><HeroMarkOne /><div className="hero-meta"><span>SÃO PAULO · SOROCABA · CAMPINAS · SANTOS</span><span>EST. 2016</span></div></section>;
}
const MemoHero = memo(HeroSection);

function SiteOpening() {
  return <div className="site-opening" aria-hidden="true">
    <div className="site-opening__brand">
      <img src="/starke-parts-logo.png" alt="" />
      <span>PREMIUM AUTOMOTIVE PARTS</span>
      <i />
    </div>
  </div>;
}

function TickerSection() {
  const { t } = useLanguage();
  return <section className="ticker" aria-label={t("ticker.aria")}><div className="ticker-track">{[...vehicleBrands, ...vehicleBrands].map((brand, index) => <span key={`${brand.name}-${index}`}><img src={vehicleBrandLogoFiles[brand.name]} alt="" loading="lazy" decoding="async" />{!["Mercedes-Benz", "Jaguar", "MINI"].includes(brand.name) && <b aria-hidden={index >= vehicleBrands.length ? true : undefined}>{brand.name === "VW Premium" ? "Volkswagen" : brand.name}</b>}</span>)}</div></section>;
}
const MemoTicker = memo(TickerSection);

function InstitutionalVideoSection() {
  const { lang } = useLanguage();
  const copy = lang === "en"
    ? {
        eyebrow: "INSTITUTIONAL VIDEO",
        title: <>Get to know the strength<br />behind <em>every part.</em></>,
        text: "Discover our structure, our team and the expertise that connects premium automotive parts to customers throughout Brazil.",
        label: "STÄRKE PARTS · SINCE 2016",
        aria: "Stärke Parts institutional video",
      }
    : {
        eyebrow: "VÍDEO INSTITUCIONAL",
        title: <>Conheça a força<br />por trás de <em>cada peça.</em></>,
        text: "Nossa estrutura, nossa equipe e a experiência que conecta autopeças premium a clientes de todo o Brasil.",
        label: "STÄRKE PARTS · DESDE 2016",
        aria: "Vídeo institucional da Stärke Parts",
      };

  return <section className="institutional-video" aria-labelledby="institutional-video-title">
    <div className="institutional-video__intro story-appear">
      <Eyebrow light>{copy.eyebrow}</Eyebrow>
      <h2 id="institutional-video-title">{copy.title}</h2>
      <p>{copy.text}</p>
    </div>
    <div className="institutional-video__frame story-appear">
      <iframe
        src="https://www.youtube-nocookie.com/embed/YgeQs2Qi2R8"
        title={copy.aria}
        loading="lazy"
        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
        allowFullScreen
      />
      <span className="institutional-video__label">{copy.label}</span>
    </div>
  </section>;
}
function ClosingSection() {
  const { lang, t } = useLanguage();
  const WHATSAPP = lang === "en" ? WHATSAPP_EN : WHATSAPP_PT;
  return <section className="closing-statement"><Eyebrow light>{t("closing.eyebrow")}</Eyebrow><h2 dangerouslySetInnerHTML={{ __html: t("closing.heading") }} /><a className="button button--yellow" href={WHATSAPP} target="_blank" rel="noreferrer">{t("closing.cta")} <span>↗</span></a></section>;
}
const MemoClosing = memo(ClosingSection);

function FooterSection() {
  const { lang, t } = useLanguage();
  const whatsapp = lang === "en" ? WHATSAPP_EN : WHATSAPP_PT;
  return <footer className="footer footer--refined">
    <div className="footer-brand">
      <a className="wordmark" href="/" aria-label={t("nav.home")}><img src="/starke-parts-logo.png" alt="" loading="lazy" decoding="async" /></a>
      <p>{t("footer.tagline")}</p>
      <span className="footer-presence">São Paulo · Sorocaba · Campinas · Santos</span>
    </div>
    <nav aria-label={t("footer.quickLinks")}><strong>{t("footer.quickLinks")}</strong><div className="footer-links">{translatedTabs.map(tab => <a key={tab.id} href={routes[tab.id]}>{tab.label[lang]}<span aria-hidden="true">↗</span></a>)}<a href="/trabalhe-conosco">{lang === "pt" ? "Trabalhe conosco" : "Careers"}<span aria-hidden="true">↗</span></a></div></nav>
    <div className="footer-contact">
      <strong>{t("footer.contact")}</strong>
      <p>{lang === "pt" ? "Vamos encontrar a peça certa para você." : "Let's find the right part for you."}</p>
      <a className="footer-whatsapp" href={whatsapp} target="_blank" rel="noreferrer" onClick={() => trackEvent("whatsapp_click", { source: "footer" })}><WhatsAppIcon /><span>{lang === "pt" ? "Fale com nossa equipe" : "Talk to our team"}</span><span aria-hidden="true">↗</span></a>
      <a className="footer-instagram" href={INSTAGRAM} target="_blank" rel="noreferrer"><InstagramIcon /><span>@starkepremiumparts</span><span aria-hidden="true">↗</span></a>
    </div>
    <div className="footer-bottom"><small>© {new Date().getFullYear()} Stärke Parts. {t("footer.rights")}</small><a href="#topo">{lang === "pt" ? "Voltar ao topo" : "Back to top"} <span aria-hidden="true">↑</span></a></div>
  </footer>;
}
const MemoFooter = memo(FooterSection);

function CompanyRoadmap() {
  const trackRef = useRef<HTMLDivElement>(null);
  const { lang, t } = useLanguage();

  const move = useCallback((direction: 1 | -1) => {
    const track = trackRef.current;
    if (!track) return;
    const card = track.querySelector<HTMLElement>(".roadmap-item");
    const distance = (card?.offsetWidth ?? 340) + 14;
    if (direction === -1 && track.scrollLeft < distance / 2) {
      track.scrollLeft = track.scrollWidth / 2;
    }
    track.scrollBy({ left: direction * distance, behavior: "smooth" });
  }, []);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const timer = window.setInterval(() => {
      const track = trackRef.current;
      if (!track) return;
      move(1);
    }, 3600);
    return () => window.clearInterval(timer);
  }, [move]);

  return <div className="roadmap-shell">
    <div className="company-roadmap" ref={trackRef} onScroll={() => { const track = trackRef.current; if (track && track.scrollLeft >= track.scrollWidth / 2) track.scrollLeft -= track.scrollWidth / 2; }} aria-label={t("road.aria")}>{[...companyRoadmap, ...companyRoadmap].map((item, index) => <article className={`roadmap-item ${item.year === "2026" ? "roadmap-item--current" : ""}`} key={`${item.year}-${index}`} aria-hidden={index >= companyRoadmap.length ? true : undefined}><div className="roadmap-marker"><span>{String((index % companyRoadmap.length) + 1).padStart(2, "0")}</span></div><div className="roadmap-year"><strong>{item.year}</strong><span>{item.stage[lang]}</span></div><div className="roadmap-copy"><h5>{item.title[lang]}</h5><p>{item.text[lang]}</p></div></article>)}</div>
    <div className="roadmap-controls"><span><i /> ROADMAP 2016 — 2026</span><div><button className="carousel-nav-button" onClick={() => move(-1)} aria-label={t("road.prev")}><CarouselArrow direction="previous" /></button><button className="carousel-nav-button" onClick={() => move(1)} aria-label={t("road.next")}><CarouselArrow direction="next" /></button></div></div>
  </div>;
}

function OperationsCarousel() {
  const trackRef = useRef<HTMLDivElement>(null);
  const { lang } = useLanguage();
  const [paused, setPaused] = useState(false);
  const [index, setIndex] = useState(0);

  const move = useCallback((direction: 1 | -1) => {
    const track = trackRef.current;
    if (!track) return;
    const card = track.querySelector<HTMLElement>(".operation-card");
    const gap = 16;
    const distance = (card?.offsetWidth ?? 360) + gap;
    if (direction === -1 && track.scrollLeft < distance / 2) track.scrollLeft = track.scrollWidth / 2;
    track.scrollBy({ left: direction * distance, behavior: "smooth" });
  }, []);

  useEffect(() => {
    if (paused || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const timer = window.setInterval(() => move(1), 3600);
    return () => window.clearInterval(timer);
  }, [move, paused]);

  return <section className="operations-carousel" aria-label={lang === "pt" ? "Áreas da operação Stärke" : "Stärke operational areas"} onMouseEnter={() => setPaused(true)} onMouseLeave={() => setPaused(false)} onFocusCapture={() => setPaused(true)} onBlurCapture={event => { if (!event.currentTarget.contains(event.relatedTarget)) setPaused(false); }}>
    <div className="operations-carousel__track" ref={trackRef} onPointerDown={() => setPaused(true)} onScroll={() => { const track = trackRef.current; if (!track) return; if (track.scrollLeft >= track.scrollWidth / 2) track.scrollLeft -= track.scrollWidth / 2; const card = track.querySelector<HTMLElement>(".operation-card"); const distance = (card?.offsetWidth ?? 360) + 16; setIndex(Math.round(track.scrollLeft / distance) % companyOperations.length); }}>
      {[...companyOperations, ...companyOperations].map((item, itemIndex) => <article className="operation-card" key={`${item.title[lang]}-${itemIndex}`} aria-hidden={itemIndex >= companyOperations.length || undefined}><h5>{item.title[lang]}</h5><p>{item.text[lang]}</p></article>)}
    </div>
    <div className="operations-carousel__controls"><span>{String(index + 1).padStart(2, "0")} / {String(companyOperations.length).padStart(2, "0")}</span><div><button type="button" className="carousel-nav-button" onClick={() => move(-1)} aria-label={lang === "pt" ? "Operação anterior" : "Previous operation"}><CarouselArrow direction="previous" /></button><button type="button" className="carousel-nav-button" onClick={() => move(1)} aria-label={lang === "pt" ? "Próxima operação" : "Next operation"}><CarouselArrow direction="next" /></button></div></div>
  </section>;
}

function ProductCarousel() {
  const trackRef = useRef<HTMLDivElement>(null);
  const { lang, t } = useLanguage();
  const [carouselPaused, setCarouselPaused] = useState(false);
  const [carouselIndex, setCarouselIndex] = useState(0);

  const move = useCallback((direction: 1 | -1) => {
    const track = trackRef.current;
    if (!track) return;
    const card = track.querySelector<HTMLElement>(".product-card");
    const distance = (card?.offsetWidth ?? 390) + 26;
    if (direction === -1 && track.scrollLeft < distance / 2) track.scrollLeft = track.scrollWidth / 2;
    track.scrollBy({ left: direction * distance, behavior: "smooth" });
  }, []);

  useEffect(() => {
    if (carouselPaused || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const timer = window.setInterval(() => move(1), 4200);
    return () => window.clearInterval(timer);
  }, [carouselPaused, move]);

  return <section className="product-carousel" aria-label={t("prod.carAria")}>
    <div className="product-grid product-carousel-track" ref={trackRef} onMouseEnter={() => setCarouselPaused(true)} onMouseLeave={() => setCarouselPaused(false)} onFocusCapture={() => setCarouselPaused(true)} onBlurCapture={event => { if (!event.currentTarget.contains(event.relatedTarget)) setCarouselPaused(false); }} onPointerDown={() => setCarouselPaused(true)} onPointerUp={() => setCarouselPaused(false)} onPointerCancel={() => setCarouselPaused(false)} onScroll={() => { const track = trackRef.current; if (!track) return; if (track.scrollLeft >= track.scrollWidth / 2) track.scrollLeft -= track.scrollWidth / 2; const card = track.querySelector<HTMLElement>(".product-card"); const distance = (card?.offsetWidth ?? 390) + 14; setCarouselIndex(Math.round(track.scrollLeft / distance) % productLines.length); }}>
      {[...productLines, ...productLines].map((item, index) => { const duplicate = index >= productLines.length; return <article className="product-card" key={`${item.number}-${index}`} aria-hidden={duplicate || undefined}><div className="product-card-top"><span>{item.number}</span><span>{item.family[lang]}</span></div><h4>{item.title[lang]}</h4><p>{item.text[lang]}</p><ul>{item.items.map(part => <li key={part[lang]}>{part[lang]}</li>)}</ul></article>; })}
    </div>
    <div className="product-carousel-controls"><span>{t("prod.carControl")} · {String(carouselIndex + 1).padStart(2, "0")} / {String(productLines.length).padStart(2, "0")}</span><div><button className="carousel-nav-button" onClick={() => move(-1)} aria-label={t("prod.carPrev")}><CarouselArrow direction="previous" /></button><button className="carousel-nav-button" onClick={() => move(1)} aria-label={t("prod.carNext")}><CarouselArrow direction="next" /></button></div></div>
  </section>;
}

function ManufacturerLogoCarousel() {
  const { lang, t } = useLanguage();
  const [selectedBrand, setSelectedBrand] = useState(manufacturerCarouselBrands[0]);

  return <section className="manufacturer-logo-carousel" aria-label={t("man.logoAria")}>
    <div className="manufacturer-logo-track">
      {[...manufacturerCarouselBrands, ...manufacturerCarouselBrands].map((brand, index) => <button className={`manufacturer-logo ${selectedBrand.name === brand.name ? "manufacturer-logo--active" : ""}`} key={`${brand.name}-${index}`} onClick={() => setSelectedBrand(brand)} aria-pressed={selectedBrand.name === brand.name} aria-hidden={index >= manufacturerCarouselBrands.length ? true : undefined} tabIndex={index >= manufacturerCarouselBrands.length ? -1 : 0}><img src={manufacturerLogoFiles[brand.name]} alt={brand.name} loading="lazy" decoding="async" /></button>)}
    </div>
    <article className="manufacturer-brand-summary" key={selectedBrand.name} aria-live="polite"><div><small>{selectedBrand.origin[lang]}</small><h4>{selectedBrand.name}</h4></div><div><span>{t("man.history")}</span><p>{selectedBrand.history[lang]}</p></div><div><span>{t("man.lines")}</span><p>{selectedBrand.work[lang]}</p></div></article>
  </section>;
}

function InstitutionalPanel({ onContact }: { onContact: () => void }) {
  const { lang, t } = useLanguage();
  return <div className="institutional-page">
    <div className="panel-heading panel-heading--institutional">
      <Eyebrow>{t("inst.eyebrow")}</Eyebrow>
      <h3>{t("inst.title")}</h3>

      <div className="institutional-history-intro">
        <p className="institutional-history-lead">{t("inst.lead")}</p>

        <div className="institutional-history-summary">
          <p>{t("inst.p1")}</p>

          <p>{t("inst.p2")}</p>

          <p>{t("inst.p3")}</p>

          <p className="institutional-history-closing">{t("inst.close")}</p>
        </div>

        <div className="institutional-history-milestones" aria-label={t("inst.eyebrow")}><div><strong>2016</strong><span>{t("inst.m1")}</span></div><div><strong>2024</strong><span>{t("inst.m2")}</span></div><div><strong>2025</strong><span>{t("inst.m3")}</span></div><div><strong>2026</strong><span>{t("inst.m4")}</span></div></div>

        <p className="institutional-history-signature"><span>STÄRKE PARTS</span><strong>{t("inst.sig1")}<br />{t("inst.sig2")}</strong><em>{t("inst.sig3")}</em></p>
      </div>
    </div>

    <section className="company-overview" aria-labelledby="company-overview-title">
      <div>
        <h4 id="company-overview-title">{lang === "pt" ? "Conheça a Starke de perto" : "Get to know Starke"}</h4>
        <p>{lang === "pt" ? "Desde 2016, a Starke Parts atua na distribuição de autopeças para veículos importados e de alta performance. Nossa matriz em São Paulo e as filiais de Sorocaba, Campinas e Santos aproximam o atendimento de oficinas, lojistas e proprietários." : "Since 2016, Starke Parts has distributed parts for imported and high-performance vehicles. Our São Paulo headquarters and branches in Sorocaba, Campinas and Santos bring service closer to workshops, retailers and vehicle owners."}</p>
        <h5>{lang === "pt" ? "Como nossa equipe atende você" : "How our team helps you"}</h5>
        <p>{lang === "pt" ? "O atendimento começa pela identificação do veículo e da peça. A equipe consulta a aplicação e a disponibilidade, apresenta as alternativas e orienta sobre as condições de entrega. Para começar, tenha em mãos modelo, ano, motorização e o código da peça, se disponível." : "Service starts by identifying the vehicle and part. Our team checks fitment and availability, presents alternatives and explains delivery options. Have the model, year, engine and part number ready, if available."}</p>
        <a className="text-link" href="/atendimento">{lang === "pt" ? "Entenda o atendimento" : "Learn about our service"} →</a>
      </div>
      <figure><img src="/unidade-sao-paulo.webp" alt={lang === "pt" ? "Fachada da matriz Starke Parts em São Paulo" : "Starke Parts headquarters storefront in São Paulo"} width="1055" height="1491" loading="lazy" decoding="async" /><figcaption>{lang === "pt" ? "Nossa matriz em São Paulo · Chácara Santo Antônio" : "Our São Paulo headquarters · Chácara Santo Antônio"}</figcaption></figure>
    </section>


    <div className="editorial-grid editorial-grid--no-photo">
      <div className="editorial-copy">
        <span className="section-number">{t("inst.edit.eyebrow")}</span>
        <h4>{t("inst.edit.t1")}<br /><em>{t("inst.edit.t2")}</em></h4>
        <p>{t("inst.edit.p1")}</p>
        <p>{t("inst.edit.p2")}</p>
        <p>{t("inst.edit.p3")}</p>
        <button className="text-link" onClick={onContact}>{t("inst.edit.cta")} <span>↗</span></button>
      </div>
    </div>


    <div className="subsection-heading identity-heading"><Eyebrow>{t("inst.id.eyebrow")}</Eyebrow><h4>{t("inst.id.t1")}<br /><em>{t("inst.id.t2")}</em></h4><p className="subsection-description">{t("inst.id.desc")}</p></div>
    <div className="institutional-pillars-layout"><aside><strong>{t("inst.pill.aside")}</strong><p>{t("inst.pill.text")}</p></aside><div>{corporatePillars.map((item, index) => <article key={item.label[lang]}><span>{String(index + 1).padStart(2, "0")}</span><div><small>{item.label[lang]}</small><h5>{item.title[lang]}</h5></div><p>{item.text[lang]}</p></article>)}</div></div>

    <div className="subsection-heading company-story-heading"><Eyebrow>{t("inst.story.eyebrow")}</Eyebrow><h4>{t("inst.story.t1")}<br />{t("inst.story.t2")} <em>Stärke.</em></h4><p>{t("inst.story.desc")}</p></div>

    <div className="company-chapters">{companyChapters.map(chapter => <article className="company-chapter" key={chapter.number}><div className="chapter-index"><span className="chapter-icon">{chapter.icon}</span><b>{chapter.eyebrow[lang]}</b></div><div className="chapter-copy"><h5>{chapter.title[lang]}</h5>{chapter.paragraphs.map(paragraph => <p key={paragraph[lang]}>{paragraph[lang]}</p>)}</div></article>)}</div>

    <aside className="brand-promise"><span>{t("inst.brand.eyebrow")}</span><h4 dangerouslySetInnerHTML={{ __html: t("closing.heading") }} /><p>{t("inst.brand.text")}</p></aside>

    <div className="subsection-heading roadmap-heading"><Eyebrow>{t("inst.road.eyebrow")}</Eyebrow><h4>{t("inst.road.t1")}<br />{t("inst.road.t2")} <em>{t("inst.road.t3")}</em></h4></div>
    <CompanyRoadmap />

    <section className="operations-intro"><div><Eyebrow>{t("inst.ops.eyebrow")}</Eyebrow><h4>{t("inst.ops.t1")}<br />{t("inst.ops.t2")} <em>{t("inst.ops.t3")}</em></h4></div><aside><strong>09</strong><span>{t("inst.ops.count")}</span><p>{t("inst.ops.text")}</p></aside></section>
    <OperationsCarousel />

    <div className="principle-grid"><article><span>01</span><h5>{t("inst.princ1.t")}</h5><p>{t("inst.princ1.p")}</p></article><article><span>02</span><h5>{t("inst.princ2.t")}</h5><p>{t("inst.princ2.p")}</p></article><article><span>03</span><h5>{t("inst.princ3.t")}</h5><p>{t("inst.princ3.p")}</p></article><article><span>04</span><h5>{t("inst.princ4.t")}</h5><p>{t("inst.princ4.p")}</p></article></div>
    <div className="institutional-manifesto"><Eyebrow>{t("inst.manifesto.eyebrow")}</Eyebrow><p>{t("inst.manifesto.p")}</p><strong>{t("inst.manifesto.strong1")}<br /><em>{t("inst.manifesto.strong2")}</em></strong></div>
  </div>;
}
function ApplicationsPanel() {
  const { lang, t } = useLanguage();
  const [selected, setSelected] = useState(0);
  const [previewed, setPreviewed] = useState<number | null>(null);
  const vehicle = vehicleBrands[selected];

  const selectVehicle = (index: number) => {
    setSelected(index);
    setPreviewed(null);
  };

  return <div className="applications-page">
    <PanelHeading kicker={t("app.kicker")} title={t("app.title")} text={t("app.text")} />
    <div className="brand-explorer">
      <div className="brand-selector" aria-label={t("app.selectorAria")}>
        {vehicleBrands.map((item, index) => {
          return <button
            type="button"
            key={item.name}
            className={`${selected === index ? "selected" : ""} ${previewed === index ? "is-previewed" : ""}`}
            onPointerDown={() => selectVehicle(index)}
            onClick={() => selectVehicle(index)}
            onMouseEnter={() => setPreviewed(index)}
            onMouseLeave={() => setPreviewed(null)}
            onFocus={() => setPreviewed(index)}
            onBlur={() => setPreviewed(null)}
            aria-pressed={selected === index}
            style={{ ["--vehicle-image" as string]: `url('${item.image}')` }}
          >
            <span className="brand-selector-index">{String(index + 1).padStart(2, "0")}</span>
            <span className="brand-selector-name">{item.name}</span>
            <b>↗</b>
          </button>;
        })}
      </div>
      <article
        key={selected}
        className="brand-feature brand-feature--in"
      >
        <div className="brand-feature-inner">
          <div className="brand-feature-photo" style={{ backgroundImage: `linear-gradient(0deg,rgba(4,4,4,.9),transparent 70%),url('${vehicle.image}')` }}>
            <span>{vehicle.territory[lang]}</span><h4>{vehicle.name}</h4><b>{vehicle.focus[lang]}</b>
          </div>
          <div className="brand-feature-copy">
            <div className="brand-feature-summary"><span>{t("app.about")}</span><p>{vehicle.about[lang]}</p></div>
            <div className="brand-feature-summary"><span>{t("app.apply")}</span><p>{vehicle.text[lang]}</p></div>
          </div>
        </div>
      </article>
    </div>
    <aside className="info-strip"><strong>{t("app.stripStrong")}</strong><span>{t("app.stripSpan")}</span></aside>
    <div className="subsection-heading"><Eyebrow>{t("app.secEyebrow")}</Eyebrow><h4 dangerouslySetInnerHTML={{ __html: t("app.secHeading") }} /><p className="subsection-description">{t("app.secDesc")}</p></div>
    <div className="detail-grid">{applicationCriteria.map((item, index) => <article className="detail-card" key={item.title[lang]}><span>{String(index + 1).padStart(2, "0")}</span><h5>{item.title[lang]}</h5><p>{item.text[lang]}</p></article>)}</div>
    <aside className="editorial-note"><strong>{t("app.noteStrong")}</strong><p>{t("app.noteText")}</p></aside>
  </div>;
}

function ProductsPanel() {
  const { lang, t } = useLanguage();
  const WHATSAPP = lang === "en" ? WHATSAPP_EN : WHATSAPP_PT;
  return <div className="products-page">
    <PanelHeading kicker={t("prod.kicker")} title={t("prod.title")} text={t("prod.text")} />
    <div className="product-spotlight"><div className="product-spotlight-photo" aria-label={t("prod.spotEyebrow")} /><div className="product-spotlight-copy"><Eyebrow>{t("prod.spotEyebrow")}</Eyebrow><h4 dangerouslySetInnerHTML={{ __html: t("prod.spotHeading") }} /><p>{t("prod.spotText")}</p></div></div>
    <ProductCarousel />
    <div className="subsection-heading"><Eyebrow>{t("prod.secEyebrow")}</Eyebrow><h4 dangerouslySetInnerHTML={{ __html: t("prod.secHeading") }} /></div>
    <div className="detail-grid product-context-grid">{productContexts.map((item, index) => <article className="detail-card" key={item.title[lang]}><span className="product-context-icon-wrap"><ProductContextIcon index={index} /></span><div className="product-context-copy"><h5>{item.title[lang]}</h5><p>{item.text[lang]}</p></div></article>)}</div>
    <div className="quality-banner"><span>{t("prod.bannerEyebrow")}</span><h4 dangerouslySetInnerHTML={{ __html: t("prod.bannerHeading") }} /><p>{t("prod.bannerText")}</p></div>
    <aside className="info-strip"><strong>{t("prod.notFound")}</strong><a className="text-link" href={WHATSAPP} target="_blank" rel="noreferrer">{t("prod.cta")} <span>↗</span></a></aside>
  </div>;
}

function ManufacturersPanel() {
  const { t } = useLanguage();
  return <div className="manufacturers-page">
    <PanelHeading kicker={t("man.kicker")} title={t("man.title")} text={t("man.text")} />
    <ManufacturerLogoCarousel />
  </div>;
}

function StructurePanel() {
  const { lang, t } = useLanguage();
  return <div className="structure-page">
    <PanelHeading kicker={t("str.kicker")} title={t("str.title")} text={t("str.text")} />
    <div className="locations-grid">{locations.map(location => <article className="location-card" data-city={location.city} key={location.code}><div className="location-top"><span>{location.code}</span><span>{location.type[lang]}</span></div><h4>{location.city}</h4><p className="location-area">{location.area[lang]}</p><a className="location-address" href={location.addressHref} target="_blank" rel="noreferrer" aria-label={`Endereço ${location.city}`}><span>{location.address}</span></a><a className="location-phone" href={location.phoneHref} aria-label={t("str.cardAria").replace("{city}", location.city)}><span>{t("str.phone")}</span><strong>{location.phone}</strong></a><p>{location.description[lang]}</p><ul>{location.capabilities.map(item => <li key={item[lang]}>{item[lang]}</li>)}</ul></article>)}</div>
    <aside className="coverage-banner"><Eyebrow light>{t("str.coverEyebrow")}</Eyebrow><h4 dangerouslySetInnerHTML={{ __html: t("str.coverHeading") }} /><p>{t("str.coverText")}</p></aside>
    <div className="subsection-heading"><Eyebrow>{t("str.secEyebrow")}</Eyebrow><h4 dangerouslySetInnerHTML={{ __html: t("str.secHeading") }} /><p className="subsection-description">{t("str.secDesc")}</p></div>
    <div className="journey-list">{operationalJourney.map(item => <article className="journey-item" key={item.step}><span>{item.step}</span><h5>{item.title[lang]}</h5><p>{item.text[lang]}</p></article>)}</div>
    <aside className="editorial-note"><strong>{t("str.noteStrong")}</strong><p>{t("str.noteText")}</p></aside>
  </div>;
}

function LogisticsPanel({ onContact }: { onContact: () => void }) {
  const { lang, t } = useLanguage();
  return <>
    <PanelHeading kicker={t("log.kicker")} title={t("log.title")} text={t("log.text")} />
    <div className="logistics-grid"><article className="logistics-card logistics-card--highlight"><span>{t("log.card1.span")}</span><h4 dangerouslySetInnerHTML={{ __html: t("log.card1.title") }} /><p>{t("log.card1.text")}</p><b>{t("log.card1.note")}</b></article><article className="logistics-card"><span>{t("log.card2.span")}</span><h4 dangerouslySetInnerHTML={{ __html: t("log.card2.title") }} /><p>{t("log.card2.text")}</p><b>{t("log.card2.note")}</b></article><article className="logistics-card"><span>{t("log.card3.span")}</span><h4 dangerouslySetInnerHTML={{ __html: t("log.card3.title") }} /><p>{t("log.card3.text")}</p><b>{t("log.card3.note")}</b></article></div>
    <div className="subsection-heading"><Eyebrow>{t("log.secEyebrow")}</Eyebrow><h4 dangerouslySetInnerHTML={{ __html: t("log.secHeading") }} /></div>
    <div className="coverage-grid">{logisticsCoverage.map(item => <article className="coverage-card" key={item.title[lang]}><span>{item.badge[lang]}</span><h5>{item.title[lang]}</h5><p>{item.text[lang]}</p></article>)}</div>
    <div className="subsection-heading"><Eyebrow>{t("log.procEyebrow")}</Eyebrow><h4 dangerouslySetInnerHTML={{ __html: t("log.procHeading") }} /></div>
    <div className="process-flow">{[t("log.step1"), t("log.step2"), t("log.step3"), t("log.step4")].map((step, index) => <div key={step}><span>{String(index + 1).padStart(2, "0")}</span><h5>{step}</h5></div>)}</div>
    <aside className="editorial-note"><strong>{t("log.noteStrong")}</strong><p>{t("log.noteText")}</p></aside>
    <button className="text-link" onClick={onContact}>{t("log.cta")} <span>↗</span></button>
  </>;
}

function ServicePanel() {
  const { lang, t } = useLanguage();
  const WHATSAPP = lang === "en" ? WHATSAPP_EN : WHATSAPP_PT;
  const [showFaq, setShowFaq] = useState(false);
  return <div className="service-page service-page--clean">
    <PanelHeading kicker={t("srv.kicker")} title={t("srv.title")} text={t("srv.text")} />
    <section className="service-process-panel"><div className="subsection-heading service-process-heading"><Eyebrow>{t("srv.secEyebrow")}</Eyebrow><h4 dangerouslySetInnerHTML={{ __html: t("srv.secHeading") }} /></div><div className="service-steps">{serviceSteps.map(step => <article key={step.number}><span>{step.number}</span><div><h5>{step.title[lang]}</h5><p>{step.text[lang]}</p></div></article>)}</div></section>
    <section className="service-faq-section" aria-labelledby="service-faq-toggle"><button id="service-faq-toggle" type="button" className="service-faq-toggle" aria-expanded={showFaq} onClick={() => setShowFaq(open => !open)}><span>{lang === "pt" ? "Dúvidas frequentes" : "Frequently asked questions"}</span><i aria-hidden="true">{showFaq ? "−" : "+"}</i></button>{showFaq && <div className="faq-list">{commonQuestions.map(item => <details className="faq-item" key={item.question[lang]}><summary>{item.question[lang]}<span>+</span></summary><p>{item.answer[lang]}</p></details>)}</div>}</section>
    <VehicleQuoteForm />
    <div className="contact-card"><Eyebrow light>{t("srv.contactEyebrow")}</Eyebrow><h4 dangerouslySetInnerHTML={{ __html: t("srv.contactTitle") }} /><p>{t("srv.contactText")}</p><div className="contact-socials"><a className="contact-social contact-social--whatsapp" href={WHATSAPP} target="_blank" rel="noreferrer" aria-label={t("srv.whatsapp")}><span className="contact-social__icon" aria-hidden="true"><WhatsAppBadge /></span><span className="contact-social__copy"><small>WHATSAPP</small><strong>{t("srv.whatsapp")}</strong></span><span className="contact-social__arrow" aria-hidden="true">↗</span></a><a className="contact-social contact-social--instagram" href={INSTAGRAM} target="_blank" rel="noreferrer"><span className="contact-social__icon" aria-hidden="true"><InstagramIcon /></span><span className="contact-social__copy"><small>INSTAGRAM</small><strong>@starkepremiumparts</strong></span><span className="contact-social__arrow" aria-hidden="true">↗</span></a></div></div>
  </div>;
}

function StarkePageContent({ initialSection = "institucional", showIntro = false }: { initialSection?: TabId; showIntro?: boolean }) {
  const { lang: language, setLanguage, t } = useLanguage();
  const WHATSAPP = language === "en" ? WHATSAPP_EN : WHATSAPP_PT;
  const tabs = useMemo(() => translatedTabs.map(tab => ({ ...tab, label: tab.label[language] })), [language]);
  const [active, setActive] = useState<TabId>(() => {
    if (typeof window === "undefined") return initialSection;
    const hash = window.location.hash.slice(1);
    return translatedTabs.some(tab => tab.id === hash) ? hash as TabId : initialSection;
  });
  const [scrolled, setScrolled] = useState(() => typeof window !== "undefined" && window.scrollY > 28);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [isHome, setIsHome] = useState(showIntro);

  useEffect(() => {
    if (isHome || window.location.hash === "#cotacao" || window.scrollY > 0) return;

    const scrollTimer = window.setTimeout(() => {
      if (window.scrollY > 0) return;
      const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      document.getElementById("explore")?.scrollIntoView({
        behavior: reduceMotion ? "instant" : "smooth",
        block: "start",
      });
    }, 3000);

    const cancelOnScroll = () => {
      if (window.scrollY > 0) window.clearTimeout(scrollTimer);
    };
    window.addEventListener("scroll", cancelOnScroll, { passive: true });

    return () => {
      window.clearTimeout(scrollTimer);
      window.removeEventListener("scroll", cancelOnScroll);
    };
  }, [active, isHome]);

  useEffect(() => {
    let scrollFrame = 0;
    let lastScrolled = window.scrollY > 28;
    const listener = () => {
      if (scrollFrame) return;
      scrollFrame = window.requestAnimationFrame(() => {
        scrollFrame = 0;
        const nextScrolled = window.scrollY > 28;
        if (nextScrolled !== lastScrolled) {
          lastScrolled = nextScrolled;
          setScrolled(nextScrolled);
        }
      });
    };
    listener();
    window.addEventListener("scroll", listener, { passive: true });
    return () => {
      window.removeEventListener("scroll", listener);
      if (scrollFrame) window.cancelAnimationFrame(scrollFrame);
    };
  }, []);

  useEffect(() => {
    const onPopState = () => {
      const path = window.location.pathname;
      const id = (Object.keys(routes) as TabId[]).find(key => routes[key] === path);
      setIsHome(path === "/");
      setActive(id ?? initialSection);
    };
    window.addEventListener("popstate", onPopState);
    return () => window.removeEventListener("popstate", onPopState);
  }, [initialSection]);

  const changeTab = useCallback((id: TabId) => {
    const path = routes[id];
    const updateSection = () => {
      setMobileMenuOpen(false);
      setIsHome(false);
      if (window.location.pathname !== path) {
        window.history.pushState({ tab: id }, "", path);
      }
      setActive(id);
      window.scrollTo({ top: 0, behavior: "instant" });
    };

    if (window.location.pathname === path || window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      updateSection();
      return;
    }

    if (document.startViewTransition) {
      document.startViewTransition(() => flushSync(updateSection));
      return;
    }

    flushSync(updateSection);
    const page = document.getElementById("topo");
    page?.getAnimations().find(animation => animation.id === "section-enter")?.cancel();
    page?.animate([{ opacity: 0.2 }, { opacity: 1 }], {
      id: "section-enter",
      duration: 420,
      easing: "ease-out",
    });
  }, []);

  useEffect(() => {
    if (!mobileMenuOpen) return;
    const onKeyDown = (event: globalThis.KeyboardEvent) => {
      if (event.key === "Escape") setMobileMenuOpen(false);
    };
    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, [mobileMenuOpen]);

  const onContact = useCallback(() => changeTab("atendimento"), [changeTab]);

  return <>
    {isHome && <SiteOpening />}
    <main id="topo" className={`main--ready ${isHome ? "" : "main--section"}`}>
    <header className={`masthead ${scrolled ? "masthead--scrolled" : ""} ${mobileMenuOpen ? "masthead--menu-open" : ""}`}>
      {/* Reload the home route because section navigation updates the URL through the History API. */}
      <a className="wordmark" href="/" aria-label={t("nav.home")}><img src="/starke-parts-logo.png" alt="" /></a>
      <nav className="desktop-nav" aria-label={t("nav.aria")}>
        {tabs.slice(0, 6).map(tab => <button key={tab.id} className={active === tab.id ? "is-active" : ""} aria-current={active === tab.id ? "page" : undefined} onClick={() => changeTab(tab.id)}>{tab.label}</button>)}
      </nav>
      <div className="header-actions">
        <div className="language-switcher" role="group" aria-label={t("lang.aria")}><button type="button" className={language === "pt" ? "is-active" : ""} onClick={() => setLanguage("pt")} aria-label="Português do Brasil" title="Português do Brasil" aria-pressed={language === "pt"}><BrazilFlag /></button><span aria-hidden="true" /><button type="button" className={language === "en" ? "is-active" : ""} onClick={() => setLanguage("en")} aria-label="English (United States)" title="English (United States)" aria-pressed={language === "en"}><UnitedStatesFlag /></button></div>
        <button type="button" className="mobile-menu-toggle" aria-label={mobileMenuOpen ? t("nav.menuClose") : t("nav.menuOpen")} aria-expanded={mobileMenuOpen} aria-controls="mobile-navigation" onClick={() => setMobileMenuOpen(open => !open)}><span /><span /><span /></button>
      </div>
      <nav id="mobile-navigation" className="mobile-navigation" aria-label={t("nav.aria")} aria-hidden={!mobileMenuOpen}>
        {tabs.map(tab => <button key={tab.id} className={active === tab.id ? "is-active" : ""} aria-current={active === tab.id ? "page" : undefined} tabIndex={mobileMenuOpen ? 0 : -1} onClick={() => changeTab(tab.id)}><span>{tab.number}</span>{tab.label}</button>)}
      </nav>
    </header>
    <MemoHero showQuote={isHome} />
    {isHome && <><MemoTicker /><MemoStoryIntro /></>}
    <section className="experience" id="explore" aria-labelledby="explore-heading">{isHome ? (
      <div className="section-intro"><Eyebrow>{t("explore.eyebrow")}</Eyebrow><h2 id="explore-heading" dangerouslySetInnerHTML={{ __html: t("explore.heading") }} /><p>{t("explore.desc")}</p></div>
    ) : (
      <div className="section-intro section-intro--internal"><Eyebrow>STÄRKE PARTS</Eyebrow><h2 id="explore-heading">{sectionTitles[active][language]}</h2></div>
    )}<article key={active} className="tab-panel tab-panel--in" role="tabpanel" id={`panel-${active}`} tabIndex={0}>{active === "institucional" && <InstitutionalPanel onContact={onContact} />}{active === "aplicacoes" && <ApplicationsPanel />}{active === "produtos" && <ProductsPanel />}{active === "fabricantes" && <ManufacturersPanel />}{active === "estrutura" && <StructurePanel />}{active === "logistica" && <LogisticsPanel onContact={onContact} />}{active === "atendimento" && <ServicePanel />}</article></section>
    <MemoClosing />
    <a className="floating-whatsapp" href={WHATSAPP} target="_blank" rel="noreferrer" aria-label={t("floatWhatsapp")} onClick={() => trackEvent("whatsapp_click", { source: "floating_button" })}><WhatsAppIcon /><span>{t("floatWhatsapp")}</span></a>
    <MemoFooter />
  </main>
  </>;
}

export function StarkePage(props: { initialSection?: TabId; showIntro?: boolean }) {
  return <LanguageProvider><StarkePageContent key={props.showIntro ? "home" : props.initialSection} {...props} /></LanguageProvider>;
}

export default function Home() {
  return <StarkePage showIntro />;
}
