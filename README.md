<div align="center">
  <img src="app/public/images/logo.png" alt="Taha.ai Logo" width="95" height="95" />
  <h1>Taha.ai — Portfolio Spatial 3D & Assistant Carrière IA</h1>
  <p>
    <strong>Portfolio interactif d'ingénierie en Intelligence Artificielle, Data Science & Développement Full-Stack</strong>
  </p>

  <p>
    <a href="https://portfolio-website-taha-edd2.vercel.app" target="_blank">🌐 <strong>Démo en Ligne (Vercel)</strong></a> •
    <a href="https://github.com/tahaidrissi20062006/portfolio-website" target="_blank">🐙 <strong>Dépôt GitHub</strong></a> •
    <a href="https://portfolio-website-taha-edd2.vercel.app/images/cv-professionnel.pdf" target="_blank">📄 <strong>CV Professionnel (PDF)</strong></a>
  </p>

  <p>
    <img src="badges/react.svg" alt="React 18" />
    <img src="badges/typescript.svg" alt="TypeScript" />
    <img src="badges/javascript.svg" alt="JavaScript" />
    <img src="badges/threejs.svg" alt="Three.js" />
    <img src="badges/tailwindcss.svg" alt="Tailwind CSS" />
    <img src="badges/gemini.svg" alt="Gemini AI" />
    <img src="badges/vercel.svg" alt="Vercel" />
  </p>
</div>

---

## 🎯 Vision & Présentation

**Taha.ai** est un portfolio d'ingénierie nouvelle génération conçu pour présenter mes réalisations en **Intelligence Artificielle**, **Data Science** et **Architecture Full-Stack** de manière interactive. Au-delà d'une vitrine statique, la plateforme intègre un **jumeau numérique conversationnel (`Taha AI • Assistant Carrière`)** permettant aux recruteurs et ingénieurs d'interroger directement mon parcours, l'architecture technique de mes projets et ma disponibilité.

---

## ✨ Fonctionnalités Clés

### 🤖 1. Taha AI — Assistant Carrière Multilingue (`CareerTwinChat`)
* **Détection Linguistique Automatique (4 Langues) :**
  * 🇫🇷 **Français :** Réponses techniques détaillées orientées recrutement et ingénierie.
  * 🇬🇧 **English :** Présentation internationale des compétences, architectures et projets.
  * 🇸🇦 **العربية (Arabe Standard) :** Réponses fluides avec support natif de l'alignement `RTL`.
  * 🇲🇦 **الدارجة المغربية (Darija) :** Interaction naturelle préservant les termes techniques (`FolioMind`, `HYDRO-MAROC`, `FraudShield SOC`, `RAG Hybride`, `SMOTE`, `SHAP`).
* **Grounding Strict Anti-Hallucination :** Réponses ancrées exclusivement sur mon parcours académique (ISMAGI Rabat), mon expérience ministérielle et mes projets vérifiés.
* **Actions Contextuelles Intelligentes :** Génération dynamique de raccourcis vers le téléchargement du CV (`PDF`), l'exploration des projets ou le formulaire de contact.
* **Architecture Hybride Résiliente :** Route API Serverless (`/api/chat`) avec bascule automatique entre modèles Gemini (`gemini-3.5-flash-lite` / `gemini-3.8-flash`) et moteur local de secours (*Local Fallback*).

### 🌌 2. Expérience Visuelle 3D & Optimisation GPU (`FabricCanvas`)
* **Shaders GLSL Personnalisés :** Simulation de tissu nébuleux réagissant en temps réel aux mouvements du curseur et à la vitesse de défilement (*Scroll Velocity*).
* **Gestion Intelligente des Performances :** Suspension automatique de la boucle de rendu WebGL (`frameloop="demand"`) dès que l'utilisateur quitte la section *Hero*, assurant une navigation fluide à **60+ FPS**.

### 📂 3. Vitrine Technique & Parcours Structuré
* **Projets d'Ingénierie Documentés :** Présentation détaillée de plus de 8 réalisations phares (**FolioMind**, **HYDRO-MAROC**, **FraudShield SOC**, **L'Époque**, etc.) avec liens vers les démonstrations déployées, dépôts GitHub et rapports techniques PDF.
* **Parcours Académique & Professionnel :** Chronologie interactive retraçant les classes préparatoires intégrées, le cycle d'ingénieur IA à l'ISMAGI Rabat et le stage technique au Ministère de l'Habitat et de l'Urbanisme.

---

## 🏗️ Architecture & Stack Technique

| Couche | Langage / Technologie | Rôle dans l'architecture |
| :--- | :--- | :--- |
| **Frontend & UI** | ⚛️ `React 18` • 🔷 `TypeScript` • 🌊 `Tailwind CSS` | Composants modulaires, typage strict et design *Glassmorphism* sombre. |
| **Rendu Spatial 3D** | 🔺 `Three.js` • 🎮 `@react-three/fiber` • ✨ `GLSL` | Arrière-plan interactif 3D avec contrôle du cycle de vie GPU. |
| **Backend Serverless** | 🟨 `JavaScript (Node.js)` • ▲ `Vercel Functions` | Sécurisation de `GEMINI_API_KEY` côté serveur (`/api/chat.js`). |
| **Intelligence Artificielle** | ✦ `Google Gemini API` • 🧠 `Hybrid Fallback` | Génération de réponses multilingues avec détection automatique de langue. |

---

## 📁 Structure du Projet

```text
portfolio-website/
├── README.md                        # Documentation principale du dépôt
├── badges/                          # Badges SVG locaux avec logos officiels
│   ├── react.svg
│   ├── typescript.svg
│   ├── javascript.svg
│   ├── threejs.svg
│   ├── tailwindcss.svg
│   ├── gemini.svg
│   └── vercel.svg
└── app/                             # Application principale (Root Directory sur Vercel)
    ├── api/
    │   └── chat.js                  # Endpoint Serverless sécurisé (Gemini API)
    ├── public/
    │   └── images/                  # Logo TI, avatar 3D, captures des projets et CV PDF
    ├── src/
    │   ├── components/
    │   │   ├── CareerTwinChat.tsx   # Widget assistant carrière IA multilingue
    │   │   └── FabricCanvas.tsx     # Scène 3D WebGL & Shaders optimisés
    │   ├── sections/                # Sections Hero, About, Parcours, Skills, Projects, Contact
    │   └── App.tsx                  # Assemblage principal de l'application
    └── vercel.json                  # Règles de routage SPA et API Serverless
```

---

## 🚀 Installation & Exécution Locale

### 1. Cloner le dépôt et installer les dépendances
```bash
git clone [https://github.com/tahaidrissi20062006/portfolio-website.git](https://github.com/tahaidrissi20062006/portfolio-website.git)
cd portfolio-website/app
npm install
```

### 2. Configurer la variable d'environnement
Créez un fichier `.env` dans le dossier `app/` :
```env
GEMINI_API_KEY=votre_cle_api_google_ai_studio
```

### 3. Lancer le serveur de développement
```bash
npm run dev
```
> **Note de déploiement Vercel :** Lors de l'importation sur Vercel, définissez **`app`** comme *Root Directory* et ajoutez la variable `GEMINI_API_KEY` dans *Settings → Environment Variables*.

---

## 👨‍💻 Auteur & Contact

**Mohamed Taha Jamal Idrissi**  
*Élève Ingénieur en Intelligence Artificielle, Data Science & Développement Full-Stack — ISMAGI Rabat (CI2)*

* 🌐 **Portfolio :** [portfolio-website-taha-edd2.vercel.app](https://portfolio-website-taha-edd2.vercel.app)
* 🐙 **GitHub :** [@tahaidrissi20062006](https://github.com/tahaidrissi20062006)
* 📧 **Email :** [jamalidrissitaha07@gmail.com](mailto:jamalidrissitaha07@gmail.com)
* 📍 **Localisation :** Témara / Rabat, Maroc