// [Claude Code · 2026-12-11] v5.50.0 (plan 36): los PDFs de la Tienda, uno por uno.
// La clave es el `sourceBookTitle` de core-rules.cprpack.json. Si entra un PDF nuevo, va acá; el test avisa si falta.

export interface CatalogPdf {
  /** `sourceBookTitle` del pack. */
  title: string;
  /** Nombre corto para el panel y el sello. */
  short: string;
}

export interface PdfFamily {
  id: string;
  label: string;
  /** Color del sello. */
  color: string;
  pdfs: CatalogPdf[];
}

export const PDF_FAMILIES: PdfFamily[] = [
  { id: 'core', label: 'Core', color: '#ff003c', pdfs: [{ title: 'Cyberpunk RED Core Rulebook', short: 'Core Rulebook' }] },
  {
    id: 'black-chrome', label: 'Black Chrome', color: '#f59e0b',
    pdfs: [{ title: 'Black Chrome Tech & Style Guide', short: 'Black Chrome' }, { title: 'Black Chrome+', short: 'Black Chrome+' }]
  },
  { id: 'cemk', label: '2077', color: '#10b981', pdfs: [{ title: 'Cyberpunk: Edgerunners Mission Kit', short: 'CEMK 2077' }] },
  {
    id: 'interface-red', label: 'Interface RED', color: '#c084fc',
    pdfs: [1, 2, 4, 5].map((n) => ({ title: `Interface RED Volume ${n}`, short: `Interface RED ${n}` }))
  },
  {
    id: 'dlc', label: 'DLC y suplementos', color: '#38bdf8',
    pdfs: [
      { title: 'Danger Gal Dossier', short: 'Danger Gal' },
      { title: '12 Days of Gunmas', short: '12 Days of Gunmas' },
      { title: 'The 12 Days of Cybermas', short: '12 Days of Cybermas' },
      { title: 'Everyday Items', short: 'Everyday Items' },
      { title: 'Going Quiet', short: 'Going Quiet' },
      { title: "Hornet's Pharmacy", short: "Hornet's Pharmacy" },
      { title: 'Midnight with the Upload', short: 'Midnight with the Upload' },
      { title: 'Must Have Cyberware Deals', short: 'Must Have Cyberware' },
      { title: 'Spinning Your Wheels', short: 'Spinning Your Wheels' },
      { title: "Woodchipper's Garage", short: "Woodchipper's Garage" }
    ]
  }
];

export const CATALOG_PDFS: CatalogPdf[] = PDF_FAMILIES.flatMap((f) => f.pdfs);

export function pdfInfo(title?: string): { pdf: CatalogPdf; family: PdfFamily } | null {
  for (const family of PDF_FAMILIES) {
    const pdf = family.pdfs.find((p) => p.title === title);
    if (pdf) return { pdf, family };
  }
  return null;
}
