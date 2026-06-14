import { 
  SitemapItem, 
  ThemePreset, 
  CSSFramework, 
  AnimationChoice, 
  PageConfig 
} from "./types";

/**
 * Builds the content for the markdown instructions.md file
 */
export function buildInstructionsMarkdown(
  generalDescription: string,
  sitemap: SitemapItem[],
  theme: ThemePreset,
  customBg: string,
  customText: string,
  customAccent: string,
  framework: CSSFramework,
  animations: AnimationChoice[],
  pages: PageConfig[],
  placeholderStyle: "lorem" | "contextual" = "contextual",
  seoTitle: string = "",
  seoDescription: string = "",
  seoFavicon: string = ""
): string {
  const activeAnimations = animations.filter(a => a.active).map(a => a.name).join(", ");
  
  // Format sitemap
  let sitemapMd = "";
  sitemap.forEach(item => {
    if (item.level === 1) {
      sitemapMd += `- ${item.title}\n`;
      // Find submenus
      const subs = sitemap.filter(s => s.level === 2 && s.parentId === item.id);
      subs.forEach(sub => {
        sitemapMd += `  -- ${sub.title}\n`;
      });
    }
  });

  // Format page sections list
  let sectionsMd = "";
  pages.forEach(p => {
    sectionsMd += `### Page: ${p.title} (${p.slug})\n`;
    sectionsMd += `Sections requises :\n`;
    if (p.sections.header) sectionsMd += `- Header & Navigation principal\n`;
    if (p.sections.carousel) sectionsMd += `- Carousel interactif (Sliders)\n`;
    if (p.sections.features) sectionsMd += `- Section Caractéristiques (Features grid)\n`;
    if (p.sections.cards) sectionsMd += `- Section Cartes de présentation / Galerie\n`;
    if (p.sections.pricing) sectionsMd += `- Section Grilles de Tarifs\n`;
    if (p.sections.contact) sectionsMd += `- Formulaire de Contact responsive\n`;
    if (p.sections.footer) sectionsMd += `- Footer (Pied de page)\n`;
    sectionsMd += `\n`;
  });

  return `# Cahier des Charges - Projet Web Antigravity
Généré le ${new Date().toLocaleDateString("fr-FR")} via PromptToMe.

## 1. Idée Générale & Vision
${generalDescription || "Aucune description fournie."}

## 2. Structure & Arborescence (Sitemap)
L'arborescence des liens de menus de navigation est définie comme suit :
${sitemapMd || "- Accueil"}

## 3. Métadonnées SEO Globales
- **Titre global du site (<title>)** : ${seoTitle || "Non défini (Utiliser un titre basé sur l'activité)"}
- **Description Meta (<meta name="description">)** : ${seoDescription || "Non définie"}
- **Icon / Favicon (<link rel="icon">)** : ${seoFavicon || "⚡"}
- **Exemple de balises d'entête HTML recommandées :**
  \`\`\`html
  <title>${seoTitle || "Site Web Responsive"}</title>
  <meta name="description" content="${seoDescription || ""}">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <link rel="icon" href="data:image/svg+xml,<svg xmlns=%22http://www.w3.org/2000/svg%22 viewBox=%220 0 100 100%22><text y=%22.9em%22 font-size=%2290%22>${seoFavicon || "⚡"}</text></svg>">
  \`\`\`

## 4. Direction Artistique & Identité Visuelle
- **Thème sélectionné** : ${theme.name}
- **Couleur d'arrière-plan ($bgColor)** : \`${customBg}\`
- **Couleur principale du texte ($textColor)** : \`${customText}\`
- **Couleur d'accentuation ($accentColor)** : \`${customAccent}\`
- **Typographie recommandée** : ${theme.fontFamily}
- **Style CSS de base sélectionné** : ${framework.toUpperCase()}

## 5. Architecture de Pages & Sections
Voici la configuration des sections devant être incluses par page :
${sectionsMd}

## 6. Style de Rédaction des Textes (Remplissage)
- **Style choisi** : ${placeholderStyle === "contextual" ? "Copie Réelle IA (Français réel contextualisé, PAS de Lorem Ipsum. Rédiger de vrais textes sémantiques pertinents basés sur la vision du projet.)" : "Lorem Ipsum Standard (Faux texte classique rédigé en français/latin pour se concentrer uniquement sur le design.)"}

## 7. Interactions & Dynamisme Requis
Animations et interactivité activement configurées pour ce site :
- **Animations activées** : ${activeAnimations || "Aucune animation spécifique."}
- **Fichier de script requis** : \`script.js\`

---
*Ces instructions constituent le cadre de référence pour la génération de code réactif par l'agent Antigravity.*
`;
}

/**
 * Builds the CSS content for style.css
 */
export function buildStyleCSS(
  framework: CSSFramework,
  theme: ThemePreset,
  customBg: string,
  customText: string,
  customAccent: string
): string {
  const fontName = theme.fontFamily.split(",")[0].replace(/['"]/g, "").trim();
  const importString = fontName && fontName !== "system-ui" && fontName !== "sans-serif"
    ? `@import url('https://fonts.googleapis.com/css2?family=${encodeURIComponent(fontName)}:wght@300;450;500;600;700&display=swap');\n\n`
    : "";

  if (framework === "tailwind") {
    return `${importString}/* --- Configuration Tailwind CSS v4.0 --- */
@import "tailwindcss";

@theme {
  --color-brand-bg: ${customBg};
  --color-brand-text: ${customText};
  --color-brand-accent: ${customAccent};
  --font-custom: "${fontName}", sans-serif;
}

body {
  background-color: var(--color-brand-bg);
  color: var(--color-brand-text);
  font-family: var(--font-custom);
  margin: 0;
  transition: background-color 0.3s ease, color 0.3s ease;
}

.nav-link {
  color: var(--color-brand-text);
  transition: color 0.2s;
}

.nav-link:hover {
  color: var(--color-brand-accent);
}

.btn-accent {
  background-color: var(--color-brand-accent);
  color: #ffffff;
}
`;
  }

  if (framework === "bootstrap") {
    return `${importString}/* --- Intégration Custom Bootstrap Custom Variables --- */
:root {
  --bs-body-bg: ${customBg};
  --bs-body-color: ${customText};
  --bs-primary: ${customAccent};
  --bs-font-sans-serif: "${fontName}", system-ui, -apple-system, sans-serif;
}

/* Surcharges Bootstrap pour l'esthétique du thème ${theme.name} */
.navbar {
  background-color: var(--bs-body-bg) !important;
  border-bottom: 1px solid rgba(0, 0, 0, 0.1);
}

.nav-link {
  color: var(--bs-body-color) !important;
}

.nav-link:hover {
  color: var(--bs-primary) !important;
}

.btn-primary {
  background-color: var(--bs-primary) !important;
  border-color: var(--bs-primary) !important;
}
`;
  }

  if (framework === "advantix") {
    return `${importString}/* --- Advantix Web Design Framework Tokens --- */
[advantix-theme] {
  --advantix-background: ${customBg};
  --advantix-text-main: ${customText};
  --advantix-highlight: ${customAccent};
}

/* Configuration Responsiveness Classique Advantix */
section, header, footer {
  background-color: var(--advantix-background);
  color: var(--advantix-text-main);
  padding: 3.5rem 1.5rem;
  max-width: 1200px;
  margin: 0 auto;
}

.menu-active {
  border-bottom: 2px solid var(--advantix-highlight);
}
`;
  }

  // Pure custom CSS
  return `${importString}/* ==========================================================================
   Style.css - Thème personnalisé : ${theme.name}
   ========================================================================== */

:root {
  --bg-color: ${customBg};
  --text-primary: ${customText};
  --accent-color: ${customAccent};
}

* {
  box-sizing: border-box;
  margin: 0;
  padding: 0;
}

body {
  font-family: "${fontName}", system-ui, sans-serif;
  background-color: var(--bg-color);
  color: var(--text-primary);
  line-height: 1.6;
}

/* Balise .nav */
.nav, navbar, nav {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 1.2rem 2.5rem;
  background-color: var(--bg-color);
  border-bottom: 1px solid rgba(135,135,135, 0.15);
}

.nav a, nav a {
  color: var(--text-primary);
  text-decoration: none;
  font-weight: 500;
  margin: 0 1rem;
  transition: color 0.25s ease;
}

.nav a:hover, nav a:hover {
  color: var(--accent-color);
}

/* Balise .footer */
.footer, footer {
  padding: 2.5rem;
  text-align: center;
  background-color: var(--bg-color);
  color: var(--text-primary);
  opacity: 0.9;
  border-top: 1px solid rgba(135,135,135, 0.15);
}

.footer a {
  color: var(--accent-color);
  text-decoration: none;
}

/* Balise .section */
.section, section {
  padding: 5rem 2rem;
  background-color: var(--bg-color);
  max-width: 1200px;
  margin: 0 auto;
}

.btn-brand {
  display: inline-block;
  padding: 0.75rem 1.5rem;
  background-color: var(--accent-color);
  color: #fff;
  border-radius: 6px;
  text-decoration: none;
  font-weight: bold;
}
`;
}

/**
 * Builds the client side interactions JavaScript file script.js
 */
export function buildScriptJS(animations: AnimationChoice[]): string {
  const activeIds = animations.filter(a => a.active).map(a => a.id);
  
  let jsCode = `/**
 * script.js - Gestion d'interactions fluides et réactivité responsive
 * Généré automatiquement pour Antigravity
 */

document.addEventListener("DOMContentLoaded", () => {
  console.log("🚀 script.js correctement initialisé.");
  initMobileNav();
  initSubmenuToggles();
`;

  if (activeIds.includes("hover-scale")) {
    jsCode += `  initHoverTransformations();\n`;
  }
  if (activeIds.includes("fade-in") || activeIds.includes("slide-up")) {
    jsCode += `  initScrollObserverAnimations();\n`;
  }
  if (activeIds.includes("back-to-top")) {
    jsCode += `  initBackToTopButton();\n`;
  }
  if (activeIds.includes("smooth-scroll")) {
    jsCode += `  initSmoothScrolling();\n`;
  }

  jsCode += `});

/**
 * Navigation Mobile - Menu Burger Hamburger
 */
function initMobileNav() {
  const navContainer = document.querySelector("nav");
  if (!navContainer) return;
  // Ajout du bouton burger si non existant
  const existingBurger = document.querySelector(".burger-btn");
  if (!existingBurger && window.innerWidth < 768) {
    const burger = document.createElement("button");
    burger.className = "burger-btn";
    burger.innerHTML = "☰";
    burger.style.fontSize = "1.5rem";
    burger.style.background = "none";
    burger.style.border = "none";
    burger.style.cursor = "pointer";
    navContainer.appendChild(burger);

    burger.addEventListener("click", () => {
      const menu = document.querySelector(".menu-links");
      if (menu) menu.classList.toggle("menu-open");
    });
  }
}

/**
 * Sous-menus de navigation sur clic (pour tactile mobile)
 */
function initSubmenuToggles() {
  const parentMenuLinks = document.querySelectorAll(".menu-item-has-children");
  parentMenuLinks.forEach(link => {
    link.addEventListener("click", (e) => {
      if (window.innerWidth < 1024) {
        e.preventDefault();
        const submenu = link.querySelector(".submenu");
        if (submenu) submenu.classList.toggle("submenu-visible");
      }
    });
  });
}
`;

  if (activeIds.includes("hover-scale")) {
    jsCode += `
/**
 * Zoom dynamique au survol des composants cartes et boutons
 */
function initHoverTransformations() {
  const interactiveCards = document.querySelectorAll(".card, .pricing-box, button, .btn-brand");
  interactiveCards.forEach(elem => {
    elem.style.transition = "transform 0.3s cubic-bezier(0.175, 0.885, 0.32, 1.275)";
    elem.addEventListener("mouseenter", () => {
      elem.style.transform = "scale(1.04)";
    });
    elem.addEventListener("mouseleave", () => {
      elem.style.transform = "scale(1)";
    });
  });
}
`;
  }

  if (activeIds.includes("fade-in") || activeIds.includes("slide-up")) {
    jsCode += `
/**
 * Intersection Observer pour fondu au défilement (Scroll animations)
 */
function initScrollObserverAnimations() {
  const observerOptions = {
    root: null,
    rootMargin: "0px",
    threshold: 0.15
  };

  const observer = new IntersectionObserver((entries, self) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.style.opacity = "1";
        entry.target.style.transform = "translateY(0)";
        self.unobserve(entry.target);
      }
    });
  }, observerOptions);

  const animatedElements = document.querySelectorAll("section, .card, .pricing-box");
  animatedElements.forEach(elem => {
    elem.style.opacity = "0";
    elem.style.transform = "translateY(25px)";
    elem.style.transition = "opacity 0.6s ease-out, transform 0.6s ease-out";
    observer.observe(elem);
  });
}
`;
  }

  if (activeIds.includes("back-to-top")) {
    jsCode += `
/**
 * Bouton Retour En Haut fluide
 */
function initBackToTopButton() {
  const btn = document.createElement("button");
  btn.className = "back-to-top-btn";
  btn.innerHTML = "^";
  btn.style.position = "fixed";
  btn.style.bottom = "20px";
  btn.style.right = "20px";
  btn.style.padding = "10px 14px";
  btn.style.borderRadius = "50%";
  btn.style.backgroundColor = "var(--accent-color, #2563eb)";
  btn.style.color = "#fff";
  btn.style.border = "none";
  btn.style.cursor = "pointer";
  btn.style.display = "none";
  btn.style.zIndex = "9999";
  document.body.appendChild(btn);

  window.addEventListener("scroll", () => {
    if (window.scrollY > 300) {
      btn.style.display = "block";
    } else {
      btn.style.display = "none";
    }
  });

  btn.addEventListener("click", () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  });
}
`;
  }

  if (activeIds.includes("smooth-scroll")) {
    jsCode += `
/**
 * Scroll Fluide pour ancre d'URL
 */
function initSmoothScrolling() {
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
      e.preventDefault();
      const targetId = this.getAttribute('href');
      if (targetId === '#') return;
      const targetElem = document.querySelector(targetId);
      if (targetElem) {
        targetElem.scrollIntoView({
          behavior: 'smooth'
        });
      }
    });
  });
}
`;
  }

  return jsCode;
}

/**
 * Builds the master full prompt to deliver to 20-year developer model
 */
export function buildMasterPrompt(
  generalDescription: string,
  sitemap: SitemapItem[],
  theme: ThemePreset,
  customBg: string,
  customText: string,
  customAccent: string,
  framework: CSSFramework,
  animations: AnimationChoice[],
  pages: PageConfig[],
  instructionsContent: string,
  styleContent: string,
  scriptContent: string,
  placeholderStyle: "lorem" | "contextual" = "contextual",
  seoTitle: string = "",
  seoDescription: string = "",
  seoFavicon: string = ""
): string {
  return `Tu es un développeur full-stack avec 20 ans d'expérience, développe pour moi un site full responsive avec les instructions développées avec cette application.

---

## 📋 CAHIER DES CHARGES DÉTAILLÉ

### 1. Vision & Fonctionnalité
${generalDescription || "Le site doit être entièrement responsive, moderne, sans base de données, accessible et structuré de manière optimale."}

### 2. Arborescence Sitemap & Menu
Les liens et la hiérarchie ont été spécifiés comme suit :
${sitemap.map(item => item.level === 1 ? `- ${item.title}` : `  -- ${item.title}`).join("\n")}

### 3. Métadonnées SEO Globales Requises
- **Titre global (<title>)** : ${seoTitle || "Non spécifié (À créer dynamiquement)"}
- **Description Meta (<meta description>)** : ${seoDescription || "Non spécifiée"}
- **Favicon (<link rel="icon">)** : ${seoFavicon || "⚡"}

### 4. Palette de Couleurs & Thème : ${theme.name}
- **Thème Visualisé** : ${theme.name}
- **Couleur de fond (body background)** : ${customBg}
- **Couleur de texte principale** : ${customText}
- **Couleur d'accentuation (boutons, actions)** : ${customAccent}
- **Famille de police** : ${theme.fontFamily}
- **Surcharges de balises requises** : .nav, .footer, .section doivent impérativement respecter la palette sélectionnée.

### 5. Style de Rédaction des Textes (Copywriting)
- **Style de rédaction requis** : ${placeholderStyle === "contextual" ? "Copie Réelle & Marketing (PAS de Lorem Ipsum. Rédiger de vrais textes sémantiques pertinents et des textes de placeholder basés sur la vision et la description du projet à l'étape 1.)" : "Lorem Ipsum Standard (Faux texte classique rédigé en français/latin pour se concentrer uniquement sur le style visuel et l'architecture géométrique.)" }

### 6. Framework CSS Sélectionné
- **Framework de Base** : ${framework.toUpperCase()}
- Les fichiers de style doivent s'intégrer nativement en suivant cette spécification.

### 7. Contenus Globaux & Sections par Page
Chaque page doit impérativement respecter les blocs de construction suivants :
${pages.map(p => `- Page [${p.title}] (/${p.slug}) : ${Object.entries(p.sections).filter(([_, val]) => val).map(([key]) => key).join(", ")}`).join("\n")}

---

## 📂 CONTENU DES FICHIERS PRODUITS

### Fichier 1 : instructions.md
\`\`\`markdown
${instructionsContent}
\`\`\`

### Fichier 2 : style.css
\`\`\`css
${styleContent}
\`\`\`

### Fichier 3 : script.js
\`\`\`javascript
${scriptContent}
\`\`\`

---

## 🎯 DIRECTIVES DE DÉVELOPPEMENT
1. Produis un code propre, modulaire et structuré, hébergé dans un unique fichier index.html s'il s'agit d'un SPA statique, ou en indexant correctement style.css et script.js.
2. Assure un score de performance mobile optimal (images optimisées, pas de requêtes externes superflues).
3. Le design doit être fluide et responsive de l'appareil mobile 360px jusqu'aux dalles grand format de bureau.`;
}

/**
 * Calculates the relative luminance of a hex color
 */
export function getLuminance(hex: string): number {
  const cleanHex = hex.replace("#", "").trim();
  let r = 0, g = 0, b = 0;
  if (cleanHex.length === 3) {
    r = parseInt(cleanHex[0] + cleanHex[0], 16);
    g = parseInt(cleanHex[1] + cleanHex[1], 16);
    b = parseInt(cleanHex[2] + cleanHex[2], 16);
  } else if (cleanHex.length >= 6) {
    r = parseInt(cleanHex.substring(0, 2), 16);
    g = parseInt(cleanHex.substring(2, 4), 16);
    b = parseInt(cleanHex.substring(4, 6), 16);
  }

  const a = [r, g, b].map((v) => {
    v /= 255;
    return v <= 0.03928 ? v / 12.92 : Math.pow((v + 0.055) / 1.055, 2.4);
  });

  return a[0] * 0.2126 + a[1] * 0.7152 + a[2] * 0.0722;
}

/**
 * Calculates the contrast ratio between two hex colors
 */
export function getContrastRatio(hex1: string, hex2: string): number {
  const l1 = getLuminance(hex1);
  const l2 = getLuminance(hex2);
  const brightest = Math.max(l1, l2);
  const darkest = Math.min(l1, l2);
  return (brightest + 0.05) / (darkest + 0.05);
}

