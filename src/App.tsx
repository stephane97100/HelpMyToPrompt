import React, { useState, useEffect, useCallback } from "react";
import { motion, AnimatePresence } from "motion/react";
import { 
  SitemapItem, 
  ThemePreset, 
  CSSFramework, 
  AnimationChoice, 
  PageConfig,
  FileStatus
} from "./types";
import { InteractivePreview } from "./components/InteractivePreview";
import { ThemePreviewCard } from "./components/ThemePreviewCard";
import { 
  buildInstructionsMarkdown, 
  buildStyleCSS, 
  buildScriptJS, 
  buildMasterPrompt,
  getContrastRatio
} from "./utils";
import { 
  Terminal, 
  Settings, 
  Copy, 
  Check, 
  Save, 
  FileText, 
  RefreshCw, 
  Sparkles, 
  Map, 
  Palette, 
  CheckCircle2, 
  AlertTriangle, 
  Layers, 
  BookOpen, 
  ArrowRight, 
  ArrowLeft,
  ChevronDown,
  ExternalLink,
  Maximize,
  Minimize,
  Tablet,
  Smartphone,
  X,
  Monitor,
  Search,
  Download,
  Activity,
  CloudLightning,
  Accessibility
} from "lucide-react";

const THEME_PRESETS: ThemePreset[] = [
  {
    id: "minimal",
    name: "Minimaliste Moderne",
    description: "Design épuré haut de gamme centré sur une typographie helvétique, beaucoup d'espace blanc et des contrastes nets.",
    bgColor: "#ffffff",
    textColor: "#111827",
    accentColor: "#2563eb",
    fontFamily: "Inter, system-ui, sans-serif",
    styleNotes: "Spacieux, sobre et contemporain"
  },
  {
    id: "professional",
    name: "Professionnel Tech",
    description: "Idéal pour les SaaS, agences et portfolios d'ingénieurs. Teintes bleues foncées, fond très légèrement bleuté.",
    bgColor: "#f8fafc",
    textColor: "#0f172a",
    accentColor: "#0284c7",
    fontFamily: "Outfit, Inter, sans-serif",
    styleNotes: "Sérieux, technologique et fiable"
  },
  {
    id: "creative",
    name: "Créatif & Néo-Brutaliste",
    description: "Contraste prononcé d'orange électrique, ombres épaisses et polices affirmées pour marquer l'esprit.",
    bgColor: "#fafaf9",
    textColor: "#1c1917",
    accentColor: "#f97316",
    fontFamily: "Space Grotesk, Inter, sans-serif",
    styleNotes: "Vivant, moderne et structuré"
  },
  {
    id: "dark-lux",
    name: "Luxury Dark Edition",
    description: "Un univers sombre haut de gamme, mariant un arrière-plan graphite profond, des textes platine et des touches d'or chaud.",
    bgColor: "#0f1115",
    textColor: "#f1f5f9",
    accentColor: "#e2b857",
    fontFamily: "Playfair Display, Inter, serif",
    styleNotes: "Luxueux, élégant et premium"
  },
  {
    id: "cyberpunk",
    name: "Cyberpunk Néon",
    description: "Ambiance nocturne ultra-saturée combinant un fond noir absolu, du texte blanc éclatant et des boutons rose fuchsia néon.",
    bgColor: "#030303",
    textColor: "#ffffff",
    accentColor: "#f43f5e",
    fontFamily: "Space Grotesk, JetBrains Mono, sans-serif",
    styleNotes: "Futuriste, électrique et rebelle"
  },
  {
    id: "vintage",
    name: "Pastel Vintage",
    description: "Inspiré des designs rétro des années 70 avec un superbe fond jaune beurre pastel, du texte expresso foncé et des boutons azur.",
    bgColor: "#fef9c3",
    textColor: "#451a03",
    accentColor: "#0284c7",
    fontFamily: "Outfit, sans-serif",
    styleNotes: "Chaleureux, rétro et convivial"
  },
  {
    id: "retro",
    name: "Terminal Rétro-Tech",
    description: "Esthétique nostalgique noire et verte phosphorée. Police de caractères JetBrains Mono pour un style singulier.",
    bgColor: "#090d16",
    textColor: "#10b981",
    accentColor: "#ec4899",
    fontFamily: "JetBrains Mono, SFMono-Regular, monospace",
    styleNotes: "Geek, cyberpunk et original"
  },
  {
    id: "warm",
    name: "Warm Organic Serif",
    description: "Une atmosphère douce combinant un fond crème/sable délicat, du texte vert forêt et une typographie avec empattements soignée.",
    bgColor: "#fdfbf7",
    textColor: "#1c241b",
    accentColor: "#15803d",
    fontFamily: "Georgia, Playfair Display, serif",
    styleNotes: "Poétique, naturel et littéraire"
  }
];

const INITIAL_SITEMAP = `- Accueil
- Services
-- Design Graphique
-- Développement Web
-- Audit UX
- Tarifs
- Contact & À propos`;

const INITIAL_ANIMATIONS: AnimationChoice[] = [
  { id: "fade-in", name: "Fondu au défilement (Fade In)", description: "Les sections s'estompent doucement lors de l'apparition à l'écran.", active: true },
  { id: "slide-up", name: "Glissement vers le haut (Slide Up)", description: "Les blocs remontent de 25px pendant le scroll pour un effet plus chic.", active: true },
  { id: "hover-scale", name: "Micro-zoom au survol (Hover Scale)", description: "Les cartes et boutons réagissent d'un léger grossissement ludique.", active: true },
  { id: "smooth-scroll", name: "Défilement fluide (Smooth Scroll)", description: "L'appui sur les liens d'ancres glisse de façon fluide au lieu de sauter.", active: true },
  { id: "back-to-top", name: "Bouton Retour En Haut", description: "Un indicateur flottant discret permet de remonter tout en haut.", active: false }
];

export default function App() {
  const [currentStep, setCurrentStep] = useState<number>(1);
  const [generalDescription, setGeneralDescription] = useState<string>(
    "Un site internet vitrine haut de gamme pour présenter les services d'une agence de design digital responsive. Le site doit être ultra-rapide, épuré, accessible sur mobile, et valoriser des transitions fluides lors de la navigation entre les rubriques."
  );
  
  const [sitemapText, setSitemapText] = useState<string>(INITIAL_SITEMAP);
  const [sitemapItems, setSitemapItems] = useState<SitemapItem[]>([]);
  
  // Theme state
  const [selectedTheme, setSelectedTheme] = useState<ThemePreset>(THEME_PRESETS[0]);
  const [customBg, setCustomBg] = useState<string>(THEME_PRESETS[0].bgColor);
  const [customText, setCustomText] = useState<string>(THEME_PRESETS[0].textColor);
  const [customAccent, setCustomAccent] = useState<string>(THEME_PRESETS[0].accentColor);

  // Framework
  const [framework, setFramework] = useState<CSSFramework>("tailwind");

  // Animations & Scripts
  const [animations, setAnimations] = useState<AnimationChoice[]>(INITIAL_ANIMATIONS);

  // Pages Layout
  const [pages, setPages] = useState<PageConfig[]>([]);
  const [activePageSlug, setActivePageSlug] = useState<string>("accueil");

  // Preview synchronization states & modal states
  const [updateMode, setUpdateMode] = useState<"dynamic" | "manual">("dynamic");
  const [previewSitemapItems, setPreviewSitemapItems] = useState<SitemapItem[]>([]);
  const [previewSelectedTheme, setPreviewSelectedTheme] = useState<ThemePreset>(THEME_PRESETS[0]);
  const [previewCustomBg, setPreviewCustomBg] = useState<string>(THEME_PRESETS[0].bgColor);
  const [previewCustomText, setPreviewCustomText] = useState<string>(THEME_PRESETS[0].textColor);
  const [previewCustomAccent, setPreviewCustomAccent] = useState<string>(THEME_PRESETS[0].accentColor);
  const [previewFramework, setPreviewFramework] = useState<CSSFramework>("tailwind");
  const [previewAnimations, setPreviewAnimations] = useState<AnimationChoice[]>(JSON.parse(JSON.stringify(INITIAL_ANIMATIONS)));
  const [previewPages, setPreviewPages] = useState<PageConfig[]>([]);
  const [isPreviewFullscreen, setIsPreviewFullscreen] = useState<boolean>(false);
  const [fullscreenViewport, setFullscreenViewport] = useState<"desktop" | "tablet" | "mobile">("desktop");

  // Placeholder generation options ("lorem" or "contextual")
  const [placeholderStyle, setPlaceholderStyle] = useState<"lorem" | "contextual">("contextual");
  const [previewPlaceholderStyle, setPreviewPlaceholderStyle] = useState<"lorem" | "contextual">("contextual");

  // SEO Global Config variables
  const [seoTitle, setSeoTitle] = useState<string>("Mon site web responsive");
  const [seoDescription, setSeoDescription] = useState<string>("Découvrez notre plateforme moderne, fluide et entièrement responsive, optimisée pour tous les appareils.");
  const [seoFavicon, setSeoFavicon] = useState<string>("⚡");

  const [previewSeoTitle, setPreviewSeoTitle] = useState<string>("Mon site web responsive");
  const [previewSeoDescription, setPreviewSeoDescription] = useState<string>("Découvrez notre plateforme moderne, fluide et entièrement responsive, optimisée pour tous les appareils.");
  const [previewSeoFavicon, setPreviewSeoFavicon] = useState<string>("⚡");

  // Extra features states (Google Fonts selection, Favicon generator, Simulated Deployment)
  const [selectedFontFamily, setSelectedFontFamily] = useState<string>("Inter");
  const [previewFontFamily, setPreviewFontFamily] = useState<string>("Inter");

  const [faviconPrompt, setFaviconPrompt] = useState<string>("");
  const [isGeneratingFavicon, setIsGeneratingFavicon] = useState<boolean>(false);
  const [faviconError, setFaviconError] = useState<string | null>(null);

  const [simulatedDeploymentPlatform, setSimulatedDeploymentPlatform] = useState<"netlify" | "vercel">("netlify");
  const [deploymentLogs, setDeploymentLogs] = useState<string[]>([]);
  const [deploymentProgress, setDeploymentProgress] = useState<number>(0);
  const [isDeployingSimulated, setIsDeployingSimulated] = useState<boolean>(false);
  const [isDeployedSimulated, setIsDeployedSimulated] = useState<boolean>(false);
  const [deployedUrl, setDeployedUrl] = useState<string>("");

  const [step8ActiveTab, setStep8ActiveTab] = useState<"completeness" | "accessibility">("completeness");

  // Apply changes to the preview state
  const applyPreview = useCallback(() => {
    setPreviewSitemapItems(sitemapItems);
    setPreviewSelectedTheme(selectedTheme);
    setPreviewCustomBg(customBg);
    setPreviewCustomText(customText);
    setPreviewCustomAccent(customAccent);
    setPreviewFramework(framework);
    setPreviewAnimations(JSON.parse(JSON.stringify(animations)));
    setPreviewPages(JSON.parse(JSON.stringify(pages)));
    setPreviewPlaceholderStyle(placeholderStyle);
    setPreviewSeoTitle(seoTitle);
    setPreviewSeoDescription(seoDescription);
    setPreviewSeoFavicon(seoFavicon);
    setPreviewFontFamily(selectedFontFamily);
  }, [sitemapItems, selectedTheme, customBg, customText, customAccent, framework, animations, pages, placeholderStyle, seoTitle, seoDescription, seoFavicon, selectedFontFamily]);

  // Synchronize changes when dynamic mode is active
  useEffect(() => {
    if (updateMode === "dynamic") {
      applyPreview();
    }
  }, [
    updateMode,
    sitemapItems,
    selectedTheme,
    customBg,
    customText,
    customAccent,
    framework,
    animations,
    pages,
    placeholderStyle,
    seoTitle,
    seoDescription,
    seoFavicon,
    selectedFontFamily,
    applyPreview
  ]);

  // Check if live variables and preview states are different
  const hasPendingChanges = 
    JSON.stringify(sitemapItems) !== JSON.stringify(previewSitemapItems) ||
    selectedTheme.id !== previewSelectedTheme.id ||
    customBg !== previewCustomBg ||
    customText !== previewCustomText ||
    customAccent !== previewCustomAccent ||
    framework !== previewFramework ||
    JSON.stringify(animations) !== JSON.stringify(previewAnimations) ||
    JSON.stringify(pages) !== JSON.stringify(previewPages) ||
    placeholderStyle !== previewPlaceholderStyle ||
    seoTitle !== previewSeoTitle ||
    seoDescription !== previewSeoDescription ||
    seoFavicon !== previewSeoFavicon ||
    selectedFontFamily !== previewFontFamily;

  // Server File Status
  const [fileStatuses, setFileStatuses] = useState<FileStatus[]>([]);
  const [syncStatusMsg, setSyncStatusMsg] = useState<{ text: string; error: boolean } | null>(null);
  const [isWriting, setIsWriting] = useState<boolean>(false);
  const [copiedPrompt, setCopiedPrompt] = useState<boolean>(false);

  // Fetch file permissions status from dev backend
  const fetchFileStatuses = useCallback(async () => {
    try {
      const res = await fetch("/api/files-status");
      if (res.ok) {
        const data = await res.json();
        setFileStatuses(data.files);
      }
    } catch (err) {
      console.error("Impossible de récupérer le statut CHMOD des fichiers", err);
    }
  }, []);

  useEffect(() => {
    fetchFileStatuses();
  }, [fetchFileStatuses]);

  // Handle sitemap parsing
  useEffect(() => {
    const lines = sitemapText.split("\n");
    const parsedItems: SitemapItem[] = [];
    let lastLevel1Id = "";

    lines.forEach((line, index) => {
      const trimmed = line.trim();
      if (!trimmed) return;

      if (trimmed.startsWith("--")) {
        const title = trimmed.replace(/^--+\s*/, "").trim();
        const id = `item-${index}-${title.toLowerCase().replace(/[^a-z0-9]/g, "-")}`;
        if (title) {
          parsedItems.push({
            id,
            title,
            level: 2,
            parentId: lastLevel1Id || undefined
          });
        }
      } else if (trimmed.startsWith("-")) {
        const title = trimmed.replace(/^-+\s*/, "").trim();
        const id = `item-${index}-${title.toLowerCase().replace(/[^a-z0-9]/g, "-")}`;
        if (title) {
          parsedItems.push({
            id,
            title,
            level: 1
          });
          lastLevel1Id = id;
        }
      }
    });

    setSitemapItems(parsedItems);

    // Sync pages state
    const level1Items = parsedItems.filter(i => i.level === 1);
    const updatedPages = level1Items.map((item, idx) => {
      const existing = pages.find(p => p.title === item.title);
      if (existing) return existing;

      const slug = item.title
        .toLowerCase()
        .normalize("NFD")
        .replace(/[\u0300-\u036f]/g, "") // remove accents
        .replace(/[^a-z0-9]/g, "-")
        .replace(/-+/g, "-")
        .replace(/^-|-$/g, "");

      return {
        title: item.title,
        slug: slug || "page",
        sections: {
          header: true,
          carousel: item.title === "Accueil" || item.title === "Home" || idx === 0,
          cards: true,
          contact: item.title.includes("Contact") || item.title.includes("propos") || item.title.includes("About"),
          features: true,
          pricing: item.title.includes("Tarif") || item.title.includes("Prix") || item.title.includes("Offre"),
          footer: true
        }
      };
    });

    if (updatedPages.length > 0) {
      setPages(updatedPages);
      const stillExists = updatedPages.some(p => p.slug === activePageSlug);
      if (!stillExists) {
        setActivePageSlug(updatedPages[0].slug);
      }
    }
  }, [sitemapText]);

  // Adjust theme variables when theme changes
  const applyThemePreset = (preset: ThemePreset) => {
    setSelectedTheme(preset);
    setCustomBg(preset.bgColor);
    setCustomTextColor(preset.textColor);
    setCustomAccentColor(preset.accentColor);
    const cleanFont = preset.fontFamily.split(",")[0].replace(/['"]/g, "").trim();
    setSelectedFontFamily(cleanFont);
  };

  // State wrappers with primitives to avoid HMR / render triggers
  const setCustomTextColor = (color: string) => {
    setCustomText(color);
  };

  const setCustomAccentColor = (color: string) => {
    setCustomAccent(color);
  };

  // Handle animation toggle
  const toggleAnimation = (id: string) => {
    setAnimations(prev => prev.map(a => a.id === id ? { ...a, active: !a.active } : a));
  };

  // Handle page sections toggles
  const togglePageSection = (pageSlug: string, sectionKey: keyof PageConfig["sections"]) => {
    setPages(prev => prev.map(p => {
      if (p.slug === pageSlug) {
        return {
          ...p,
          sections: {
            ...p.sections,
            [sectionKey]: !p.sections[sectionKey]
          }
        };
      }
      return p;
    }));
  };

  // Generate individual code strings
  const effectiveTheme: ThemePreset = {
    ...selectedTheme,
    fontFamily: selectedFontFamily
  };

  const instructionsCode = buildInstructionsMarkdown(
    generalDescription,
    sitemapItems,
    effectiveTheme,
    customBg,
    customText,
    customAccent,
    framework,
    animations,
    pages,
    placeholderStyle,
    seoTitle,
    seoDescription,
    seoFavicon
  );

  const styleCode = buildStyleCSS(
    framework,
    effectiveTheme,
    customBg,
    customText,
    customAccent
  );

  const scriptCode = buildScriptJS(animations);

  const masterPromptText = buildMasterPrompt(
    generalDescription,
    sitemapItems,
    effectiveTheme,
    customBg,
    customText,
    customAccent,
    framework,
    animations,
    pages,
    instructionsCode,
    styleCode,
    scriptCode,
    placeholderStyle,
    seoTitle,
    seoDescription,
    seoFavicon
  );

  // Completeness score evaluation based on values entered
  const { score, breakDown } = (() => {
    let currentScore = 0;
    const list = [
      { 
        name: "Vision & Idée Générale", 
        checked: generalDescription.trim().length > 15, 
        value: 20, 
        feedback: "Étape 1 : Décrivez plus précisément l'idée générale de votre site." 
      },
      { 
        name: "Arborescence Sitemap", 
        checked: sitemapItems.length > 0, 
        value: 20, 
        feedback: "Étape 2 : Créez une arborescence avec au moins une page." 
      },
      { 
        name: "Thèmes & Identité Visuelle", 
        checked: !!selectedTheme.id || !!customBg, 
        value: 15, 
        feedback: "Étape 3 : Choisissez une identité graphique ou une palette de couleurs." 
      },
      { 
        name: "Méta-données SEO configurées", 
        checked: seoTitle.trim().length > 5 && seoDescription.trim().length > 10, 
        value: 15, 
        feedback: "Étape 4 : Définissez un titre de site et une meta description." 
      },
      { 
        name: "Sections de Contenu par Page", 
        checked: pages.some(p => Object.values(p.sections).some(v => v)), 
        value: 30, 
        feedback: "Étape 7 : Activez des composants ou briques de sections sur vos pages." 
      }
    ];
    
    list.forEach(item => {
      if (item.checked) {
        currentScore += item.value;
      }
    });

    return { score: currentScore, breakDown: list };
  })();

  // Dynamically generate the favicon using the Gemini API through our secure server route
  const handleGenerateFavicon = async () => {
    if (!faviconPrompt.trim()) return;
    setIsGeneratingFavicon(true);
    setFaviconError(null);

    try {
      const response = await fetch("/api/generate-favicon", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ prompt: faviconPrompt }),
      });

      const data = await response.json();
      if (!response.ok || !data.success) {
        throw new Error(data.error || "Échec de la génération graphique de l'image.");
      }

      setSeoFavicon(data.imageUrl);
      if (updateMode === "dynamic") {
        setPreviewSeoFavicon(data.imageUrl);
      }
    } catch (err: any) {
      console.error(err);
      setFaviconError(err.message || "Impossible de joindre le service de génération d'image.");
    } finally {
      setIsGeneratingFavicon(false);
    }
  };

  // Simulated deployment trigger process
  const simulateDeploymentProcess = () => {
    if (isDeployingSimulated) return;
    setIsDeployingSimulated(true);
    setIsDeployedSimulated(false);
    setDeploymentProgress(0);
    setDeploymentLogs([]);

    const platformName = simulatedDeploymentPlatform === "netlify" ? "Netlify Edge" : "Vercel Cloud";
    const sub = seoTitle.toLowerCase().replace(/[^a-z0-9]/g, "-") || "prompttome-app";
    const domain = `https://${sub}.${simulatedDeploymentPlatform === "netlify" ? "netlify.app" : "vercel.app"}`;

    const logsList = [
      `🤖 Initialisation de l'environnement de build sandbox pour ${platformName}...`,
      "📂 Lecture de la sitemap et de la liste des pages de routage...",
      "🎨 Génération des thèmes d'affichage et injection du bundle de styles CSS...",
      `✍️ Configuration des balises d'entête de page SEO (Favicon actif : "Ressource IA PNG")...`,
      `📦 Compilation et compression des fichiers statiques index.html, style.css et script.js...`,
      "🔒 Sécurisation des redirections et des routes sémantiques...",
      `📡 Téléchargement des actifs compilés de production vers le réseau d'Edge CDN ${platformName}...`,
      `✨ Déploiement propagé avec succès ! Votre site est hébergé en ligne.`
    ];

    let currentLogIndex = 0;
    
    // Add first log
    setDeploymentLogs([logsList[0]]);
    
    const interval = setInterval(() => {
      currentLogIndex++;
      if (currentLogIndex < logsList.length) {
        setDeploymentLogs(prev => [...prev, logsList[currentLogIndex]]);
        setDeploymentProgress(Math.min(100, Math.floor((currentLogIndex / (logsList.length - 1)) * 100)));
      } else {
        clearInterval(interval);
        setIsDeployingSimulated(false);
        setIsDeployedSimulated(true);
        setDeployedUrl(domain);
        setDeploymentProgress(100);
      }
    }, 1300);
  };

  // Write file API call
  const triggerWriteFile = async (name: string, content: string) => {
    try {
      const response = await fetch("/api/write-file", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ fileName: name, content })
      });
      const data = await response.json();
      return data;
    } catch (err: any) {
      return { success: false, error: err.message };
    }
  };

  // Handle entire project save / compile
  const handleSaveAllFiles = async () => {
    setIsWriting(true);
    setSyncStatusMsg(null);
    try {
      // 1. Write instructions.md
      const r1 = await triggerWriteFile("instructions.md", instructionsCode);
      // 2. Write style.css
      const r2 = await triggerWriteFile("style.css", styleCode);
      // 3. Write script.js
      const r3 = await triggerWriteFile("script.js", scriptCode);

      if (r1.success && r2.success && r3.success) {
        setSyncStatusMsg({ 
          text: `✔️ Succès ! Les fichiers instructions.md (${r1.finalPermissions}), style.css et script.js ont été écrits à la racine du projet avec CHMOD appliqué.`, 
          error: false 
        });
      } else {
        const errMsg = [r1.error, r2.error, r3.error].filter(Boolean).join(" | ");
        setSyncStatusMsg({ 
          text: `⚠️ Erreur lors d'une écriture : ${errMsg}`, 
          error: true 
        });
      }
    } catch (err: any) {
      setSyncStatusMsg({ text: `❌ Impossible de joindre le serveur de fichiers : ${err.message}`, error: true });
    } finally {
      setIsWriting(false);
      fetchFileStatuses();
    }
  };

  const handleCopyPrompt = () => {
    navigator.clipboard.writeText(masterPromptText);
    setCopiedPrompt(true);
    setTimeout(() => setCopiedPrompt(false), 3000);
  };

  const handleExportMarkdown = () => {
    const blob = new Blob([masterPromptText], { type: "text/markdown;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = "cahier_des_charges_antigravity.md";
    link.click();
    URL.revokeObjectURL(url);
  };

  const handleExportJSON = () => {
    const configData = {
      generalDescription,
      sitemapItems,
      selectedTheme,
      customBg,
      customText,
      customAccent,
      selectedFontFamily,
      framework,
      animations,
      pages,
      placeholderStyle,
      seoTitle,
      seoDescription,
      seoFavicon
    };
    const blob = new Blob([JSON.stringify(configData, null, 2)], { type: "application/json;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = `specifications_${seoTitle.toLowerCase().replace(/[^a-z0-9]/g, "-") || "project"}.json`;
    link.click();
    URL.revokeObjectURL(url);
  };

  const handleImportJSON = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = (event) => {
      try {
        const parsed = JSON.parse(event.target?.result as string);
        
        if (parsed.generalDescription !== undefined) setGeneralDescription(parsed.generalDescription);
        if (parsed.sitemapItems !== undefined) setSitemapItems(parsed.sitemapItems);
        if (parsed.selectedTheme !== undefined) setSelectedTheme(parsed.selectedTheme);
        if (parsed.customBg !== undefined) setCustomBg(parsed.customBg);
        if (parsed.customText !== undefined) setCustomText(parsed.customText);
        if (parsed.customAccent !== undefined) setCustomAccent(parsed.customAccent);
        if (parsed.selectedFontFamily !== undefined) setSelectedFontFamily(parsed.selectedFontFamily);
        if (parsed.framework !== undefined) setFramework(parsed.framework);
        if (parsed.animations !== undefined) setAnimations(parsed.animations);
        if (parsed.pages !== undefined) setPages(parsed.pages);
        if (parsed.placeholderStyle !== undefined) setPlaceholderStyle(parsed.placeholderStyle);
        if (parsed.seoTitle !== undefined) setSeoTitle(parsed.seoTitle);
        if (parsed.seoDescription !== undefined) setSeoDescription(parsed.seoDescription);
        if (parsed.seoFavicon !== undefined) setSeoFavicon(parsed.seoFavicon);
        
        setSyncStatusMsg({ text: "✨ Projet et configuration rechargés avec succès depuis le fichier JSON !", error: false });
        setTimeout(() => setSyncStatusMsg(null), 8000);
      } catch (err) {
        console.error(err);
        setSyncStatusMsg({ text: "❌ Code JSON invalide ou structure corrompue.", error: true });
        setTimeout(() => setSyncStatusMsg(null), 8000);
      }
    };
    reader.readAsText(file);
    e.target.value = "";
  };

  const accessibilityAnalysis = (() => {
    // Calculate color contrast ratio.
    const textRatio = getContrastRatio(customBg, customText);
    const accentRatio = getContrastRatio(customBg, customAccent);
    
    // Evaluate font characteristics
    const lowerFont = selectedFontFamily.toLowerCase();
    const isThinOrArtistic = lowerFont.includes("syne") || 
                             lowerFont.includes("playfair") || 
                             lowerFont.includes("georgia") || 
                             lowerFont.includes("lora");
    
    let textStatus: "PASS_AAA" | "PASS_AA" | "FAIL" = "FAIL";
    if (textRatio >= 7.0) {
      textStatus = "PASS_AAA";
    } else if (textRatio >= 4.5) {
      textStatus = "PASS_AA";
    }
    
    let accentStatus: "PASS_AAA" | "PASS_AA" | "FAIL" = "FAIL";
    if (accentRatio >= 4.5) {
      accentStatus = "PASS_AAA";
    } else if (accentRatio >= 3.0) {
      accentStatus = "PASS_AA";
    }
    
    // Compute a basic WCAG score
    let scoreVal = 100;
    const suggestions: string[] = [];
    
    if (textStatus === "FAIL") {
      scoreVal -= 40;
      suggestions.push(`Le contraste du texte principal est faible (${textRatio.toFixed(1)}:1 contre requis 4.5:1). Augmentez la luminosité du texte ou assombrissez l'arrière-plan.`);
    } else if (textStatus === "PASS_AA") {
      scoreVal -= 15;
      suggestions.push(`Contraste texte/fond de ${textRatio.toFixed(1)}:1 conforme AA. Pour atteindre le standard AAA (accessibilité maximale), visez un ratio de 7:1.`);
    }
    
    if (accentStatus === "FAIL") {
      scoreVal -= 30;
      suggestions.push(`Le contraste d'accentuation (boutons) est de ${accentRatio.toFixed(1)}:1 (requis: 3:1). Éclaircissez ou modifiez votre couleur d'accent.`);
    } else if (accentStatus === "PASS_AA") {
      scoreVal -= 10;
      suggestions.push(`Contraste d'accentuation de ${accentRatio.toFixed(1)}:1 conforme AA. Pour une distinction absolue, visez un ratio > 4.5:1 (AAA).`);
    }
    
    if (isThinOrArtistic) {
      if (textRatio < 7.0) {
        scoreVal -= 15;
        suggestions.push(`La police "${selectedFontFamily}" comporte des empattements artistiques ou des traits fins. Augmentez son contraste (> 7:1) ou sa taille pour compenser sa finesse.`);
      } else {
        suggestions.push(`La police à empattements "${selectedFontFamily}" bénéficie d'un excellent contraste AAA supérieur à 7:1.`);
      }
    } else {
      suggestions.push(`La police "${selectedFontFamily}" est de type géométrique sans-serif, idéale pour une haute lisibilité.`);
    }
    
    const finalScore = Math.max(10, Math.min(100, scoreVal));
    return {
      textRatio,
      accentRatio,
      textStatus,
      accentStatus,
      isThinOrArtistic,
      score: finalScore,
      suggestions
    };
  })();

  return (
    <div className="min-h-screen bg-[#070a13] bg-[radial-gradient(ellipse_80%_80%_at_50%_-20%,rgba(30,58,138,0.2),rgba(255,255,255,0))] text-slate-100 flex flex-col font-sans selection:bg-blue-600 selection:text-white font-sans">
      
      {/* Upper Status-Info Bar */}
      <div className="bg-[#0b0f19]/90 backdrop-blur-md border-b border-slate-800/80 px-6 py-4 flex flex-wrap items-center justify-between gap-4 sticky top-0 z-50">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-2xl bg-gradient-to-tr from-blue-500 to-indigo-600 font-black flex items-center justify-center text-white text-xl tracking-wide shadow-lg shadow-blue-500/10 border border-white/10">
            P
          </div>
          <div>
            <h1 className="text-sm font-bold tracking-tight text-white flex items-center gap-2">
              PromptToMe
              <span className="text-[10px] bg-blue-500/10 text-blue-400 font-semibold border border-blue-500/20 px-2 py-0.5 rounded-full">
                UX & Code Generator
              </span>
            </h1>
            <p className="text-[10px] text-slate-400">Pour Antigravity, conçu avec zéro base de données</p>
          </div>
        </div>

        {/* Real-time CHMOD File Monitors */}
        <div className="flex flex-col md:flex-row items-stretch md:items-center gap-3 bg-black/40 p-2 px-4 rounded-xl border border-slate-800/80 shadow-[inset_0_1px_3px_rgba(0,0,0,0.4)] w-full lg:w-auto">
          <div className="flex items-center justify-between gap-2.5">
            <span className="text-[10px] uppercase tracking-wider text-slate-400 font-bold flex items-center gap-1.5 select-none shrink-0">
              <Terminal className="w-3.5 h-3.5 text-blue-400" />
              Vérificateur CHMOD :
            </span>
            <button 
              onClick={fetchFileStatuses}
              className="p-1.5 hover:bg-slate-800/80 text-slate-400 hover:text-white rounded-lg transition-all duration-150 active:scale-95 md:hidden"
              title="Rafraîchir l'état des fichiers"
            >
              <RefreshCw className="w-3.5 h-3.5" />
            </button>
          </div>
          <div className="flex flex-wrap gap-2 text-[10px] items-center">
            {fileStatuses.map((fs) => (
              <div 
                key={fs.name} 
                className={`px-2.5 py-1 rounded-lg flex items-center gap-1.5 font-mono border text-[10px] transition-all shrink-0 ${
                  fs.exists 
                    ? fs.isWritable 
                      ? "bg-emerald-950/40 text-emerald-400 border-emerald-500/30" 
                      : "bg-amber-950/40 text-amber-400 border-amber-500/30"
                    : "bg-slate-900/60 text-slate-500 border-slate-850"
                }`}
                title={fs.exists ? `Fichier présent. CHMOD: ${fs.permissions}` : "Fichier non créé"}
              >
                <span className="w-1.5 h-1.5 rounded-full bg-current opacity-80" />
                <span className="font-medium text-slate-300">{fs.name}</span>
                <span className="font-bold opacity-90">
                  {fs.exists ? `(${fs.permissions})` : "∅"}
                </span>
              </div>
            ))}
          </div>
          <button 
            onClick={fetchFileStatuses}
            className="p-1.5 hover:bg-slate-800/80 text-slate-400 hover:text-white rounded-lg transition-all duration-150 active:scale-95 hidden md:block"
            title="Rafraîchir l'état des fichiers"
          >
            <RefreshCw className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>

      {/* Main Responsive Grid split */}
      <div className="flex-1 grid grid-cols-1 lg:grid-cols-12 overflow-hidden">
        
        {/* Left Side: Wizard Stepper & Settings Contols */}
        <div className="lg:col-span-7 border-r border-slate-800/60 bg-[#070a13]/25 p-6 md:p-8 overflow-y-auto flex flex-col justify-between space-y-6">
          
          <div className="space-y-6">
            
            {/* Step badges progress bar */}
            <div className="grid grid-cols-5 sm:grid-cols-9 gap-1.5 border-b border-slate-800/80 pb-5">
              {[
                { step: 1, label: "Vision" },
                { step: 2, label: "Sitemap" },
                { step: 3, label: "Design" },
                { step: 4, label: "SEO" },
                { step: 5, label: "Style.css" },
                { step: 6, label: "Interact" },
                { step: 7, label: "Pages" },
                { step: 8, label: "Prompt" },
                { step: 9, label: "Déployer" },
              ].map((s) => (
                <button
                  key={s.step}
                  onClick={() => setCurrentStep(s.step)}
                  className={`py-2 px-1 text-center rounded-xl transition-all duration-200 cursor-pointer ${
                    currentStep === s.step
                      ? "bg-blue-500/10 text-sky-400 font-bold border border-blue-500/30 shadow-[0_0_15px_-3px_rgba(56,189,248,0.15)]"
                      : currentStep > s.step
                        ? "text-slate-300 bg-slate-900/40 border border-slate-800/60 hover:bg-slate-900/60 hover:border-slate-700/80"
                        : "text-slate-500 hover:text-slate-400 hover:bg-slate-950/20"
                  }`}
                >
                  <div className="text-xs font-bold">{s.step}</div>
                  <div className="text-[8px] sm:text-[9px] font-medium hidden sm:block uppercase tracking-wider mt-0.5">{s.label}</div>
                </button>
              ))}
            </div>

            {/* Stepper Content Blocks */}
            <AnimatePresence mode="wait">
              {currentStep === 1 && (
                <motion.div
                  key="step-1"
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: 10 }}
                  className="space-y-5"
                >
                  <div className="flex items-center gap-2.5">
                    <div className="p-2 rounded-xl bg-blue-500/10 border border-blue-500/20 text-blue-400">
                      <BookOpen className="w-5 h-5" />
                    </div>
                    <h2 className="text-lg font-bold tracking-tight text-white font-sans">Étape 1 : Vision & Idée Générale</h2>
                  </div>

                  <p className="text-xs text-slate-400 leading-relaxed">
                    Définissez la vision globale de l'interface responsive de votre site. 
                    Vos modifications mettront à jour en temps réel le fichier physique de spécifications <code className="text-blue-400 bg-blue-900/20 px-1.5 py-0.5 rounded font-mono border border-blue-500/20">instructions.md</code> pour l'IA Antigravity.
                  </p>

                  <div className="space-y-2.5">
                    <label htmlFor="general-vision-input" className="block text-[11px] font-bold uppercase tracking-widest text-slate-400">
                      Description du Projet (Saisie libre)
                    </label>
                    <textarea
                      id="general-vision-input"
                      rows={6}
                      value={generalDescription}
                      onChange={(e) => setGeneralDescription(e.target.value)}
                      placeholder="Ex: Mon site doit présenter un service de conseil financier..."
                      className="w-full bg-[#0a0e1a]/80 backdrop-blur-sm border border-slate-800 hover:border-slate-700/80 focus:border-blue-500 focus:ring-4 focus:ring-blue-500/10 p-5 rounded-2xl text-sm focus:outline-none text-slate-100 placeholder-slate-600 resize-none leading-relaxed transition-all duration-200"
                    />
                  </div>

                  <div className="bg-[#0b101d]/60 border border-slate-800/80 p-5 rounded-2xl space-y-3 shadow-md">
                    <h4 className="text-xs font-bold text-slate-250 flex items-center gap-2">
                      <div className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                      <Terminal className="w-4 h-4 text-emerald-400" />
                      Note d'exécution et CHMOD
                    </h4>
                    <p className="text-xs text-slate-400 leading-relaxed">
                      L'application va tenter d'attribuer par défaut la configuration CHMOD <code className="text-emerald-400 font-mono">0o644</code> sur le fichier. Si le serveur de développement de l'application bloque l'écriture ou affiche des erreurs, ouvrez le terminal et tapez :
                    </p>
                    <div className="bg-black/40 p-3 rounded-xl font-mono text-[11px] text-emerald-400 border border-emerald-950/60 flex items-center justify-between shadow-inner">
                      <code>chmod 644 instructions.md</code>
                      <button 
                        onClick={() => navigator.clipboard.writeText("chmod 644 instructions.md")}
                        className="text-[10px] text-slate-400 hover:text-white underline cursor-pointer hover:no-underline transition-colors font-sans"
                      >
                        Copier
                      </button>
                    </div>
                  </div>
                </motion.div>
              )}

              {currentStep === 2 && (
                <motion.div
                  key="step-2"
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: 10 }}
                  className="space-y-5"
                >
                  <div className="flex items-center gap-2.5">
                    <div className="p-2 rounded-xl bg-blue-500/10 border border-blue-500/20 text-blue-400">
                      <Map className="w-5 h-5" />
                    </div>
                    <h2 className="text-lg font-bold tracking-tight text-white font-sans">Étape 2 : Structure de l'Arborescence (Sitemap)</h2>
                  </div>

                  <p className="text-xs text-slate-400 leading-relaxed">
                    Déclarez l'arborisation de vos pages et menus. Utilisez <code className="text-blue-400 font-mono">-</code> pour un lien du menu principal, et <code className="text-blue-400 font-mono">--</code> pour déclarer un sous-menu imbriqué.
                  </p>

                  <div className="space-y-2.5">
                    <label htmlFor="sitemap-text-input" className="block text-[11px] font-bold uppercase tracking-widest text-slate-400">
                      Plan du site (Indentation par traits)
                    </label>
                    <textarea
                      id="sitemap-text-input"
                      rows={7}
                      value={sitemapText}
                      onChange={(e) => setSitemapText(e.target.value)}
                      className="w-full bg-[#0a0e1a]/80 backdrop-blur-sm border border-slate-800 hover:border-slate-700/80 focus:border-blue-500 focus:ring-4 focus:ring-blue-500/10 p-5 rounded-2xl text-sm font-mono text-slate-200 placeholder-slate-600 focus:outline-none leading-relaxed resize-none transition-all duration-200"
                      placeholder="- Lien Principal&#10;-- Sous-menu du lien"
                    />
                  </div>

                  {/* Render Visual Sitemap tree helper */}
                  <div className="p-5 bg-[#0b101d]/60 border border-slate-800/80 rounded-2xl space-y-3 shadow-md">
                    <h4 className="text-xs font-bold text-slate-350 tracking-wide uppercase">Aperçu Hiérarchique du Menu :</h4>
                    {sitemapItems.length === 0 ? (
                      <p className="text-xs text-slate-500 italic">Veuillez saisir des traits pour modéliser le menu.</p>
                    ) : (
                      <div className="space-y-1.5 font-mono text-xs pl-1">
                        {sitemapItems.map((item, idx) => (
                          <div 
                            key={idx} 
                            className={`flex items-center gap-2 py-1 px-2.5 rounded-lg transition-colors hover:bg-slate-900/40 ${
                              item.level === 2 
                                ? "pl-8 text-slate-400 border-l border-slate-800/80 ml-3" 
                                : "text-slate-100 font-bold bg-slate-950/40 border border-slate-850/40"
                            }`}
                          >
                            <span className="text-sm opacity-90">{item.level === 1 ? "📁" : "📄"}</span>
                            <span>{item.title}</span>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                </motion.div>
              )}

              {currentStep === 3 && (
                <motion.div
                  key="step-3"
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: 10 }}
                  className="space-y-5"
                >
                  <div className="flex items-center gap-2.5">
                    <div className="p-2 rounded-xl bg-blue-500/10 border border-blue-500/20 text-blue-400">
                      <Palette className="w-5 h-5" />
                    </div>
                    <h2 className="text-lg font-bold tracking-tight text-white font-sans">Étape 3 : Design, Thèmes & Palette de Couleurs</h2>
                  </div>

                  <p className="text-xs text-slate-400 leading-relaxed">
                    Définissez la charte graphique globale. Choisissez parmi nos jeux de thèmes optimisés de base, ou affinez manuellement vos codes de couleurs.
                  </p>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                    {THEME_PRESETS.map((t) => (
                      <div key={t.id} className="transition-all duration-200">
                        <ThemePreviewCard
                          theme={t}
                          selected={selectedTheme.id === t.id}
                          onSelect={() => applyThemePreset(t)}
                        />
                      </div>
                    ))}
                  </div>

                  <hr className="border-slate-800/65" />

                  {/* Manual Palette Controls */}
                  <div className="space-y-3.5">
                    <h4 className="text-[11px] font-bold uppercase tracking-widest text-slate-400">Ajustement fin de la palette</h4>
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                      {/* Bg color */}
                      <div className="bg-[#0b101d]/60 border border-slate-800/80 p-4 rounded-2xl space-y-2.5 shadow-sm">
                        <label htmlFor="bg-color-picker" className="block text-[10px] font-bold uppercase tracking-wider text-slate-400">
                          Fond (Background)
                        </label>
                        <div className="flex items-center gap-2.5">
                          <input
                            type="color"
                            id="bg-color-picker"
                            value={customBg}
                            onChange={(e) => setCustomBg(e.target.value)}
                            className="w-10 h-10 rounded-xl border border-slate-800 bg-transparent cursor-pointer transition-transform hover:scale-105 active:scale-95"
                          />
                          <input
                            type="text"
                            aria-label="Valeur hexadécimale de la couleur de fond"
                            value={customBg}
                            onChange={(e) => setCustomBg(e.target.value)}
                            className="bg-black/40 font-mono text-xs p-2 text-center w-24 rounded-lg border border-slate-800 text-slate-200 focus:outline-none focus:border-blue-500"
                          />
                        </div>
                      </div>

                      {/* Text color */}
                      <div className="bg-[#0b101d]/60 border border-slate-800/80 p-4 rounded-2xl space-y-2.5 shadow-sm">
                        <label htmlFor="text-color-picker" className="block text-[10px] font-bold uppercase tracking-wider text-slate-400">
                          Texte Principal
                        </label>
                        <div className="flex items-center gap-2.5">
                          <input
                            type="color"
                            id="text-color-picker"
                            value={customText}
                            onChange={(e) => setCustomTextColor(e.target.value)}
                            className="w-10 h-10 rounded-xl border border-slate-800 bg-transparent cursor-pointer transition-transform hover:scale-105 active:scale-95"
                          />
                          <input
                            type="text"
                            aria-label="Valeur hexadécimale de la couleur de texte"
                            value={customText}
                            onChange={(e) => setCustomTextColor(e.target.value)}
                            className="bg-black/40 font-mono text-xs p-2 text-center w-24 rounded-lg border border-slate-800 text-slate-200 focus:outline-none focus:border-blue-500"
                          />
                        </div>
                      </div>

                      {/* Accent color */}
                      <div className="bg-[#0b101d]/60 border border-slate-800/80 p-4 rounded-2xl space-y-2.5 shadow-sm">
                        <label htmlFor="accent-color-picker" className="block text-[10px] font-bold uppercase tracking-wider text-slate-400">
                          Couleur d'Accent
                        </label>
                        <div className="flex items-center gap-2.5">
                          <input
                            type="color"
                            id="accent-color-picker"
                            value={customAccent}
                            onChange={(e) => setCustomAccentColor(e.target.value)}
                            className="w-10 h-10 rounded-xl border border-slate-800 bg-transparent cursor-pointer transition-transform hover:scale-105 active:scale-95"
                          />
                          <input
                            type="text"
                            aria-label="Valeur hexadécimale de la couleur d'accentuation"
                            value={customAccent}
                            onChange={(e) => setCustomAccentColor(e.target.value)}
                            className="bg-black/40 font-mono text-xs p-2 text-center w-24 rounded-lg border border-slate-800 text-slate-200 focus:outline-none focus:border-blue-500"
                          />
                        </div>
                      </div>
                    </div>
                  </div>

                  <hr className="border-slate-800/65" />

                  {/* Font picker */}
                  <div className="space-y-3.5">
                    <div className="flex items-center justify-between">
                      <h4 className="text-[11px] font-bold uppercase tracking-widest text-slate-450">Police de caractères Google Font</h4>
                      <span className="text-[10px] bg-blue-500/10 text-sky-450 font-mono px-2 py-0.5 rounded border border-blue-550/20">
                        {selectedFontFamily}
                      </span>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      {/* Predefined selection dropdown */}
                      <div className="bg-[#0b101d]/60 border border-slate-800/80 p-4 rounded-2xl space-y-2.5 shadow-sm">
                        <label htmlFor="predefined-font-select" className="block text-[10px] font-bold uppercase tracking-wider text-slate-400">
                          Sélectionner parmi les polices populaires
                        </label>
                        <select
                          id="predefined-font-select"
                          value={selectedFontFamily}
                          onChange={(e) => setSelectedFontFamily(e.target.value)}
                          className="w-full bg-black/40 border border-slate-800 hover:border-slate-750 focus:border-blue-500 focus:ring-4 focus:ring-blue-500/10 p-2.5 rounded-xl text-xs text-slate-200 focus:outline-none transition-all duration-150"
                        >
                          <option value="Inter">Inter — Propre & Universel (Sans-Serif)</option>
                          <option value="Montserrat">Montserrat — Moderne & Énergique</option>
                          <option value="Space Grotesk">Space Grotesk — Brutaliste & Tech</option>
                          <option value="Outfit">Outfit — Minimaliste & Rond</option>
                          <option value="Playfair Display">Playfair Display — Classique & Élégant (Serif)</option>
                          <option value="JetBrains Mono">JetBrains Mono — Rétro-Tech & Code (Monospace)</option>
                          <option value="Syne">Syne — Artistique & Créatif</option>
                          <option value="Lora">Lora — Serif Contemporain & Lisible</option>
                          <option value="Poppins">Poppins — Géométrique & Jovial</option>
                          <option value="Plus Jakarta Sans">Plus Jakarta Sans — Propre & Corporation (Sans-Serif)</option>
                          <option value="Georgia">Georgia — Éditorial & Chaleureux (Serif)</option>
                        </select>
                      </div>

                      {/* Custom font override entry */}
                      <div className="bg-[#0b101d]/60 border border-slate-800/80 p-4 rounded-2xl space-y-2.5 shadow-sm">
                        <label htmlFor="custom-font-input" className="block text-[10px] font-bold uppercase tracking-wider text-slate-400">
                          Saisir une autre Google Font
                        </label>
                        <input
                          id="custom-font-input"
                          type="text"
                          value={selectedFontFamily}
                          onChange={(e) => setSelectedFontFamily(e.target.value)}
                          placeholder="Ex: Roboto, Lora,..."
                          className="w-full bg-black/40 border border-slate-850 hover:border-slate-755 focus:border-blue-500 focus:ring-4 focus:ring-blue-500/10 p-2.5 rounded-xl text-xs text-slate-200 placeholder-slate-605 focus:outline-none transition-all duration-150"
                        />
                      </div>
                    </div>
                  </div>
                </motion.div>
              )}

              {currentStep === 4 && (
                <motion.div
                  key="step-4-seo"
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: 10 }}
                  className="space-y-5"
                >
                  <div className="flex items-center gap-2.5">
                    <div className="p-2 rounded-xl bg-blue-500/10 border border-blue-500/20 text-blue-400">
                      <Search className="w-5 h-5" />
                    </div>
                    <h2 className="text-lg font-bold tracking-tight text-white font-sans">Étape 4 : Méta-données & Optimisation SEO</h2>
                  </div>

                  <p className="text-xs text-slate-400 leading-relaxed">
                    Définissez les balises SEO (Search Engine Optimization) globales de votre projet pour sa visibilité, son référencement naturel et son aspect de partage social. Ces balises seront automatiquement incluses dans vos instructions finalisées (instructions.md).
                  </p>

                  <div className="space-y-4">
                    <div className="space-y-2">
                      <label htmlFor="seo-title-input" className="block text-[11px] font-bold uppercase tracking-widest text-slate-400">
                        Titre du site (Balise &lt;title&gt;)
                      </label>
                      <input
                        id="seo-title-input"
                        type="text"
                        value={seoTitle}
                        onChange={(e) => setSeoTitle(e.target.value)}
                        placeholder="Ex: ExpertCompta | Solution et Audit Financier"
                        className="w-full bg-[#0a0e1a]/80 border border-slate-800 hover:border-slate-700/80 focus:border-blue-500 focus:ring-4 focus:ring-blue-500/10 p-3.5 rounded-xl text-sm focus:outline-none text-slate-100 placeholder-slate-600 transition-all duration-200"
                      />
                    </div>

                    <div className="space-y-2">
                      <label htmlFor="seo-desc-input" className="block text-[11px] font-bold uppercase tracking-widest text-[#94a3b8]">
                        Description Meta (Référencement Google)
                      </label>
                      <textarea
                        id="seo-desc-input"
                        rows={3}
                        value={seoDescription}
                        onChange={(e) => setSeoDescription(e.target.value)}
                        placeholder="Ex: Confiez votre comptabilité à notre équipe d'experts agréés. Devis gratuit..."
                        className="w-full bg-[#0a0e1a]/80 border border-slate-800 hover:border-slate-700/80 focus:border-blue-500 focus:ring-4 focus:ring-blue-500/10 p-3.5 rounded-xl text-xs focus:outline-none text-slate-100 placeholder-slate-600 resize-none leading-relaxed transition-all duration-200"
                      />
                    </div>

                    <div className="space-y-2">
                      <label htmlFor="seo-favicon-input" className="block text-[11px] font-bold uppercase tracking-widest text-[#94a3b8]">
                        Favicon (Format Emoji ou URL d'Image)
                      </label>
                      <div className="flex gap-2">
                        <input
                          id="seo-favicon-input"
                          type="text"
                          value={seoFavicon}
                          onChange={(e) => setSeoFavicon(e.target.value)}
                          placeholder="Ex: ⚡, 🚀, ou coller l'URL d'une image..."
                          className="flex-1 bg-[#0a0e1a]/80 border border-slate-800 hover:border-slate-700 focus:border-blue-500 focus:ring-4 focus:ring-blue-500/10 p-3.5 rounded-xl text-sm focus:outline-none text-slate-100 placeholder-slate-600 transition-all duration-200"
                        />
                        <div className="w-12 h-12 bg-[#0b101d]/60 border border-slate-800 rounded-xl flex items-center justify-center text-xl overflow-hidden shadow-inner select-none shrink-0" title="Prévisualisation de l'icône">
                          {seoFavicon && (seoFavicon.startsWith("http") || seoFavicon.startsWith("data:")) ? (
                            <img src={seoFavicon} alt="Favicon" className="w-full h-full object-cover" referrerPolicy="no-referrer" />
                          ) : (
                            <span>{seoFavicon && seoFavicon.length < 4 ? seoFavicon : "🌐"}</span>
                          )}
                        </div>
                      </div>
                    </div>

                    {/* Gemini Icon Generator Box */}
                    <div className="p-5 bg-gradient-to-tr from-slate-900/80 via-[#0b101dd5] to-slate-900/80 border border-slate-850 rounded-2xl space-y-4 shadow-lg relative overflow-hidden">
                      <div className="absolute top-0 right-0 w-24 h-24 bg-blue-500/5 rounded-full blur-2xl pointer-events-none" />
                      
                      <div className="flex items-center gap-2">
                        <Sparkles className="w-4 h-4 text-amber-400 animate-pulse" />
                        <h4 className="text-xs font-bold text-slate-200 uppercase tracking-widest">Générateur d'Icône IA (Gemini 2.5)</h4>
                      </div>
                      
                      <p className="text-[10.5px] text-slate-400 leading-normal">
                        Décrivez l'icône que vous désirez. Le modèle d'image de l'agent Antigravity va concevoir une icône sur mesure que vous pourrez utiliser directement comme Favicon.
                      </p>

                      <div className="space-y-3">
                        <div className="flex gap-2">
                          <input
                            type="text"
                            aria-label="Description de l'icône"
                            value={faviconPrompt}
                            onChange={(e) => setFaviconPrompt(e.target.value)}
                            placeholder="Ex: cube de verre 3D brillant, doré et bleu saphir, minimaliste..."
                            className="flex-1 bg-black/50 border border-slate-800 hover:border-slate-700/85 focus:border-blue-500 focus:ring-4 focus:ring-blue-500/10 px-3.5 py-2.5 rounded-xl text-xs focus:outline-none text-slate-100 placeholder-slate-650 transition-all duration-200"
                            onKeyDown={(e) => {
                              if (e.key === 'Enter') {
                                e.preventDefault();
                                handleGenerateFavicon();
                              }
                            }}
                          />
                          <button
                            type="button"
                            onClick={handleGenerateFavicon}
                            disabled={isGeneratingFavicon || !faviconPrompt.trim()}
                            className="px-4 py-2.5 bg-blue-600 hover:bg-blue-550 active:scale-95 disabled:hover:bg-blue-600 disabled:opacity-45 disabled:cursor-not-allowed text-white font-bold text-xs rounded-xl transition-all flex items-center gap-1.5 cursor-pointer shadow-md shadow-blue-900/10 shrink-0 select-none animate-none"
                          >
                            {isGeneratingFavicon ? (
                              <>
                                <RefreshCw className="w-3.5 h-3.5 animate-spin" />
                                Création...
                              </>
                            ) : (
                              <>
                                <Sparkles className="w-3.5 h-3.5 text-amber-200" />
                                Générer
                              </>
                            )}
                          </button>
                        </div>

                        {faviconError && (
                          <p className="text-[10.5px] text-rose-450 font-medium animate-pulse">{faviconError}</p>
                        )}

                        {seoFavicon && (seoFavicon.startsWith("http") || seoFavicon.startsWith("data:")) && (
                          <div className="flex items-center justify-between gap-4 p-2.5 bg-slate-950/60 border border-slate-850 rounded-xl">
                            <span className="text-[10.5px] text-emerald-450 font-bold flex items-center gap-1.5 font-mono">
                              <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" />
                              Icône active !
                            </span>
                            <button
                              type="button"
                              onClick={() => {
                                setSeoFavicon("⚡");
                                setFaviconPrompt("");
                              }}
                              className="text-[10px] hover:underline text-slate-400 hover:text-slate-200 transition-colors cursor-pointer"
                            >
                              Réinitialiser à l'emoji par défaut (⚡)
                            </button>
                          </div>
                        )}
                      </div>
                    </div>

                    {/* Rich Google Search Simulator */}
                    <div className="p-4 rounded-2xl border border-slate-800/80 bg-black/40 space-y-2 shadow-inner">
                      <div className="flex items-center gap-1">
                        <span className="text-[9px] uppercase tracking-wider font-bold text-slate-500">Aperçu dans Google</span>
                        <div className="h-px bg-slate-800/80 flex-1 ml-1" />
                      </div>
                      <div className="space-y-1">
                        <div className="text-[11px] text-slate-400 truncate flex items-center gap-1.5 font-mono">
                          {seoFavicon && (seoFavicon.startsWith("http") || seoFavicon.startsWith("data:")) ? (
                            <img src={seoFavicon} alt="Favicon" className="w-3.5 h-3.5 rounded object-cover" referrerPolicy="no-referrer" />
                          ) : (
                            <span className="text-xs select-none">
                              {seoFavicon && seoFavicon.length < 4 ? seoFavicon : "🌐"}
                            </span>
                          )}
                          <span>https://{seoTitle.toLowerCase().replace(/[^a-z0-9]/g, "") || "monsite"}.fr</span>
                        </div>
                        <h4 className="text-sm font-bold text-blue-400 hover:underline cursor-pointer leading-tight">
                          {seoTitle || "Titre du Site"}
                        </h4>
                        <p className="text-[11px] text-slate-400 leading-snug">
                          {seoDescription || "Aucune description meta renseignée. Google affichera un extrait par défaut du contenu de l'accueil de votre site web."}
                        </p>
                      </div>
                    </div>
                  </div>
                </motion.div>
              )}

              {currentStep === 5 && (
                <motion.div
                  key="step-5"
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: 10 }}
                  className="space-y-5"
                >
                  <div className="flex items-center gap-2.5">
                    <div className="p-2 rounded-xl bg-blue-500/10 border border-blue-500/20 text-blue-400">
                      <Settings className="w-5 h-5" />
                    </div>
                    <h2 className="text-lg font-bold tracking-tight text-white font-sans">Étape 5 : Framework CSS de Base & style.css</h2>
                  </div>

                  <p className="text-xs text-slate-400 leading-relaxed">
                    Choisissez le système de style d'arrière-plan par défaut. Vous pouvez générer un fichier physique <code className="text-blue-400 font-mono">style.css</code> pur, ou utiliser l'intégration de frameworks populaires.
                  </p>

                  <div className="grid grid-cols-1 sm:grid-cols-4 gap-3.5">
                    {[
                      { id: "tailwind", name: "Tailwind CSS v4.0", desc: "Composabilité" },
                      { id: "bootstrap", name: "Bootstrap v5.3", desc: "Composants robustes" },
                      { id: "advantix", name: "Advantix CSS", desc: "Gabarits modernes" },
                      { id: "custom", name: "style.css Pur", desc: "Surcharges manuelles" }
                    ].map((fw) => (
                      <button
                        key={fw.id}
                        onClick={() => setFramework(fw.id as CSSFramework)}
                        className={`p-4 rounded-2xl border text-left transition-all duration-200 cursor-pointer ${
                          framework === fw.id
                            ? "bg-blue-600/10 border-blue-500 text-blue-400 font-bold shadow-[0_0_15px_-3px_rgba(59,130,246,0.15)]"
                            : "bg-[#080d17]/60 border-slate-800 hover:border-slate-700 hover:bg-[#0b1220]/60 text-slate-350"
                        }`}
                      >
                        <div className="text-xs font-bold">{fw.name}</div>
                        <div className="text-[10px] text-slate-400 mt-1.5 leading-snug">{fw.desc}</div>
                      </button>
                    ))}
                  </div>

                  {/* Live Style Code Preview Container */}
                  <div className="space-y-2.5">
                    <div className="flex items-center justify-between">
                      <span className="text-[11px] font-bold uppercase tracking-widest text-slate-400">Génération Virtuelle de style.css</span>
                      <span className="text-[10px] text-slate-500 font-mono bg-slate-950 px-2 py-0.5 rounded border border-slate-900">Gabarit dynamique</span>
                    </div>
                    <div className="bg-slate-950/80 border border-slate-800 p-5 rounded-2xl text-xs font-mono text-emerald-400 overflow-x-auto max-h-48 leading-relaxed shadow-inner">
                      <pre>{styleCode}</pre>
                    </div>
                  </div>
                </motion.div>
              )}

              {currentStep === 6 && (
                <motion.div
                  key="step-6"
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: 10 }}
                  className="space-y-5"
                >
                  <div className="flex items-center gap-2.5">
                    <div className="p-2 rounded-xl bg-blue-500/10 border border-blue-500/20 text-blue-400">
                      <Sparkles className="w-5 h-5" />
                    </div>
                    <h2 className="text-lg font-bold tracking-tight text-white font-sans">Étape 6 : Fonctionnalités d'Interaction & Animations</h2>
                  </div>

                  <p className="text-xs text-slate-400 leading-relaxed">
                    Cochez les animations et transitions interactives que vous souhaitez activer. L'outil va automatiquement écrire de manière structurée le fichier d'exécution <code className="text-blue-400 font-mono">script.js</code>.
                  </p>

                  <div className="space-y-2.5">
                    {animations.map((anim) => (
                      <div
                        key={anim.id}
                        onClick={() => toggleAnimation(anim.id)}
                        className={`p-4 rounded-2xl border flex items-center justify-between gap-3.5 cursor-pointer transition-all duration-150 ${
                          anim.active
                            ? "bg-[#0a1226]/50 border-blue-500/60 text-white shadow-[0_0_12px_-3px_rgba(59,130,246,0.1)]"
                            : "bg-[#080d17]/50 border-slate-800 text-slate-400 hover:border-slate-705"
                        }`}
                      >
                        <div className="flex-1">
                          <div className="text-xs font-bold flex items-center gap-2">
                            <span className={anim.active ? "text-blue-400" : "text-slate-700"}>★</span>
                            <span className="text-slate-100">{anim.name}</span>
                          </div>
                          <div className="text-[10px] text-slate-400 mt-1 leading-snug">{anim.description}</div>
                        </div>
                        <input
                          type="checkbox"
                          checked={anim.active}
                          readOnly
                          className="w-4 h-4 rounded border-slate-700 accent-blue-550 cursor-pointer shadow-sm focus:ring-opacity-40"
                        />
                      </div>
                    ))}
                  </div>

                  {/* Live Script Code Preview Container */}
                  <div className="space-y-2.5">
                    <div className="flex items-center justify-between">
                      <span className="text-[11px] font-bold uppercase tracking-widest text-slate-400">Génération Virtuelle de script.js</span>
                    </div>
                    <div className="bg-slate-950/80 border border-slate-800 p-5 rounded-2xl text-xs font-mono text-emerald-400 overflow-x-auto max-h-48 leading-relaxed shadow-inner">
                      <pre>{scriptCode}</pre>
                    </div>
                  </div>
                </motion.div>
              )}

              {currentStep === 7 && (
                <motion.div
                  key="step-7"
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: 10 }}
                  className="space-y-5"
                >
                  <div className="flex items-center gap-2.5">
                    <div className="p-2 rounded-xl bg-blue-500/10 border border-blue-500/20 text-blue-400">
                      <Layers className="w-5 h-5" />
                    </div>
                    <h2 className="text-lg font-bold tracking-tight text-white font-sans">Étape 7 : Finalisation (Sections par page)</h2>
                  </div>

                  <p className="text-xs text-slate-400 leading-relaxed">
                    Définissez les sections structurelles que développera le modèle IA Antigravity pour chaque page sitemap identifiée.
                  </p>

                  {/* Selector for auto placeholder generation */}
                  <div className="p-4 rounded-xl border border-blue-500/30 bg-blue-500/5 space-y-3.5 shadow-md">
                    <div className="flex items-center gap-2">
                      <Sparkles className="w-4 h-4 text-blue-400" />
                      <h3 className="text-xs font-bold uppercase tracking-wider text-slate-200">
                        Contenu de Remplacement (Placeholders)
                      </h3>
                    </div>
                    <p className="text-[11px] text-slate-450 leading-relaxed">
                      Choisissez comment générer automatiquement les textes de remplissage pour la prévisualisation et pour les spécifications de votre site web.
                    </p>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
                      <button
                        type="button"
                        onClick={() => setPlaceholderStyle("contextual")}
                        className={`p-3.5 rounded-xl text-left border flex flex-col justify-between transition-all cursor-pointer ${
                          placeholderStyle === "contextual"
                            ? "bg-blue-600/15 border-blue-500/70 text-white font-semibold"
                            : "bg-[#0b0f19]/30 border-slate-800/80 hover:border-slate-705 text-slate-400"
                        }`}
                      >
                        <div className="flex items-center gap-2">
                          <span className="text-xs">⚡</span>
                          <span className="text-xs font-bold">Copie Contextuelle IA</span>
                        </div>
                        <span className="text-[10px] opacity-75 mt-1.5 leading-normal">
                          Extrait des mots-clés et structures de la description de votre projet (Étape 1) pour rédiger du contenu marketing réel en français.
                        </span>
                      </button>

                      <button
                        type="button"
                        onClick={() => setPlaceholderStyle("lorem")}
                        className={`p-3.5 rounded-xl text-left border flex flex-col justify-between transition-all cursor-pointer ${
                          placeholderStyle === "lorem"
                            ? "bg-blue-600/15 border-blue-500/70 text-white font-semibold"
                            : "bg-[#0b0f19]/30 border-slate-800/80 hover:border-slate-705 text-slate-400"
                        }`}
                      >
                        <div className="flex items-center gap-2">
                          <span className="text-xs">✍️</span>
                          <span className="text-xs font-bold">Lorem Ipsum Standard</span>
                        </div>
                        <span className="text-[10px] opacity-75 mt-1.5 leading-normal">
                          Génère d'élégants textes de remplissage alternatifs type Lorem Ipsum pour se concentrer sur l'aspect pur de l'architecture.
                        </span>
                      </button>
                    </div>
                  </div>

                  <div className="space-y-5">
                    {pages.map((p) => (
                      <div key={p.slug} className="p-5 rounded-2xl border border-slate-800/80 bg-[#080d17]/50 space-y-4 shadow-sm">
                        <div className="flex items-center justify-between border-b border-slate-800/80 pb-3">
                          <span className="text-xs font-bold text-white flex items-center gap-2">
                            <span className="text-sm">📄</span> Page : {p.title}
                          </span>
                          <span className="text-[10px] bg-slate-950 border border-slate-850 px-2.5 py-1 rounded text-slate-450 font-mono">
                            /{p.slug}
                          </span>
                        </div>

                        <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5">
                          {Object.keys(p.sections).map((secKey) => (
                            <button
                              key={secKey}
                              onClick={() => togglePageSection(p.slug, secKey as keyof PageConfig["sections"])}
                              className={`px-3.5 py-2.5 rounded-xl text-left text-[11px] flex items-center justify-between border transition-all cursor-pointer ${
                                p.sections[secKey as keyof PageConfig["sections"]]
                                  ? "bg-blue-500/10 border-blue-500/40 text-blue-300 font-bold shadow-[inset_0_1px_2px_rgba(59,130,246,0.1)]"
                                  : "bg-[#0b0f19]/30 border-slate-800/60 hover:border-slate-700 text-slate-500"
                              }`}
                            >
                              <span className="capitalize">{secKey}</span>
                              <span className={p.sections[secKey as keyof PageConfig["sections"]] ? "text-blue-400 font-extrabold" : "text-slate-700"}>
                                {p.sections[secKey as keyof PageConfig["sections"]] ? "✓" : "✗"}
                              </span>
                            </button>
                          ))}
                        </div>
                      </div>
                    ))}
                  </div>
                </motion.div>
              )}

              {currentStep === 8 && (
                <motion.div
                  key="step-8"
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: 10 }}
                  className="space-y-5"
                >
                  <div className="flex items-center gap-2.5">
                    <div className="p-2 rounded-xl bg-gradient-to-tr from-blue-500/20 to-indigo-500/20 border border-blue-500/30 text-sky-400">
                      <Sparkles className="w-5 h-5 animate-pulse" />
                    </div>
                    <h2 className="text-lg font-bold tracking-tight text-white font-sans">Étape 8 : Génération du Prompt Final</h2>
                  </div>

                  <p className="text-xs text-slate-400 leading-relaxed">
                    Félicitations, vos spécifications ont été compilées avec succès ! Copiez le prompt ultime ou exportez-le en Markdown pour l'injecter directement dans l'agent IA Antigravity.
                  </p>

                  <div className="grid grid-cols-1 xl:grid-cols-12 gap-5 items-stretch">
                    {/* Score & Accessibility widget block */}
                    <div className="xl:col-span-5 bg-[#0b101dd5] border border-slate-800/80 p-5 rounded-2xl flex flex-col justify-between space-y-4 shadow-xl">
                      
                      {/* Tab controller button row */}
                      <div className="grid grid-cols-2 bg-slate-950/80 p-1 rounded-xl border border-slate-800/80 gap-1.5">
                        <button
                          type="button"
                          onClick={() => setStep8ActiveTab("completeness")}
                          className={`py-2 text-center text-[10px] font-black uppercase tracking-wider rounded-lg transition-all cursor-pointer ${
                            step8ActiveTab === "completeness" 
                              ? "bg-blue-600/15 text-blue-400 border border-blue-500/25" 
                              : "text-slate-500 hover:text-slate-350"
                          }`}
                        >
                          Complétude ({score}%)
                        </button>
                        <button
                          type="button"
                          onClick={() => setStep8ActiveTab("accessibility")}
                          className={`py-2 text-center text-[10px] font-black uppercase tracking-wider rounded-lg transition-all flex items-center justify-center gap-1.5 cursor-pointer ${
                            step8ActiveTab === "accessibility" 
                              ? "bg-violet-600/15 text-violet-400 border border-violet-500/25" 
                              : "text-slate-500 hover:text-slate-350"
                          }`}
                        >
                          <Accessibility className="w-3.5 h-3.5" />
                          WCAG ({accessibilityAnalysis.score}%)
                        </button>
                      </div>

                      {step8ActiveTab === "completeness" ? (
                        <>
                          <div>
                            <h4 className="text-xs font-bold text-slate-200 uppercase tracking-widest flex items-center gap-2">
                              <Activity className="w-4 h-4 text-emerald-405" />
                              Complétude & Score Qualité
                            </h4>
                            <p className="text-[10px] text-slate-450 mt-1">
                              Évalue l'exhaustivité de votre configuration pour un rendu optimal.
                            </p>
                          </div>

                          {/* Visual score gauge */}
                          <div className="flex items-center gap-4 py-2">
                            <div className="relative w-14 h-14 shrink-0 flex items-center justify-center rounded-full bg-slate-900 border border-slate-800 shadow-inner">
                              <svg className="absolute w-full h-full -rotate-90" viewBox="0 0 64 64">
                                <circle
                                  cx="32"
                                  cy="32"
                                  r="26"
                                  className="stroke-slate-800/80"
                                  strokeWidth="4"
                                  fill="transparent"
                                />
                                <circle
                                  cx="32"
                                  cy="32"
                                  r="26"
                                  className={`${
                                    score < 40 
                                      ? "stroke-rose-500" 
                                      : score < 75 
                                        ? "stroke-amber-500" 
                                        : "stroke-emerald-400"
                                  } transition-all duration-1000`}
                                  strokeWidth="4"
                                  strokeDasharray={`${2 * Math.PI * 26}`}
                                  strokeDashoffset={`${2 * Math.PI * 26 * (1 - score / 100)}`}
                                  fill="transparent"
                                  strokeLinecap="round"
                                />
                              </svg>
                              <span className={`text-sm font-black ${
                                score < 40 ? "text-rose-450" : score < 75 ? "text-amber-450" : "text-emerald-450"
                              }`}>
                                {score}%
                              </span>
                            </div>
                            <div>
                              <span className="text-[9px] font-bold uppercase tracking-wider block opacity-50">Diagnostic</span>
                              <span className={`text-xs font-bold ${
                                score < 40 ? "text-rose-400" : score < 75 ? "text-amber-400" : "text-emerald-400"
                              }`}>
                                {score < 40 ? "Cahier des charges léger ⚠️" : score < 75 ? "Très bon début ! 👍" : "Configuration Ultime ! 🔥"}
                              </span>
                            </div>
                          </div>

                          {/* Checklist items list */}
                          <div className="space-y-2.5 pt-3 border-t border-slate-800/60 flex-1 overflow-y-auto max-h-[220px]">
                            {breakDown.map((item, idx) => (
                              <div key={idx} className="flex gap-2 text-[10px] items-start">
                                {item.checked ? (
                                  <CheckCircle2 className="w-3.5 h-3.5 text-emerald-450 shrink-0 mt-0.5" />
                                ) : (
                                  <span className="w-3.5 h-3.5 rounded-full border border-slate-800 bg-slate-950 shrink-0 mt-0.5 flex items-center justify-center text-[8px] text-slate-500">✗</span>
                                )}
                                <div className="flex-1">
                                  <span className={`font-medium ${item.checked ? "text-slate-350" : "text-slate-500"}`}>
                                    {item.name}
                                  </span>
                                  {!item.checked && (
                                    <p className="text-[9px] text-amber-500/80 leading-normal mt-0.5 font-light">
                                      {item.feedback}
                                    </p>
                                  )}
                                </div>
                              </div>
                            ))}
                          </div>
                        </>
                      ) : (
                        <>
                          <div className="space-y-1">
                            <h4 className="text-xs font-bold text-slate-200 uppercase tracking-widest flex items-center gap-1.5">
                              <Accessibility className="w-4 h-4 text-violet-400" />
                              Diagnostic Accessibilité WCAG
                            </h4>
                            <p className="text-[10px] text-slate-450 mt-0.5">
                              Analyse de contrastes de couleurs et lisibilité d'affichage.
                            </p>
                          </div>

                          {/* Contrast indicator bars */}
                          <div className="bg-slate-950/60 p-3 rounded-xl border border-slate-850/80 space-y-3">
                            {/* Text contrast */}
                            <div className="space-y-1.5">
                              <div className="flex justify-between text-[10px]">
                                <span className="font-semibold text-slate-350">Contraste Texte Principal :</span>
                                <span className={`font-bold ${
                                  accessibilityAnalysis.textStatus === "FAIL"
                                    ? "text-rose-450"
                                    : accessibilityAnalysis.textStatus === "PASS_AA"
                                      ? "text-amber-450"
                                      : "text-emerald-450"
                                }`}>
                                  {accessibilityAnalysis.textRatio.toFixed(1)}:1 (
                                  {accessibilityAnalysis.textStatus === "FAIL"
                                    ? "Non-Conforme"
                                    : accessibilityAnalysis.textStatus === "PASS_AA"
                                      ? "AA Conforme"
                                      : "AAA Exceptionnel"}
                                  )
                                </span>
                              </div>
                              <div className="w-full bg-slate-900 rounded-full h-1.5 overflow-hidden">
                                <div 
                                  className={`h-full transition-all duration-300 ${
                                    accessibilityAnalysis.textStatus === "FAIL"
                                      ? "bg-rose-500"
                                      : accessibilityAnalysis.textStatus === "PASS_AA"
                                        ? "bg-amber-500"
                                        : "bg-emerald-450"
                                  }`}
                                  style={{ width: `${Math.min(100, (accessibilityAnalysis.textRatio / 10) * 100)}%` }}
                                />
                              </div>
                            </div>

                            {/* Accent contrast */}
                            <div className="space-y-1.5">
                              <div className="flex justify-between text-[10px]">
                                <span className="font-semibold text-slate-350">Contraste Boutons / Accent :</span>
                                <span className={`font-bold ${
                                  accessibilityAnalysis.accentStatus === "FAIL"
                                    ? "text-rose-450"
                                    : accessibilityAnalysis.accentStatus === "PASS_AA"
                                      ? "text-amber-450"
                                      : "text-emerald-450"
                                }`}>
                                  {accessibilityAnalysis.accentRatio.toFixed(1)}:1 (
                                  {accessibilityAnalysis.accentStatus === "FAIL"
                                    ? "Faible"
                                    : accessibilityAnalysis.accentStatus === "PASS_AA"
                                      ? "AA Conforme"
                                      : "AAA Conforme"}
                                  )
                                </span>
                              </div>
                              <div className="w-full bg-slate-900 rounded-full h-1.5 overflow-hidden">
                                <div 
                                  className={`h-full transition-all duration-300 ${
                                    accessibilityAnalysis.accentStatus === "FAIL"
                                      ? "bg-rose-500"
                                      : accessibilityAnalysis.accentStatus === "PASS_AA"
                                        ? "bg-amber-500"
                                        : "bg-emerald-450"
                                  }`}
                                  style={{ width: `${Math.min(100, (accessibilityAnalysis.accentRatio / 7) * 100)}%` }}
                                />
                              </div>
                            </div>
                          </div>

                          {/* WCAG suggestions */}
                          <div className="space-y-2 pt-3 border-t border-slate-800/60 flex-1 overflow-y-auto max-h-[150px]">
                            {accessibilityAnalysis.suggestions.map((suggestion, idx) => (
                              <div key={idx} className="flex gap-2 text-[10px] items-start p-2 bg-[#070a13]/40 border border-slate-850/60 rounded-lg">
                                {suggestion.includes("faible") || suggestion.includes("requis") ? (
                                  <AlertTriangle className="w-3.5 h-3.5 text-rose-450 shrink-0 mt-0.5" />
                                ) : suggestion.includes("conforme AA") || suggestion.includes("comporte") ? (
                                  <Check className="w-3.5 h-3.5 text-amber-500 shrink-0 mt-0.5" />
                                ) : (
                                  <CheckCircle2 className="w-3.5 h-3.5 text-emerald-455 shrink-0 mt-0.5" />
                                )}
                                <span className="text-slate-350 text-[9.5px] leading-relaxed">
                                  {suggestion}
                                </span>
                              </div>
                            ))}
                          </div>
                        </>
                      )}
                    </div>

                    {/* Master prompt layout and copy buttons */}
                    <div className="xl:col-span-7 space-y-3.5 flex flex-col justify-between">
                      <div className="space-y-3">
                        <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-2.5">
                          <span className="text-[11px] font-bold uppercase tracking-widest text-[#94a3b8]">Prompt Spécifications</span>
                          
                          <div className="flex flex-wrap items-center gap-1.5">
                            {/* Export to JSON */}
                            <button
                              type="button"
                              onClick={handleExportJSON}
                              className="text-[10px] bg-slate-900/60 hover:bg-slate-850 text-slate-300 border border-slate-800 hover:border-slate-705 px-2.5 py-1.5 rounded-xl font-bold flex items-center gap-1 transition-all duration-150 active:scale-95 cursor-pointer"
                              title="Sauvegarder l'intégralité de la spécification au format JSON"
                            >
                              <Download className="w-3.5 h-3.5 text-violet-400" />
                              <span>Exporter (.json)</span>
                            </button>

                            {/* Import from JSON */}
                            <label
                              className="text-[10px] bg-slate-900/60 hover:bg-slate-850 text-slate-300 border border-slate-800 hover:border-slate-705 px-2.5 py-1.5 rounded-xl font-bold flex items-center gap-1 transition-all duration-150 active:scale-95 cursor-pointer"
                              title="Recharger un projet sauvegardé (.json)"
                            >
                              <Save className="w-3.5 h-3.5 text-emerald-450" />
                              <span>Importer (.json)</span>
                              <input
                                type="file"
                                accept=".json"
                                onChange={handleImportJSON}
                                className="hidden"
                              />
                            </label>

                            {/* Export to Markdown (.md) */}
                            <button
                              type="button"
                              onClick={handleExportMarkdown}
                              className="text-[10px] bg-slate-900/60 hover:bg-slate-850 text-slate-300 border border-slate-800 hover:border-slate-705 px-2.5 py-1.5 rounded-xl font-bold flex items-center gap-1 transition-all duration-150 active:scale-95 cursor-pointer"
                              title="Télécharger le Cahier des Charges en format Markdown (.md)"
                            >
                              <Download className="w-3.5 h-3.5 text-slate-450" />
                              <span>Exporter (.md)</span>
                            </button>

                            {/* Copy button */}
                            <button
                              type="button"
                              onClick={handleCopyPrompt}
                              className="text-[10px] bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-500 hover:to-indigo-500 text-white px-3.5 py-1.5 rounded-xl font-bold flex items-center gap-1 shadow-md hover:shadow-lg transition-all duration-150 active:scale-95 cursor-pointer"
                            >
                              {copiedPrompt ? <Check className="w-3.5 h-3.5 text-emerald-405" /> : <Copy className="w-3.5 h-3.5" />}
                              <span>{copiedPrompt ? "Copié !" : "Copier"}</span>
                            </button>
                          </div>
                        </div>

                        <div className="bg-slate-950 border border-slate-850 p-5 rounded-2xl text-[11px] font-mono text-slate-300 overflow-y-auto max-h-[295px] leading-relaxed whitespace-pre-wrap select-all shadow-inner border-t-slate-700/55">
                          {masterPromptText}
                        </div>
                      </div>
                    </div>
                  </div>
                </motion.div>
              )}

              {currentStep === 9 && (
                <motion.div
                  key="step-9-deployment"
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: 10 }}
                  className="space-y-6"
                >
                  <div className="flex items-center gap-2.5">
                    <div className="p-2 rounded-xl bg-violet-500/10 border border-violet-500/20 text-violet-400">
                      <CloudLightning className="w-5 h-5" />
                    </div>
                    <div className="flex-1">
                      <h2 className="text-lg font-bold tracking-tight text-white font-sans">Étape 9 : Simulation de Déploiement Cloud</h2>
                      <p className="text-[10px] text-violet-400 font-semibold uppercase tracking-wider mt-0.5 font-mono">
                        Aucun serveur de bases de données requis
                      </p>
                    </div>
                  </div>

                  <p className="text-xs text-slate-400 leading-relaxed">
                    Votre site web statique est entièrement conçu pour être hébergé instantanément et à moindres coûts. Découvrez ci-dessous comment propager votre projet final en production sur les meilleures plateformes d'hébergement.
                  </p>

                  <div className="grid grid-cols-1 xl:grid-cols-12 gap-5 items-stretch">
                    
                    {/* Platform Selector & Instructions Card */}
                    <div className="xl:col-span-5 space-y-4 flex flex-col justify-between">
                      <div className="bg-[#0b101d]/60 border border-slate-800/80 p-5 rounded-2xl space-y-4">
                        <label className="block text-[11px] font-bold uppercase tracking-widest text-[#94a3b8]">
                          Hébergeur Cloud Préféré
                        </label>
                        
                        <div className="grid grid-cols-2 gap-3.5">
                          <button
                            type="button"
                            onClick={() => {
                              if (!isDeployingSimulated) {
                                setSimulatedDeploymentPlatform("netlify");
                                setIsDeployedSimulated(false);
                                setDeploymentProgress(0);
                                setDeploymentLogs([]);
                              }
                            }}
                            className={`p-3.5 rounded-xl border transition-all duration-150 flex flex-col items-center gap-2 cursor-pointer ${
                              simulatedDeploymentPlatform === "netlify"
                                ? "bg-cyan-500/10 text-cyan-400 font-bold border-cyan-550/45 shadow-sm"
                                : "bg-black/30 border-slate-800/80 text-slate-400 hover:text-slate-200"
                            }`}
                          >
                            <span className="text-sm font-bold tracking-tight">Netlify</span>
                            <span className="text-[8.5px] uppercase tracking-wider font-semibold opacity-75 font-mono">CDN Standard / Edge</span>
                          </button>

                          <button
                            type="button"
                            onClick={() => {
                              if (!isDeployingSimulated) {
                                setSimulatedDeploymentPlatform("vercel");
                                setIsDeployedSimulated(false);
                                setDeploymentProgress(0);
                                setDeploymentLogs([]);
                              }
                            }}
                            className={`p-3.5 rounded-xl border transition-all duration-150 flex flex-col items-center gap-2 cursor-pointer ${
                              simulatedDeploymentPlatform === "vercel"
                                ? "bg-indigo-500/10 text-indigo-400 font-bold border-indigo-550/45 shadow-sm"
                                : "bg-black/30 border-slate-800/80 text-slate-400 hover:text-slate-200"
                            }`}
                          >
                            <span className="text-sm font-bold tracking-tight">Vercel</span>
                            <span className="text-[8.5px] uppercase tracking-wider font-semibold opacity-75 font-mono">Serverless Pages</span>
                          </button>
                        </div>

                        <div className="pt-4 border-t border-slate-800/60 space-y-3">
                          <h4 className="text-[11px] font-bold uppercase tracking-wide text-white">Instructions de déploiement réel :</h4>
                          <ol className="text-[11px] text-slate-400 space-y-2 list-decimal pl-4.5 leading-relaxed">
                            {simulatedDeploymentPlatform === "netlify" ? (
                              <>
                                <li>Configurez un dépôt Git vide ou créez un dossier local.</li>
                                <li>Ajoutez vos fichiers compilés <code className="text-blue-400">index.html</code>, <code className="text-blue-400">style.css</code> et <code className="text-blue-400">script.js</code>.</li>
                                <li>Glissez-déposez simplement le dossier directement dans la zone de dépôt <strong>Netlify Drop</strong>.</li>
                                <li>Votre site est hébergé en ligne en moins de 30 secondes en production !</li>
                              </>
                            ) : (
                              <>
                                <li>Installez le CLI globalement : <code className="text-indigo-400 font-mono">npm i -g vercel</code>.</li>
                                <li>Ouvrez votre terminal dans votre dossier de code complet.</li>
                                <li>Lancez simplement la commande <code className="text-indigo-400 font-mono">vercel</code>.</li>
                                <li>Validez les paramètres par défaut et suivez le lien généré de production.</li>
                              </>
                            )}
                          </ol>
                        </div>
                      </div>
                    </div>

                    {/* Console & Simulation Box */}
                    <div className="xl:col-span-7 bg-black/45 border border-slate-850 p-5 rounded-2xl flex flex-col justify-between space-y-4 shadow-xl">
                      <div className="space-y-3.5 flex-1 flex flex-col justify-between">
                        <div className="flex items-center justify-between">
                          <div className="flex items-center gap-2">
                            <Terminal className="w-4 h-4 text-slate-400" />
                            <span className="text-[11px] font-mono text-slate-300 font-bold">Terminal de Compilation</span>
                          </div>
                          
                          <span className="text-[9.5px] font-mono px-2 py-0.5 rounded bg-slate-900 border border-slate-800 text-slate-400 uppercase">
                            STATIQUE (Hébergement Prêt)
                          </span>
                        </div>

                        {/* Logs container block */}
                        <div className="bg-slate-950/85 font-mono text-[10px] text-[#38bdf8] p-4.5 rounded-xl border border-slate-850 min-h-[190px] h-[190px] overflow-y-auto space-y-1.5 leading-relaxed select-all">
                          {deploymentLogs.length === 0 ? (
                            <div className="text-slate-600 italic h-full flex items-center justify-center text-center">
                              Sélectionnez votre hébergeur à gauche, puis cliquez sur "Lancer le Déploiement" pour lancer la simulation.
                            </div>
                          ) : (
                            deploymentLogs.map((log, lIdx) => (
                              <div key={lIdx} className="flex items-start gap-1">
                                <span className="text-slate-650 font-semibold select-none shrink-0">$</span>
                                <span>{log}</span>
                              </div>
                            ))
                          )}
                        </div>

                        {/* Progress Bar standard line */}
                        {isDeployingSimulated && (
                          <div className="space-y-1.5 animate-pulse">
                            <div className="flex justify-between text-[10px] font-mono font-bold text-slate-400">
                              <span>Assemblage en cours...</span>
                              <span className="text-blue-400">{deploymentProgress}%</span>
                            </div>
                            <div className="w-full bg-slate-900 rounded-full h-2 overflow-hidden border border-slate-800">
                              <div 
                                className="bg-gradient-to-r from-blue-550 via-sky-400 to-indigo-500 h-full transition-[width] duration-300 ease-out"
                                style={{ width: `${deploymentProgress}%` }}
                              />
                            </div>
                          </div>
                        )}

                        {/* Completed Success Box with glowing simulated deployment link! */}
                        {isDeployedSimulated && (
                          <div className="p-4 rounded-xl bg-emerald-500/5 border border-emerald-500/20 text-emerald-400 animate-fade-in flex flex-col sm:flex-row items-center gap-4 shadow-lg shadow-emerald-950/5">
                            <div className="p-2.5 rounded-xl bg-emerald-555/15 text-emerald-355 border border-emerald-500/10">
                              <Check className="w-5 h-5 text-emerald-400 animate-bounce" />
                            </div>
                            <div className="flex-1 text-center sm:text-left space-y-1">
                              <h4 className="text-xs font-bold text-white uppercase tracking-wider font-sans">Site Déployé avec Succès !</h4>
                              <p className="text-[10px] text-slate-400 leading-normal">
                                Votre site statique responsive est simulé en ligne. Vous pouvez visiter l'URL publique générée :
                              </p>
                              <a 
                                href={deployedUrl} 
                                target="_blank" 
                                rel="noopener noreferrer"
                                className="text-emerald-400 hover:text-emerald-300 font-mono text-[11px] font-bold inline-flex items-center gap-1.5 underline decoration-emerald-500/40 hover:decoration-emerald-450 transition-colors pt-1 cursor-pointer"
                              >
                                {deployedUrl}
                                <ExternalLink className="w-3.5 h-3.5" />
                              </a>
                            </div>
                          </div>
                        )}
                      </div>

                      {/* Launch Deployment button */}
                      <button
                        type="button"
                        onClick={simulateDeploymentProcess}
                        disabled={isDeployingSimulated}
                        className="w-full py-3 bg-gradient-to-tr from-violet-600 via-indigo-600 to-blue-600 hover:from-violet-500 hover:via-indigo-500 hover:to-blue-500 disabled:opacity-40 disabled:cursor-not-allowed text-white font-black text-xs uppercase tracking-widest rounded-xl shadow-lg transition-all duration-150 active:scale-97 cursor-pointer flex items-center justify-center gap-2 select-none"
                      >
                        {isDeployingSimulated ? (
                          <>
                            <RefreshCw className="w-4 h-4 animate-spin" />
                            Propagation CDN en cours...
                          </>
                        ) : (
                          <>
                            <CloudLightning className="w-4 h-4 text-violet-200 animate-pulse" />
                            Lancer le Déploiement Statique (Simulé)
                          </>
                        )}
                      </button>
                    </div>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>

          </div>

          {/* Stepper Navigation Buttons & File Writer Controls */}
          <div className="mt-8 border-t border-slate-800/80 pt-6 space-y-4">
            
            <div className="flex items-center justify-between gap-4">
              <button
                type="button"
                onClick={() => setCurrentStep(prev => Math.max(prev - 1, 1))}
                disabled={currentStep === 1}
                className="px-4 py-2.5 text-xs bg-[#0b101d]/60 hover:bg-[#11182c]/60 text-slate-300 rounded-xl border border-slate-800 transition-colors flex items-center gap-1.5 disabled:opacity-30 disabled:cursor-not-allowed cursor-pointer"
              >
                <ArrowLeft className="w-4 h-4" />
                Retour
              </button>

              <button
                onClick={handleSaveAllFiles}
                disabled={isWriting}
                className="px-5 py-2.5 text-xs bg-emerald-600 hover:bg-emerald-550 text-white font-bold rounded-xl transition-all duration-150 flex items-center gap-2 shadow-lg shadow-emerald-950/20 active:scale-95 cursor-pointer disabled:opacity-65"
              >
                {isWriting ? (
                  <>
                    <RefreshCw className="w-4 h-4 animate-spin" />
                    Sauvegarde...
                  </>
                ) : (
                  <>
                    <Save className="w-4 h-4 text-emerald-100" />
                    Enregistrer les fichiers (Root)
                  </>
                )}
              </button>

              <button
                type="button"
                onClick={() => setCurrentStep(prev => Math.min(prev + 1, 9))}
                disabled={currentStep === 9}
                className="px-5 py-2.5 text-xs bg-blue-600 hover:bg-blue-550 text-white font-bold rounded-xl transition-all duration-150 flex items-center gap-1.5 disabled:opacity-30 disabled:cursor-not-allowed cursor-pointer shadow-lg shadow-blue-950/20 active:scale-95"
              >
                Suivant
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>

            {/* Save Status Banner message notification */}
            {syncStatusMsg && (
              <motion.div 
                initial={{ opacity: 0, y: 5 }}
                animate={{ opacity: 1, y: 0 }}
                className={`p-4 rounded-xl border text-xs leading-normal flex items-start gap-2.5 ${
                  syncStatusMsg.error 
                    ? "bg-rose-500/10 text-rose-400 border-rose-500/20" 
                    : "bg-emerald-500/10 text-emerald-400 border-emerald-500/20"
                }`}
              >
                {syncStatusMsg.error ? (
                  <AlertTriangle className="w-4 h-4 shrink-0 mt-0.5 text-rose-500" />
                ) : (
                  <CheckCircle2 className="w-4 h-4 shrink-0 mt-0.5 text-emerald-500" />
                )}
                <span>{syncStatusMsg.text}</span>
              </motion.div>
            )}

          </div>

        </div>

        {/* Right Side: High Fidelity Web Site Interactive Live Preview Block */}
        <div className="lg:col-span-5 bg-[#05080e]/95 border-l border-slate-900/80 p-6 md:p-8 flex flex-col justify-between overflow-y-auto space-y-6">
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <span className="text-[11px] uppercase tracking-widest text-slate-400 font-bold flex items-center gap-2 select-none">
                <span className="w-2.5 h-2.5 rounded-full bg-blue-500 shadow-sm shadow-blue-500/20 animate-pulse" />
                Aperçu UX Interactif
              </span>
              <button
                type="button"
                onClick={() => setIsPreviewFullscreen(true)}
                className="text-[11px] bg-blue-600 hover:bg-blue-550 active:scale-95 text-white font-bold px-3 py-1.5 rounded-xl transition-all duration-150 flex items-center gap-1.5 shadow-md shadow-blue-950/30 cursor-pointer"
                title="Ouvrir le simulateur responsive séparé en plein écran"
              >
                <Maximize className="w-3.5 h-3.5" />
                Fenêtre séparée
              </button>
            </div>
            
            <p className="text-xs text-slate-400 leading-relaxed">
              Visualisez l'assemblage et le comportement de vos thèmes et sections réactives de navigation sur le simulateur de developpement.
            </p>

            {/* Live update modes selectors */}
            <div className="flex flex-col gap-3 bg-[#080d17]/60 p-4 rounded-xl border border-slate-800/80">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2.5">
                <span className="text-[11px] font-bold uppercase tracking-wider text-slate-300">Synchronisation de l'aperçu</span>
                <div className="flex gap-1 bg-[#050910] p-1 rounded-xl border border-slate-850 self-start sm:self-auto select-none">
                  <button 
                    type="button"
                    onClick={() => setUpdateMode("dynamic")}
                    className={`px-3 py-1.5 text-[10px] font-bold rounded-lg transition-all cursor-pointer ${updateMode === "dynamic" ? "bg-blue-600 text-white shadow-sm font-black" : "text-slate-400 hover:text-slate-250"}`}
                  >
                    ⚡ Dynamique
                  </button>
                  <button 
                    type="button"
                    onClick={() => setUpdateMode("manual")}
                    className={`px-3 py-1.5 text-[10px] font-bold rounded-lg transition-all cursor-pointer ${updateMode === "manual" ? "bg-amber-600 text-white shadow-sm font-black" : "text-slate-400 hover:text-slate-250"}`}
                  >
                    🔒 Sur confirmation
                  </button>
                </div>
              </div>

              {updateMode === "manual" && (
                <div className="flex items-center justify-between gap-4 p-2.5 bg-amber-500/5 border border-amber-500/20 rounded-xl">
                  <div className="flex items-center gap-2 min-w-0">
                    <span className={`w-2 h-2 rounded-full ${hasPendingChanges ? "bg-amber-500 animate-pulse" : "bg-slate-600"}`} />
                    <span className="text-[10px] text-amber-400 font-medium truncate">
                      {hasPendingChanges ? "Modification(s) en attente" : "Aperçu synchronisé"}
                    </span>
                  </div>
                  <button
                    onClick={applyPreview}
                    disabled={!hasPendingChanges}
                    className={`px-3 py-1.5 text-[10px] font-bold rounded-lg transition-all flex items-center gap-1 cursor-pointer select-none ${hasPendingChanges ? "bg-amber-500 hover:bg-amber-400 text-slate-950 font-black shadow-md shadow-amber-500/10 active:scale-95" : "bg-slate-850 text-slate-500 cursor-not-allowed"}`}
                  >
                    Actualiser l'aperçu ⚡
                  </button>
                </div>
              )}
            </div>
          </div>

          <div className="flex-1 min-h-[400px]">
            <InteractivePreview
              structure={previewSitemapItems}
              theme={previewSelectedTheme}
              customBgColor={previewCustomBg}
              customTextColor={previewCustomText}
              customAccentColor={previewCustomAccent}
              framework={previewFramework}
              animations={previewAnimations}
              pages={previewPages}
              activePageSlug={activePageSlug}
              setActivePageSlug={setActivePageSlug}
              placeholderStyle={previewPlaceholderStyle}
              projectDescription={generalDescription}
              fontFamily={previewFontFamily}
            />
          </div>

          <div className="bg-slate-950/60 p-5 rounded-2xl border border-slate-900 space-y-3.5 shadow-sm">
            <h4 className="text-xs font-bold text-slate-250 flex items-center gap-2 select-none">
              <Sparkles className="w-4 h-4 text-amber-400" />
              💡 Astuce
            </h4>
            <p className="text-slate-400 text-xs leading-relaxed">
              Pour exporter votre site statique finalisé vers un service d'hébergement, utilisez simplement le prompt obtenu à l'étape 7 avec l'agent <strong>Antigravity</strong>, puis téléchargez l'archive directement depuis l'onglet de déploiement de projet.
            </p>
          </div>
        </div>

      </div>

      {/* Immersive Responsive Fullscreen Simulator Modal Overlay */}
      <AnimatePresence>
        {isPreviewFullscreen && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[1000] bg-[#03060c]/98 backdrop-blur-xl flex flex-col"
          >
            {/* Header of Fullscreen Tool */}
            <div className="bg-slate-900 border-b border-slate-800 px-6 py-4 flex flex-wrap items-center justify-between gap-4">
              <div className="flex items-center gap-3">
                <span className="p-2 rounded-xl bg-blue-500/10 border border-blue-500/20 text-blue-400">
                  <Monitor className="w-5 h-5" />
                </span>
                <div>
                  <h3 className="text-sm font-bold text-white flex items-center gap-2 select-none">
                    Simulateur Réactif & Thèmes Prédéfinis
                    <span className="text-[9px] uppercase font-mono px-2 py-0.5 rounded bg-blue-950 border border-blue-800/80 text-blue-300">
                      PromptToMe Pro
                    </span>
                  </h3>
                  <p className="text-[10px] text-slate-400">Mode d'expérience immersif pour appareils Mobiles, Tablettes et Ordinateurs</p>
                </div>
              </div>

              {/* Viewport Width Controls */}
              <div className="flex items-center gap-1.5 bg-[#060a12] p-1.5 rounded-2xl border border-slate-800 shadow-inner">
                <button
                  type="button"
                  onClick={() => setFullscreenViewport("desktop")}
                  className={`px-3.5 py-2 rounded-xl text-xs font-bold transition-all flex items-center gap-1.5 select-none cursor-pointer ${
                    fullscreenViewport === "desktop"
                      ? "bg-blue-600 text-white shadow-md shadow-blue-500/10 font-black"
                      : "text-slate-400 hover:text-slate-250"
                  }`}
                >
                  <Monitor className="w-4 h-4" />
                  Bureau (100%)
                </button>
                <button
                  type="button"
                  onClick={() => setFullscreenViewport("tablet")}
                  className={`px-3.5 py-2 rounded-xl text-xs font-bold transition-all flex items-center gap-1.5 select-none cursor-pointer ${
                    fullscreenViewport === "tablet"
                      ? "bg-blue-600 text-white shadow-md shadow-blue-500/10 font-black"
                      : "text-slate-400 hover:text-slate-250"
                  }`}
                >
                  <Tablet className="w-4 h-4" />
                  Tablette (768px)
                </button>
                <button
                  type="button"
                  onClick={() => setFullscreenViewport("mobile")}
                  className={`px-3.5 py-2 rounded-xl text-xs font-bold transition-all flex items-center gap-1.5 select-none cursor-pointer ${
                    fullscreenViewport === "mobile"
                      ? "bg-blue-600 text-white shadow-md shadow-blue-500/10 font-black"
                      : "text-slate-400 hover:text-slate-250"
                  }`}
                >
                  <Smartphone className="w-4 h-4" />
                  Mobile (375px)
                </button>
              </div>

              <div className="flex items-center gap-3">
                {/* Manual mode update notifier inside full preview */}
                {updateMode === "manual" && (
                  <div className="flex items-center gap-2.5 bg-slate-950 px-3 py-1.5 rounded-xl border border-slate-800">
                    {hasPendingChanges ? (
                      <span className="text-amber-400 text-[10.5px] font-bold flex items-center gap-1.5 animate-pulse">
                        ⚠️ Modifications en attente
                      </span>
                    ) : (
                      <span className="text-emerald-400 text-[10.5px] font-bold flex items-center gap-1.5">
                        ✓ Aperçu synchronisé
                      </span>
                    )}
                    <button
                      type="button"
                      onClick={applyPreview}
                      disabled={!hasPendingChanges}
                      className={`px-3 py-1 rounded-lg text-[10px] font-black transition-all cursor-pointer select-none ${
                        hasPendingChanges
                          ? "bg-amber-500 hover:bg-amber-400 text-slate-950 font-black cursor-pointer shadow-md shadow-amber-500/10"
                          : "bg-slate-850 text-slate-500 cursor-not-allowed"
                      }`}
                    >
                      Rafraîchir
                    </button>
                  </div>
                )}

                {/* Close controls button */}
                <button
                  type="button"
                  onClick={() => setIsPreviewFullscreen(false)}
                  className="p-2.5 rounded-xl bg-slate-800 hover:bg-slate-700 hover:scale-105 active:scale-95 text-slate-350 hover:text-white transition-all cursor-pointer shadow-md"
                  title="Fermer la prévisualisation"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
            </div>

            {/* Screen Workspace Body */}
            <div className="flex-1 overflow-auto bg-[#04060b] p-6 md:p-12 flex items-center justify-center relative">
              <div 
                className="transition-all duration-300 h-full w-full flex flex-col shadow-2xl relative"
                style={{
                  maxWidth: 
                    fullscreenViewport === "mobile"
                      ? "375px"
                      : fullscreenViewport === "tablet"
                        ? "768px"
                        : "100%"
                }}
              >
                <div className="flex-1 h-full min-h-[500px]">
                  <InteractivePreview
                    structure={previewSitemapItems}
                    theme={previewSelectedTheme}
                    customBgColor={previewCustomBg}
                    customTextColor={previewCustomText}
                    customAccentColor={previewCustomAccent}
                    framework={previewFramework}
                    animations={previewAnimations}
                    pages={previewPages}
                    activePageSlug={activePageSlug}
                    setActivePageSlug={setActivePageSlug}
                    placeholderStyle={previewPlaceholderStyle}
                    projectDescription={generalDescription}
                    fontFamily={previewFontFamily}
                  />
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

    </div>
  );
}
