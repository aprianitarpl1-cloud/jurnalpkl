import Link from "next/link";

const fitur = [
  {
    judul: "Jurnal harian digital",
    isi: "Murid menulis kegiatan, kompetensi, dan durasi kerja setiap hari langsung dari situs, tanpa buku catatan.",
  },
  {
    judul: "Status yang jelas",
    isi: "Setiap jurnal memiliki status diajukan, disetujui, atau revisi sehingga murid selalu tahu posisi jurnalnya.",
  },
  {
    judul: "Persetujuan guru pembimbing",
    isi: "Guru dapat menyetujui jurnal atau meminta revisi lengkap dengan catatan, kapan saja dan dari perangkat apa pun.",
  },
];

const langkah = [
  {
    judul: "Masuk dengan kode siswa",
    isi: "Gunakan kode pribadi yang diberikan oleh sekolah. Kode bersifat rahasia dan tidak untuk dibagikan.",
  },
  {
    judul: "Tulis jurnal hari ini",
    isi: "Isi tanggal, kegiatan, kompetensi, dan durasi kerja. Satu jurnal untuk satu hari.",
  },
  {
    judul: "Pantau dan perbaiki",
    isi: "Lihat status jurnal. Bila diminta revisi, baca catatan guru lalu ubah dan ajukan kembali.",
  },
];

const aturan = [
  "Tanggal tidak boleh di masa depan dan paling jauh 7 hari ke belakang.",
  "Kegiatan ditulis 30 sampai 500 huruf, kompetensi 3 sampai 60 huruf.",
  "Durasi kerja 1 sampai 10 jam, dalam bilangan bulat.",
  "Jurnal yang sudah disetujui terkunci dan tidak dapat diubah.",
];

const contohStatus = [
  { nama: "Diajukan", gaya: "bg-amber-50 text-amber-800 ring-amber-200" },
  { nama: "Disetujui", gaya: "bg-emerald-50 text-emerald-800 ring-emerald-200" },
  { nama: "Revisi", gaya: "bg-rose-50 text-rose-800 ring-rose-200" },
];

export default function Beranda() {
  return (
    <main className="bg-slate-50 text-slate-900">
      {/* Hero */}
      <section className="border-b border-slate-200 bg-white">
        <div className="mx-auto grid max-w-6xl gap-12 px-4 py-14 sm:px-6 md:py-20 lg:grid-cols-2 lg:items-center lg:px-8">
          <div>
            <p className="text-sm font-semibold uppercase tracking-wider text-blue-700">
              Praktik Kerja Lapangan
            </p>
            <h1 className="mt-3 text-4xl font-bold tracking-tight text-slate-900 sm:text-5xl">
              Jurnal PKL
            </h1>
            <p className="mt-5 max-w-xl text-lg leading-relaxed text-slate-600">
              Aplikasi jurnal harian untuk murid yang sedang PKL. Tulis kegiatan
              setiap hari, pantau statusnya, dan biarkan guru pembimbing
              memeriksanya secara teratur.
            </p>

            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <Link
                href="/masuk"
                className="inline-flex items-center justify-center rounded-lg bg-blue-700 px-6 py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-blue-800 focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-700 focus-visible:ring-offset-2"
              >
                Masuk sebagai murid
              </Link>
              <Link
                href="/login"
                className="inline-flex items-center justify-center rounded-lg border border-slate-300 bg-white px-6 py-3 text-sm font-semibold text-slate-700 transition hover:bg-slate-50 focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-700 focus-visible:ring-offset-2"
              >
                Login admin
              </Link>
            </div>
          </div>

          {/* Ilustrasi kartu jurnal (data fiktif, statis) */}
          <div className="relative">
            <div
              aria-hidden="true"
              className="absolute -inset-4 rounded-3xl bg-gradient-to-br from-blue-100 via-slate-100 to-white"
            />
            <div className="relative rounded-2xl border border-slate-200 bg-white p-6 shadow-lg">
              <div className="flex items-center justify-between">
                <p className="text-sm font-semibold text-slate-900">
                  Contoh daftar jurnal
                </p>
                <p className="text-xs text-slate-500">Data fiktif</p>
              </div>
              <ul className="mt-4 divide-y divide-slate-100">
                {contohStatus.map((s, i) => (
                  <li
                    key={s.nama}
                    className="flex items-center justify-between gap-4 py-3"
                  >
                    <div className="min-w-0">
                      <p className="truncate text-sm font-medium text-slate-800">
                        Jurnal hari ke-{i + 1}
                      </p>
                      <p className="text-xs text-slate-500">
                        Durasi {6 + i} jam
                      </p>
                    </div>
                    <span
                      className={`shrink-0 rounded-full px-3 py-1 text-xs font-medium ring-1 ring-inset ${s.gaya}`}
                    >
                      {s.nama}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Fitur */}
      <section className="mx-auto max-w-6xl px-4 py-14 sm:px-6 md:py-20 lg:px-8">
        <div className="max-w-2xl">
          <h2 className="text-2xl font-bold tracking-tight sm:text-3xl">
            Dirancang agar jurnal tidak terlambat diisi
          </h2>
          <p className="mt-3 text-slate-600">
            Semua jurnal tersimpan dalam satu basis data sehingga mudah
            diperiksa oleh guru pembimbing.
          </p>
        </div>

        <div className="mt-10 grid gap-6 md:grid-cols-3">
          {fitur.map((f) => (
            <div
              key={f.judul}
              className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm"
            >
              <div className="h-1 w-10 rounded-full bg-blue-700" />
              <h3 className="mt-4 text-base font-semibold text-slate-900">
                {f.judul}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-600">
                {f.isi}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Cara kerja */}
      <section className="border-y border-slate-200 bg-white">
        <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6 md:py-20 lg:px-8">
          <h2 className="text-2xl font-bold tracking-tight sm:text-3xl">
            Cara menggunakan
          </h2>
          <ol className="mt-10 grid gap-8 md:grid-cols-3">
            {langkah.map((l, i) => (
              <li key={l.judul} className="flex gap-4">
                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-blue-700 text-sm font-semibold text-white">
                  {i + 1}
                </span>
                <div>
                  <h3 className="text-base font-semibold text-slate-900">
                    {l.judul}
                  </h3>
                  <p className="mt-1 text-sm leading-relaxed text-slate-600">
                    {l.isi}
                  </p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* Aturan */}
      <section className="mx-auto max-w-6xl px-4 py-14 sm:px-6 md:py-20 lg:px-8">
        <div className="grid gap-8 lg:grid-cols-3">
          <div>
            <h2 className="text-2xl font-bold tracking-tight sm:text-3xl">
              Ketentuan pengisian
            </h2>
            <p className="mt-3 text-slate-600">
              Aturan berikut diperiksa oleh sistem setiap kali jurnal disimpan.
            </p>
          </div>
          <ul className="grid gap-3 sm:grid-cols-2 lg:col-span-2">
            {aturan.map((a) => (
              <li
                key={a}
                className="rounded-xl border border-slate-200 bg-white p-5 text-sm leading-relaxed text-slate-700 shadow-sm"
              >
                {a}
              </li>
            ))}
          </ul>
        </div>
      </section>
    </main>
  );
}