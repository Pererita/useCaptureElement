const ITEMS = [
  { concept: "Diseño de interfaz", qty: "1", amount: "$1,200.00" },
  { concept: "Desarrollo frontend", qty: "1", amount: "$2,400.00" },
  { concept: "Integración de API", qty: "1", amount: "$900.00" },
  { concept: "Pruebas de accesibilidad", qty: "1", amount: "$450.00" },
  { concept: "Optimización de rendimiento", qty: "1", amount: "$600.00" },
  { concept: "Documentación técnica", qty: "1", amount: "$300.00" },
  { concept: "Soporte mensual", qty: "3", amount: "$450.00" },
  { concept: "Hosting anual", qty: "1", amount: "$240.00" },
];

export function SampleInvoice() {
  return (
    <article className="w-full bg-white text-zinc-900">
      <header className="flex items-start justify-between gap-4">
        <div className="flex items-center gap-3">
          <div className="grid size-9 place-items-center rounded-md bg-zinc-900 text-sm font-semibold text-white">
            AS
          </div>
          <div>
            <p className="font-semibold leading-tight">Acme Studio</p>
            <p className="text-sm text-zinc-600">Factura INV-1024</p>
          </div>
        </div>
        <div className="text-right">
          <p className="text-sm text-zinc-600">7 dic 2026</p>
          <span className="mt-1 inline-flex rounded-full bg-emerald-50 px-2 py-0.5 text-xs font-medium text-emerald-700 ring-1 ring-emerald-200">
            Pagada
          </span>
        </div>
      </header>

      <section className="mt-6">
        <h3 className="text-xs font-medium uppercase tracking-wide text-zinc-500">Facturar a</h3>
        <p className="mt-1 text-sm font-medium">Laura Gómez</p>
        <p className="text-sm text-zinc-600">laura@example.com</p>
      </section>

      <div className="mt-6 max-h-44 overflow-y-auto rounded-md border border-zinc-200">
        <table className="w-full text-sm">
          <caption className="sr-only">Conceptos de la factura INV-1024</caption>
          <thead className="bg-zinc-50 text-left text-xs uppercase tracking-wide text-zinc-600">
            <tr>
              <th scope="col" className="px-3 py-2 font-medium">
                Concepto
              </th>
              <th scope="col" className="px-3 py-2 text-right font-medium">
                Cant.
              </th>
              <th scope="col" className="px-3 py-2 text-right font-medium">
                Importe
              </th>
            </tr>
          </thead>
          <tbody className="divide-y divide-zinc-200">
            {ITEMS.map((item) => (
              <tr key={item.concept}>
                <td className="px-3 py-2">{item.concept}</td>
                <td className="px-3 py-2 text-right tabular-nums text-zinc-600">{item.qty}</td>
                <td className="px-3 py-2 text-right font-mono tabular-nums">{item.amount}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="ml-auto mt-4 w-full max-w-xs space-y-1 text-sm">
        <div className="flex justify-between text-zinc-600">
          <span>Subtotal</span>
          <span className="font-mono tabular-nums">$6,540.00</span>
        </div>
        <div className="flex justify-between text-zinc-600">
          <span>IVA 16%</span>
          <span className="font-mono tabular-nums">$1,046.40</span>
        </div>
        <div className="flex justify-between border-t border-zinc-200 pt-1 font-semibold">
          <span>Total</span>
          <span className="font-mono tabular-nums">$7,586.40</span>
        </div>
      </div>

      <p className="ignore-capture mt-4 rounded-md border border-dashed border-amber-300 bg-amber-50 px-3 py-2 text-xs text-amber-800">
        Nota interna: este bloque tiene la clase <code>.ignore-capture</code> y no aparecerá en la
        exportación.
      </p>
    </article>
  );
}
