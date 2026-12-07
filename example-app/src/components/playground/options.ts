import type { CaptureOptions } from "@pererita/use-capture-element";

export type ExportFormat = "png" | "jpeg" | "svg" | "pdf" | "webp";
export type WatermarkPosition =
  "top-left" | "top-right" | "bottom-left" | "bottom-right" | "center";
export type PreviewWidth = "auto" | "640" | "380";

export interface PlaygroundOptions {
  format: ExportFormat;
  quality: number;
  download: boolean;
  transparent: boolean;
  backgroundColor: string;
  fullScroll: boolean;
  watermarkText: string;
  watermarkOpacity: number;
  watermarkPosition: WatermarkPosition;
}

export const DEFAULT_OPTIONS: PlaygroundOptions = {
  format: "png",
  quality: 0.95,
  download: true,
  transparent: false,
  backgroundColor: "#ffffff",
  fullScroll: false,
  watermarkText: "",
  watermarkOpacity: 0.4,
  watermarkPosition: "bottom-right",
};

export const EXCLUDE_SELECTOR = ".ignore-capture";

export const FORMATS: { value: ExportFormat; label: string; hint: string }[] = [
  { value: "png", label: "PNG", hint: "Sin pérdida, admite transparencia" },
  { value: "jpeg", label: "JPEG", hint: "Ligero, ideal para fotografías" },
  { value: "webp", label: "WEBP", hint: "Moderno y compacto" },
  { value: "svg", label: "SVG", hint: "Vectorial, escalable" },
  { value: "pdf", label: "PDF", hint: "Documento listo para imprimir" },
];

export const usesQuality = (f: ExportFormat) => f === "jpeg" || f === "webp" || f === "pdf";

export function toCaptureOptions(o: PlaygroundOptions): CaptureOptions {
  const text = o.watermarkText.trim();
  return {
    format: o.format,
    fileName: `captura.${o.format}`,
    excludeSelector: EXCLUDE_SELECTOR,
    quality: o.quality,
    backgroundColor: o.transparent ? undefined : o.backgroundColor,
    download: o.download,
    fullScrollCapture: o.fullScroll,
    watermark: text
      ? {
          text,
          opacity: o.watermarkOpacity,
          position: o.watermarkPosition,
          fontSize: 18,
          color: "#71717a",
        }
      : null,
  };
}

export function toSnippet(o: PlaygroundOptions): string {
  const lines: string[] = [
    "const ref = useRef<HTMLDivElement>(null);",
    "const { capture } = useCaptureElement();",
    "",
    "await capture(ref, {",
    `  format: ${JSON.stringify(o.format)},`,
    `  excludeSelector: ${JSON.stringify(EXCLUDE_SELECTOR)},`,
  ];

  if (o.quality !== DEFAULT_OPTIONS.quality) {
    lines.push(`  quality: ${o.quality},`);
  }
  if (o.download !== DEFAULT_OPTIONS.download) {
    lines.push(`  download: ${o.download},`);
  }
  if (o.transparent) {
    lines.push("  backgroundColor: undefined,");
  } else if (o.backgroundColor !== DEFAULT_OPTIONS.backgroundColor) {
    lines.push(`  backgroundColor: ${JSON.stringify(o.backgroundColor)},`);
  }
  if (o.fullScroll) {
    lines.push("  fullScrollCapture: true,");
  }

  const text = o.watermarkText.trim();
  if (text) {
    const watermark = {
      text,
      opacity: o.watermarkOpacity,
      position: o.watermarkPosition,
      fontSize: 18,
      color: "#71717a",
    };
    lines.push(`  watermark: ${JSON.stringify(watermark)},`);
  }

  lines.push("});");
  return lines.join("\n");
}
