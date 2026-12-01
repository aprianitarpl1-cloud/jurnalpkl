-- =========================
-- Tabel siswa
-- =========================
create table public.siswa (
  id          bigint generated always as identity primary key,
  nama        text not null
                check (char_length(btrim(nama)) between 3 and 40),
  kelas       text not null
                check (char_length(btrim(kelas)) > 0),
  tempat_pkl  text not null
                check (char_length(btrim(tempat_pkl)) > 0),
  pembimbing  text not null
                check (char_length(btrim(pembimbing)) > 0),
  kode        text not null unique
                check (char_length(kode) between 6 and 12)
);

-- =========================
-- Tabel jurnal
-- =========================
create table public.jurnal (
  id          bigint generated always as identity primary key,
  siswa_id    bigint not null
                references public.siswa(id) on delete restrict,
  tanggal     date not null,
  kegiatan    text not null
                check (char_length(btrim(kegiatan)) between 30 and 500),
  kompetensi  text not null
                check (char_length(btrim(kompetensi)) between 3 and 60),
  durasi_jam  integer not null
                check (durasi_jam between 1 and 10),
  status      text not null default 'diajukan'
                check (status in ('diajukan', 'disetujui', 'revisi')),
  catatan     text,
  dibuat      timestamptz not null default now(),

  -- satu jurnal per siswa per hari
  constraint jurnal_satu_per_hari unique (siswa_id, tanggal),

  -- revisi wajib punya catatan minimal 5 huruf
  constraint jurnal_revisi_wajib_catatan
    check (status <> 'revisi' or char_length(btrim(coalesce(catatan, ''))) >= 5)
);

create index jurnal_siswa_id_idx on public.jurnal(siswa_id);
create index jurnal_status_idx   on public.jurnal(status);

-- =========================
-- Aturan tanggal (dijaga database):
-- tidak boleh di masa depan, paling jauh 7 hari ke belakang
-- =========================
create or replace function public.cek_tanggal_jurnal()
returns trigger
language plpgsql
as $$
declare
  hari_ini date := (now() at time zone 'Asia/Jakarta')::date;
begin
  if new.tanggal > hari_ini then
    raise exception 'Tanggal jurnal tidak boleh di masa depan';
  end if;
  if new.tanggal < hari_ini - 7 then
    raise exception 'Tanggal jurnal paling jauh 7 hari ke belakang';
  end if;
  return new;
end;
$$;

create trigger jurnal_cek_tanggal
before insert on public.jurnal
for each row execute function public.cek_tanggal_jurnal();

-- =========================
-- Row Level Security: aktif, tanpa policy
-- => kunci publik (anon/authenticated) tidak bisa baca/tulis apa pun.
-- Kunci rahasia (service role) melewati RLS, hanya dipakai di server.
-- =========================
alter table public.siswa  enable row level security;
alter table public.jurnal enable row level security;

revoke all on public.siswa  from anon, authenticated;
revoke all on public.jurnal from anon, authenticated;