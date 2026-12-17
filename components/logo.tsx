/**
 * Logo CekCuan, buatan sendiri: label harga dengan centang.
 * Bentuk yang sama dipakai di app/icon.svg.
 */
export function TandaLogo({ ukuran = 28, terang = false }: { ukuran?: number; terang?: boolean }) {
  // Kotak biru langit, label harga putih bergaris tinta. terang: kotak putih, untuk di atas bidang biru langit.
  return (
    <svg width={ukuran} height={ukuran} viewBox="0 0 32 32" aria-hidden="true" focusable="false">
      <rect width="32" height="32" rx="9" className={terang ? "fill-kertas" : "fill-langit"} />
      <path
        d="M6.5 16.6 15.4 7.7a1.6 1.6 0 0 1 1.1-.5h6.7c.9 0 1.6.7 1.6 1.6v6.7c0 .4-.2.8-.5 1.1l-8.9 8.9a1.6 1.6 0 0 1-2.3 0l-6.6-6.6a1.6 1.6 0 0 1 0-2.3Z"
        className={terang ? "fill-langit-muda stroke-tinta" : "fill-kertas stroke-tinta"}
        strokeWidth="2"
        strokeLinejoin="round"
      />
      <circle cx="20.6" cy="11.4" r="1.5" className="fill-tinta" />
      <path
        d="m11.2 17.6 2.4 2.4 4.3-4.3"
        fill="none"
        className="stroke-tinta"
        strokeWidth="2.2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function Logo() {
  return (
    <span className="inline-flex items-center gap-2 text-xl font-bold tracking-tight">
      <TandaLogo />
      CekCuan
    </span>
  );
}
