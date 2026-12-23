# Enclume numérique — site vitrine

Site statique (HTML / CSS / JavaScript, sans dépendance ni étape de build) présentant les activités
d'Enclume numérique, ses réalisations **classées par thème**, son approche sur mesure
à partir du métier du client et ses garanties de protection et de cloisonnement des données.

## Réalisations présentées (par thème)

| Thème | Projets (dossier sous `Documents\projets`) | Ancres |
|---|---|---|
| 01 · Métiers réglementés | **TCI** (`tci`), **FRIDA** (`frida`) | `#theme-metiers`, `#tci`, `#frida` |
| 02 · Documents & identité numérique | **dz-eid** (`dz-eid`), **EasyTess** (`ocr`), **Rag-Appli** (`rag`, outil interne) | `#theme-documents`, `#dz-eid`, `#easytess`, `#rag-appli` |
| 03 · Formation & éducation par l'IA | **IA-Vous** (`ia-vous`), **PP — Prof Particulier** (`pp`) | `#theme-formation`, `#ia-vous`, `#pp` |

Pour ajouter un projet : insérer un bloc `<article class="product">` dans le `theme-group` concerné des **trois** pages
(`public/index.html`, `public/en/index.html`, `public/ar/index.html`), puis compléter l'index des thèmes, la liste
déroulante du formulaire (`optgroup`), le pied de page et le chiffre du bandeau d'accueil.

## Structure

```
vitrine/
├── public/                 # contenu du site (seul dossier servi par Nginx)
│   ├── index.html          # page unique (hero, activités, réalisations par thème, votre métier, protection & engagements, méthode, contact)
│   ├── ar/index.html       # version arabe (droite à gauche), même CSS / JS
│   ├── en/index.html       # version anglaise (LTR), même CSS / JS
│   ├── css/style.css       # thème « forge » responsive (LTR + RTL)
│   ├── js/main.js          # menu mobile, animations, étincelles, formulaire guidé (courriel, WhatsApp, copie)
│   └── assets/logo.svg     # logo + favicon
├── docker-compose.yml      # Nginx branché sur le Traefik existant
└── nginx.conf              # compression, cache, en-têtes de sécurité
```

## Démarrage rapide (Aperçu local)

```powershell
.\start.bat                  # Ouvre http://127.0.0.1:8080 (FR), /ar/ (AR) et /en/ (EN)
# ou :
.\start.ps1
```

| Option (`start.ps1` / `start.bat`) | Effet |
|---|---|
| *(aucune)* | Lance un serveur statique sur `public/` (`127.0.0.1:8080`) et ouvre le navigateur |
| `-Port <num>` (`--port <num>`) | Utilise un port personnalisé (ex. `.\start.ps1 -Port 8090`) |
| `-NoBrowser` (`--no-browser`) | Lance le serveur sans ouvrir le navigateur |
| `-Docker` (`--docker`) | Démarre le conteneur Nginx via `docker compose up -d` (natif ou WSL Ubuntu) |
| `-Stop` (`--stop`) | Arrête le conteneur Docker (`docker compose down`) |
| `-Help` (`--help`, `-h`) | Affiche l'aide |

> Commandes manuelles équivalentes :
> ```powershell
> npx serve public          # ou : python -m http.server 8080 -d public
> ```

## À personnaliser avant mise en ligne

- **Coordonnées** : renseignées (courriel `CONTACT_EMAIL` dans `public/js/main.js`, téléphone et WhatsApp dans `public/index.html`, section `#contact`).
- **Statuts des produits** (badges) au fil de leur avancement.
- **Mentions légales** (raison sociale, RC/NIF, hébergeur) à ajouter dans le pied de page.

## Déploiement

Adresse cible : **https://accueil.enclume-numerique.com/** (à côté de `tarif.` pour TCI, `frida.` pour la démo FRIDA et `ia-vous.` pour IA-Vous).

1. DNS : ajouter un enregistrement `A` (ou `CNAME`) `accueil` pointant vers le serveur.
2. Sur le VPS, première installation :
   ```bash
   git clone https://github.com/hamohand/vitrine.git ~/vitrine
   cd ~/vitrine && docker compose up -d
   ```
   Le Traefik existant détecte le site et obtient le certificat HTTPS.
3. Mises à jour : pousser les modifications sur GitHub, puis sur le VPS :
   ```bash
   cd ~/vitrine && git pull
   ```
   Pas de redémarrage nécessaire (fichiers montés en lecture seule dans Nginx).
   Seule une modification de `nginx.conf` ou `docker-compose.yml` demande `docker compose up -d --force-recreate`.
