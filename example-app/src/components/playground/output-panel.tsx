"use client";

import { useRef } from "react";
import { Check, Copy, FileText, X } from "lucide-react";

import { Button, buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";

import type { ExportFormat } from "./options";

export interface CaptureResult {
  url: string;
  format: ExportFormat;
  width: number;
  height: number;
  sizeKb: number;
  ms: number;
}

interface CodePanelProps {
  code: string;
  onCopy: () => void;
  copied: boolean;
}

export function CodePanel({ code, onCopy, copied }: CodePanelProps) {
  return (
    <section aria-labelledby="code-title" className="rounded-lg border bg-card">
      <div className="flex h-11 items-center justify-between border-b px-4">
        <h2 id="code-title" className="text-sm font-medium">
          Código
        </h2>
        <Button variant="ghost" size="sm" onClick={onCopy} aria-label="Copiar código">
          {copied ? <Check /> : <Copy />}
          Copiar
        </Button>
      </div>
      <pre className="overflow-x-auto p-4 font-mono text-xs leading-relaxed">
        <code>{code}</code>
      </pre>
    </section>
  );
}

interface ResultPanelProps {
  result: CaptureResult;
  onCopyUrl: () => void;
}

export function ResultPanel({ result, onCopyUrl }: ResultPanelProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const isPdf = result.format === "pdf";

  return (
    <section aria-labelledby="result-title" className="rounded-lg border bg-card">
      <div className="flex h-11 items-center justify-between border-b px-4">
        <h2 id="result-title" className="text-sm font-medium">
          Resultado
        </h2>
      </div>
      <div className="space-y-4 p-4">
        <div className="flex items-start gap-4">
          {isPdf ? (
            <div className="grid h-16 w-24 place-items-center rounded border bg-muted text-muted-foreground">
              <FileText className="size-5" />
              <span className="text-xs">PDF</span>
            </div>
          ) : (
            // eslint-disable-next-line @next/next/no-img-element
            <img
              src={result.url}
              alt="Miniatura de la captura"
              width={96}
              height={64}
              className="checker h-16 w-24 rounded border object-contain"
            />
          )}
          <dl className="grid flex-1 grid-cols-2 gap-x-4 gap-y-1 text-xs">
            <div>
              <dt className="text-muted-foreground">Formato</dt>
              <dd className="font-mono uppercase tabular-nums">{result.format}</dd>
            </div>
            <div>
              <dt className="text-muted-foreground">Dimensiones</dt>
              <dd className="font-mono tabular-nums">
                {result.width} × {result.height} px
              </dd>
            </div>
            <div>
              <dt className="text-muted-foreground">Tamaño</dt>
              <dd className="font-mono tabular-nums">{result.sizeKb} KB</dd>
            </div>
            <div>
              <dt className="text-muted-foreground">Tiempo</dt>
              <dd className="font-mono tabular-nums">{result.ms} ms</dd>
            </div>
          </dl>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <Button variant="outline" size="sm" onClick={onCopyUrl}>
            Copiar Data URL
          </Button>
          {!isPdf && (
            <Button variant="outline" size="sm" onClick={() => dialogRef.current?.showModal()}>
              Ver
            </Button>
          )}
          <a
            href={result.url}
            download={`captura.${result.format}`}
            className={cn(buttonVariants({ variant: "outline", size: "sm" }))}
          >
            Descargar
          </a>
        </div>
      </div>

      <dialog
        ref={dialogRef}
        onClick={(e) => {
          if (e.target === dialogRef.current) dialogRef.current?.close();
        }}
        className="max-w-[min(90vw,960px)] rounded-lg border bg-background p-0 backdrop:bg-black/60"
      >
        <div className="flex items-center justify-between border-b px-4 py-3">
          <h3 className="text-sm font-medium">Vista previa</h3>
          <Button
            variant="ghost"
            size="icon"
            aria-label="Cerrar"
            onClick={() => dialogRef.current?.close()}
          >
            <X />
          </Button>
        </div>
        <div className="p-4">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={result.url}
            alt="Vista ampliada de la captura"
            className="max-h-[75vh] w-auto object-contain"
          />
        </div>
      </dialog>
    </section>
  );
}
