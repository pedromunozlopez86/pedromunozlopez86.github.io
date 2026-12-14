# pedromunozlopez86.github.io

Portafolio ejecutivo y técnico de **Pedro Muñoz López** — Senior Technical Lead & Engineering Manager.

## Estructura del proyecto

- `index.html`: portafolio bilingüe (ES/EN) en layout bento: hero, impacto medible, casos de estudio, trayectoria, stack/formación y contacto.
- `styles.css`: tokens de tema claro/oscuro y efectos propios (spotlight en tarjetas, bordes animados, aurora, grain, marquee, timeline). Los componentes viven en `@layer components` para convivir con las utilidades de Tailwind.
- `main.js`: i18n ES/EN y toggle de tema (ambos persistidos en `localStorage`), menú móvil, copiar email, sección activa del nav y animaciones.
- `README.md`: este documento.

## Librerías (CDN, sin build)

| Librería | Uso |
| --- | --- |
| [Tailwind CSS v4](https://tailwindcss.com/docs/installation/play-cdn) (`@tailwindcss/browser`) | Layout y utilidades; tema en `<style type="text/tailwindcss">` |
| [GSAP](https://gsap.com/) + ScrollTrigger | Intro del hero, reveals al hacer scroll, contadores y línea de la trayectoria |
| [Lenis](https://lenis.darkroom.engineering/) | Smooth scroll |
| [SplitType](https://github.com/lukePeavey/SplitType) | Animación por letra del nombre |
| [Simple Icons](https://simpleicons.org/) | Logos de tecnologías (como `mask-image`, toman el color del texto) |
| Geist / Geist Mono (Google Fonts) | Tipografía |

Las animaciones se desactivan automáticamente con `prefers-reduced-motion: reduce`.

## Desarrollo local

```bash
python3 -m http.server 8000
# abrir http://localhost:8000
```

## Despliegue en GitHub Pages

1. Sube `index.html`, `styles.css`, `main.js` y `README.md` a la raíz de la rama `main` en `pedromunozlopez86/pedromunozlopez86.github.io`.
2. Verifica en **Settings > Pages** que la fuente esté configurada en **Deploy from a branch** (`main` / `/ (root)`).
3. El sitio quedará publicado en `https://pedromunozlopez86.github.io/`.
