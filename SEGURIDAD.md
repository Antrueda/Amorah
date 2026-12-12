# Seguridad de la página Amorah

## Lo primero: qué se puede y qué no

Esta es una **página estática** (`index.html` + `styles.css` + imágenes/PDFs). No tiene:

- base de datos,
- login,
- formularios,
- JavaScript propio,
- backend ni API,
- cookies,
- recursos de terceros (fuentes, scripts o CDN externos).

Consecuencia: **un visitante no puede cambiar ni borrar el contenido**. Solo descarga una copia.
No hay un panel ni una URL donde “editar”. El contenido público, eso sí, **cualquiera puede verlo,
copiarlo o descargar los PDFs**; eso no se puede impedir en un sitio público.

El riesgo real está en **quién controla la cuenta de hosting/dominio/repositorio**. Si alguien
entra ahí, sí puede reemplazar o eliminar los archivos.

## Auditoría de la página actual

| Comprobación | Resultado |
|---|---|
| `<script>` / JS inline | Ninguno |
| Formularios / inputs | Ninguno |
| Manejadores `onclick`/`onerror`… | Ninguno |
| Recursos externos (`http(s)://`) en el HTML | Solo enlaces sociales (TikTok, Instagram, WhatsApp) |
| Cookies / almacenamiento | Ninguno |
| Secretos o claves en el código | Ninguno |
| Superficie de ataque | Mínima (solo archivos estáticos) |

## Cabeceras de seguridad añadidas (`_headers`)

Creado `amorah/_headers` para Cloudflare Pages / Netlify:

- `Content-Security-Policy`: solo recursos propios; sin scripts, sin objetos, sin formularios,
  sin iframes; `upgrade-insecure-requests`.
- `X-Frame-Options: DENY` + `frame-ancestors 'none'` (evita clickjacking).
- `X-Content-Type-Options: nosniff`.
- `Referrer-Policy: strict-origin-when-cross-origin`.
- `Permissions-Policy`: desactiva cámara, micrófono, ubicación, pagos, USB.
- `Strict-Transport-Security` (HSTS): fuerza HTTPS.
- `Cross-Origin-Opener-Policy: same-origin`.

> Si publicas en **GitHub Pages**, `_headers` no se aplica (no soporta cabeceras personalizadas).
> Cloudflare Pages / Netlify sí.

## Checklist para que nadie altere la información

### Cuentas (lo más importante)
- [ ] **2FA** en el registrador del dominio, en el hosting y en el correo.
- [ ] Contraseñas **únicas y largas** (gestor de contraseñas).
- [ ] **Domain lock** / transfer lock activado en el registrador.
- [ ] Correo del dominio con 2FA; no usar el correo del hosting para banca.
- [ ] Revisar **colaboradores/accesos** del hosting y del repositorio; quitar los que no hagan falta.
- [ ] No compartir capturas con tokens, API keys ni códigos de recuperación.

### Dominio y DNS
- [ ] **DNSSEC** activado (Cloudflare lo hace fácil).
- [ ] Registros DNS solo los necesarios (los de Pages).
- [ ] Alerta si cambian los nameservers o registros.
- [ ] Dominio a tu nombre y con correo de contacto actualizado.

### Publicación
- [ ] Repositorio **privado** (si usas Git) o sin secretos.
- [ ] Despliegues solo desde tu cuenta; revisar quién puede publicar.
- [ ] **Backups**: copia local + ZIP + historial Git. Así, si algo se borra, se restaura.
- [ ] HTTPS activo (Pages lo da gratis) y HSTS.
- [ ] Publicar los PDFs con enlaces **no listados** o en almacenamiento aparte (R2/Drive) si no
      quieres que se indexen; recuerda que igual se pueden descargar.

Los PDFs que se sirven desde `public/servicios/` son copias web recomprimidas; los originales
pesados permanecen fuera del proyecto, en `C:\Users\Jorge\Pictures\Amorah\`.

### Si más adelante agregas formulario/contacto
- [ ] Usar un servicio (Formspree, Netlify Forms) con **captcha/anti-spam**.
- [ ] Validar y limitar envíos; no confiar en el navegador.
- [ ] Nunca poner credenciales en el HTML.

## Cómo verificar tras publicar

1. `curl -I https://tudominio.com` → revisar `content-security-policy`, `strict-transport-security`, etc.
2. **securityheaders.com** y **developer.mozilla.org/observatory** → nota de cabeceras.
3. **Cloudflare** (si usas Pages) → WAF/DDoS gratis y modo “Under Attack” si hiciera falta.
4. Probar que los PDFs y enlaces sociales responden.

## Lo que NO se puede garantizar

- Que alguien **copie** el texto o descargue los PDFs: es contenido público.
- Que un atacante con acceso a tu **cuenta** no pueda publicar otra cosa: por eso 2FA y backups.
- Seguridad absoluta: esto reduce el riesgo, no lo elimina.
