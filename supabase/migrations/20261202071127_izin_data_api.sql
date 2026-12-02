-- Buka tabel ke Data API HANYA untuk user yang sudah login.
-- Role anon (belum login) sengaja tidak diberi akses.
-- Baris mana yang boleh disentuh tetap ditentukan oleh RLS.
grant usage on schema public to authenticated;

grant select, insert, update, delete on
  public.usaha,
  public.bahan,
  public.menu,
  public.item_resep,
  public.biaya_tetap,
  public.kanal,
  public.harga_terpasang,
  public.catatan_jualan,
  public.item_jualan
to authenticated;