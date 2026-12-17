"use client";

import { useEffect, useId, useRef, useState, type KeyboardEvent } from "react";
import { gabung } from "./gabung";
import { IkonBuka, IkonCentang } from "./ikon";

/**
 * Pilih satu dari beberapa opsi lewat daftar yang melayang di bawah tombolnya.
 * Untuk pilihan kecil di kepala kartu; isian form tetap memakai select native (ramah HP).
 * Keyboard: panah, Home, End, Enter atau spasi untuk memilih, Esc untuk menutup.
 */
export function Dropdown<T extends string>({
  label,
  opsi,
  nilai,
  ubah,
  className,
}: {
  /** Dibaca pembaca layar, tidak tampil. */
  label: string;
  opsi: readonly { id: T; label: string }[];
  nilai: T;
  ubah: (id: T) => void;
  className?: string;
}) {
  const id = useId();
  const [terbuka, setTerbuka] = useState(false);
  const [aktif, setAktif] = useState(0);
  const wadah = useRef<HTMLDivElement>(null);
  const tombol = useRef<HTMLButtonElement>(null);
  const daftar = useRef<HTMLUListElement>(null);
  const terpilih = Math.max(0, opsi.findIndex((o) => o.id === nilai));

  useEffect(() => {
    if (!terbuka) return;
    daftar.current?.focus();
    const luar = (e: PointerEvent) => {
      if (!wadah.current?.contains(e.target as Node)) setTerbuka(false);
    };
    document.addEventListener("pointerdown", luar);
    return () => document.removeEventListener("pointerdown", luar);
  }, [terbuka]);

  function tutup() {
    setTerbuka(false);
    tombol.current?.focus();
  }

  function pilih(i: number) {
    ubah(opsi[i].id);
    tutup();
  }

  function tekan(e: KeyboardEvent) {
    switch (e.key) {
      case "ArrowDown":
        setAktif((a) => Math.min(opsi.length - 1, a + 1));
        break;
      case "ArrowUp":
        setAktif((a) => Math.max(0, a - 1));
        break;
      case "Home":
        setAktif(0);
        break;
      case "End":
        setAktif(opsi.length - 1);
        break;
      case "Enter":
      case " ":
        pilih(aktif);
        break;
      case "Escape":
        tutup();
        break;
      case "Tab":
        setTerbuka(false);
        return;
      default:
        return;
    }
    e.preventDefault();
  }

  return (
    <div ref={wadah} className={gabung("relative", className)}>
      <button
        ref={tombol}
        type="button"
        aria-haspopup="listbox"
        aria-expanded={terbuka}
        aria-controls={id}
        onClick={() => {
          setAktif(terpilih);
          setTerbuka(!terbuka);
        }}
        className={gabung(
          "flex h-11 min-w-36 cursor-pointer items-center justify-between gap-3 rounded-kontrol pr-3 pl-3.5 text-base transition-colors duration-200",
          terbuka ? "border-2 border-langit-tua bg-langit-muda" : "border-2 border-garis-tegas bg-kertas hover:bg-langit-muda",
        )}
      >
        <span>
          <span className="sr-only">{label}: </span>
          {opsi[terpilih].label}
        </span>
        <IkonBuka
          ukuran={18}
          className={gabung("shrink-0 text-tinta-redup transition-transform duration-200", terbuka && "rotate-180")}
        />
      </button>

      {terbuka && (
        <ul
          ref={daftar}
          id={id}
          role="listbox"
          tabIndex={-1}
          aria-label={label}
          aria-activedescendant={`${id}-${aktif}`}
          onKeyDown={tekan}
          className="absolute top-full right-0 z-20 mt-2 w-max min-w-full rounded-kontrol border-2 border-garis bg-kertas p-1.5 text-tinta shadow-[0_14px_32px_-8px_rgb(11_37_69/0.35)]"
          // Aturan fokus global di globals.css mengalahkan kelas outline; baris yang disorot yang menandai fokus.
          style={{ outline: "none" }}
        >
          {opsi.map((o, i) => (
            <li
              key={o.id}
              id={`${id}-${i}`}
              role="option"
              aria-selected={i === terpilih}
              onClick={() => pilih(i)}
              onMouseEnter={() => setAktif(i)}
              className={gabung(
                "flex h-11 cursor-pointer items-center justify-between gap-4 rounded-md px-3 text-base",
                i === aktif && "bg-langit-muda",
                i === terpilih && "font-semibold",
              )}
            >
              {o.label}
              {i === terpilih && <IkonCentang ukuran={18} className="text-langit-tua" />}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
