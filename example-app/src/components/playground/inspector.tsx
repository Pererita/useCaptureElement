"use client";

import { Check, Clipboard, Code2, Download, Loader2 } from "lucide-react";

import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

import { FORMATS, usesQuality, type PlaygroundOptions, type WatermarkPosition } from "./options";

interface InspectorProps {
  options: PlaygroundOptions;
  onChange: (patch: Partial<PlaygroundOptions>) => void;
  onExport: () => void;
  onCopy: () => void;
  isExporting: boolean;
  isCopying: boolean;
  copied: boolean;
}

const POSITION_GRID: ({ value: WatermarkPosition; label: string } | null)[] = [
  { value: "top-left", label: "Arriba a la izquierda" },
  null,
  { value: "top-right", label: "Arriba a la derecha" },
  null,
  { value: "center", label: "Centro" },
  null,
  { value: "bottom-left", label: "Abajo a la izquierda" },
  null,
  { value: "bottom-right", label: "Abajo a la derecha" },
];

const segmentedLabel =
  "flex h-8 cursor-pointer items-center justify-center rounded text-xs font-medium text-muted-foreground transition-colors peer-checked:bg-background peer-checked:text-foreground peer-checked:shadow-sm peer-focus-visible:ring-2 peer-focus-visible:ring-ring";

export function Inspector({
  options,
  onChange,
  onExport,
  onCopy,
  isExporting,
  isCopying,
  copied,
}: InspectorProps) {
  const currentFormat = FORMATS.find((f) => f.value === options.format)!;
  const qualityEnabled = usesQuality(options.format);

  return (
    <aside aria-label="Opciones de captura" className="rounded-lg border bg-card">
      <div className="space-y-2 border-b p-4">
        <Button
          className="w-full"
          onClick={onExport}
          disabled={isExporting}
          aria-busy={isExporting}
        >
          {isExporting ? (
            <Loader2 className="animate-spin motion-reduce:animate-none" />
          ) : options.download ? (
            <Download />
          ) : (
            <Code2 />
          )}
          {options.download ? `Exportar ${options.format.toUpperCase()}` : "Generar Data URL"}
        </Button>
        <Button variant="outline" className="w-full" onClick={onCopy} disabled={isCopying}>
          {copied ? <Check /> : <Clipboard />}
          {copied ? "Copiada" : "Copiar imagen"}
        </Button>
      </div>

      <fieldset className="border-b p-4 last:border-b-0">
        <legend className="text-sm font-medium">Formato</legend>
        <div className="mt-3 grid grid-cols-5 gap-1 rounded-md bg-muted p-1">
          {FORMATS.map((f) => (
            <label key={f.value} className="cursor-pointer">
              <input
                type="radio"
                name="format"
                value={f.value}
                checked={options.format === f.value}
                onChange={() => onChange({ format: f.value })}
                className="peer sr-only"
              />
              <span className={segmentedLabel}>{f.label}</span>
            </label>
          ))}
        </div>
        <p className="mt-2 text-xs text-muted-foreground">{currentFormat.hint}</p>
      </fieldset>

      <fieldset className="border-b p-4 last:border-b-0">
        <legend className="text-sm font-medium">Calidad</legend>
        <div className="mt-3 space-y-2">
          <div className="flex items-center justify-between">
            <label htmlFor="quality" className="text-sm text-muted-foreground">
              Compresión
            </label>
            <output htmlFor="quality" className="font-mono text-xs">
              {Math.round(options.quality * 100)} %
            </output>
          </div>
          <input
            id="quality"
            type="range"
            min={0.1}
            max={1}
            step={0.05}
            value={options.quality}
            onChange={(e) => onChange({ quality: parseFloat(e.target.value) })}
            disabled={!qualityEnabled}
            className="w-full accent-foreground disabled:opacity-50"
          />
          {!qualityEnabled && (
            <p className="text-xs text-muted-foreground">Solo aplica a JPEG, WEBP y PDF.</p>
          )}
        </div>
      </fieldset>

      <fieldset className="border-b p-4 last:border-b-0">
        <legend className="text-sm font-medium">Salida</legend>
        <div className="mt-3 grid grid-cols-2 gap-1 rounded-md bg-muted p-1">
          {[
            { value: true, label: "Descargar archivo" },
            { value: false, label: "Devolver Data URL" },
          ].map((opt) => (
            <label key={String(opt.value)} className="cursor-pointer">
              <input
                type="radio"
                name="output"
                value={opt.value ? "download" : "dataurl"}
                checked={options.download === opt.value}
                onChange={() => onChange({ download: opt.value })}
                className="peer sr-only"
              />
              <span className={segmentedLabel}>{opt.label}</span>
            </label>
          ))}
        </div>
      </fieldset>

      <fieldset className="border-b p-4 last:border-b-0">
        <legend className="text-sm font-medium">Fondo</legend>
        <div className="mt-3 space-y-3">
          <div className="flex items-center gap-2">
            <input
              type="color"
              id="bg"
              aria-label="Color de fondo"
              value={options.backgroundColor}
              onChange={(e) => onChange({ backgroundColor: e.target.value })}
              disabled={options.transparent}
              className="h-9 w-12 rounded-md border bg-transparent p-1 disabled:opacity-50"
            />
            <span className="font-mono text-xs text-muted-foreground">
              {options.transparent ? "Transparente" : options.backgroundColor}
            </span>
          </div>
          <label className="flex items-center gap-2 text-sm">
            <input
              type="checkbox"
              checked={options.transparent}
              onChange={(e) => onChange({ transparent: e.target.checked })}
              className="size-4 accent-foreground"
            />
            Transparente
          </label>
        </div>
      </fieldset>

      <fieldset className="border-b p-4 last:border-b-0">
        <legend className="text-sm font-medium">Captura</legend>
        <div className="mt-3 space-y-3">
          <div>
            <label className="flex items-start gap-2 text-sm">
              <input
                type="checkbox"
                checked={options.fullScroll}
                onChange={(e) => onChange({ fullScroll: e.target.checked })}
                aria-describedby="fullscroll-desc"
                className="mt-0.5 size-4 accent-foreground"
              />
              <span>Incluir contenido con scroll</span>
            </label>
            <p id="fullscroll-desc" className="mt-1 pl-6 text-xs text-muted-foreground">
              Expande los contenedores con scroll para capturarlos completos.
            </p>
          </div>
          <div className="flex items-center justify-between gap-2">
            <span className="text-sm text-muted-foreground">Excluir</span>
            <code className="rounded bg-muted px-1.5 py-0.5 font-mono text-xs">
              .ignore-capture
            </code>
          </div>
        </div>
      </fieldset>

      <fieldset className="p-4">
        <legend className="text-sm font-medium">Marca de agua</legend>
        <div className="mt-3 space-y-3">
          <div className="space-y-1">
            <label htmlFor="wm-text" className="text-sm text-muted-foreground">
              Texto
            </label>
            <input
              id="wm-text"
              value={options.watermarkText}
              onChange={(e) => onChange({ watermarkText: e.target.value })}
              placeholder="Ej. Confidencial"
              className="h-9 w-full rounded-md border border-input bg-background px-3 text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
            />
          </div>

          {options.watermarkText.trim() && (
            <>
              <div className="space-y-1">
                <div className="flex items-center justify-between">
                  <label htmlFor="wm-opacity" className="text-sm text-muted-foreground">
                    Opacidad
                  </label>
                  <output htmlFor="wm-opacity" className="font-mono text-xs">
                    {Math.round(options.watermarkOpacity * 100)} %
                  </output>
                </div>
                <input
                  id="wm-opacity"
                  type="range"
                  min={0.1}
                  max={1}
                  step={0.05}
                  value={options.watermarkOpacity}
                  onChange={(e) => onChange({ watermarkOpacity: parseFloat(e.target.value) })}
                  className="w-full accent-foreground"
                />
              </div>

              <div className="space-y-1">
                <p className="text-sm text-muted-foreground">Posición</p>
                <div className="grid w-24 grid-cols-3 gap-1">
                  {POSITION_GRID.map((cell, index) =>
                    cell ? (
                      <label
                        key={cell.value}
                        className="grid aspect-square cursor-pointer place-items-center"
                      >
                        <input
                          type="radio"
                          name="wm-pos"
                          value={cell.value}
                          aria-label={cell.label}
                          checked={options.watermarkPosition === cell.value}
                          onChange={() => onChange({ watermarkPosition: cell.value })}
                          className="peer sr-only"
                        />
                        <span
                          className={cn(
                            "size-2 rounded-full bg-muted-foreground/30",
                            "peer-checked:bg-foreground",
                            "peer-focus-visible:ring-2 peer-focus-visible:ring-ring peer-focus-visible:ring-offset-2 peer-focus-visible:ring-offset-background"
                          )}
                        />
                      </label>
                    ) : (
                      <span key={`empty-${index}`} aria-hidden className="aspect-square" />
                    )
                  )}
                </div>
              </div>
            </>
          )}
        </div>
      </fieldset>
    </aside>
  );
}
