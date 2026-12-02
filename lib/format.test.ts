import { describe, expect, it } from "vitest";
import { formatAngka, formatRupiah, parseBulat, parseDesimal, rapikanDesimal } from "./format";

describe("format", () => {
  it("rupiah pakai titik ribuan dan tanda minus", () => {
    expect(formatRupiah(20_625)).toBe("Rp20.625");
    expect(formatRupiah(0)).toBe("Rp0");
    expect(formatRupiah(-900)).toBe("−Rp900");
  });

  it("desimal pakai koma", () => {
    expect(formatAngka(12.5)).toBe("12,5");
  });
});

describe("parse input", () => {
  it("rupiah: buang titik dan huruf, kosong jadi null", () => {
    expect(parseBulat("12.500")).toBe(12_500);
    expect(parseBulat("Rp 1.500")).toBe(1_500);
    expect(parseBulat("007")).toBe(7);
    expect(parseBulat("")).toBeNull();
    expect(parseBulat("abc")).toBeNull();
  });

  it("rupiah: dibatasi 12 digit", () => {
    expect(parseBulat("9999999999999999")).toBe(999_999_999_999);
  });

  it("desimal: titik dianggap koma, maksimal 2 angka belakang koma", () => {
    expect(rapikanDesimal("12.5")).toBe("12,5");
    expect(rapikanDesimal("1,2,3")).toBe("1,23");
    expect(rapikanDesimal("1,234")).toBe("1,23");
    expect(parseDesimal("12,5")).toBe(12.5);
    expect(parseDesimal("12,")).toBe(12);
    expect(parseDesimal(",")).toBeNull();
    expect(parseDesimal("")).toBeNull();
  });
});
