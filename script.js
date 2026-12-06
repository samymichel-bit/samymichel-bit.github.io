/**
 * HackSam Digital Solutions - script.js
 * Interactions : Navbar scroll, Mobile drawer, Category filters,
 * Case-study Lightbox modal, Interactive Automation Pipeline explorer,
 * Theme switch, Email copy, Web3Forms Contact form.
 */
(function () {
  'use strict';

  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ═══════════════ 1. PROJECT CASE-STUDY DATA ═══════════════ */
  const PROJECTS = [
    {
      id: 'boza',
      title: 'BOZA - Emploi Flexible',
      kicker: 'Projet Phare · Plateforme Emploi & Missions · Cameroun',
      image: 'src/assets/images/project_boza_app_1796500004036.jpg',
      alt: 'Professionnel consultant des offres de missions sur une application mobile d\'emploi et un ordinateur portable',
      summary:
        "Plateforme complète connectant entreprises locales et talents disponibles pour des missions courtes et flexibles, avec gestion de bout en bout du recrutement jusqu'à la validation.",
      architecture:
        "Backend Python / Django structuré en modules métiers, base relationnelle PostgreSQL, file de tâches asynchrones Celery + Redis pour les alertes et notifications, frontend React + Tailwind CSS conteneurisé sous Docker.",
      highlights: [
        "Publication d'offres ciblées et filtrage instantané des candidatures",
        'Système de matching candidats / missions et notifications asynchrones',
        'Workflow de suivi et validation de mission côté recruteur et prestataire',
        'Environnement Docker reproductible prêt pour la montée en charge'
      ],
      stack: 'Python / Django · PostgreSQL · Redis & Celery · React · Tailwind CSS · Docker',
      links: [
        { label: 'Ouvrir la démo en ligne ↗', href: 'https://boza-project.vercel.app', primary: true, external: true }
      ]
    },
    {
      id: 'edudoc',
      title: 'EduDoc (EduBot)',
      kicker: 'EdTech & IA · Application Académique · Afrique Francophone',
      image: 'src/assets/images/project_edudoc_study_1796500005871.jpg',
      alt: 'Étudiante résolvant des exercices scientifiques à l\'aide d\'une tablette affichant des courbes mathématiques',
      summary:
        "Assistant académique conçu pour accompagner élèves et étudiants francophones dans la résolution d'épreuves scientifiques, même avec une connexion mobile instable.",
      architecture:
        "Interface TypeScript / React couplée à un serveur Express, orchestration Gemini AI pour la pédagogie guidée, rendu mathématique haute précision via KaTeX, génération locale de corrigés PDF et passerelle Mobile Money.",
      highlights: [
        'Rendu natif des formules mathématiques et physiques avec KaTeX',
        'Export propre des fiches et corrigés au format PDF via jsPDF',
        'Architecture pensée pour le mode hors-ligne et faible bande passante',
        'Intégration de paiement Mobile Money adaptée au marché local'
      ],
      stack: 'TypeScript · React · Tailwind CSS · Express · KaTeX & jsPDF · Gemini AI',
      links: [
        { label: 'Discuter de cette architecture', href: '#contact', primary: true, external: false }
      ]
    },
    {
      id: 'pro1x',
      title: 'PRO1X - Analyse Sportive',
      kicker: 'Full-Stack · SaaS par Abonnement',
      image: 'src/assets/images/project_pro1x_football_1796500005631.jpg',
      alt: 'Smartphone affichant un tableau d\'analyse de match de football avec heatmap et probabilités',
      summary:
        "Application web mobile-first d'analyses et pronostics sportifs fonctionnant sur un modèle d'abonnement, optimisée pour la consultation rapide sur smartphone.",
      architecture:
        "Frontend Next.js / TypeScript découplé d'une API Django REST Framework sécurisée par jetons JWT, gestion fine des droits d'abonnement et déploiement conteneurisé Docker.",
      highlights: [
        'Authentification sécurisée JWT avec rafraîchissement de session',
        "Contrôle d'accès par palier d'abonnement côté API Django REST",
        'Interface mobile-first fluide conçue pour la lisibilité des cotes',
        'Déploiement continu frontend Next.js + backend conteneurisé'
      ],
      stack: 'Next.js · TypeScript · Tailwind CSS · Django REST Framework · JWT · Docker',
      links: [
        { label: 'Ouvrir la démo en ligne ↗', href: 'https://pro1x-frontend-olive.vercel.app', primary: true, external: true }
      ]
    },
    {
      id: 'hacksamai',
      title: 'HackSamAI',
      kicker: 'Open Source · IA Conversationnelle Client-Side',
      image: 'src/assets/images/project_hacksamai_chat_1796500006404.jpg',
      alt: 'Ordinateur portable affichant une interface sombre de chat IA avec onde vocale orange',
      summary:
        "Client IA web modulaire 100 % côté navigateur, sans serveur intermédiaire, compatible Mistral AI, Ollama en local hors-ligne et endpoints OpenAI.",
      architecture:
        "Modules ES natifs exploitant IndexedDB pour l'historique et la mémoire, Web Crypto (PBKDF2 SHA-256 + AES-GCM) pour chiffrer les clés API et parseur Markdown anti-XSS.",
      highlights: [
        'Streaming SSE temps réel compatible Mistral AI et Ollama local',
        'Chiffrement Web Crypto PBKDF2 + AES-GCM des clés en local',
        'Agents système personnalisables et export/import JSON',
        'Tests unitaires Node.js et zéro étape de build'
      ],
      stack: 'HTML5 · CSS3 · JS ES Modules · IndexedDB · Web Crypto AES-GCM · Mistral & Ollama',
      links: [
        { label: 'Ouvrir en ligne ↗', href: 'https://samymichel-bit.github.io/hacksamAI/', primary: true, external: true },
        { label: 'Voir le dépôt GitHub ↗', href: 'https://github.com/samymichel-bit/hacksamAI', primary: false, external: true }
      ]
    },
    {
      id: 'afrikfeu',
      title: 'Afrik Feu et Services',
      kicker: 'Site Vitrine & Catalogue · Sécurité Incendie',
      image: null,
      summary:
        "Site vitrine professionnel présentant les équipements de protection incendie, prestations de maintenance réglementaire et prise de devis accélérée.",
      architecture:
        "Intégration statique haute performance HTML5/CSS3/JavaScript sans dépendance superflue, catalogue structuré par type d'extincteur et tunnel de conversion pré-rempli vers WhatsApp.",
      highlights: [
        'Catalogue clair des équipements (poudre, CO2, eau, mousse)',
        'Parcours de demande de devis en un clic sur WhatsApp',
        'Temps de chargement quasi instantané sur réseau mobile 3G/4G',
        'SEO technique propre et mise en ligne statique fiable'
      ],
      stack: 'HTML5 · CSS3 · JavaScript · Responsive Design · WhatsApp API',
      links: [
        { label: 'Visiter le site en ligne ↗', href: 'https://afrikfeu-github-io.vercel.app', primary: true, external: true }
      ]
    },
    {
      id: 'zangalewe',
      title: 'Zangalewe Bar-Lounge',
      kicker: 'Site Vitrine Restaurant · Démo Interactive',
      image: null,
      summary:
        "Maquette interactive conçue pour un restaurant-lounge à Yaoundé, alliant identité nocturne chaleureuse, carte digitale consultable sur mobile et réservation directe.",
      architecture:
        "Interface front-end légère en HTML/CSS/JS avec filtrage dynamique des plats et boissons, galerie responsive et génération automatique de message de réservation WhatsApp.",
      highlights: [
        'Menu digital filtrable par catégorie (plats, grillades, cocktails)',
        'Direction artistique sombre pensée pour la restauration lounge',
        'Réservation directe de table via lien WhatsApp pré-formaté',
        'Démo interactive navigable directement depuis ce portfolio'
      ],
      stack: 'HTML5 · CSS3 · JavaScript · Responsive · WhatsApp API',
      links: [
        { label: 'Ouvrir la démo interactive ↗', href: 'projects/zangalewe.html', primary: true, external: false }
      ]
    },
    {
      id: 'betmind',
      title: 'BetMind Pro (Démo UI)',
      kicker: 'Prototype Dashboard · Démo Interactive',
      image: null,
      summary:
        "Prototype d'interface d'analyse statistique sportive démontrant la hiérarchisation de données denses, le filtrage rapide et les retours utilisateur en temps réel.",
      architecture:
        "Tableau de bord client-side en JavaScript vanilla avec filtrage par championnat, composants de cartes analytiques, chiffres tabulaires et système de notifications toast.",
      highlights: [
        'Lisibilité rapide des indicateurs statistiques et probabilités',
        'Filtres instantanés sans rechargement de page',
        'Notifications toast non intrusives pour chaque action',
        'Démo interactive testable immédiatement'
      ],
      stack: 'HTML5 · CSS3 · JavaScript · Dashboard UI · Mode Démo',
      links: [
        { label: 'Ouvrir la démo interactive ↗', href: 'projects/betmind-pro-v6-online.html', primary: true, external: false }
      ]
    },
    {
      id: 'ecommerce',
      title: 'Boutique Express (FCFA)',
      kicker: 'E-commerce Léger · Checkout WhatsApp · Démo Interactive',
      image: null,
      summary:
        "Boutique mobile-first pensée pour les commerçants locaux souhaitant vendre immédiatement en ligne sans friction bancaire grâce au panier FCFA et à la commande WhatsApp.",
      architecture:
        "Catalogue filtrable en JavaScript pur, gestion d'état du panier avec calcul instantané en FCFA et génération d'un récapitulatif structuré envoyé en un clic sur WhatsApp.",
      highlights: [
        'Filtrage catalogue fluide et ajout au panier en un geste',
        'Calcul automatique des sous-totaux et totaux en FCFA',
        'Finalisation WhatsApp avec détail complet des articles et quantités',
        'Architecture ultra-légère adaptée aux smartphones d’entrée de gamme'
      ],
      stack: 'HTML5 · CSS3 · JavaScript · Mobile-first · Panier FCFA · WhatsApp Checkout',
      links: [
        { label: 'Ouvrir la démo interactive ↗', href: 'projects/ecommerce-demo.html', primary: true, external: false }
      ]
    },
    {
      id: 'attestacam',
      title: 'AttestaCam',
      kicker: 'Open Source · Cryptographie & EdTech · Cameroun',
      image: null,
      summary:
        "Système de scellement cryptographique Ed25519/CBOR et de vérification hors-ligne des diplômes et attestations académiques par QR code.",
      architecture:
        "Backend FastAPI + SQLite avec signature Ed25519, validation 4-yeux avant scellement, génération d'attestations PDF et interface PWA de contrôle hors-ligne.",
      highlights: [
        'Signatures Ed25519 et encodage compact CBOR lisibles hors-ligne',
        'Double validation administrative avant émission',
        'Génération PDF avec QR code de vérification intégré',
        'Tests automatisés pytest et pipeline CI GitHub Actions'
      ],
      stack: 'Python · FastAPI · Ed25519 · CBOR · SQLite · PWA · Docker',
      links: [
        { label: 'Voir le dépôt GitHub ↗', href: 'https://github.com/samymichel-bit/attestacam', primary: true, external: true }
      ]
    },
    {
      id: 'colisroute',
      title: 'ColisRoute',
      kicker: 'Open Source · Logistique Interurbaine · OHADA AUCTMR',
      image: null,
      summary:
        "Logiciel B2B hors-ligne de guichet colis conçu pour les agences de voyage interurbaines au Cameroun, aligné sur l'Acte Uniforme OHADA.",
      architecture:
        "API FastAPI + SQLite offline-first avec bordereau thermique 80 mm PDF, QR Ed25519, retrait sécurisé par OTP et suivi direction anti-coulage.",
      highlights: [
        'Fonctionnement continu au guichet même sans connexion stable',
        'Retrait sécurisé par code OTP et justificatif QR signé',
        'Tableau de suivi direction pour limiter les fuites de recettes',
        'Conteneurisation Docker et suite pytest vérifiée en CI'
      ],
      stack: 'Python · FastAPI · SQLite · QR Ed25519 · Offline-First · Docker',
      links: [
        { label: 'Voir le dépôt GitHub ↗', href: 'https://github.com/samymichel-bit/colisroute', primary: true, external: true }
      ]
    },
    {
      id: 'apprendredart',
      title: 'ApprendreDart (DartLab)',
      kicker: 'Open Source · Éducation Francophone · Dart 3',
      image: null,
      summary:
        "Ressource complète pour apprendre Dart 3 en français : manuel structuré de 28 chapitres (Markdown et PDF) et plateforme web interactive.",
      architecture:
        "Interface React + TypeScript + Vite avec éditeur Monaco, lecture dynamique du cours Markdown et chaîne d'édition Pandoc/LaTeX.",
      highlights: [
        '28 chapitres progressifs de zéro à async/await et tests',
        'Plateforme interactive React + TypeScript testée en CI',
        'Exports PDF et DOCX générés depuis une source unique',
        'Progression locale sauvegardée sans compte requis'
      ],
      stack: 'React · TypeScript · Vite · Tailwind CSS · Dart 3 · Pandoc',
      links: [
        { label: 'Ouvrir en ligne ↗', href: 'https://samymichel-bit.github.io/ApprendreDart/', primary: true, external: true },
        { label: 'Voir le dépôt GitHub ↗', href: 'https://github.com/samymichel-bit/ApprendreDart', primary: false, external: true }
      ]
    },
    {
      id: 'projethash',
      title: 'Table de hachage C11',
      kicker: 'Open Source · Systèmes & Algorithmique C11',
      image: null,
      summary:
        "Table de hachage avec chaînage séparé en C11 pour la gestion de matricules étudiants, équipée d'un benchmark comparatif de 4 fonctions de hachage.",
      architecture:
        "Code C11 strict (-Wall -Wextra -Werror -pedantic) comparant sum_bytes, djb2, fnv1a et sdbm sur jeu réel et 5 000 matricules synthétiques, testé sous ASan/UBSan.",
      highlights: [
        'Comparaison empirique des collisions, chi2 et temps de recherche',
        'Lecture robuste sans scanf via fgets, strtol et strtof',
        'Suite de tests C11 validée sous AddressSanitizer et UBSan',
        'Pipeline GitHub Actions exécutant tests et benchmarks'
      ],
      stack: 'C11 · GCC · AddressSanitizer · Benchmark · Makefile · GitHub Actions',
      links: [
        { label: 'Voir le dépôt GitHub ↗', href: 'https://github.com/samymichel-bit/projet_hash', primary: true, external: true }
      ]
    },
    {
      id: 'puissance4',
      title: 'Puissance 4 (C++11 vers Flutter)',
      kicker: 'Open Source · POO C++11 & Mobile Flutter',
      image: null,
      summary:
        "Jeu Puissance 4 demarre en C++11 (POO) puis porte en application multiplateforme Flutter / Dart avec separation stricte du moteur et des entrees/sorties.",
      architecture:
        "Moteur pur C++11 et Dart (plateau 6x7, detection 4 directions, Undo), IA a 3 niveaux (aleatoire, tactique, heuristique ponderee) et multijoueur reseau local sur sockets TCP.",
      highlights: [
        '12 invariants fondamentaux verifies en C++ et en tests unitaires Dart',
        'IA a 3 niveaux de difficulte + mode demonstration IA vs IA',
        'Multijoueur sur reseau local Wi-Fi / Hotspot via TCP (LocalMultiplayerService)',
        'Historique des decisions d architecture documente dans docs/decisions/'
      ],
      stack: 'C++11 · Dart · Flutter · Sockets TCP · Tests d invariants',
      links: [
        { label: 'Jouer en ligne ↗', href: 'https://samymichel-bit.github.io/puissance4/', primary: true, external: true },
        { label: 'Voir le dépôt GitHub ↗', href: 'https://github.com/samymichel-bit/puissance4', primary: false, external: true }
      ]
    }
  ];

  /* ═══════════════ 2. AUTOMATION PIPELINES DATA ═══════════════ */
  const PIPELINES = {
    lead: {
      steps: [
        {
          num: '01',
          title: 'Capture du lead web',
          tool: 'Webhook FastAPI',
          desc: 'Réception sécurisée du formulaire client avec validation Pydantic et protection anti-spam.'
        },
        {
          num: '02',
          title: 'Enregistrement & qualification',
          tool: 'PostgreSQL + n8n',
          desc: 'Stockage structuré du prospect, scoring selon le service choisi et déduplication automatique.'
        },
        {
          num: '03',
          title: 'Notification instantanée',
          tool: 'WhatsApp Business API',
          desc: 'Envoi immédiat d’un accusé personnalisé au client et d’une fiche synthétique à l’équipe.'
        }
      ],
      payload: `{
  <span class="p-key">"event"</span>: <span class="p-str">"lead.created"</span>,
  <span class="p-key">"source"</span>: <span class="p-str">"portfolio_web"</span>,
  <span class="p-key">"storage"</span>: <span class="p-str">"postgresql://leads"</span>,
  <span class="p-key">"notify"</span>: [<span class="p-str">"whatsapp_client"</span>, <span class="p-str">"whatsapp_admin"</span>]
}`
    },
    commerce: {
      steps: [
        {
          num: '01',
          title: 'Validation de commande',
          tool: 'Checkout Mobile / WhatsApp',
          desc: 'Réception du panier FCFA, vérification du stock disponible et création de la référence.'
        },
        {
          num: '02',
          title: 'Traitement asynchrone',
          tool: 'Celery + Redis',
          desc: 'Génération du reçu PDF, mise à jour de l’inventaire et planification du suivi livraison.'
        },
        {
          num: '03',
          title: 'Confirmation & relance',
          tool: 'n8n + WhatsApp API',
          desc: 'Envoi automatique du statut de préparation et confirmation de réception au client.'
        }
      ],
      payload: `{
  <span class="p-key">"order_ref"</span>: <span class="p-str">"HS-2026-0418"</span>,
  <span class="p-key">"currency"</span>: <span class="p-str">"XAF"</span>,
  <span class="p-key">"queue"</span>: <span class="p-str">"celery.orders.confirm"</span>,
  <span class="p-key">"receipt_pdf"</span>: <span class="p-str">"generated"</span>
}`
    },
    support: {
      steps: [
        {
          num: '01',
          title: 'Message entrant WhatsApp',
          tool: 'WhatsApp Cloud Webhook',
          desc: 'Réception de la question client 24h/24 et récupération du contexte de conversation.'
        },
        {
          num: '02',
          title: 'Routage intelligent IA',
          tool: 'FastAPI + LLM',
          desc: 'Réponse contextualisée depuis la base de connaissances ou escalade vers un humain.'
        },
        {
          num: '03',
          title: 'Synchronisation CRM',
          tool: 'n8n + PostgreSQL',
          desc: 'Archivage du résumé d’échange et création de ticket prioritaire si une action manuelle est requise.'
        }
      ],
      payload: `{
  <span class="p-key">"channel"</span>: <span class="p-str">"whatsapp_business"</span>,
  <span class="p-key">"intent"</span>: <span class="p-str">"quote_request"</span>,
  <span class="p-key">"handoff"</span>: <span class="p-str">"crm_ticket_created"</span>,
  <span class="p-key">"reply_mode"</span>: <span class="p-str">"auto_grounded"</span>
}`
    }
  };

  /* ═══════════════ 3. NAVBAR SCROLL & ACTIVE LINKS ═══════════════ */
  const navbar = document.getElementById('navbar');
  const backToTopBtn = document.getElementById('backToTop');
  const sections = document.querySelectorAll('main section[id]');
  const navAnchors = document.querySelectorAll('.nav-links a[href^="#"]');

  function handleScroll() {
    const y = window.scrollY;
    if (navbar) navbar.classList.toggle('scrolled', y > 24);
    if (backToTopBtn) backToTopBtn.classList.toggle('visible', y > 520);

    let currentId = '';
    sections.forEach((sec) => {
      if (y >= sec.offsetTop - 160) {
        currentId = sec.id;
      }
    });

    navAnchors.forEach((anchor) => {
      const active = anchor.getAttribute('href') === `#${currentId}`;
      anchor.classList.toggle('active', active);
      if (active) {
        anchor.setAttribute('aria-current', 'true');
      } else {
        anchor.removeAttribute('aria-current');
      }
    });
  }

  window.addEventListener('scroll', handleScroll, { passive: true });
  handleScroll();

  if (backToTopBtn) {
    backToTopBtn.addEventListener('click', () => {
      window.scrollTo({ top: 0, behavior: prefersReducedMotion ? 'auto' : 'smooth' });
    });
  }

  /* ═══════════════ 4. MOBILE NAVIGATION DRAWER ═══════════════ */
  const navToggle = document.getElementById('navToggle');
  const mobileDrawer = document.getElementById('mobileDrawer');

  function closeMobile(restoreFocus) {
    if (!navToggle || !mobileDrawer) return;
    navToggle.classList.remove('open');
    mobileDrawer.classList.remove('open');
    navToggle.setAttribute('aria-expanded', 'false');
    mobileDrawer.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
    if (restoreFocus) navToggle.focus();
  }

  if (navToggle && mobileDrawer) {
    navToggle.addEventListener('click', () => {
      const isOpen = mobileDrawer.classList.toggle('open');
      navToggle.classList.toggle('open', isOpen);
      navToggle.setAttribute('aria-expanded', String(isOpen));
      mobileDrawer.setAttribute('aria-hidden', String(!isOpen));
      document.body.style.overflow = isOpen ? 'hidden' : '';
    });

    mobileDrawer.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', () => closeMobile(false));
    });
  }

  /* ═══════════════ 5. PROJECT CATEGORY FILTERS ═══════════════ */
  const filterButtons = document.querySelectorAll('.filter-btn');
  const projectCards = document.querySelectorAll('.project-card[data-category]');

  if (filterButtons.length && projectCards.length) {
    filterButtons.forEach((btn) => {
      btn.addEventListener('click', () => {
        const filter = btn.getAttribute('data-filter');
        filterButtons.forEach((b) => {
          const active = b === btn;
          b.classList.toggle('active', active);
          b.setAttribute('aria-pressed', String(active));
        });

        projectCards.forEach((card) => {
          const category = card.getAttribute('data-category');
          const show = filter === 'all' || category === filter;
          card.classList.toggle('is-hidden', !show);
        });
      });
    });
  }

  /* ═══════════════ 6. CASE-STUDY LIGHTBOX MODAL ═══════════════ */
  const modal = document.getElementById('projectModal');
  const modalClose = document.getElementById('modalClose');
  const modalKicker = document.getElementById('modalKicker');
  const modalVisual = document.getElementById('modalVisual');
  const modalTitle = document.getElementById('modalTitle');
  const modalSummary = document.getElementById('modalSummary');
  const modalArchitecture = document.getElementById('modalArchitecture');
  const modalHighlights = document.getElementById('modalHighlights');
  const modalStack = document.getElementById('modalStack');
  const modalLinks = document.getElementById('modalLinks');
  const modalPrev = document.getElementById('modalPrev');
  const modalNext = document.getElementById('modalNext');

  let activeProjectIndex = 0;
  let lastTriggerEl = null;

  function renderProjectModal(index) {
    const project = PROJECTS[index];
    if (!project) return;
    activeProjectIndex = index;

    if (modalKicker) modalKicker.textContent = project.kicker;
    if (modalTitle) modalTitle.textContent = project.title;
    if (modalSummary) modalSummary.textContent = project.summary;
    if (modalArchitecture) modalArchitecture.textContent = project.architecture;
    if (modalStack) modalStack.textContent = project.stack;

    if (modalVisual) {
      if (project.image) {
        modalVisual.style.display = 'block';
        modalVisual.innerHTML = `<img src="${project.image}" alt="${project.alt || project.title}" referrerpolicy="no-referrer">`;
      } else {
        const sourceCard = document.querySelector(`.project-card[data-project-id="${project.id}"] .project-svg-stage`);
        if (sourceCard) {
          modalVisual.style.display = 'block';
          modalVisual.innerHTML = sourceCard.outerHTML;
        } else {
          modalVisual.style.display = 'none';
          modalVisual.innerHTML = '';
        }
      }
    }

    if (modalHighlights) {
      modalHighlights.innerHTML = project.highlights.map((item) => `<li>${item}</li>`).join('');
    }

    if (modalLinks) {
      modalLinks.innerHTML = project.links
        .map((link) => {
          const cls = link.primary ? 'btn btn-primary btn-sm' : 'btn btn-secondary btn-sm';
          const attrs = link.external ? ' target="_blank" rel="noopener noreferrer"' : '';
          return `<a href="${link.href}" class="${cls}"${attrs}>${link.label}</a>`;
        })
        .join('');

      modalLinks.querySelectorAll('a[href^="#"]').forEach((anchor) => {
        anchor.addEventListener('click', () => closeProjectModal());
      });
    }
  }

  function openProjectModal(projectId, triggerEl) {
    const idx = PROJECTS.findIndex((p) => p.id === projectId);
    if (idx === -1 || !modal) return;
    lastTriggerEl = triggerEl || document.activeElement;
    renderProjectModal(idx);
    modal.classList.add('open');
    modal.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
    if (modalClose) modalClose.focus();
  }

  function closeProjectModal() {
    if (!modal || !modal.classList.contains('open')) return;
    modal.classList.remove('open');
    modal.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
    if (lastTriggerEl && typeof lastTriggerEl.focus === 'function') {
      lastTriggerEl.focus();
    }
  }

  document.querySelectorAll('[data-open-project]').forEach((trigger) => {
    trigger.addEventListener('click', () => {
      const id = trigger.getAttribute('data-open-project');
      openProjectModal(id, trigger);
    });
  });

  if (modalClose) modalClose.addEventListener('click', closeProjectModal);
  if (modal) {
    modal.addEventListener('click', (e) => {
      if (e.target === modal) closeProjectModal();
    });
  }
  if (modalPrev) {
    modalPrev.addEventListener('click', () => {
      const prevIdx = (activeProjectIndex - 1 + PROJECTS.length) % PROJECTS.length;
      renderProjectModal(prevIdx);
    });
  }
  if (modalNext) {
    modalNext.addEventListener('click', () => {
      const nextIdx = (activeProjectIndex + 1) % PROJECTS.length;
      renderProjectModal(nextIdx);
    });
  }

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      if (modal && modal.classList.contains('open')) {
        closeProjectModal();
      } else if (mobileDrawer && mobileDrawer.classList.contains('open')) {
        closeMobile(true);
      }
    }
    if (modal && modal.classList.contains('open')) {
      if (e.key === 'ArrowLeft') {
        renderProjectModal((activeProjectIndex - 1 + PROJECTS.length) % PROJECTS.length);
      } else if (e.key === 'ArrowRight') {
        renderProjectModal((activeProjectIndex + 1) % PROJECTS.length);
      }
    }
  });

  /* ═══════════════ 7. INTERACTIVE AUTOMATION PIPELINE ═══════════════ */
  const pipelineTabs = document.querySelectorAll('.pipeline-tab');
  const pipelineStepsEl = document.getElementById('pipelineSteps');
  const pipelinePayloadEl = document.getElementById('pipelinePayload');

  function renderPipeline(key) {
    const data = PIPELINES[key];
    if (!data || !pipelineStepsEl || !pipelinePayloadEl) return;

    pipelineStepsEl.innerHTML = data.steps
      .map(
        (step) => `
          <div class="pipeline-step">
            <div class="pipeline-step-num">${step.num}</div>
            <div>
              <div class="pipeline-step-head">
                <span class="pipeline-step-title">${step.title}</span>
                <span class="pipeline-step-tool">${step.tool}</span>
              </div>
              <p class="pipeline-step-desc">${step.desc}</p>
            </div>
          </div>
        `
      )
      .join('');

    pipelinePayloadEl.innerHTML = data.payload;
  }

  if (pipelineTabs.length) {
    pipelineTabs.forEach((tab) => {
      tab.addEventListener('click', () => {
        const key = tab.getAttribute('data-pipeline');
        pipelineTabs.forEach((t) => {
          const active = t === tab;
          t.classList.toggle('active', active);
          t.setAttribute('aria-selected', String(active));
        });
        renderPipeline(key);
      });
    });
    renderPipeline('lead');
  }

  /* ═══════════════ 8. COPY EMAIL BUTTON ═══════════════ */
  const copyEmailBtn = document.getElementById('copyEmailBtn');
  if (copyEmailBtn) {
    copyEmailBtn.addEventListener('click', async () => {
      const value = copyEmailBtn.getAttribute('data-copy');
      if (!value) return;
      try {
        await navigator.clipboard.writeText(value);
        copyEmailBtn.textContent = 'Copié';
        copyEmailBtn.classList.add('copied');
        setTimeout(() => {
          copyEmailBtn.textContent = 'Copier';
          copyEmailBtn.classList.remove('copied');
        }, 2000);
      } catch (err) {
        copyEmailBtn.textContent = value;
      }
    });
  }

  /* ═══════════════ 9. THEME TOGGLE (DARK / LIGHT) ═══════════════ */
  const themeToggles = document.querySelectorAll('[data-theme-toggle]');
  const themeLabels = document.querySelectorAll('[data-theme-label]');

  function syncThemeLabels() {
    const isLight = document.documentElement.getAttribute('data-theme') === 'light';
    const text = isLight ? 'Mode sombre' : 'Mode clair';
    themeLabels.forEach((label) => {
      label.textContent = text;
    });
  }

  syncThemeLabels();

  themeToggles.forEach((btn) => {
    btn.addEventListener('click', () => {
      const isLight = document.documentElement.getAttribute('data-theme') === 'light';
      if (isLight) {
        document.documentElement.removeAttribute('data-theme');
        try { localStorage.setItem('hacksam-theme', 'dark'); } catch (e) {}
      } else {
        document.documentElement.setAttribute('data-theme', 'light');
        try { localStorage.setItem('hacksam-theme', 'light'); } catch (e) {}
      }
      syncThemeLabels();
    });
  });

  /* ═══════════════ 10. CONTACT FORM (WEB3FORMS) ═══════════════ */
  const contactForm = document.getElementById('contactForm');
  const submitBtn = document.getElementById('submitBtn');
  const formWrap = document.getElementById('contact-form-wrap');
  const formSuccess = document.getElementById('form-success');
  const formAlert = document.getElementById('form-alert');

  function setFieldError(field, message) {
    if (!field) return;
    const group = field.closest('.form-group');
    if (!group) return;
    field.classList.add('input-error');
    field.setAttribute('aria-invalid', 'true');

    const errorId = `${field.id}-error`;
    let errorEl = document.getElementById(errorId);
    if (!errorEl) {
      errorEl = document.createElement('span');
      errorEl.id = errorId;
      errorEl.className = 'field-error';
      group.appendChild(errorEl);
    }
    errorEl.textContent = message;
    field.setAttribute('aria-describedby', errorId);
  }

  function clearFieldError(field) {
    if (!field) return;
    field.classList.remove('input-error');
    field.removeAttribute('aria-invalid');
    field.removeAttribute('aria-describedby');
    const group = field.closest('.form-group');
    if (group) {
      const errorEl = group.querySelector('.field-error');
      if (errorEl) errorEl.remove();
    }
  }

  function validateField(field, validator) {
    if (!field) return true;
    clearFieldError(field);
    const message = validator(field.value.trim());
    if (message) {
      setFieldError(field, message);
      return false;
    }
    return true;
  }

  if (contactForm && submitBtn && formWrap && formSuccess) {
    contactForm.addEventListener('submit', async (event) => {
      event.preventDefault();
      if (formAlert) formAlert.style.display = 'none';

      const fname = document.getElementById('fname');
      const lname = document.getElementById('lname');
      const email = document.getElementById('email');
      const service = document.getElementById('service');
      const message = document.getElementById('message');

      if (!fname || !email || !message) return;

      let isValid = true;
      isValid = validateField(fname, (v) => {
        if (!v) return 'Veuillez saisir votre prénom.';
        if (v.length < 2) return 'Le prénom doit contenir au moins 2 caractères.';
        return '';
      }) && isValid;

      if (lname) {
        isValid = validateField(lname, (v) => {
          if (v && v.length < 2) return 'Le nom doit contenir au moins 2 caractères.';
          return '';
        }) && isValid;
      }

      isValid = validateField(email, (v) => {
        if (!v) return 'Veuillez saisir votre adresse email.';
        if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v)) return 'Veuillez entrer une adresse email valide.';
        return '';
      }) && isValid;

      isValid = validateField(message, (v) => {
        if (!v) return 'Veuillez décrire votre projet.';
        if (v.length < 10) return 'Votre message doit contenir au moins 10 caractères.';
        return '';
      }) && isValid;

      [fname, lname, email, message].forEach((field) => {
        if (field) {
          field.addEventListener('input', () => clearFieldError(field), { once: true });
        }
      });

      if (!isValid) {
        const firstError = formWrap.querySelector('.input-error');
        if (firstError) {
          firstError.focus();
          firstError.scrollIntoView({ behavior: prefersReducedMotion ? 'auto' : 'smooth', block: 'center' });
        }
        return;
      }

      const defaultBtnHtml = submitBtn.innerHTML;
      submitBtn.disabled = true;
      submitBtn.innerHTML =
        '<span style="display:inline-block;width:15px;height:15px;border:2px solid rgba(255,255,255,0.35);border-top-color:#fff;border-radius:50%;animation:spin 0.6s linear infinite;" aria-hidden="true"></span> Envoi en cours...';

      const serviceVal = service ? service.value : '';
      const payload = {
        access_key: 'ef1d518a-732f-43cc-b7b3-8a5c2b207ad2',
        name: `${fname.value.trim()} ${lname ? lname.value.trim() : ''}`.trim(),
        email: email.value.trim(),
        service: serviceVal,
        message: message.value.trim(),
        subject: serviceVal ? `Nouveau projet HackSam : ${serviceVal}` : 'Nouveau message depuis le portfolio HackSam'
      };

      try {
        const response = await fetch('https://api.web3forms.com/submit', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(payload)
        });

        if (response.ok) {
          contactForm.style.display = 'none';
          formSuccess.style.display = 'block';
          contactForm.reset();
        } else {
          throw new Error('Server rejected submission');
        }
      } catch (err) {
        if (formAlert) formAlert.style.display = 'block';
      } finally {
        submitBtn.disabled = false;
        submitBtn.innerHTML = defaultBtnHtml;
      }
    });
  }
})();
