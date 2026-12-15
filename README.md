<div align="center">
  <img src="app/public/images/logo.png" alt="Taha.ai Logo" width="95" height="95" />
  <h1>Taha.ai — Portfolio Spatial 3D & Assistant Carrière IA</h1>
  <p>
    <strong>Portfolio interactif d'ingénierie en Intelligence Artificielle, Data Science & Développement Full-Stack</strong>
  </p>

  <p>
    <a href="[https://portfolio-website-taha-edd2.vercel.app](https://portfolio-website-taha-edd2.vercel.app)" target="_blank">🌐 <strong>Démo en Ligne (Vercel)</strong></a> •
    <a href="[https://github.com/tahaidrissi20062006/portfolio-website](https://github.com/tahaidrissi20062006/portfolio-website)" target="_blank">🐙 <strong>Dépôt GitHub</strong></a> •
    <a href="[https://portfolio-website-taha-edd2.vercel.app/images/cv-professionnel.pdf](https://portfolio-website-taha-edd2.vercel.app/images/cv-professionnel.pdf)" target="_blank">📄 <strong>CV Professionnel (PDF)</strong></a>
  </p>

  <p>
    <img src="[https://img.shields.io/badge/React-18-20232A?style=for-the-badge&logo=react&logoColor=61DAFB](https://img.shields.io/badge/React-18-20232A?style=for-the-badge&logo=react&logoColor=61DAFB)" alt="React" />
    <img src="[https://img.shields.io/badge/TypeScript-5.0-007ACC?style=for-the-badge&logo=typescript&logoColor=white](https://img.shields.io/badge/TypeScript-5.0-007ACC?style=for-the-badge&logo=typescript&logoColor=white)" alt="TypeScript" />
    <img src="[https://img.shields.io/badge/Three.js-WebGL_Shaders-000000?style=for-the-badge&logo=threedotjs&logoColor=white](https://img.shields.io/badge/Three.js-WebGL_Shaders-000000?style=for-the-badge&logo=threedotjs&logoColor=white)" alt="Three.js" />
    <img src="[https://img.shields.io/badge/Tailwind_CSS-3.4-38B2AC?style=for-the-badge&logo=tailwind-css&logoColor=white](https://img.shields.io/badge/Tailwind_CSS-3.4-38B2AC?style=for-the-badge&logo=tailwind-css&logoColor=white)" alt="Tailwind CSS" />
    <img src="[https://img.shields.io/badge/Google_Gemini-AI_Career_Twin-8E75B2?style=for-the-badge&logo=googlegemini&logoColor=white](https://img.shields.io/badge/Google_Gemini-AI_Career_Twin-8E75B2?style=for-the-badge&logo=googlegemini&logoColor=white)" alt="Gemini API" />
    <img src="[https://img.shields.io/badge/Vercel-Serverless-000000?style=for-the-badge&logo=vercel&logoColor=white](https://img.shields.io/badge/Vercel-Serverless-000000?style=for-the-badge&logo=vercel&logoColor=white)" alt="Vercel" />
  </p>
</div>

---

## 🎯 Vision & Présentation

**Taha.ai** est un portfolio d'ingénierie nouvelle génération conçu pour présenter mes réalisations en **Intelligence Artificielle**, **Data Science** et **Architecture Full-Stack** de manière interactive. Au-delà d'une vitrine statique, la plateforme intègre un **jumeau numérique conversationnel (`Taha AI • Assistant Carrière`)** permettant aux recruteurs et ingénieurs d'interroger directement mon parcours, l'architecture technique de mes projets et ma disponibilité.

---

## ✨ Fonctionnalités Clés

### 🤖 1. Taha AI — Assistant Carrière Multilingue (`CareerTwinChat`)
* **Détection Linguistique Automatique :** Comprend et répond naturellement en **Français**, **Anglais**, **Arabe standard** et **Darija marocaine** tout en préservant les noms propres des projets et la terminologie technique (`FolioMind`, `HYDRO-MAROC`, `FraudShield SOC`, `RAG Hybride`, `SMOTE`, `SHAP`).
* **Grounding Strict Anti-Hallucination :** Réponses ancrées exclusivement sur mon parcours académique (ISMAGI Rabat), mon expérience ministérielle et mes projets vérifiés.
* **Actions Contextuelles Intelligentes :** Génération dynamique de raccourcis vers le téléchargement du CV (`PDF`), l'exploration des projets ou le formulaire de contact selon l'intention du visiteur.
* **Architecture Hybride Résiliente :** Route API Serverless (`/api/chat`) avec bascule automatique entre modèles Gemini (`gemini-3.5-flash-lite` / `gemini-3.8-flash`) et moteur local de secours (*Local Fallback*) garantissant zéro interruption de service.

### 🌌 2. Expérience Visuelle 3D & Optimisation GPU (`FabricCanvas`)
* **Shaders GLSL Personnalisés :** Simulation de tissu nébuleux réagissant en temps réel aux mouvements du curseur et à la vitesse de défilement (*Scroll Velocity*).
* **Gestion Intelligente des Performances :** Suspension automatique de la boucle de rendu WebGL (`frameloop="demand"`) dès que l'utilisateur quitte la section *Hero*, assurant une navigation fluide à **60+ FPS** sur ordinateur et mobile.

### 📂 3. Vitrine Technique & Parcours Structuré
* **Projets d'Ingénierie Documentés :** Présentation détaillée de plus de 8 réalisations phares (**FolioMind**, **HYDRO-MAROC**, **FraudShield SOC**, **L'Époque**, etc.) avec liens vers les démonstrations déployées, dépôts GitHub et rapports techniques PDF.
* **Parcours Académique & Professionnel :** Chronologie interactive retraçant les classes préparatoires intégrées, le cycle d'ingénieur IA à l'ISMAGI Rabat et le stage technique réalisé au sein de la Division des Systèmes d'Information du Ministère de l'Habitat et de l'Urbanisme.

---

## 🏗️ Architecture Technique

| Couche | Technologie | Rôle dans l'architecture |
| :--- | :--- | :--- |
| **Interface & UI** | `React 18`, `TypeScript`, `Tailwind CSS`, `Framer Motion` | Composants modulaires, animations fluides et design *Glassmorphism* sombre. |
| **Rendu Spatial 3D** | `Three.js`, `@react-three/fiber`, `GLSL Shaders` | Arrière-plan interactif 3D avec contrôle du cycle de vie GPU. |
| **Backend Serverless** | `Vercel Functions` (`/api/chat.js`) | Sécurisation de la clé `GEMINI_API_KEY` côté serveur et validation des requêtes. |
| **Moteur IA** | `Google Gemini API` + `Hybrid Local Fallback` | Génération de réponses contextuelles multilingues avec continuité de service garantie. |

---

## 📁 Structure du Projet

```text
portfolio-website/
├── README.md                        # Documentation principale du dépôt
└── app/                             # Application principale (Root Directory sur Vercel)
    ├── api/
    │   └── chat.js                  # Endpoint Serverless sécurisé (Gemini API + Grounding)
    ├── public/
    │   └── images/                  # Logo TI, avatar 3D, captures des projets et CV PDF
    ├── src/
    │   ├── components/
    │   │   ├── CareerTwinChat.tsx   # Widget assistant carrière IA multilingue
    │   │   └── FabricCanvas.tsx     # Scène 3D WebGL & Shaders optimisés
    │   ├── sections/
    │   │   ├── Navigation.tsx       # Barre de navigation & identité visuelle Taha.ai
    │   │   ├── Hero.tsx             # Section d'accueil principale
    │   │   ├── About.tsx            # Profil & chiffres clés
    │   │   ├── Parcours.tsx         # Formation & expérience professionnelle
    │   │   ├── Skills.tsx           # Stack technique & compétences
    │   │   ├── Projects.tsx         # Galerie interactive des projets
    │   │   └── Contact.tsx          # Coordonnées & formulaire de contact
    │   └── App.tsx                  # Assemblage principal de l'application
    └── vercel.json                  # Règles de routage SPA et API Serverless
```

---

## 🚀 Installation & Exécution Locale

### 1. Cloner le dépôt et installer les dépendances
```bash
git clone https://github.com/tahaidrissi20062006/portfolio-website.git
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