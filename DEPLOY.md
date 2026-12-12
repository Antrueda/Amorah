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

## Opción principal: Netlify (despliegue desde Git)

La configuración ya está en `netlify.toml`, así que no hay que escribir comandos en el panel.

1. Entra a <https://app.netlify.com> → **Add new site** → **Import an existing project**.
2. Elige **GitHub** y autoriza el acceso; selecciona el repositorio `Antrueda/Amorah`.
3. Rama a desplegar: **`main`**. Netlify lee `netlify.toml` y toma:
   - **Build command**: `npm run build`
   - **Publish directory**: `dist`
4. **Deploy site**. Queda en `https://nombre-aleatorio.netlify.app` (se puede renombrar en
   **Site configuration → Change site name**).
5. Cada `git push` a `main` vuelve a desplegar automáticamente.

Aplica `_headers` (CSP, HSTS, anti-clickjacking) porque el build copia el archivo a `dist/`.

### Dominio propio con Netlify

Dos caminos, ambos en **Domain management** del sitio:

- **Comprar el dominio dentro de Netlify**: **Add a domain → Buy a new domain**. Netlify crea
  la zona DNS y el certificado automáticamente. El precio se ve solo en el checkout.
- **Usar un dominio comprado aparte**: **Add a domain →** escribes el dominio y Netlify indica
  los nameservers o registros a configurar en el registrador.

Con dominio propio, el certificado SSL y las cabeceras se mantienen.

## Alternativa: Cloudflare

**Cloudflare Pages** (gratis, aplica `_headers`, despliegue por Git):

1. <https://dash.cloudflare.com> → **Workers & Pages** → **Create** → **Pages** →
   **Connect to Git**.
2. Repositorio `Antrueda/Amorah`, rama `main`.
3. Framework preset **None**, build `npm run build`, salida `dist`.
4. Dominio propio: **Custom domains**.

**Worker ya desplegado** (`amorah.antrueda14.workers.dev`): sirve los assets desde la raíz del
repo según `wrangler.jsonc` y `.assetsignore`. Si se adopta Netlify como principal, este Worker
queda como respaldo; no borrar hasta confirmar que Netlify funciona.

## Opción: GitHub Pages

No aplica `_headers` (GitHub no permite cabeceras personalizadas), pero es gratis y ya está el repo.

1. Repositorio → **Settings** → **Pages**.
2. **Source**: Deploy from a branch → branch `main`, carpeta `/ (root)`.
3. Queda en `https://antrueda.github.io/Amorah/`.

Si se usa esta opción, la página se publica desde la raíz del repo (no desde `dist/`), así que
los originales pesados también quedan accesibles. Para evitarlo, subir solo `dist/` a una rama
`gh-pages` (o usar GitHub Actions).

## Verificación tras publicar

1. Abrir la URL y comprobar: logo, fondo, las 3 secciones, PDFs y redes sociales.
2. `curl -I https://TU-DOMINIO` → debe devolver `content-security-policy`,
   `strict-transport-security` y `x-frame-options` (si se usó Netlify o Cloudflare).
3. Comprobar que lo interno no es público: `/package.json`, `/DEPLOY.md` y `/scripts/build.mjs`
   deben dar **404**.
4. <https://securityheaders.com> → revisar la nota.
5. Probar en el móvil (es el uso principal, viene de Instagram/TikTok).

## Seguridad de la cuenta

Ver `SEGURIDAD.md`. Lo esencial: 2FA en GitHub, en Netlify, en el registrador y en el correo;
contraseñas únicas; backups locales (`git clone` + ZIP de `dist/`).
