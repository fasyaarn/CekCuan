-- F7 Etalase publik.
-- Pemilik memilih satu kanal; harga di kanal itu yang tampil di /toko/[slug].
-- Kosong = etalase mati.
alter table public.usaha
  add column kanal_etalase_id uuid references public.kanal (id) on delete set null;

-- Tabel tetap tertutup untuk pengunjung. Satu-satunya jalan baca publik adalah
-- fungsi ini, yang hanya mengembalikan nama usaha, nomor WA, nama menu, dan harga
-- jual. Modal, resep, dan biaya tidak pernah ikut.
-- security definer: melewati RLS dengan sengaja, jadi search_path dikosongkan.
create function public.ambil_etalase(p_slug text)
returns json
language sql
stable
security definer
set search_path = ''
as $$
  select json_build_object(
    'nama', u.nama,
    'nomorWa', u.nomor_wa,
    'menu', coalesce((
      select json_agg(json_build_object('id', m.id, 'nama', m.nama, 'harga', h.harga) order by m.nama)
      from public.menu m
      join public.harga_terpasang h on h.menu_id = m.id and h.kanal_id = u.kanal_etalase_id
      where m.usaha_id = u.id
    ), '[]'::json)
  )
  from public.usaha u
  where u.slug = p_slug
    and u.kanal_etalase_id is not null
    and u.nomor_wa is not null
$$;

revoke execute on function public.ambil_etalase(text) from public;
grant usage on schema public to anon;
grant execute on function public.ambil_etalase(text) to anon, authenticated;
