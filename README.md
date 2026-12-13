# Prospection SC — site web

Site statique multipages trilingue (FR / EN / ES), prêt pour GitHub Pages avec domaine personnalisé prospectionsc.com.

## Structure
- `/` redirige vers `/fr/`
- `/fr/`, `/en/`, `/es/` : accueil, services, tarifs/pricing/precios, secteurs/sectors/sectores, processus/process/proceso, à propos/about/sobre-mi, contact/contacto
- `/assets/` : style.css, main.js, favicon, og-image, logo HazWeb
- `CNAME`, `sitemap.xml`, `robots.txt`, `404.html`

## Publication (à faire)
1. Créer un repo GitHub et pousser le contenu de ce dossier à la racine.
2. Settings → Pages → déployer depuis la branche principale, dossier racine.
3. Chez Namecheap, DNS : A @ → 185.199.108.153, 185.199.109.153, 185.199.110.153, 185.199.111.153 ; CNAME www → <utilisateur>.github.io. Ne pas toucher aux enregistrements courriel (MX / catchall).
4. Activer « Enforce HTTPS » dans GitHub Pages une fois le certificat émis.
