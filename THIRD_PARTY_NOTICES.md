# Avisos de terceros e informe de auditoría

Este documento registra las tipografías externas y una instantánea del inventario de licencias de dependencias. Es información de cumplimiento orientativa, no una opinión legal ni una garantía de que el proyecto esté libre de reclamaciones. La clasificación refleja los metadatos de las dependencias instaladas; debe repetirse al actualizar `pnpm-lock.yaml`.

## Tipografías cargadas desde Google Fonts

`src/layouts/Base.astro` carga `Commissioner`, `Mona Sans` y `Reddit Mono` mediante `fonts.googleapis.com`. Los archivos de fuente no están incluidos en este repositorio; cada tipografía conserva su licencia propia. La licencia MIT del sitio no sustituye ni relicencia estos recursos.

| Tipografía | Aviso de copyright | Licencia y fuente |
| --- | --- | --- |
| Commissioner | Copyright 2019 The Commissioner Project Authors | [SIL Open Font License 1.1](https://raw.githubusercontent.com/google/fonts/main/ofl/commissioner/OFL.txt) · [Google Fonts](https://github.com/google/fonts/tree/main/ofl/commissioner) |
| Mona Sans | Copyright 2022 The Mona Sans Project Authors; nombre reservado «Mona» | [SIL Open Font License 1.1](https://raw.githubusercontent.com/google/fonts/main/ofl/monasans/OFL.txt) · [Proyecto Mona Sans](https://github.com/github/mona-sans) |
| Reddit Mono | Copyright © 2020–23 Reddit, Inc. | [SIL Open Font License 1.1](https://raw.githubusercontent.com/google/fonts/main/ofl/redditmono/OFL.txt) · [Google Fonts](https://github.com/google/fonts/tree/main/ofl/redditmono) |

## Inventario de dependencias

**Fecha de revisión:** 2026-12-13. **Comando:** `pnpm licenses list --json` (pnpm 11.5.2). La salida agrupó 336 entradas de paquetes y 355 versiones resueltas en 11 identificadores de licencia. Incluye dependencias de desarrollo, opcionales y variantes de plataforma de macOS; no equivale a una lista de componentes incluidos en el sitio compilado. Los nombres separados por `/` tienen más de una versión instalada bajo el mismo identificador de paquete.

### Dependencias directas

| Paquete | Versión | Declaración de licencia |
| --- | --- | --- |
| `@tailwindcss/vite` | 4.3.5 | MIT |
| `astro` | 7.5.1 | MIT |
| `tailwindcss` | 4.3.5 | MIT |
| `@astrojs/check` | 0.9.12 | MIT |
| `typescript` | 6.0.3 | Apache-2.0 |
| `wrangler` | 4.173.1 | MIT OR Apache-2.0 |

### Todas las dependencias resueltas, agrupadas por licencia

Las listas siguientes incluyen dependencias transitivas y directas reconocidas por el comando indicado. Los paquetes con varias versiones aparecen como `nombre@versión1/versión2`.

#### MIT — 284 paquetes, 298 versiones

`@astrojs/astro2tsx@0.1.6`, `@astrojs/check@0.9.12`, `@astrojs/compiler-binding@0.6.0`, `@astrojs/compiler-binding-darwin-arm64@0.6.0`, `@astrojs/compiler-rs@0.6.0`, `@astrojs/internal-helpers@0.14.0`, `@astrojs/language-server@2.17.4`, `@astrojs/markdown-satteri@0.5.0`, `@astrojs/prism@4.1.2`, `@astrojs/runtime@0.1.4`, `@astrojs/telemetry@3.4.2`, `@astrojs/vite-plugin-astro@0.1.6`,
`@astrojs/yaml2ts@0.2.4`, `@babel/helper-string-parser@7.29.17`, `@babel/helper-validator-identifier@7.29.17`, `@babel/parser@7.29.19`, `@babel/types@7.29.18`, `@bruits/satteri-darwin-arm64@0.11.7`, `@capsizecss/unpack@4.0.1`, `@clack/core@1.6.0`, `@clack/prompts@1.9.0`, `@cspotcode/source-map-support@0.8.1`, `@emmetio/abbreviation@2.3.3`, `@emmetio/css-abbreviation@2.1.8`,
`@emmetio/css-parser@0.4.1`, `@emmetio/scanner@1.0.4`, `@emmetio/stream-reader@2.2.0`, `@emmetio/stream-reader-utils@0.1.0`, `@emnapi/core@2.0.0-beta.3`, `@emnapi/runtime@2.0.0-beta.3`, `@emnapi/wasi-threads@2.2.0`, `@esbuild/darwin-arm64@0.28.2`, `@img/colour@1.1.0`, `@jridgewell/gen-mapping@0.3.13`, `@jridgewell/remapping@2.3.5`, `@jridgewell/resolve-uri@3.1.3`,
`@jridgewell/sourcemap-codec@1.6.0`, `@jridgewell/trace-mapping@0.3.9/0.3.31`, `@napi-rs/wasm-runtime@1.2.7`, `@oslojs/encoding@1.1.0`, `@oxc-project/types@0.161.0`, `@poppinss/colors@4.1.6`, `@poppinss/dumper@0.6.5`, `@poppinss/exception@1.2.3`, `@rolldown/binding-darwin-arm64@1.4.0`, `@rolldown/pluginutils@1.1.2`, `@shikijs/core@4.6.1`, `@shikijs/engine-javascript@4.6.1`,
`@shikijs/engine-oniguruma@4.6.1`, `@shikijs/langs@4.6.1`, `@shikijs/primitive@4.6.1`, `@shikijs/themes@4.6.1`, `@shikijs/types@4.6.1`, `@shikijs/vscode-textmate@10.1.0`, `@sindresorhus/is@7.2.0`, `@tailwindcss/node@4.3.5`, `@tailwindcss/oxide@4.3.5`, `@tailwindcss/oxide-darwin-arm64@4.3.5`, `@tailwindcss/oxide-wasm32-wasi@4.3.5`, `@tailwindcss/vite@4.3.5`,
`@tybys/wasm-util@0.10.5`, `@types/estree@1.0.11`, `@types/estree-jsx@1.0.5`, `@types/hast@3.0.5`, `@types/mdast@4.0.4`, `@types/nlcst@2.0.3`, `@types/node@18.19.130/26.6.12`, `@types/node-fetch@2.6.13`, `@types/unist@3.0.3`, `@types/ws@8.5.10`, `@types/yargs@17.0.24`, `@types/yargs-parser@21.0.3`,
`@volar/kit@2.4.33`, `@volar/language-core@2.4.33`, `@volar/language-server@2.4.33`, `@volar/language-service@2.4.33`, `@volar/source-map@2.4.33`, `@volar/typescript@2.4.33`, `@vscode/emmet-helper@2.11.0`, `@vscode/l10n@0.0.18`, `abort-controller@3.0.0`, `agentkeepalive@4.6.0`, `ajv@8.20.0`, `ajv-draft-04@1.0.0`,
`ajv-i18n@4.2.0`, `am-i-vibing@0.5.0`, `ansi-regex@6.6.0`, `ansi-styles@6.2.3`, `astro@7.5.1`, `asynckit@0.4.0`, `bail@2.0.2`, `call-bind-apply-helpers@1.0.2`, `ccount@2.0.1`, `chalk@5.3.0`, `character-entities-html4@2.1.0`, `character-entities-legacy@3.0.0`,
`chokidar@5.0.0`, `ci-info@4.5.0`, `clsx@2.1.1`, `combined-stream@1.0.8`, `comma-separated-tokens@2.0.3`, `commander@11.1.0`, `cookie@1.1.1/2.0.2`, `cookie-es@1.2.3`, `crossws@0.3.5`, `css-tree@2.2.1/3.2.1`, `csso@5.0.5`, `defu@6.1.7`,
`delayed-stream@1.0.0`, `dequal@2.0.3`, `destr@2.0.5`, `devalue@6.0.4`, `devlop@1.1.0`, `dom-serializer@2.0.0`, `dset@3.1.4`, `dunder-proto@1.0.1`, `emmet@2.4.11`, `emoji-regex@10.6.0`, `enhanced-resolve@5.27.2`, `error-stack-parser-es@1.0.5`,
`es-define-property@1.0.1`, `es-errors@1.3.0`, `es-module-lexer@3.0.5`, `es-object-atoms@1.1.2`, `es-set-tostringtag@2.1.0`, `esbuild@0.28.2`, `escalade@3.2.0`, `esrap@2.4.2`, `event-target-shim@5.0.1`, `extend@3.0.2`, `fast-deep-equal@3.1.3`, `fast-string-truncated-width@3.0.3`,
`fast-string-width@3.0.2`, `fast-wrap-ansi@0.2.4`, `fdir@6.5.0`, `flattie@1.1.1`, `fnv1a-64@0.1.2`, `fontace@0.4.1`, `fontkitten@1.0.3`, `form-data@4.0.7`, `form-data-encoder@1.7.2`, `formdata-node@4.4.1`, `fsevents@2.3.3`, `function-bind@1.1.2`,
`get-east-asian-width@1.7.0`, `get-intrinsic@1.3.0`, `get-proto@1.0.1`, `get-tsconfig@5.0.0-beta.7`, `gopd@1.2.0`, `h3@1.15.11`, `has-symbols@1.1.0`, `has-tostringtag@1.0.2`, `hasown@2.0.4`, `hast-util-to-html@9.0.7`, `hast-util-whitespace@3.0.0`, `html-escaper@3.0.3`,
`html-void-elements@3.0.0`, `humanize-ms@1.2.1`, `iron-webcrypto@1.2.1`, `is-docker@4.0.0`, `is-plain-obj@4.1.0`, `jiti@2.7.0`, `json-schema-traverse@1.0.0`, `jsonc-parser@2.3.1/3.3.1`, `kleur@4.1.5`, `magic-string@1.4.5`, `magicast@0.5.5`, `math-intrinsics@1.1.0`,
`mdast-util-to-hast@13.2.2`, `micromark-util-character@2.1.1`, `micromark-util-encode@2.0.1`, `micromark-util-sanitize-uri@2.0.1`, `micromark-util-symbol@2.0.1`, `micromark-util-types@2.0.3`, `mime-db@1.52.0`, `mime-types@2.1.35`, `miniflare@5.20261208.1`, `mri@1.2.0`, `mrmime@2.0.1`, `ms@2.1.3`,
`muggle-string@1.0.6`, `nanoid@3.3.20`, `neotraverse@1.0.2`, `nlcst-to-string@4.0.0`, `node-domexception@1.0.0`, `node-fetch@2.7.0`, `node-fetch-native@1.6.7`, `node-mock-http@1.0.5`, `normalize-path@3.0.0`, `obug@3.0.0`, `ofetch@1.5.1`, `oniguruma-parser@0.12.2`,
`oniguruma-to-es@4.3.6`, `p-limit@7.3.3`, `p-queue@10.0.0`, `package-manager-detector@1.10.0`, `path-browserify@1.0.1`, `path-to-regexp@6.3.0`, `pathe@2.0.3`, `picomatch@2.3.2/4.0.7`, `postcss@8.5.35`, `prettier@3.10.2`, `prismjs@1.30.0`, `process-ancestry@0.1.0`,
`property-information@7.2.0`, `radix3@1.1.2`, `readdirp@5.1.1`, `regex@6.1.0`, `regex-recursion@6.0.2`, `regex-utilities@2.3.0`, `request-light@0.5.8/0.7.0`, `require-from-string@2.0.2`, `resolve-pkg-maps@1.0.0`, `retext-smartypants@6.2.0`, `rolldown@1.4.0`, `satteri@0.11.7`,
`shiki@4.6.1`, `sisteransi@2.0.1`, `space-separated-tokens@2.0.2`, `string-width@7.2.0/8.3.0`, `stringify-entities@4.0.5`, `strip-ansi@7.2.0`, `supports-color@10.2.2`, `svgo@4.1.0`, `tailwindcss@4.3.5`, `tapable@2.3.6`, `tiny-inflate@1.0.3`, `tinyclip@1.0.3`,
`tinyexec@1.5.1`, `tinyglobby@0.2.17`, `tinyps@0.5.2`, `tr46@0.0.3`, `trim-lines@3.0.1`, `trough@2.2.0`, `typesafe-path@0.2.2`, `typescript-auto-import-cache@0.3.6`, `ufo@1.6.4`, `ultrahtml@1.7.0`, `uncrypto@0.1.3`, `undici@8.13.1/8.14.1`,
`undici-types@5.26.5/8.9.0`, `unenv@2.0.0-rc.24`, `unified@11.0.5`, `unifont@1.1.0`, `unist-util-is@6.0.1`, `unist-util-position@5.0.0`, `unist-util-stringify-position@4.0.0`, `unist-util-visit@5.2.0`, `unist-util-visit-parents@6.1.0`, `unstorage@1.17.6`, `verkit@0.5.0`, `vfile@6.0.3`,
`vfile-message@4.0.4`, `vite@8.4.2`, `vitefu@1.1.4`, `volar-service-css@0.0.71`, `volar-service-emmet@0.0.71`, `volar-service-html@0.0.71`, `volar-service-prettier@0.0.71`, `volar-service-typescript@0.0.71`, `volar-service-typescript-twoslash-queries@0.0.71`, `volar-service-yaml@0.0.71`, `vscode-css-languageservice@6.3.10`, `vscode-html-languageservice@5.6.2`,
`vscode-json-languageservice@4.1.8`, `vscode-jsonrpc@8.2.0/10.0.2`, `vscode-languageserver@9.0.1`, `vscode-languageserver-protocol@3.17.5/3.18.7`, `vscode-languageserver-textdocument@1.0.16`, `vscode-languageserver-types@3.17.5/3.18.6`, `vscode-nls@5.2.0`, `vscode-uri@3.2.0`, `web-streams-polyfill@4.0.0-beta.3`, `whatwg-url@5.0.0`, `wrap-ansi@9.0.2`, `ws@8.23.1`,
`xxhash-wasm@1.1.0`, `yaml-language-server@1.23.0`, `yargs@18.2.1`, `yocto-queue@1.2.2`, `youch@4.1.0-beta.10`, `youch-core@0.3.3`, `zod@4.6.6/4.6.7`, `zwitch@2.0.4`.

#### MIT OR Apache-2.0 — 5 paquetes, 5 versiones

`@cloudflare/kv-asset-handler@0.5.1`, `@cloudflare/unenv-preset@2.16.2`, `@cloudflare/workers-types@5.20261208.1`, `@cloudflare/workers-utils@0.64.0`, `wrangler@4.173.1`.

#### Apache-2.0 — 9 paquetes, 11 versiones

`@cloudflare/workerd-darwin-arm64@1.20261208.1`, `@img/sharp-darwin-arm64@0.35.5/0.35.6`, `aria-query@5.3.2`, `axobject-query@4.1.0`, `cloudflare@5.2.0`, `detect-libc@2.1.2`, `sharp@0.35.5/0.35.6`, `typescript@6.0.3`, `workerd@1.20261208.1`.

#### ISC — 13 paquetes, 14 versiones

`@emmetio/html-matcher@1.3.0`, `@ungap/structured-clone@1.4.0`, `anymatch@3.1.3`, `boolbase@1.0.0`, `cliui@9.0.1`, `get-caller-file@2.0.5`, `github-slugger@2.0.0`, `piccolore@0.1.3`, `picocolors@1.1.1`, `semver@7.8.6`, `y18n@5.0.8`, `yaml@2.8.3/2.9.1`, `yargs-parser@22.0.0`.

#### LGPL-3.0-or-later — 1 paquete, 2 versiones

`@img/sharp-libvips-darwin-arm64@1.3.4/1.3.5`.

#### CC0-1.0 — 2 paquetes, 3 versiones

`@speed-highlight/core@1.2.24`, `mdn-data@2.0.28/2.27.1`.

#### BlueOak-1.0.0 — 4 paquetes, 4 versiones

`common-ancestor-path@2.0.0`, `graceful-fs@4.2.12`, `lru-cache@11.6.0`, `sax@1.6.1`.

#### BSD-2-Clause — 10 paquetes, 10 versiones

`css-select@6.0.0`, `css-what@7.0.0`, `domelementtype@2.3.0`, `domhandler@5.0.3`, `domutils@3.2.2`, `dotenv@16.3.1`, `entities@4.5.0`, `http-cache-semantics@4.3.0`, `nth-check@2.1.1`, `webidl-conversions@3.0.1`.

#### BSD-3-Clause — 5 paquetes, 5 versiones

`devtools-protocol@0.0.1182435`, `diff@9.0.0`, `fast-uri@3.1.9`, `smol-toml@1.9.1`, `source-map-js@1.3.0`.

#### MPL-2.0 — 2 paquetes, 2 versiones

`lightningcss@1.33.0`, `lightningcss-darwin-arm64@1.33.0`.

#### 0BSD — 1 paquete, 1 versión

`tslib@2.9.1`.

## Hallazgos y riesgos (corte al 2026-12-13)

- **Bajo — compatibilidad de dependencias.** El inventario no reportó GPL, AGPL, SSPL, licencias no comerciales ni una categoría `Unknown`. Sí reportó LGPL-3.0-or-later para libvips (dependencia de `sharp`, presente a través de Astro y Wrangler) y MPL-2.0 para Lightning CSS (usado por la cadena de Tailwind/Vite). Son copyleft débil, no copyleft fuerte. En esta configuración la publicación de Wrangler apunta a `dist/`, por lo que esas herramientas no parecen formar parte de los archivos estáticos publicados; si se distribuyen los binarios o paquetes instalados, hay que conservar y cumplir sus avisos y condiciones. El inventario por metadatos no sustituye la revisión de los avisos de cada distribución.
- **Medio — contenido generado con IA.** La persona titular confirma que los recursos de marca se crearon con IA generativa; no indicó la herramienta ni confirmó sus términos o una revisión de similitud con material existente. Una licencia MIT solo puede conceder los derechos que el titular tenga. Verifica los términos del servicio/modelo, conserva historial de aportes humanos y revisa posibles coincidencias antes de afirmar titularidad exclusiva o redistribuir; el resultado de este informe no resuelve esos derechos.
- **Medio — titular.** Se indicó `Thefederico` como titular del aviso. Confirma que ese alias identifica a la persona o entidad que posee los derechos de los archivos publicados y de las contribuciones humanas sobre contenido asistido por IA; no se ha verificado una cadena de titularidad independiente.
- **Bajo — datos personales y secretos.** Una búsqueda estática de patrones habituales de claves no encontró coincidencias y no hay archivos `.env` en el árbol revisado. No es un escaneo certificado. El historial Git existente incluye un correo personal en los metadatos del autor; no se reproduce aquí ni se modifica el historial. Considera usar una dirección `noreply` en commits futuros y decide si quieres que esa dirección sea pública.
- **Bajo/medio — solicitudes externas.** Las tipografías se cargan desde Google Fonts en el navegador; esas solicitudes pueden transmitir metadatos de conexión de visitantes al proveedor. Si la política de privacidad del sitio o la normativa aplicable lo requiere, explícalo o sirve las tipografías desde el propio dominio.
- **Bajo/medio — marcas y recursos.** El texto y la captura mencionan nombres de productos y marcas de terceros (por ejemplo, Google/Gemini, Claude, GPT, Antigravity, OpenCode y Apple). La persona titular confirma que los datos de la captura son sintéticos y que no se incorporó material confidencial de empleador/cliente; no conoce fragmentos copiados de terceros. No se detectaron avisos de copyright de terceros en los archivos fuente revisados, pero el análisis automático no prueba originalidad ni autorización de uso de marcas o iconos. Mantén claro que no hay afiliación y confirma los derechos de los iconos y marcas gráficos visibles.
- **Medio, condicional — Cyber Resilience Act de la UE.** El Reglamento (UE) 2024/2847 distingue a fabricantes de productos con elementos digitales y a ciertos *open-source software stewards* (personas jurídicas que apoyan de forma sostenida software FOSS destinado a actividades comerciales). La Comisión indica que las obligaciones generales empiezan el 11 de diciembre de 2027; el deber de notificación de fabricantes comienza el 11 de septiembre de 2026. La documentación de este repositorio no permite concluir que el titular o el proyecto califique en alguna categoría; revisa el modelo de distribución y si una entidad jurídica mantiene el proyecto.
- **Bajo — distintivo de licencia.** El texto MIT se aplica al código/documentación de este repositorio según la declaración solicitada, no sustituye las licencias independientes de dependencias, fuentes externas ni otros materiales con derechos ajenos.

## Cambios recientes de práctica y contexto

- **Identificadores y avisos:** no basta con una etiqueta informal en el README. GitHub recomienda incluir el texto completo en un archivo `LICENSE`; SPDX aporta identificadores canónicos, y REUSE 3.3 describe cómo asociar licencias y copyright a archivos. Este repositorio declara `MIT` en `package.json`, usa un `LICENSE` raíz y conserva avisos externos en este archivo.
- **Licencias de dependencias:** la licencia corresponde a una versión concreta, no de forma permanente al nombre del paquete. Como ejemplo, Socket documentó que `@sentry/cli` pasó de BSD-3-Clause en `2.58.2` a FSL-1.1-MIT en `2.58.3` (10 de diciembre de 2025); Sentry describe FSL como una licencia con restricción de uso competitivo y conversión futura a MIT/Apache-2.0. No es una dependencia detectada aquí. La práctica recomendada es volver a revisar el árbol resuelto cuando cambie el lockfile, no confiar solo en una auditoría histórica del manifiesto.
- **Código asistido por IA:** el informe de enero de 2025 de la Oficina de Copyright de EE. UU. aplica el criterio de autoría humana a resultados generativos: el mero prompt no basta por sí solo; pueden ser protegibles aportes expresivos humanos. GitHub ofrece referencias de coincidencias de código público y licencias para ayudar a revisar sugerencias, pero no determina por sí mismo infracción, titularidad ni cumplimiento de licencias. No existe aquí una prueba de procedencia del código o las imágenes.
- **CRA:** frente a la idea de que todo proyecto FOSS tiene las mismas obligaciones de producto, la ley separa a los fabricantes de ciertos stewards FOSS, con obligaciones distintas. La categoría depende del rol y de la entidad responsable, no de que el repositorio sea público por sí solo.

## Fuentes

- [Choose a License: MIT](https://choosealicense.com/licenses/mit/) y [Open Source Initiative: MIT](https://opensource.org/license/mit): permisos, requisito de conservar avisos y limitaciones de garantía/responsabilidad.
- [SPDX License List: MIT](https://spdx.org/licenses/MIT.html): identificador SPDX `MIT`.
- [GitHub Docs: Licensing a repository](https://docs.github.com/articles/licensing-a-repository) y [Adding a license to a repository](https://docs.github.com/en/communities/setting-up-your-project-for-healthy-contributions/adding-a-license-to-a-repository): incluir un archivo de licencia en la raíz y visibilidad de la licencia.
- [REUSE Specification 3.3](https://reuse.software/spec-3.3): declaración estandarizada de licencias y copyright por archivo.
- [pnpm `licenses`](https://pnpm.io/cli/licenses): alcance y salida del inventario usado para este reporte.
- [Comisión Europea: Cyber Resilience Act](https://digital-strategy.ec.europa.eu/en/policies/cra-summary) y [fechas de aplicación y notificación](https://commission.europa.eu/news-and-media/news/safer-and-more-secure-digital-products-2026-09-11_en).
- [U.S. Copyright Office: Copyright and Artificial Intelligence, Part 2 (2025)](https://www.copyright.gov/ai/Copyright-and-Artificial-Intelligence-Part-2-Copyrightability-Report.pdf): copyrightabilidad de resultados generativos y autoría humana.
- [GitHub Docs: coincidencias de código público en Copilot](https://docs.github.com/copilot/using-github-copilot/finding-public-code-that-matches-github-copilot-suggestions): información de coincidencias y licencias detectadas.
- [Socket: cambios de licencia por versión](https://socket.dev/glossary/permissive-license) y [Sentry: Functional Source License](https://blog.sentry.io/introducing-the-functional-source-license-freedom-without-free-riding/): ejemplo de cambio de licencia en una versión de dependencia y contexto de FSL.
- Avisos y textos OFL de [Commissioner](https://raw.githubusercontent.com/google/fonts/main/ofl/commissioner/OFL.txt), [Mona Sans](https://raw.githubusercontent.com/google/fonts/main/ofl/monasans/OFL.txt) y [Reddit Mono](https://raw.githubusercontent.com/google/fonts/main/ofl/redditmono/OFL.txt).