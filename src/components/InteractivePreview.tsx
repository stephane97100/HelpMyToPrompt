import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { 
  SitemapItem, 
  ThemePreset, 
  CSSFramework, 
  AnimationChoice, 
  PageConfig 
} from "../types";
import { Monitor, CreditCard, Mail, Image as ImageIcon, Sparkles, Navigation, Layers, CheckCircle2 } from "lucide-react";
import { generateSectionContent } from "../placeholderUtils";

interface InteractivePreviewProps {
  structure: SitemapItem[];
  theme: ThemePreset;
  customBgColor: string;
  customTextColor: string;
  customAccentColor: string;
  framework: CSSFramework;
  animations: AnimationChoice[];
  pages: PageConfig[];
  activePageSlug: string;
  setActivePageSlug: (slug: string) => void;
  placeholderStyle?: "lorem" | "contextual";
  projectDescription?: string;
  fontFamily: string;
}

export function InteractivePreview({
  structure,
  theme,
  customBgColor,
  customTextColor,
  customAccentColor,
  framework,
  animations,
  pages,
  activePageSlug,
  setActivePageSlug,
  placeholderStyle = "contextual",
  projectDescription = "",
  fontFamily
}: InteractivePreviewProps) {
  // Carousel index simulator
  const [carouselIndex, setCarouselIndex] = useState(0);
  const [hoveredMenuId, setHoveredMenuId] = useState<string | null>(null);
  const [contactSubmitted, setContactSubmitted] = useState(false);
  const [emailInput, setEmailInput] = useState("");
  const [messageInput, setMessageInput] = useState("");

  // Dynamically load Google Font if it changes
  useEffect(() => {
    const fontName = fontFamily.split(",")[0].replace(/['"]/g, "").trim();
    if (fontName && fontName.toLowerCase() !== "system-ui") {
      const linkId = `gfont-${fontName.toLowerCase().replace(/\s+/g, "-")}`;
      if (!document.getElementById(linkId)) {
        const link = document.createElement("link");
        link.id = linkId;
        link.rel = "stylesheet";
        link.href = `https://fonts.googleapis.com/css2?family=${encodeURIComponent(fontName)}:wght@300;450;500;600;700&display=swap`;
        document.head.appendChild(link);
      }
    }
  }, [fontFamily]);

  const defaultPage: PageConfig = {
    title: "Aperçu",
    slug: "preview",
    sections: {
      header: true,
      carousel: true,
      features: true,
      cards: true,
      pricing: true,
      contact: true,
      footer: true
    }
  };

  const activePage = pages.find(p => p.slug === activePageSlug) || pages[0] || defaultPage;

  useEffect(() => {
    // Reset contact form on page switch
    setContactSubmitted(false);
    setEmailInput("");
    setMessageInput("");
  }, [activePageSlug]);

  // Dynamic slides for custom carousel based on user preferences
  const slide0 = generateSectionContent(placeholderStyle, projectDescription, activePage.title, "carousel", 0);
  const slide1 = generateSectionContent(placeholderStyle, projectDescription, activePage.title, "carousel", 1);
  const slide2 = generateSectionContent(placeholderStyle, projectDescription, activePage.title, "carousel", 2);

  const slides = [
    {
      title: slide0.title,
      desc: slide0.description,
      tag: slide0.tag || "Innovation",
    },
    {
      title: slide1.title,
      desc: slide1.description,
      tag: slide1.tag || "Adaptabilité",
    },
    {
      title: slide2.title,
      desc: slide2.description,
      tag: slide2.tag || "Sur-mesure",
    }
  ];

  useEffect(() => {
    const interval = setInterval(() => {
      setCarouselIndex((prev) => (prev + 1) % slides.length);
    }, 4500);
    return () => clearInterval(interval);
  }, []);

  // Filter main level items
  const mainLevelMenu = structure.filter(item => item.level === 1);
  const getSubmenuFor = (parentId: string) => structure.filter(item => item.level === 2 && item.parentId === parentId);

  // Animation CSS/Motion parameters mapping
  const needsScaleHover = animations.find(a => a.id === "hover-scale")?.active;
  const needsFadeIn = animations.find(a => a.id === "fade-in")?.active;
  const needsSlideUp = animations.find(a => a.id === "slide-up")?.active;

  // Render frameworks badge
  const getFrameworkLabel = () => {
    switch (framework) {
      case "tailwind": return "Tailwind CSS v4.0";
      case "bootstrap": return "Bootstrap Code v5.3";
      case "advantix": return "Advantix Web System";
      case "custom": return "Fichier style.css Pur";
      default: return "CSS Standard";
    }
  };

  return (
    <div id="interactive-preview-container" className="border border-slate-300 rounded-2xl shadow-xl overflow-hidden bg-slate-900 text-slate-100 flex flex-col h-full min-h-[550px]">
      
      {/* Mock Browser Titlebar */}
      <div className="bg-slate-950 border-b border-slate-800 px-4 py-3 flex items-center justify-between">
        <div className="flex items-center gap-1.5">
          <span className="w-3 h-3 rounded-full bg-rose-500 inline-block" />
          <span className="w-3 h-3 rounded-full bg-amber-500 inline-block" />
          <span className="w-3 h-3 rounded-full bg-emerald-500 inline-block" />
          <span className="text-slate-400 font-mono text-[11px] ml-4 bg-slate-900 px-3 py-1 rounded border border-slate-800 flex items-center gap-2 select-none">
            <Monitor className="w-3 h-3 text-slate-400" />
            https://localhost:3000/{activePageSlug}
          </span>
        </div>

        <div className="flex items-center gap-2">
          <span className="text-[10px] uppercase font-mono px-2 py-0.5 rounded bg-blue-900/60 text-blue-300 border border-blue-800/80">
            {getFrameworkLabel()}
          </span>
        </div>
      </div>

      {/* Pages Tabs Switcher inside preview bar */}
      <div className="bg-slate-900 border-b border-slate-850 p-2 flex gap-1.5 overflow-x-auto select-none">
        <span className="text-[10px] uppercase font-bold text-slate-400 px-2 py-1 flex items-center">
          Pages :
        </span>
        {pages.map((p) => (
          <button
            key={p.slug}
            onClick={() => setActivePageSlug(p.slug)}
            className={`px-3 py-1 rounded text-xs transition-colors flex items-center gap-1 ${
              p.slug === activePageSlug
                ? "bg-blue-600 text-white font-medium"
                : "bg-slate-800/80 hover:bg-slate-755 text-slate-300"
            }`}
          >
            {p.title}
          </button>
        ))}
      </div>

      {/* Interactive Render Area */}
      <div 
        id="mock-website-body"
        className="flex-1 overflow-y-auto p-0 transition-all duration-500 select-none pb-4 relative"
        style={{ 
          backgroundColor: customBgColor, 
          color: customTextColor, 
          fontFamily: `"${fontFamily.split(",")[0].replace(/['"]/g, "").trim()}", system-ui, sans-serif` 
        }}
      >
        
        {/* Dynamic Nav / Header Section */}
        {activePage.sections.header && (
          <nav 
            className="sticky top-0 z-50 px-6 py-4 flex items-center justify-between border-b transition-all duration-300"
            style={{ 
              backgroundColor: customBgColor, 
              borderColor: `${customTextColor}22`,
              boxShadow: "0 4px 6px -1px rgba(0,0,0,0.05)"
            }}
          >
            {/* Logo */}
            <div className="flex items-center gap-2">
              <span className="w-8 h-8 rounded-lg font-bold flex items-center justify-center text-white" style={{ backgroundColor: customAccentColor }}>
                {activePage.title.charAt(0)}
              </span>
              <span className="font-bold text-sm tracking-tight" style={{ color: customTextColor }}>
                {activePage.title}
              </span>
            </div>

            {/* Menu Links with Dropdown handling on Hover */}
            <div className="flex items-center gap-5">
              {mainLevelMenu.map((menu) => {
                const submenus = getSubmenuFor(menu.id);
                const hasSub = submenus.length > 0;

                return (
                  <div
                    key={menu.id}
                    className="relative group py-1"
                    onMouseEnter={() => setHoveredMenuId(menu.id)}
                    onMouseLeave={() => setHoveredMenuId(null)}
                  >
                    <button 
                      className={`text-xs font-semibold hover:opacity-85 transition-opacity py-1 flex items-center gap-1`}
                      style={{ color: customTextColor }}
                    >
                      {menu.title}
                      {hasSub && (
                        <span className="text-[9px] opacity-60">▼</span>
                      )}
                    </button>

                    {/* Expandable Submenus on Hover */}
                    <AnimatePresence>
                      {hasSub && hoveredMenuId === menu.id && (
                        <motion.div
                          initial={{ opacity: 0, y: 10 }}
                          animate={{ opacity: 1, y: 0 }}
                          exit={{ opacity: 0, y: 10 }}
                          transition={{ duration: 0.15 }}
                          className="absolute left-0 mt-2 py-2 p-1.5 w-48 rounded-lg shadow-xl border z-[999]"
                          style={{ 
                            backgroundColor: customBgColor, 
                            borderColor: `${customTextColor}22`,
                            boxShadow: "0 10px 15px -3px rgba(0, 0, 0, 0.1)"
                          }}
                        >
                          {submenus.map((sub) => (
                            <a
                              key={sub.id}
                              href="#"
                              onClick={(e) => e.preventDefault()}
                              className="block px-3 py-1.5 text-[11px] rounded transition-all hover:bg-black/5 dark:hover:bg-white/5 font-medium"
                              style={{ color: customTextColor }}
                            >
                              📁 {sub.title}
                            </a>
                          ))}
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                );
              })}
            </div>

            {/* CTA Accent Button */}
            <div>
              <button 
                className="px-4 py-1.5 rounded-lg text-xs font-bold transition-transform active:scale-95 text-white"
                style={{ 
                  backgroundColor: customAccentColor,
                  transform: needsScaleHover ? "hover:scale-105" : undefined
                }}
              >
                Commencer
              </button>
            </div>
          </nav>
        )}

        {/* Animation Content Container wrapper */}
        <div className="max-w-4xl mx-auto px-6 py-6 space-y-12">
          
          {/* Main Title Hero segment */}
          <div className="text-center py-6">
            <span className="px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-widest text-[#000] bg-neutral-250 inline-block mb-3" style={{ color: customBgColor, backgroundColor: customTextColor }}>
              Aperçu en direct
            </span>
            <h1 className="text-3xl md:text-4xl font-extrabold tracking-tight" style={{ color: customTextColor }}>
              Bienvenue sur {activePage.title}
            </h1>
            <p className="max-w-md mx-auto text-xs opacity-80 mt-2 leading-relaxed">
              Cette section est configurée pour le responsive web design avec {getFrameworkLabel()}.
            </p>
          </div>

          {/* Simulated Carousel Section */}
          {activePage.sections.carousel && (
            <div className="relative rounded-2xl overflow-hidden shadow-md border" style={{ borderColor: `${customTextColor}15` }}>
              <div className="bg-gradient-to-r from-slate-900 to-slate-800 p-8 md:p-12 text-white min-h-[180px] flex flex-col justify-between">
                
                <AnimatePresence mode="wait">
                  <motion.div
                    key={carouselIndex}
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -20 }}
                    transition={{ duration: 0.35 }}
                    className="space-y-2 h-26"
                  >
                    <span 
                      className="px-2 py-0.5 rounded text-[10px] uppercase font-bold"
                      style={{ backgroundColor: customAccentColor }}
                    >
                      {slides[carouselIndex].tag}
                    </span>
                    <h3 className="text-xl md:text-2xl font-bold font-sans mt-2">
                      {slides[carouselIndex].title}
                    </h3>
                    <p className="text-xs text-slate-300 max-w-lg">
                      {slides[carouselIndex].desc}
                    </p>
                  </motion.div>
                </AnimatePresence>

                {/* Dots navigators */}
                <div className="flex gap-1.5 mt-4">
                  {slides.map((_, idx) => (
                    <button
                      key={idx}
                      onClick={() => setCarouselIndex(idx)}
                      className={`w-2.5 h-2.5 rounded-full transition-all ${
                        idx === carouselIndex ? "w-6" : "opacity-40"
                      }`}
                      style={{ backgroundColor: customAccentColor }}
                    />
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* Features Grid Segment */}
          {activePage.sections.features && (() => {
            const featuresContent = generateSectionContent(placeholderStyle, projectDescription, activePage.title, "features");
            return (
              <div className="space-y-6">
                <h2 className="text-xl font-bold border-b pb-2 flex items-center gap-2" style={{ color: customTextColor, borderColor: `${customTextColor}22` }}>
                  <Sparkles className="w-5 h-5 text-indigo-500" />
                  {featuresContent.title}
                </h2>
                <p className="text-xs opacity-80 leading-relaxed -mt-3">
                  {featuresContent.description}
                </p>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  {(featuresContent.features || []).map((feat, i) => (
                    <div key={i} className="p-4 rounded-xl border transition-all" style={{ backgroundColor: `${customTextColor}06`, borderColor: `${customTextColor}15` }}>
                      <h4 className="font-bold text-sm flex items-center gap-1.5">
                        <span>{feat.icon}</span> {feat.title}
                      </h4>
                      <p className="text-xs opacity-75 mt-1 leading-snug">
                        {feat.desc}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            );
          })()}

          {/* Cards Portfolio / Section */}
          {activePage.sections.cards && (() => {
            const cardsContent = generateSectionContent(placeholderStyle, projectDescription, activePage.title, "cards");
            return (
              <div className="space-y-6">
                <h2 className="text-xl font-bold border-b pb-2 flex items-center gap-2" style={{ color: customTextColor, borderColor: `${customTextColor}22` }}>
                  <Layers className="w-5 h-5 text-indigo-500" />
                  {cardsContent.title}
                </h2>
                <p className="text-xs opacity-80 leading-relaxed -mt-3">
                  {cardsContent.description}
                </p>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  {(cardsContent.cards || []).map((card, i) => (
                    <div
                      key={i}
                      id={`preview-card-${i}`}
                      className="group rounded-xl overflow-hidden border p-4 hover:shadow-lg transition-transform duration-300"
                      style={{ 
                        backgroundColor: `${customTextColor}06`, 
                        borderColor: `${customTextColor}15`,
                        transform: needsScaleHover ? "scale(1)" : undefined
                      }}
                    >
                      <div className="flex items-center justify-between mb-2">
                        <div className="text-2xl">{card.icon}</div>
                        {card.tag && (
                          <span className="text-[9px] uppercase font-bold px-1.5 py-0.5 rounded opacity-80 bg-black/20 text-slate-350">
                            {card.tag}
                          </span>
                        )}
                      </div>
                      <h3 className="font-bold text-xs uppercase tracking-wide">{card.title}</h3>
                      <p className="text-[11px] opacity-75 mt-1 leading-normal">{card.desc}</p>
                      <div className="mt-3 text-[10px] font-bold cursor-pointer" style={{ color: customAccentColor }}>
                        Voir détails →
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            );
          })()}

          {/* Contact Section Form */}
          {activePage.sections.contact && (() => {
            const contactContent = generateSectionContent(placeholderStyle, projectDescription, activePage.title, "contact");
            return (
              <div className="space-y-4 max-w-md mx-auto p-6 rounded-2xl border" style={{ backgroundColor: `${customTextColor}04`, borderColor: `${customTextColor}15` }}>
                <div className="flex items-center gap-2">
                  <Mail className="w-4 h-4" style={{ color: customAccentColor }} />
                  <h3 className="font-bold text-sm">{contactContent.title}</h3>
                </div>
                <p className="text-[11px] opacity-85 leading-normal">
                  {contactContent.description}
                </p>

                {contactSubmitted ? (
                  <div className="p-4 bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 rounded-xl flex items-center gap-2 text-xs">
                    <CheckCircle2 className="w-4 h-4 shrink-0 text-emerald-500" />
                    <span>Message envoyé ! Nous vous répondrons sous peu.</span>
                  </div>
                ) : (
                  <form 
                    onSubmit={(e) => {
                      e.preventDefault();
                      if (emailInput) setContactSubmitted(true);
                    }}
                    className="space-y-3"
                  >
                    <div>
                      <label className="block text-[10px] font-bold uppercase tracking-wider mb-1 opacity-75">
                        Email
                      </label>
                      <input
                        type="email"
                        required
                        value={emailInput}
                        onChange={(e) => setEmailInput(e.target.value)}
                        placeholder="votre@adresse.com"
                        className="w-full text-xs p-2 rounded-lg bg-black/10 border font-medium focus:outline-none"
                        style={{ borderColor: `${customTextColor}33`, color: customTextColor }}
                      />
                    </div>
                    <div>
                      <label className="block text-[10px] font-bold uppercase tracking-wider mb-1 opacity-75">
                        Message
                      </label>
                      <textarea
                        rows={3}
                        value={messageInput}
                        onChange={(e) => setMessageInput(e.target.value)}
                        placeholder="Décrivez votre idée de site..."
                        className="w-full text-xs p-2 rounded-lg bg-black/10 border font-medium focus:outline-none resize-none"
                        style={{ borderColor: `${customTextColor}33`, color: customTextColor }}
                      />
                    </div>
                    <button
                      type="submit"
                      className="w-full text-xs font-bold py-2 rounded-lg transition-all text-white"
                      style={{ backgroundColor: customAccentColor }}
                    >
                      Envoyer le Message ✉
                    </button>
                  </form>
                )}
              </div>
            );
          })()}

          {/* Pricing Config section */}
          {activePage.sections.pricing && (() => {
            const pricingContent = generateSectionContent(placeholderStyle, projectDescription, activePage.title, "pricing");
            const plans = pricingContent.pricing || [];
            return (
              <div className="mt-8 space-y-6">
                <div className="text-center max-w-md mx-auto space-y-1.5">
                  <h2 className="text-xl font-bold flex items-center justify-center gap-2" style={{ color: customTextColor }}>
                    <CreditCard className="w-5 h-5 text-indigo-500" />
                    {pricingContent.title}
                  </h2>
                  <p className="text-xs opacity-75 leading-relaxed">
                    {pricingContent.description}
                  </p>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 max-w-lg mx-auto">
                  {plans.map((p, i) => {
                    const isPremium = i === 1;
                    return (
                      <div 
                        key={i}
                        className="p-4 rounded-xl border flex flex-col justify-between relative" 
                        style={{ 
                          backgroundColor: isPremium ? `${customAccentColor}11` : "transparent", 
                          borderColor: isPremium ? customAccentColor : `${customTextColor}33`
                        }}
                      >
                        {isPremium && (
                          <span className="absolute top-2 right-2 text-[8px] uppercase font-bold tracking-wider px-1.5 py-0.5 rounded bg-amber-500 text-slate-900">
                            Recommandé
                          </span>
                        )}
                        <div>
                          <div className="text-[10px] font-bold uppercase tracking-wider opacity-60">{p.planName}</div>
                          <div className="text-xl font-bold mt-1">{p.price} <span className="text-xs font-normal">TTC</span></div>
                          <p className="text-[10px] opacity-75 mt-1.5 leading-normal">
                            {p.desc}
                          </p>
                          <ul className="mt-3.5 space-y-1 text-[10px] opacity-80 list-disc list-inside">
                            {p.benefits.map((b, bi) => (
                              <li key={bi}>{b}</li>
                            ))}
                          </ul>
                        </div>
                        <button 
                          className="mt-4 w-full py-1 text-xs rounded-lg font-bold transition-opacity hover:opacity-90"
                          style={{ 
                            backgroundColor: isPremium ? customAccentColor : "transparent",
                            color: isPremium ? "#ffffff" : customTextColor,
                            borderColor: isPremium ? "transparent" : customTextColor,
                            borderWidth: isPremium ? 0 : 1
                          }}
                        >
                          Choisir
                        </button>
                      </div>
                    );
                  })}
                </div>
              </div>
            );
          })()}

        </div>

        {/* Footer layout */}
        {activePage.sections.footer && (() => {
          const footerContent = generateSectionContent(placeholderStyle, projectDescription, activePage.title, "footer");
          return (
            <footer 
              className="mt-12 px-6 py-6 border-t text-center text-xs transition-all duration-300"
              style={{ 
                backgroundColor: customBgColor, 
                borderColor: `${customTextColor}22`,
                color: `${customTextColor}aa`
              }}
            >
              <div className="flex flex-col sm:flex-row items-center justify-between gap-4 max-w-4xl mx-auto">
                <span className="font-semibold text-[11px]">
                  {footerContent.title}
                </span>
                <span className="text-[10px] italic opacity-75 max-w-xs text-right">
                  {footerContent.description}
                </span>
              </div>
            </footer>
          );
        })()}

      </div>
    </div>
  );
}
