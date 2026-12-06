# Portfolio de Samy Michel (HackSam)

Portfolio personnel de **Samy Michel** (signature **HackSam**), etudiant en Licence 2 Informatique (ICT4D) a l'Universite de Yaounde I et developpeur Full-Stack Python, TypeScript, C11 et Flutter.

- **En ligne** : [hacksam-github-io.vercel.app](https://hacksam-github-io.vercel.app/)
- **Profil GitHub** : [@samymichel-bit](https://github.com/samymichel-bit)

## Apercu

Vitrine technique presentant les projets open-source et plateformes realisees :
- **Projets open-source phares** : AttestaCam, ColisRoute, HackSamAI, ApprendreDart (DartLab), Table de hachage C11 (`projet_hash`) et Puissance 4 (C++11 vers Flutter).
- **Plateformes deployees et demos** : BOZA, EduDoc, PRO1X, Afrik Feu et prototypes web interactifs (`projects/`).
- **Stack mise en avant** : Python (FastAPI, Django REST), C11 / C++11, Dart / Flutter, TypeScript / React / Next.js, SQLite Offline-First, PostgreSQL, Ed25519 / Web Crypto, Docker et GitHub Actions.

## Structure du depot

```
portfolio/
├── index.html                      # Page principale (SEO, JSON-LD, bento 13 projets avec SVG)
├── style.css                       # Design system responsive (themes sombre/clair)
├── script.js                       # Navigation, filtres projets, modales d'etude de cas et formulaire
├── 404.html                        # Page d'erreur personnalisee
├── sitemap.xml / robots.txt        # Referencement SEO
├── images/
│   └── hacksam-logo.svg            # Monogramme SVG
├── src/assets/images/              # Visuels des projets selectionnes
└── projects/                       # Demos web interactives
```

## Lancer en local

```bash
python3 -m http.server 8000
```

Ouvrir ensuite `http://localhost:8000`.
