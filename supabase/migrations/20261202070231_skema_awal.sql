-- =====================================================================
-- Skema awal Harga Aman: tabel sesuai lib/types.ts + Row Level Security.
-- Uang = integer (rupiah bulat). Persen = numeric(5,2), mis. 12.50.
-- =====================================================================

-- ---------- TABEL ----------

-- Satu akun = satu usaha.
create table public.usaha (
  id uuid primary key default gen_random_uuid(),
  pemilik_id uuid not null unique default auth.uid()
    references auth.users (id) on delete cascade,
  nama text not null check (char_length(nama) between 1 and 100),
  slug text not null unique check (slug ~ '^[a-z0-9-]{3,50}$'),
  nomor_wa text check (nomor_wa ~ '^62[0-9]{8,13}$'),
  target_untung_per_porsi integer not null default 0
    check (target_untung_per_porsi >= 0),
  dibuat_pada timestamptz not null default now()
);

create table public.bahan (
  id uuid primary key default gen_random_uuid(),
  usaha_id uuid not null references public.usaha (id) on delete cascade,
  nama text not null check (char_length(nama) between 1 and 100),
  satuan text not null check (satuan in ('gram', 'ml', 'pcs')),
  harga_beli integer not null check (harga_beli >= 0),
  isi_beli numeric not null check (isi_beli > 0)
);

create table public.menu (
  id uuid primary key default gen_random_uuid(),
  usaha_id uuid not null references public.usaha (id) on delete cascade,
  nama text not null check (char_length(nama) between 1 and 100)
);

-- Bahan apa dan berapa banyak untuk SATU porsi.
create table public.item_resep (
  menu_id uuid not null references public.menu (id) on delete cascade,
  bahan_id uuid not null references public.bahan (id) on delete restrict,
  takaran numeric not null check (takaran >= 0),
  primary key (menu_id, bahan_id)
);

-- Hasil wizard biaya tersembunyi. Isi "rincian" beda per jenis,
-- mengikuti tipe BiayaTetap di lib/types.ts (divalidasi di aplikasi).
create table public.biaya_tetap (
  id uuid primary key default gen_random_uuid(),
  usaha_id uuid not null references public.usaha (id) on delete cascade,
  jenis text not null check (jenis in ('gas', 'listrik', 'tenaga', 'alat', 'lainnya')),
  rincian jsonb not null check (jsonb_typeof(rincian) = 'object')
);

create table public.kanal (
  id uuid primary key default gen_random_uuid(),
  usaha_id uuid not null references public.usaha (id) on delete cascade,
  nama text not null check (char_length(nama) between 1 and 50),
  komisi_persen numeric(5,2) not null default 0 check (komisi_persen >= 0),
  pajak_persen numeric(5,2) not null default 0 check (pajak_persen >= 0),
  biaya_tetap_per_transaksi integer not null default 0
    check (biaya_tetap_per_transaksi >= 0),
  kemasan integer not null default 0 check (kemasan >= 0),
  -- Potongan 100% atau lebih = berapa pun harganya, penjual terima Rp0.
  check (komisi_persen + pajak_persen < 100)
);

create table public.harga_terpasang (
  menu_id uuid not null references public.menu (id) on delete cascade,
  kanal_id uuid not null references public.kanal (id) on delete cascade,
  harga integer not null check (harga >= 0),
  primary key (menu_id, kanal_id)
);

-- Rekap jualan per hari (bukan per transaksi; ini bukan kasir).
create table public.catatan_jualan (
  id uuid primary key default gen_random_uuid(),
  usaha_id uuid not null references public.usaha (id) on delete cascade,
  tanggal date not null,
  unique (usaha_id, tanggal)
);

create table public.item_jualan (
  catatan_id uuid not null references public.catatan_jualan (id) on delete cascade,
  menu_id uuid not null references public.menu (id) on delete cascade,
  kanal_id uuid not null references public.kanal (id) on delete cascade,
  jumlah integer not null check (jumlah >= 0),
  primary key (catatan_id, menu_id, kanal_id)
);

-- Index untuk kolom yang sering dipakai mencari data milik satu usaha.
create index on public.bahan (usaha_id);
create index on public.menu (usaha_id);
create index on public.biaya_tetap (usaha_id);
create index on public.kanal (usaha_id);
create index on public.item_resep (bahan_id);
create index on public.harga_terpasang (kanal_id);

-- ---------- ROW LEVEL SECURITY ----------
-- Aktifkan RLS di SEMUA tabel. Tanpa policy, tabel tertutup total.

alter table public.usaha           enable row level security;
alter table public.bahan           enable row level security;
alter table public.menu            enable row level security;
alter table public.item_resep      enable row level security;
alter table public.biaya_tetap     enable row level security;
alter table public.kanal           enable row level security;
alter table public.harga_terpasang enable row level security;
alter table public.catatan_jualan  enable row level security;
alter table public.item_jualan     enable row level security;

-- Kunci utama: user hanya melihat usahanya sendiri.
create policy "pemilik kelola usaha" on public.usaha
  for all to authenticated
  using (pemilik_id = (select auth.uid()))
  with check (pemilik_id = (select auth.uid()));

-- Tabel lain "nebeng": subquery ke usaha/menu/kanal ikut terkena RLS,
-- jadi hanya mengembalikan baris milik user sendiri.
create policy "pemilik kelola bahan" on public.bahan
  for all to authenticated
  using (usaha_id in (select id from public.usaha))
  with check (usaha_id in (select id from public.usaha));

create policy "pemilik kelola menu" on public.menu
  for all to authenticated
  using (usaha_id in (select id from public.usaha))
  with check (usaha_id in (select id from public.usaha));

create policy "pemilik kelola biaya_tetap" on public.biaya_tetap
  for all to authenticated
  using (usaha_id in (select id from public.usaha))
  with check (usaha_id in (select id from public.usaha));

create policy "pemilik kelola kanal" on public.kanal
  for all to authenticated
  using (usaha_id in (select id from public.usaha))
  with check (usaha_id in (select id from public.usaha));

create policy "pemilik kelola catatan_jualan" on public.catatan_jualan
  for all to authenticated
  using (usaha_id in (select id from public.usaha))
  with check (usaha_id in (select id from public.usaha));

-- Tabel penghubung: SEMUA id yang dirujuk harus milik user,
-- supaya tidak bisa menyambungkan menu sendiri ke bahan usaha lain.
create policy "pemilik kelola item_resep" on public.item_resep
  for all to authenticated
  using (menu_id in (select id from public.menu))
  with check (
    menu_id in (select id from public.menu)
    and bahan_id in (select id from public.bahan)
  );

create policy "pemilik kelola harga_terpasang" on public.harga_terpasang
  for all to authenticated
  using (menu_id in (select id from public.menu))
  with check (
    menu_id in (select id from public.menu)
    and kanal_id in (select id from public.kanal)
  );

create policy "pemilik kelola item_jualan" on public.item_jualan
  for all to authenticated
  using (catatan_id in (select id from public.catatan_jualan))
  with check (
    catatan_id in (select id from public.catatan_jualan)
    and menu_id in (select id from public.menu)
    and kanal_id in (select id from public.kanal)
  );