/**
 * Utility functions to generate standard French placeholder text or
 * contextual copywriting derived from the project's general description.
 */

// Simple helper to clean and extract phrases of interest from description
export function extractPhrases(description: string): {
  primary: string;
  secondary: string;
  keywords: string[];
} {
  if (!description || description.trim().length === 0) {
    return {
      primary: "votre activité commerciale",
      secondary: "une expérience web de premier plan, rapide et performante",
      keywords: ["digital", "innovation", "performance"]
    };
  }

  // Clean description from extra white spaces
  const cleanDesc = description.replace(/\s+/g, " ").trim();
  
  // Split into sentences
  const sentences = cleanDesc.split(/[.!?]+/).map(s => s.trim()).filter(s => s.length > 0);
  
  const primary = sentences[0] || "votre projet digital haut de gamme";
  const secondary = sentences[1] || "une réalisation sur-mesure répondant à vos exigences d'ergonomie";
  
  // Extract simple keywords (words > 4 chars, ignoring common pronouns)
  const stops = new Set(["pour", "dans", "avec", "dans", "votre", "notre", "leurs", "cette", "votre", "comme", "ainsi", "faire", "elles", "leurs", "elles"]);
  const words = cleanDesc
    .toLowerCase()
    .replace(/[.,\/#!$%\^&\*;:{}=\-_`~()]/g, "")
    .split(" ")
    .filter(w => w.length > 4 && !stops.has(w));
    
  const uniqueWords = Array.from(new Set(words));
  const keywords = uniqueWords.slice(0, 5);
  if (keywords.length === 0) {
    keywords.push("moderne", "efficace", "web");
  }

  return { primary, secondary, keywords };
}

export interface SectionContent {
  title: string;
  subtitle?: string;
  description: string;
  tag?: string;
  bulletPoints?: string[];
  features?: { title: string; desc: string; icon?: string }[];
  cards?: { title: string; desc: string; icon?: string; tag?: string }[];
  pricing?: { planName: string; price: string; desc: string; benefits: string[] }[];
}

/**
 * Main generator for placeholder or contextual copywriting content
 */
export function generateSectionContent(
  type: "lorem" | "contextual",
  description: string,
  pageTitle: string,
  sectionKey: "header" | "carousel" | "features" | "cards" | "pricing" | "contact" | "footer",
  index?: number
): SectionContent {
  const phrases = extractPhrases(description);
  const capitalizedPage = pageTitle.charAt(0).toUpperCase() + pageTitle.slice(1);

  if (type === "contextual") {
    switch (sectionKey) {
      case "carousel": {
        const slides = [
          {
            title: `Découvrez ${capitalizedPage}`,
            tag: phrases.keywords[0] ? phrases.keywords[0].toUpperCase() : "DÉCOUVERTE",
            description: `Bienvenue sur l'espace dédié de ${capitalizedPage}. Une vision tournée vers : ${phrases.primary.toLowerCase()}.`
          },
          {
            title: `L'excellence au service de votre projet`,
            tag: phrases.keywords[1] ? phrases.keywords[1].toUpperCase() : "AMBITION",
            description: `${phrases.secondary}. Nous mettons en œuvre les meilleures technologies.`
          },
          {
            title: `Votre partenaire ${phrases.keywords[0] || "de confiance"}`,
            tag: "INNOVATION",
            description: `Une solution fluide, moderne et épurée conçue pour l'identité de ${capitalizedPage}.`
          }
        ];
        const slide = slides[index !== undefined ? index % slides.length : 0];
        return {
          title: slide.title,
          tag: slide.tag,
          description: slide.description
        };
      }

      case "features": {
        return {
          title: `Pourquoi choisir la page ${capitalizedPage} ?`,
          description: `Une architecture robuste conçue pour : ${phrases.primary.toLowerCase()}.`,
          features: [
            {
              title: phrases.keywords[0] 
                ? "Propulsé par " + phrases.keywords[0].charAt(0).toUpperCase() + phrases.keywords[0].slice(1) 
                : "Performance Optimale",
              desc: `Chaque détail de la page ${capitalizedPage} est optimisé pour garantir réactivité et ergonomie moderne.`,
              icon: "⚡"
            },
            {
              title: phrases.keywords[1]
                ? "Approche " + phrases.keywords[1].charAt(0).toUpperCase() + phrases.keywords[1].slice(1)
                : "Conception Sur Mesure",
              desc: `Notre savoir-faire répond parfaitement aux objectifs suivants : ${phrases.primary.toLowerCase()}.`,
              icon: "💎"
            },
            {
              title: "Épuré & Accessible",
              desc: `Un design moderne adapté à votre audience, respectant les normes d'accessibilité mobile et bureau.`,
              icon: "📱"
            }
          ]
        };
      }

      case "cards": {
        return {
          title: `Nos réalisations (${capitalizedPage})`,
          description: "Découvrez notre catalogue et les initiatives que nous mettons en œuvre pour vous distinguer.",
          cards: [
            {
              title: phrases.keywords[0] 
                ? "Axe " + phrases.keywords[0].charAt(0).toUpperCase() + phrases.keywords[0].slice(1) 
                : "Stratégie Digitale",
              desc: `Une analyse minutieuse visant la création de valeur et l'atteinte des ambitions de votre projet.`,
              icon: "📁",
              tag: "Phase 1"
            },
            {
              title: phrases.keywords[1] 
                ? "Module " + phrases.keywords[1].charAt(0).toUpperCase() + phrases.keywords[1].slice(1) 
                : "Ingénierie Agile",
              desc: `Un développement soigné pour mettre en avant : ${phrases.primary.toLowerCase()}.`,
              icon: "⚙️",
              tag: "Phase 2"
            },
            {
              title: "Valorisation SEO",
              desc: `Une structure sémantique claire pour donner à ${capitalizedPage} la meilleure visibilité naturelle possible.`,
              icon: "📈",
              tag: "Phase 3"
            }
          ]
        };
      }

      case "pricing": {
        return {
          title: `Grille de tarifs pour ${capitalizedPage}`,
          description: "Des formules transparentes adaptées à la taille de votre structure et à vos impératifs digitaux.",
          pricing: [
            {
              planName: "Formule Standard",
              price: "49 €",
              desc: "Parfait pour lancer votre visibilité et tester notre expertise.",
              benefits: [
                "Intégration responsive complète",
                "Optimisation pour le référencement",
                "Support technique réactif"
              ]
            },
            {
              planName: "Formule Premium",
              price: "129 €",
              desc: "Pour les professionnels en quête d'une identité forte et sans concession.",
              benefits: [
                "Tous les avantages Standard",
                "Sections sur-mesure illimitées",
                "Rapports mensuels de performance UX",
                "Hébergement ultra-rapide inclus"
              ]
            }
          ]
        };
      }

      case "contact": {
        return {
          title: `Prenez contact avec l'équipe ${capitalizedPage}`,
          description: `Intéressé(e) par : ${phrases.primary.toLowerCase()} ? Demandez votre devis sur-mesure dès aujourd'hui.`
        };
      }

      case "footer": {
        return {
          title: `© 2026 ${capitalizedPage}. Tous droits réservés.`,
          description: `Spécifications structurées pour ${phrases.keywords[0] || "notre projet web"}. Construit avec passion.`
        };
      }

      default: {
        return {
          title: capitalizedPage,
          description: phrases.primary
        };
      }
    }
  } else {
    // Standard high-quality French Lorem Ipsum / filler text mode
    switch (sectionKey) {
      case "carousel": {
        const slides = [
          {
            title: "Lorem Ipsum Dolor Sit Amet",
            tag: "LOREM IPSUM",
            description: "Consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam."
          },
          {
            title: "Duis Aute Irure Dolor",
            tag: "CONSECTETUR",
            description: "Quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in reprehenderit."
          },
          {
            title: "Excepteur Sint Occaecat",
            tag: "ADIPISCING",
            description: "Mollit animid est laborum. Nemo enim ipsam voluptatem quia voluptas sit aspernatur aut odit aut fugit lorem ipsum."
          }
        ];
        const slide = slides[index !== undefined ? index % slides.length : 0];
        return {
          title: slide.title,
          tag: slide.tag,
          description: slide.description
        };
      }

      case "features": {
        return {
          title: "Caractéristiques principales",
          description: "Sed ut perspiciatis unde omnis iste natus error sit voluptatem accusantium loremque laudantium.",
          features: [
            {
              title: "Performance & Vitesse",
              desc: "At vero eos et accusamus et iusto odio dignissimos ducimus qui blanditiis praesentium voluptatum.",
              icon: "⚡"
            },
            {
              title: "Interface Intuitive",
              desc: "Nemo enim ipsam voluptatem quia voluptas sit aspernatur aut odit aut fugit molestiae.",
              icon: "💎"
            },
            {
              title: "Arborescence Fluide",
              desc: "Ut enim ad minima veniam, quis nostrum exercitationem ullam corporis suscipit laboriosam.",
              icon: "🗺️"
            }
          ]
        };
      }

      case "cards": {
        return {
          title: "Galerie & Portfolios",
          description: "Mauris at ligula vitae tortor dictum fringilla. Curabitur vel dictum ex, at tristique nisl suspendisse porta.",
          cards: [
            {
              title: "Élément Alpha",
              desc: "Integer venenatis, erat vitae tincidunt facilisis, mi mauris sodales eros, sed maximus.",
              icon: "📦",
              tag: "Nouveau"
            },
            {
              title: "Élément Bêta",
              desc: "Phasellus pulvinar massa vitae velit cursus porta rhoncus erat porta. Proin porta est.",
              icon: "🏷️",
              tag: "Populaire"
            },
            {
              title: "Élément Gamma",
              desc: "Nam ac augue nec lacus finibus tristique eget quis nulla. Pellentesque elementum eros.",
              icon: "📐",
              tag: "Avancé"
            }
          ]
        };
      }

      case "pricing": {
        return {
          title: "Tarifs & Abonnements",
          description: "Choisissez l'abonnement mensuel qui correspond le mieux à vos besoins d'administration.",
          pricing: [
            {
              planName: "Plan Standard",
              price: "19,90 €",
              desc: "Accès de base pour un utilisateur individuel sans fonctionnalités avancées.",
              benefits: [
                "Accès au tableau de bord standard",
                "Jusqu'à 5 pages configurables",
                "Assistance par email sous 48h"
              ]
            },
            {
              planName: "Plan Professionnel",
              price: "49,90 €",
              desc: "La formule préférée des agences et équipes en phase de croissance.",
              benefits: [
                "Tous les bénéfices de base",
                "Pages et sous-menus illimités",
                "Assistance VIP sous 12h",
                "Intégration d'API tierces"
              ]
            }
          ]
        };
      }

      case "contact": {
        return {
          title: "Formulaire de contact",
          description: "N'hésitez pas à nous laisser un message ci-dessous. Notre équipe professionnelle se fera un plaisir de répondre à vos questions."
        };
      }

      case "footer": {
        return {
          title: `© 2026 ${capitalizedPage}. Tous droits réservés.`,
          description: "Mentions légales • Politique de confidentialité • Conditions générales d'utilisation"
        };
      }

      default: {
        return {
          title: "Titre de la section",
          description: "Lorem ipsum dolor sit amet, consectetur adipiscing elit."
        };
      }
    }
  }
}
