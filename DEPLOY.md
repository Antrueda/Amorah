# Publicar la página de Amorah

El sitio es estático. Se publica la carpeta `dist/`, que se genera con:

```powershell
npm run build
```

`dist/` contiene solo lo necesario (index.html, styles.css, `_headers`, logo y fondo en WebP,
y los dos PDFs comprimidos). Los originales pesados de `public/` no se copian.

Preview local del resultado final:

```powershell
npm run preview
```

## Opción recomendada: Cloudflare Pages (gratis)

Aplica `_headers` (CSP, HSTS, anti-clickjacking), CDN global y despliegue automático en cada push.

1. Entra a <https://dash.cloudflare.com> → **Workers & Pages** → **Create** → **Pages** →
   **Connect to Git**.
2. Autoriza GitHub y elige el repositorio `Antrueda/Amorah`, rama `main`.
3. Configuración de build:
   - **Framework preset**: None
   - **Build command**: `npm run build`
   - **Build output directory**: `dist`
4. **Save and Deploy**. Queda en `https://amorah.pages.dev` (o el nombre que elijas).
5. Dominio propio: **Custom domains** → añadir el dominio y crear los registros DNS que indica.

## Opción: GitHub Pages

No aplica `_headers` (GitHub no permite cabeceras personalizadas), pero es gratis y ya está el repo.

1. Repositorio → **Settings** → **Pages**.
2. **Source**: Deploy from a branch → branch `main`, carpeta `/ (root)`.
3. Queda en `https://antrueda.github.io/Amorah/`.

Si se usa esta opción, la página debe publicarse desde la raíz del repo (no desde `dist/`),
así que los originales pesados también quedan accesibles. Para evitarlo, subir solo `dist/` a
una rama `gh-pages` (o usar GitHub Actions).

## Opción: Netlify (arrastrar y soltar)

1. `npm run build`
2. <https://app.netlify.com/drop> → arrastra la carpeta `dist/`.
3. Aplica `_headers` igual que Cloudflare.

## Verificación tras publicar

1. Abrir la URL y comprobar: logo, fondo, las 3 secciones, PDFs y redes sociales.
2. `curl -I https://TU-DOMINIO` → debe devolver `content-security-policy`,
   `strict-transport-security` y `x-frame-options` (si se usó Cloudflare o Netlify).
3. <https://securityheaders.com> → revisar la nota.
4. Probar en el móvil (es el uso principal, viene de Instagram/TikTok).

## Seguridad de la cuenta

Ver `SEGURIDAD.md`. Lo esencial: 2FA en GitHub, en el registrador y en el correo;
contraseñas únicas; backups locales (`git clone` + ZIP de `dist/`).
