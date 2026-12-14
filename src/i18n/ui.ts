/**
 * All landing copy, one object per locale.
 *
 * `Dict` is the contract: if `es` misses a key or an array item, the build fails
 * instead of shipping a half-translated page.
 */

/** A string that may embed inline code, e.g. ["Needs Swift 6 and the ", { code: "agy" }, " CLI."] */
export type Parts = Array<string | { code: string }>;

export interface Step {
  title: string;
  line: string;
  alt: string;
  /** Region of the popover capture, in CSS px at 376 wide. */
  y: number;
  h: number;
}

export interface Mode {
  name: string;
  note: string;
  /** Demo values shown in the status pill; they mirror the screenshot. */
  quota?: string;
  tokens?: string;
  low?: boolean;
}

export interface SourceRow {
  name: string;
  quota: Parts;
  tokens: Parts;
  tag?: string;
}

export interface Fact {
  label: string;
  value: string;
}

export interface ChangelogItem {
  version: string;
  title: string;
  note: string;
}

export interface Dict {
  meta: { title: string; description: string };
  nav: {
    home: string;
    primary: string;
    source: string;
    download: string;
    language: string;
  };
  hero: {
    title: string;
    lede: string;
    download: string;
    source: string;
    imageAlt: string;
  };
  read: { title: string; steps: Step[] };
  modes: { title: string; lede: string; low: string; items: Mode[] };
  sources: {
    title: string;
    alpha: string;
    columns: { agent: string; quota: string; tokensFrom: string };
    rows: SourceRow[];
  };
  writes: { title: string; note: string };
  changelog: {
    title: string;
    lede: string;
    link: string;
    items: ChangelogItem[];
  };
  get: {
    title: string;
    download: string;
    facts: Fact[];
    build: { title: string; note: Parts };
  };
  foot: { github: string; releases: string; changelog: string; licence: string };
}

export const en: Dict = {
  meta: {
    title: "Vista, a menu bar gauge for your AI agents",
    description:
      "Vista is a native macOS menu bar gauge for Antigravity, OpenCode and Claude Code quota and token usage, kept in local SQLite history.",
  },
  nav: {
    home: "Vista, home",
    primary: "Primary",
    source: "Source",
    download: "Download",
    language: "Language",
  },
  hero: {
    title: "See what your agents have left.",
    lede: "A native macOS menu bar gauge for Antigravity, OpenCode and Claude Code.",
    download: "Download for macOS",
    source: "Read the source",
    imageAlt:
      "The Vista popover: Gemini models at 92% for five hours and 91% for the week, Claude and GPT models at 100%, then quota history and local tokens.",
  },
  read: {
    title: "Under the quota, everything you spent",
    steps: [
      {
        title: "Tokens, counted on your disk",
        line: "Input, output, cache and thinking for today, seven days or all time, split by model.",
        alt: "Local tokens card: 13.3M today across 67 turns, split into input, output, cache and thinking, with the top three models.",
        y: 404,
        h: 224,
      },
      {
        title: "Every agent on one line",
        line: "Antigravity, OpenCode and Claude Code side by side, each with today’s total.",
        alt: "By provider card: Antigravity 10.9M, OpenCode 1.8M and Claude Code 570.0K today.",
        y: 630,
        h: 122,
      },
      {
        title: "Seven days of burn",
        line: "One bar per day, with the week’s peak. Hover a day for its exact total.",
        alt: "Seven-day burn chart with one bar per weekday and a peak of 43.5M.",
        y: 754,
        h: 138,
      },
      {
        title: "Sessions you can name",
        line: "Your latest sessions by title, with the model and tokens each one used.",
        alt: "Recent sessions list with four sessions, their models and token totals.",
        y: 896,
        h: 230,
      },
    ],
  },
  modes: {
    title: "Four ways to sit in your menu bar",
    lede: "Choose how much the status item says. The five-state icon signals syncing, offline, or low quota with a red dot, and steps down automatically when notch space is tight.",
    low: "Low",
    items: [
      { name: "Both", note: "Lowest quota and today’s tokens", quota: "92%", tokens: "13.3M" },
      { name: "Quota", note: "Only the lowest quota left", quota: "92%" },
      { name: "Tokens", note: "Only today’s token count", tokens: "13.3M" },
      { name: "Icon", note: "The gauge alone, badge when low", low: true },
    ],
  },
  sources: {
    title: "Three agents, read where they already live",
    alpha: "alpha",
    columns: { agent: "Agent", quota: "Quota", tokensFrom: "Tokens from" },
    rows: [
      {
        name: "Antigravity",
        quota: ["5-hour and weekly windows from ", { code: "agy usage --json" }],
        tokens: ["CLI transcripts in ", { code: "~/.gemini/antigravity-cli" }],
      },
      {
        name: "OpenCode",
        quota: ["No quota plan to read"],
        tokens: [{ code: "opencode.db" }, ", opened read-only"],
      },
      {
        name: "Claude Code",
        tag: "alpha",
        quota: ["No quota API yet"],
        tokens: ["Transcripts in ", { code: "~/.claude/projects" }],
      },
    ],
  },
  writes: {
    title: "Vista writes exactly one file.",
    note: "Quota snapshots, daily totals and recent sessions live there, so your history survives when transcripts rotate or get deleted—and you can export it to JSON anytime. Every other file is opened read-only.",
  },
  changelog: {
    title: "What’s new in v0.3.1",
    lede: "Built for compact displays, safer updates, and calmer visual feedback.",
    link: "Read full changelog",
    items: [
      {
        version: "v0.3.1",
        title: "Notch-aware & compact-screen fit",
        note: "Automatically steps down the menu bar mode when horizontal space is constrained, and bounds popover scroll height (280–560pt) to the active display.",
      },
      {
        version: "v0.3.0",
        title: "El Mirador Óptico & themes",
        note: "Five-state menu bar icon, Instrument (dark) and Translucent (macOS vibrancy) themes, 80ms hover-snap controls, and zero-layout-shift charts.",
      },
      {
        version: "v0.2.0",
        title: "Built-in .sha256 auto-updates",
        note: "VistaUpdater checks GitHub Releases, verifies .sha256 checksums, replaces the app bundle, and relaunches from an in-popover banner or Settings.",
      },
    ],
  },
  get: {
    title: "Put Vista in your menu bar",
    download: "Download for macOS",
    facts: [
      { label: "Version", value: "v0.3.1" },
      { label: "System", value: "macOS 14 or later" },
      { label: "Chip", value: "Apple Silicon" },
      { label: "Updates", value: "Built-in, .sha256" },
    ],
    build: {
      title: "Or build it yourself",
      note: ["Needs Swift 6 and a signed-in ", { code: "agy" }, " CLI."],
    },
  },
  foot: {
    github: "GitHub",
    releases: "Releases",
    changelog: "Changelog",
    licence: "MIT licence",
  },
};

export const es: Dict = {
  meta: {
    title: "Vista, un medidor en la barra de menús para tus agentes de IA",
    description:
      "Vista es un medidor nativo de macOS en la barra de menús para la cuota y el uso de tokens de Antigravity, OpenCode y Claude Code, con historial local en SQLite.",
  },
  nav: {
    home: "Vista, inicio",
    primary: "Principal",
    source: "Código",
    download: "Descargar",
    language: "Idioma",
  },
  hero: {
    title: "Mira lo que les queda a tus agentes.",
    lede: "Un medidor nativo de macOS en la barra de menús para Antigravity, OpenCode y Claude Code.",
    download: "Descarga para macOS",
    source: "Lee el código",
    imageAlt:
      "El popover de Vista: modelos Gemini al 92% por cinco horas y al 91% por la semana, modelos Claude y GPT al 100%, y después el historial de cuota y los tokens locales.",
  },
  read: {
    title: "Debajo de la cuota, todo lo que gastaste",
    steps: [
      {
        title: "Tokens, contados en tu disco",
        line: "Entrada, salida, caché y razonamiento, de hoy, de siete días o de todo el tiempo, separados por modelo.",
        alt: "Tarjeta de tokens locales: 13.3M hoy en 67 turnos, separada en entrada, salida, caché y razonamiento, con los tres modelos principales.",
        y: 404,
        h: 224,
      },
      {
        title: "Todos los agentes en una línea",
        line: "Antigravity, OpenCode y Claude Code uno al lado del otro, cada uno con el total de hoy.",
        alt: "Tarjeta por proveedor: Antigravity 10.9M, OpenCode 1.8M y Claude Code 570.0K hoy.",
        y: 630,
        h: 122,
      },
      {
        title: "Siete días de consumo",
        line: "Una barra por día, con el pico de la semana. Pasa el cursor por un día para ver su total exacto.",
        alt: "Gráfico de consumo de siete días, con una barra por día de la semana y un pico de 43.5M.",
        y: 754,
        h: 138,
      },
      {
        title: "Sesiones con nombre",
        line: "Tus últimas sesiones por título, con el modelo y los tokens que usó cada una.",
        alt: "Lista de sesiones recientes con cuatro sesiones, sus modelos y el total de tokens de cada una.",
        y: 896,
        h: 230,
      },
    ],
  },
  modes: {
    title: "Cuatro formas de estar en tu barra de menús",
    lede: "Elige cuánto dice el ítem de estado. El ícono de cinco estados indica sincronización, sin conexión o cuota baja con un punto rojo, y se adapta automáticamente si falta espacio junto al notch.",
    low: "Bajo",
    items: [
      { name: "Ambos", note: "La cuota más baja y los tokens de hoy", quota: "92%", tokens: "13.3M" },
      { name: "Cuota", note: "Solo la cuota más baja disponible", quota: "92%" },
      { name: "Tokens", note: "Solo el conteo de tokens de hoy", tokens: "13.3M" },
      { name: "Ícono", note: "Solo el medidor, insignia cuando está bajo", low: true },
    ],
  },
  sources: {
    title: "Tres agentes, leídos donde ya viven",
    alpha: "alfa",
    columns: { agent: "Agente", quota: "Cuota", tokensFrom: "Tokens desde" },
    rows: [
      {
        name: "Antigravity",
        quota: ["Ventanas de 5 horas y semanales desde ", { code: "agy usage --json" }],
        tokens: ["Transcripciones del CLI en ", { code: "~/.gemini/antigravity-cli" }],
      },
      {
        name: "OpenCode",
        quota: ["No hay plan de cuota que leer"],
        tokens: [{ code: "opencode.db" }, ", abierto en solo lectura"],
      },
      {
        name: "Claude Code",
        tag: "alfa",
        quota: ["Todavía no hay API de cuota"],
        tokens: ["Transcripciones en ", { code: "~/.claude/projects" }],
      },
    ],
  },
  writes: {
    title: "Vista escribe un solo archivo.",
    note: "Ahí quedan los registros de cuota, los totales diarios y las sesiones recientes, así que tu historial sobrevive cuando las transcripciones rotan o se borran, y puedes exportarlo a JSON cuando quieras. Todos los demás archivos se abren en solo lectura.",
  },
  changelog: {
    title: "Novedades en v0.3.1",
    lede: "Pensado para pantallas compactas, actualizaciones seguras y una lectura más serena.",
    link: "Ver changelog completo",
    items: [
      {
        version: "v0.3.1",
        title: "Adaptación al notch y pantallas compactas",
        note: "Reduce automáticamente el modo en la barra de menús cuando falta espacio horizontal y ajusta la altura del popover (280–560pt) a la pantalla activa.",
      },
      {
        version: "v0.3.0",
        title: "El Mirador Óptico y temas",
        note: "Ícono de cinco estados en la barra de menús, temas Instrument (oscuro) y Translucent (vibrancia macOS), respuesta al hover en 80ms y gráficos sin saltos de diseño.",
      },
      {
        version: "v0.2.0",
        title: "Actualizaciones automáticas con .sha256",
        note: "VistaUpdater consulta GitHub Releases, verifica sumas .sha256, reemplaza el paquete y reinicia la app desde un aviso en el popover o en Ajustes.",
      },
    ],
  },
  get: {
    title: "Pon Vista en tu barra de menús",
    download: "Descarga para macOS",
    facts: [
      { label: "Versión", value: "v0.3.1" },
      { label: "Sistema", value: "macOS 14 o posterior" },
      { label: "Chip", value: "Apple Silicon" },
      { label: "Actualizaciones", value: "Integradas, .sha256" },
    ],
    build: {
      title: "O compílalo tú mismo",
      note: ["Necesita Swift 6 y el CLI ", { code: "agy" }, " con la sesión iniciada."],
    },
  },
  foot: {
    github: "GitHub",
    releases: "Releases",
    changelog: "Changelog",
    licence: "Licencia MIT",
  },
};

export const ui = { en, es };

export type Lang = keyof typeof ui;

export const defaultLang: Lang = "en";

export const locales = Object.keys(ui) as Lang[];

/** Native names, for the language switch and hreflang. */
export const localeLabels: Record<Lang, string> = { en: "EN", es: "ES" };
