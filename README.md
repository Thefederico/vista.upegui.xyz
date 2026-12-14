# Vista — sitio web

[![Licencia: MIT](https://img.shields.io/github/license/Thefederico/vista.upegui.xyz)](LICENSE)

Sitio estático bilingüe, construido con Astro, que presenta Vista, una aplicación de barra de menús para macOS. **Este repositorio contiene el sitio web, no el código de la aplicación nativa.**

## Qué incluye

- Página en inglés en `/` y página en español en `/es/`.
- Presentación, capturas e información de descarga de la aplicación Vista.
- Estilos con Tailwind CSS y diseño de página implementado en componentes Astro.
- Configuración de despliegue de recursos estáticos con Wrangler para Cloudflare.

Las capacidades de la aplicación descritas en el sitio son contenido informativo; no están implementadas por este proyecto web.

## Requisitos

- Node.js `>=22.23.4`.
- `pnpm` y acceso a Internet para instalar dependencias.

## Instalación y desarrollo

Desde la raíz del repositorio:

```sh
pnpm install
pnpm dev
```

Abre la URL local que muestra Astro (por defecto, `http://localhost:4321`). Los cambios en `src/` se reflejan desde el servidor de desarrollo.

## Comprobaciones y compilación

```sh
pnpm check
pnpm build
pnpm preview
```

`pnpm check` ejecuta las comprobaciones de Astro; `pnpm build` genera el sitio en `dist/`; `pnpm preview` sirve localmente la compilación. No hay un script `test` definido en `package.json`.

Para desplegar con Wrangler:

```sh
pnpm deploy
```

Este comando compila el sitio y ejecuta `wrangler deploy`. Requiere acceso y autenticación en Cloudflare, además de tener habilitado el dominio configurado en `wrangler.jsonc`.

## Configuración

- Idiomas y traducciones: `src/i18n/ui.ts` y `src/i18n/utils.ts`.
- Locales y configuración de Astro: `astro.config.mjs`.
- Metadatos de la página y tipografías: `src/layouts/Base.astro`.
- Salida de despliegue: `wrangler.jsonc` apunta a `dist/`.
- El proyecto no define variables de entorno propias. El despliegue sí necesita las credenciales de Cloudflare configuradas para Wrangler; no las guardes en el repositorio.
- Las tipografías se solicitan a Google Fonts desde el navegador; consulta `THIRD_PARTY_NOTICES.md` para sus licencias y titulares.

## Estructura

```text
.
├── public/                 # Capturas, marca e iconos estáticos
├── src/
│   ├── components/         # Secciones del sitio y selector de idioma
│   ├── i18n/               # Contenido inglés/español y rutas localizadas
│   ├── layouts/            # Estructura HTML y metadatos compartidos
│   ├── pages/              # Rutas / y /es/
│   └── styles/             # Estilos globales y tokens
├── astro.config.mjs
├── package.json
├── pnpm-lock.yaml
└── wrangler.jsonc
```

## Contribuir

1. Crea una rama para tu cambio.
2. Si editas el contenido, conserva sincronizadas las versiones en inglés y español.
3. Ejecuta `pnpm check` y `pnpm build`.
4. Abre un pull request con un resumen de los cambios y las comprobaciones realizadas.

## Marcas y contenido

Los nombres de productos y marcas mencionados pertenecen a sus respectivos titulares; su referencia no implica afiliación ni respaldo. Los recursos de marca se crearon con IA generativa, según la persona titular del repositorio. Revisa el informe de riesgos en `THIRD_PARTY_NOTICES.md` antes de redistribuirlos.

## License

Licensed under the MIT License. See LICENSE for details.

Este software se proporciona «tal cual», sin garantía de ningún tipo. Consulta el texto completo de la licencia en `LICENSE`.
