"use client";

import { useRef, useState } from "react";
import { AlertCircle, Camera, Check, CheckCircle2, Copy, Github } from "lucide-react";
import { useCaptureElement } from "@pererita/use-capture-element";

import { Button, buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { Inspector } from "@/components/playground/inspector";
import { CodePanel, ResultPanel, type CaptureResult } from "@/components/playground/output-panel";
import { SampleInvoice } from "@/components/playground/sample-invoice";
import {
  DEFAULT_OPTIONS,
  toCaptureOptions,
  toSnippet,
  type PlaygroundOptions,
  type PreviewWidth,
  type WatermarkPosition,
} from "@/components/playground/options";

const NPM_COMMAND = "npm i @pererita/use-capture-element";

const widthClasses: Record<PreviewWidth, string> = {
  auto: "max-w-full",
  "640": "max-w-[640px]",
  "380": "max-w-[380px]",
};

const watermarkClasses: Record<WatermarkPosition, string> = {
  "top-left": "left-3 top-3",
  "top-right": "right-3 top-3",
  "bottom-left": "bottom-3 left-3",
  "bottom-right": "bottom-3 right-3",
  center: "left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2",
};

type Toast = { kind: "success" | "error"; text: string } | null;

export default function PlaygroundPage() {
  const ref = useRef<HTMLDivElement>(null);
  const { capture, copyToClipboard } = useCaptureElement();

  const [options, setOptions] = useState<PlaygroundOptions>(DEFAULT_OPTIONS);
  const [width, setWidth] = useState<PreviewWidth>("auto");
  const [isExporting, setIsExporting] = useState(false);
  const [isCopying, setIsCopying] = useState(false);
  const [copiedImage, setCopiedImage] = useState(false);
  const [copiedCode, setCopiedCode] = useState(false);
  const [copiedNpm, setCopiedNpm] = useState(false);
  const [result, setResult] = useState<CaptureResult | null>(null);
  const [toast, setToast] = useState<Toast>(null);

  const toastTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  const notify = (kind: "success" | "error", text: string) => {
    if (toastTimer.current) clearTimeout(toastTimer.current);
    setToast({ kind, text });
    toastTimer.current = setTimeout(() => setToast(null), 3000);
  };

  const copyText = async (text: string, okMsg: string): Promise<boolean> => {
    try {
      await navigator.clipboard.writeText(text);
      notify("success", okMsg);
      return true;
    } catch {
      notify("error", "No se pudo copiar al portapapeles.");
      return false;
    }
  };

  const updateOptions = (patch: Partial<PlaygroundOptions>) => {
    setOptions((prev) => ({ ...prev, ...patch }));
  };

  const handleExport = async () => {
    setIsExporting(true);
    const start = performance.now();
    try {
      const url = await capture(ref, toCaptureOptions(options));
      const ms = Math.round(performance.now() - start);
      if (url) {
        const el = ref.current;
        setResult({
          url,
          format: options.format,
          width: el ? el.offsetWidth : 0,
          height: el ? el.offsetHeight : 0,
          sizeKb: Math.round((url.length * 0.75) / 1024),
          ms,
        });
        notify("success", options.download ? "Archivo descargado." : "Data URL generada.");
      }
    } catch {
      notify("error", "No se pudo generar la captura.");
    } finally {
      setIsExporting(false);
    }
  };

  const handleCopy = async () => {
    setIsCopying(true);
    try {
      const o = toCaptureOptions(options);
      const ok = await copyToClipboard(ref, {
        excludeSelector: o.excludeSelector,
        backgroundColor: o.backgroundColor,
        quality: o.quality,
        fullScrollCapture: o.fullScrollCapture,
        watermark: o.watermark,
      });
      if (ok) {
        setCopiedImage(true);
        notify("success", "Imagen copiada al portapapeles.");
        setTimeout(() => setCopiedImage(false), 2500);
      } else {
        notify("error", "No se pudo copiar la imagen.");
      }
    } catch {
      notify("error", "No se pudo copiar la imagen.");
    } finally {
      setIsCopying(false);
    }
  };

  const handleCopyNpm = async () => {
    if (await copyText(NPM_COMMAND, "Comando copiado.")) {
      setCopiedNpm(true);
      setTimeout(() => setCopiedNpm(false), 2000);
    }
  };

  const handleCopyCode = async () => {
    if (await copyText(toSnippet(options), "Código copiado.")) {
      setCopiedCode(true);
      setTimeout(() => setCopiedCode(false), 2000);
    }
  };

  return (
    <div className="flex min-h-screen flex-col">
      <a
        href="#contenido"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-md focus:bg-background focus:px-3 focus:py-2 focus:ring-2 focus:ring-ring"
      >
        Saltar al contenido
      </a>

      <header className="sticky top-0 z-40 border-b bg-background/80 backdrop-blur supports-[backdrop-filter]:bg-background/60">
        <div className="mx-auto flex h-14 max-w-7xl items-center gap-3 px-4 sm:px-6">
          <span className="grid size-7 place-items-center rounded-md border">
            <Camera className="size-4" aria-hidden />
          </span>
          <span className="text-sm font-semibold">useCaptureElement</span>
          <span className="rounded-full border px-2 py-0.5 font-mono text-xs text-muted-foreground">
            v1.1.0
          </span>
          <div className="ml-auto flex items-center gap-2">
            <Button
              variant="outline"
              size="sm"
              onClick={handleCopyNpm}
              aria-label="Copiar comando de instalación"
              className="hidden font-mono text-xs md:inline-flex"
            >
              {NPM_COMMAND}
              {copiedNpm ? <Check /> : <Copy />}
            </Button>
            <a
              href="https://github.com/Pererita/useCaptureElement#readme"
              target="_blank"
              rel="noopener noreferrer"
              className={cn(
                buttonVariants({ variant: "ghost", size: "sm" }),
                "hidden sm:inline-flex"
              )}
            >
              Documentación
            </a>
            <a
              href="https://github.com/Pererita/useCaptureElement"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Repositorio en GitHub"
              className={cn(buttonVariants({ variant: "ghost", size: "icon" }))}
            >
              <Github />
            </a>
          </div>
        </div>
      </header>

      <main id="contenido" className="mx-auto w-full max-w-7xl flex-1 px-4 py-5 sm:px-6">
        <h1 className="text-2xl font-semibold tracking-tight">
          Captura cualquier elemento del DOM
        </h1>
        <p className="mt-1 text-sm text-muted-foreground">
          Ajusta las opciones, revisa la vista previa y exporta. El código se actualiza en vivo.
        </p>

        <div className="mt-4 grid gap-5 lg:grid-cols-[minmax(0,1fr)_360px] lg:items-start">
          <section
            aria-labelledby="preview-title"
            className="order-1 overflow-hidden rounded-lg border bg-card lg:order-none"
          >
            <div className="flex h-11 items-center justify-between border-b px-4">
              <h2 id="preview-title" className="text-sm font-medium">
                Vista previa
              </h2>
              <div
                role="group"
                aria-label="Ancho de la vista previa"
                className="flex items-center gap-1 rounded-md bg-muted p-1"
              >
                {(["auto", "640", "380"] as PreviewWidth[]).map((preset) => (
                  <label key={preset} className="cursor-pointer">
                    <input
                      type="radio"
                      name="preview-width"
                      value={preset}
                      checked={width === preset}
                      onChange={() => setWidth(preset)}
                      className="peer sr-only"
                    />
                    <span className="flex h-7 items-center justify-center rounded px-2 text-xs font-medium text-muted-foreground transition-colors peer-checked:bg-background peer-checked:text-foreground peer-checked:shadow-sm peer-focus-visible:ring-2 peer-focus-visible:ring-ring">
                      {preset === "auto" ? "Auto" : preset}
                    </span>
                  </label>
                ))}
              </div>
            </div>
            <div className="canvas-grid flex justify-center p-4 sm:p-5">
              <div
                className={cn(
                  "w-full transition-[max-width] motion-reduce:transition-none",
                  widthClasses[width]
                )}
              >
                <div
                  ref={ref}
                  className={cn("relative p-6", options.transparent && "checker")}
                  style={{
                    backgroundColor: options.transparent ? undefined : options.backgroundColor,
                  }}
                >
                  <div className="rounded-lg border border-zinc-200 bg-white p-5 shadow-sm">
                    <SampleInvoice />
                  </div>
                  {options.watermarkText.trim() && (
                    <span
                      aria-hidden
                      className={cn(
                        "pointer-events-none absolute text-sm font-medium text-zinc-500",
                        watermarkClasses[options.watermarkPosition]
                      )}
                      style={{ opacity: options.watermarkOpacity }}
                    >
                      {options.watermarkText}
                    </span>
                  )}
                </div>
              </div>
            </div>
          </section>

          <div className="order-2 lg:col-start-2 lg:row-start-1 lg:row-span-2 lg:order-none lg:sticky lg:top-20">
            <Inspector
              options={options}
              onChange={updateOptions}
              onExport={handleExport}
              onCopy={handleCopy}
              isExporting={isExporting}
              isCopying={isCopying}
              copied={copiedImage}
            />
          </div>

          <div className="order-3 min-w-0 space-y-5 lg:col-start-1 lg:order-none">
            <CodePanel code={toSnippet(options)} onCopy={handleCopyCode} copied={copiedCode} />
            {result && (
              <ResultPanel
                result={result}
                onCopyUrl={() => {
                  if (result) copyText(result.url, "Data URL copiada.");
                }}
              />
            )}
          </div>
        </div>
      </main>

      <footer className="border-t">
        <div className="mx-auto flex max-w-7xl flex-col justify-between gap-2 px-4 py-6 text-xs text-muted-foreground sm:flex-row sm:px-6">
          <p>
            © 2026 useCaptureElement · Hecho por{" "}
            <a
              href="https://www.pererita.org"
              target="_blank"
              rel="noopener noreferrer"
              className="underline-offset-4 hover:underline"
            >
              Pererita
            </a>{" "}
            · Licencia MIT
          </p>
          <div className="flex items-center gap-4">
            <a
              href="https://github.com/Pererita/useCaptureElement"
              target="_blank"
              rel="noopener noreferrer"
              className="underline-offset-4 hover:underline"
            >
              GitHub
            </a>
            <a
              href="https://www.npmjs.com/package/@pererita/use-capture-element"
              target="_blank"
              rel="noopener noreferrer"
              className="underline-offset-4 hover:underline"
            >
              npm
            </a>
          </div>
        </div>
      </footer>

      <div role="status" aria-live="polite" className="fixed bottom-4 right-4 z-50">
        {toast && (
          <div className="flex animate-in items-center gap-2 rounded-md border bg-popover px-4 py-3 text-sm shadow-sm fade-in slide-in-from-bottom-2 motion-reduce:animate-none">
            {toast.kind === "success" ? (
              <CheckCircle2 className="size-4 text-success" />
            ) : (
              <AlertCircle className="size-4 text-destructive" />
            )}
            <span>{toast.text}</span>
          </div>
        )}
      </div>
    </div>
  );
}
