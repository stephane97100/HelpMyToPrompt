# PromptToMe - Assistant de Génération de Prompts UX pour Antigravity

**PromptToMe** est un outil innovant, interactif et responsive conçu pour structurer et créer des prompts de développement de haute qualité pour la création de sites internet statiques (sans base de données). Il est optimisé pour être utilisé avec l'agent **Antigravity**.

L'application guide les concepteurs, développeurs et créatifs à travers un assistant étape par étape pour définir la vision, concevoir la structure des menus et sous-menus, choisir le design (couleurs, thèmes, polices), sélectionner les frameworks CSS, définir les interactions et configurer les blocs spécifiques à chaque page.

---

## 🌟 Objectif de l'application

L'objectif principal est de formaliser des cahiers des charges précis sous forme de fichiers structurés (`instructions.md`, `style.css` et `script.js`) et de générer un **Prompt UI/UX Ultime** prêt à copier. Ce prompt permet d'obtenir un site web parfaitement responsive répondant exactement aux attentes initiales, éliminant les aller-retours interminables avec l'IA.

---

## 🚀 Guide d'Utilisation Étape par Étape

### Étape 1 : Idée Générale & Description du Projet
- Renseignez une description libre ou approfondie du site à générer dans la section **"Idée Générale"**.
- Cette description sera utilisée pour initialiser et générer immédiatement le fichier `/instructions.md` sur le serveur.

### Étape 2 : Structure du Sitemap (Menu & Sous-menus)
Définissez la hiérarchie de vos liens selon une convention textuelle rigoureuse :
- Un simple tiret (`-`) crée un lien de menu principal.
- Un double tiret et espace (`-- `) crée un lien de sous-menu pour le lien principal correspondant.
*Exemple :*
```markdown
- Accueil
- Services
-- Design Graphique
-- Développement Web
- Contact
```

### Étape 3 : Styles & Choix du Thème de Design (First Design)
- Choisissez parmi les thèmes prédéfinis (**Minimaliste**, **Professionnel**, **Créatif**, **Retro-Tech**, **Warm Organic**) pour assigner des palettes de couleurs et typographies harmonieuses.
- Ajustez les sélections de couleurs si nécessaire à l'aide des palettes de couleurs intégrées de manière à personnaliser l'arrière-plan (`background`), le texte et la couleur d'accentuation.
- Visualisez l'effet en temps réel sur la navigation (`.nav`), pied de page (`.footer`) et les conteneurs de section.

### Étape 4 : Framework CSS de Base (style.css)
- Sélectionnez votre framework CSS de base pré-configuré : **Tailwind CSS**, **Bootstrap CSS**, **Advantix Web Framework** ou un fichier **style.css** pur.
- Vous serez en mesure d'écrire ou de compléter le fichier `/style.css` généré à la racine de l'application.

### Étape 5 : Fonctionnalités d'Interaction & Animations
- Spécifiez les options d'animations souhaitées (Fades, Slides, Bouton "Retour en haut", Effets de zoom au survol).
- L'outil compile ces choix et génère un template dynamique `/script.js` pré-programmé.

### Étape 6 : Sections par Page (Finalisation)
- Pour chaque page trouvée dans votre Sitemap, décidez individuellement s'il faut inclure un composant Header (en-tête), un Carousel (carrousel d'images), un formulaire de Contact, ou un catalogue de Cartes de services.

### Étape 7 : Génération du Prompt Ultime
- Copiez le prompt ultra-détaillé qui commence par l'instruction :
  `"Tu es un développeur full-stack avec 20 ans d'expérience, développe pour moi ce site avec les instructions développées avec cette application"`

---

## 🔒 Permissions & Configuration CHMOD (instructions.md)

Puisque cette application s'exécute dans un environnement de conteneur, elle tente automatiquement de créer, de modifier et d'attribuer des permissions de lecture/écriture standard à vos fichiers.

### Comment l'application gère-t-elle le CHMOD ?
L'application tente de configurer programmatiquement les permissions d'accès au fichier `instructions.md` à la valeur standard **`0o644`** (écriture par le propriétaire, lecture par tous), garantissant ainsi un accès fluide.

### Que faire si les permissions ne sont pas correctement configurées ?
Si vous rencontrez un message d'avertissement indiquant que le fichier n'est pas accessible en écriture, vous devez exécuter l'une des commandes systèmes suivantes par le biais de la console de développement ou du terminal de votre éditeur :

1.  **Pour attribuer les droits standards de lecture et d'écriture :**
    ```bash
    chmod 644 instructions.md
    ```
2.  **Pour attribuer des privilèges complets (essais/environnement de bac à sable local uniquement) :**
    ```bash
    chmod 777 instructions.md
    ```
3.  **Vérifier le statut actuel du fichier :**
    Il est possible de lister les droits de fichier en effectuant un `ls` :
    ```bash
    ls -la instructions.md
    ```

---

## 🛠️ Informations pour les Développeurs (Stack Technique)

L'application s'appuie sur la pile technique moderne suivante :
- **Backend API (Express.js)** : Serveur Node.js hébergeant les routes de permission et d'écriture de fichiers (`/api/files-status` & `/api/write-file`).
- **Frontend (React 19 & Vite 6)** : Interface utilisateur fluide développée en TypeScript, gérant un Assistant dynamique par étapes (Wizard).
- **Animations (Motion React)** : Transitions d'onglets douces et dynamiques pour simuler l'affichage responsive du site en direct dans le simulateur de navigateur.
- **Styling (Tailwind CSS v4)** : Intégration de l'interface et du simulateur d'ombres.
