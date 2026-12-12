# Amorah Guardiana de Luz — Estructura del sitio (tarjeta / linktree)

Página única, estilo **linktree / tarjeta de presentación**, para un servicio de **lecturas de tarot**.
Referencia de estructura: https://academiacalipsotarot.netlify.app (Academia Calipso Tarot).

> Aviso honesto: este modelo no puede **ver imágenes**. Los assets se incorporan por archivo, pero
> no se ha verificado visualmente su contenido, colores ni composición. Confirmar antes de publicar.
> Los PDFs de servicios son **imágenes escaneadas sin texto**; el texto de abajo se extrajo por **OCR**
> y tiene ruido. **No se inventan precios**: verificar cada dato contra el PDF original.

## Marca

- **Nombre:** Amorah · Amorah Guardiana de Luz
- **Servicio:** lecturas de tarot / sanación / sesiones
- **Tono (propuesta):** sereno, místico, cálido, luz (validar con imágenes del Card)
- **Logo:** `public/amorah-logo.png` (origen `Yari-logo.png`)
- **Fondo del Card:** `public/fondo-card.png` (origen `Fondo de Card.png`)
- **Ejemplo de composición:** `public/ejemplo-card.jpeg` (origen `Ejemplo de Card con logo.jpeg`)
- **Instagram visto en PDF:** `@Amorah.guardianadeluz`

## Secciones (orden, siguiendo la referencia)

1. **Hero / Card principal**
   - Fondo `fondo-card.png`, logo `amorah-logo.png`
   - Nombre + frase corta (1 línea) + intro breve a los servicios
   - CTA principal (decidir: contactar por redes / solicitar lectura personalizada)
   - Accesos rápidos a redes sociales (iconos, enlaces en blanco)
2. **Servicios**
   - Versión **resumida** de todos los servicios con **descripción adecuada**
   - **Acceso al PDF detallado** por servicio (`pdfDetailedUrl`)
   - Intro: "elige la lectura que más se parezca a lo que necesitas, o escríbeme y te oriento"
3. **Modalidades** (de las lecturas): Lectura Programada / Lectura Express
4. **Cómo funciona** (3 pasos de la referencia):
   1. Me escribes (redes) contando qué necesitas
   2. Te envío portafolio/valores, se acuerda pago y turno (orden de llegada)
   3. Recibes tu lectura / PDF
5. **Redes sociales / contacto**
   - Promoción de redes; contacto para **servicio más personalizado**
   - **TikTok, Instagram, WhatsApp** — iconos con `href` en **blanco** (`href=""` o `#`) por ahora
6. **Footer**
   - Nombre + enlaces + aviso: "el tarot es guía de reflexión y no reemplaza asesoría médica, legal ni financiera"
   - (NO hay devoluciones / no se realizan amarres, dominios, retornos ni trabajos que afecten el libre albedrío — según PDF; confirmar si va en página)

## Modelo de datos

```ts
type Category = 'lectura' | 'terapia' | 'ritual' | 'otro';

interface Service {
  id: string;
  name: string;             // nombre del servicio (confirmar OCR)
  category: Category;
  shortDescription: string; // versión resumida en la página (descripción adecuada)
  duration?: string;        // ej. "1 hora" — verificar con PDF
  price?: string;           // NO inventar; "ver PDF" si no está confirmado
  modality?: string;        // Google Meet / presencial / velación...
  pdfDetailedUrl: string;   // PDF detallado del servicio (placeholder por ahora)
  pdfSummaryUrl?: string;   // versión resumida en PDF (si existe)
  notes?: string;           // p.ej. "abono 50%", "no hay devoluciones", recomendaciones
}

type SocialPlatform = 'tiktok' | 'instagram' | 'whatsapp';

interface SocialLink {
  platform: SocialPlatform;
  url: string;              // EN BLANCO por ahora ("")
  label?: string;
}

interface Site {
  brandName: string;        // "Amorah Guardiana de Luz"
  shortName: string;        // "Amorah"
  logoUrl: string;          // "/amorah-logo.png"
  cardBackgroundUrl: string;// "/fondo-card.png"
  tagline: string;
  intro: string;
  services: Service[];
  socials: SocialLink[];    // tiktok + instagram + whatsapp, url: ""
  primaryCta: { label: string; url: string };
  footerNote: string;
}
```

## Servicios extraídos de los PDFs (OCR — verificar; precios NO confirmados)

### PDF A: `Lecturas 2026.pdf`  (Amorah · lecturas)
- **Lectura General** — vista general (espiritualidad, dinero, trabajo, emocional, hogar, salud, energía; pasado/presente/futuro) + preguntas restantes. ~1h. *ver PDF precio.*
- **Lectura Angelical** — tarot de ángeles / oráculos; reconocer bloqueos o daños emocionales; sanación desde perspectiva celestial. ~1h.
- **Lectura Objetiva** — respuesta a preguntas específicas; 4–5 preguntas extensas. 30 min.
- **Lectura de Vínculo** ("7/4-10/4" en OCR; confirmar) — energía de dos partes, emocional, proyección, interacción, energía a trabajar. ~40 min.
- **Lectura de ritual/oráculos** (nombre por confirmar en OCR; pág. 8) — personas que trabajan sus dones espirituales; revisar energía; oráculos específicos. 15 min–4h.
- **Lectura femenina / útero** (nombre por confirmar; pág. 9) — mujeres con relación con el útero; somatización; concepción; estado del útero. 15 min.
- **Tirada de Vínculo** (Tirada breve, expres) — energía que predomina en el vínculo actual; cómo la construye cada parte. Respuesta por video el mismo día. *express.*
- **Lectura por Preguntas** (expres) — preguntas específicas extensas; aclaración/réplica; respuesta por video (no en tiempo real); mismo día. *express.*
- **Modalidades:** Lectura Programada (agenda ≥12h; 50% abono; cancelar total; Google Meet; elegir baraja) / Lectura Express (mismo día; comprobante; pago total; respuesta por video).
- **Barajas (agendadas):** Tarot de la Bruja Adolescente, Rider Waite AWS (tradicional), Tarot de Thoth, Tarot el Dios de los Tres, Tarot Anime.
- **Otros servicios (mencionados):** Sanación de útero, Autoendulzamiento, Angeloterapia, Cortes de lazos, Cirugía cuántica, Armonización de chakras, Canalizaciones, "próximamente más servicios".
- **Enfoque:** sanación y autodescubrimiento; **no** amarres, dominios, retornos ni trabajos que afecten el libre albedrío.

### PDF B: `terapias y sesiones actualizado.pdf`  (terapias / sesiones; verificar marca)
- **Sesiones personalizadas / trabajadora de la luz** (gama de sesiones).
- **Registros Akáshicos** — biblioteca universal del alma; vidas pasadas/presentes/potenciales; propósito, bloqueos, sanación. ~1h30; Google Meet; 50% abono.
- **Guía directa de seres de alta vibración** (nombre por confirmar; pág. 3) — guías espirituales, maestros ascendidos, seres estelares / fallecidos; claridad, orientación, activaciones; ~30 min; Google Meet.
- **Sanación Cuántica** — campo energético multidimensional; libera bloqueos; reconfigura patrones; activa autosanación cuerpo/mente/espíritu. ~1h30; Google Meet; 50% abono.
- **Sanación del amor incondicional de ángeles** (nombre por confirmar; pág. 6) — armonización emocional, protección, guía celestial. ~1h; Google Meet; 50% abono.
- **Canalización** (nombre por confirmar; pág. 7) — péndulo + cristales; armonizar/reordenar centros energéticos; ~1h30; Google Meet; 50% abono.
- **Sanación de útero y femenino** — reconecta esencia femenina; limpieza y activación; libera memorias ancestrales, patrones limitantes, heridas; poder creador. ~1h30; Google Meet; 50% abono.
- **Cortes de lazos** — corte consciente de lazos emocionales/energéticos (ex parejas); casos específicos; por velación; puede extenderse varios días; evidencias + registro diario en video y tarot.
- **Autoendulzamiento** — velación/ritual de devoción personal; abrir corazón; reactivar ternura; recuperar dulzura; recordatorio vibracional de merecimiento. Evidencias + registro diario.
- **Angeloterapia**, **Cirugía cuántica**, **Armonización de chakras**, **Madre Cósmica**, **nacimiento cuántico**, **sanación enérgética**, **sanación del femenino** (mencionados; confirmar).
- **Condiciones (PDF B):** pago total una hora antes; tarifas experimentales; disponibilidad de agenda; algunos con recomendaciones especiales; mente/corazón abiertos; **no hay devoluciones**.
- **WhatsApp (PDF B, confirmar):** `+57 3197810196`.

## PDFs de servicios (acceso detallado)

- `C:\Users\Jorge\Pictures\Amorah\Lecturas 2026.pdf` — original de lecturas (14 pág, escaneado, 72 MB)
- `C:\Users\Jorge\Pictures\Amorah\terapias y sesiones actualizado.pdf` — original de terapias/sesiones (14 pág, escaneado, 375 MB)

Versiones web comprimidas publicadas en `public/servicios/`:

- `Lecturas-2026.pdf` — 14 páginas, aproximadamente 0.98 MB
- `terapias-y-sesiones.pdf` — 14 páginas, aproximadamente 1.54 MB

La compresión rasteriza/recomprime las páginas escaneadas para web. Los originales permanecen
en `C:\Users\Jorge\Pictures\Amorah\`; los enlaces de la página apuntan a las versiones optimizadas.

> Pendiente: **¿dónde se alojarán los PDFs?** (carpeta `public/servicios/`, URLs externas, etc.)
> No se copian al proyecto por su tamaño (450 MB total). `pdfDetailedUrl` queda como placeholder.

## Redes sociales (PENDIENTE)

- **TikTok** — icono, `url: ""`
- **Instagram** — icono, `url: ""`
- **WhatsApp** — icono, `url: ""`

(Enlaces en blanco por ahora; el PDF sugiere `@Amorah.guardianadeluz`, pero no se rellena sin confirmar.)

## Assets en `public/`

- `amorah-logo.png` ← `Yari-logo.png`
- `fondo-card.png` ← `Fondo de Card.png`
- `ejemplo-card.jpeg` ← `Ejemplo de Card con logo.jpeg`

## Preguntas abiertas

1. ¿Confirmas la lista de servicios y los **nombres** marcados "por confirmar" (OCR)?
2. ¿Mostrar **precios**? Si sí, confirmar valores (OCR no es fiable). Marca actual: "ver PDF".
3. ¿CTA principal? (contactar redes / solicitar lectura personalizada / ver servicios)
4. ¿Color ancla / tono definitivo? (no se puede verificar sin ver las imágenes)
5. ¿Dónde alojar los **PDFs**?
6. ¿Incluir "Cómo funciona", "Modalidades", testimonios, FAQ? (testimonios: no inventar; solo si das reales)
7. ¿Rellenar redes más adelante con URLs reales?
