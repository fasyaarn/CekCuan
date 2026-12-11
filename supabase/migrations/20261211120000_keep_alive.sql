-- Keep-alive: proyek Supabase gratis dijeda kalau 7 hari tidak dipakai.
-- GitHub Actions (.github/workflows/keep-alive.yml) memanggil fungsi ini tiap hari
-- supaya aplikasi tetap hidup selama penilaian lomba.
--
-- Fungsinya hanya "select 1": tidak membaca tabel apa pun, jadi aman dipanggil tanpa login.
-- Role anon tetap tidak punya akses ke tabel (lihat izin_data_api), hanya ke fungsi ini.

create function public.keep_alive()
returns integer
language sql
stable
security invoker
set search_path = ''
as $$
  select 1;
$$;

revoke execute on function public.keep_alive() from public;
grant usage on schema public to anon;
grant execute on function public.keep_alive() to anon, authenticated;
