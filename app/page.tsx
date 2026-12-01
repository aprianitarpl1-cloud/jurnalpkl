
import Link from "next/link";

const fitur = [
  {
    nomor: "01",
    judul: "Jurnal harian digital",
    isi: "Murid menulis kegiatan, kompetensi, dan durasi kerja setiap hari langsung dari situs, tanpa buku catatan.",
  },
  {
    nomor: "02",
    judul: "Status yang jelas",
    isi: "Setiap jurnal memiliki status diajukan, disetujui, atau revisi sehingga murid selalu tahu posisi jurnalnya.",
  },
  {
    nomor: "03",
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
  { nama: "Diajukan", gaya: "bg-amber-50 text-amber-700 ring-amber-200" },
  { nama: "Disetujui", gaya: "bg-emerald-50 text-emerald-700 ring-emerald-200" },
  { nama: "Revisi", gaya: "bg-rose-50 text-rose-700 ring-rose-200" },
];

export default function Beranda() {
  return (
    <main className="overflow-hidden bg-white text-slate-900">

      {/* Hero */}
      <section className="relative border-b border-slate-200 bg-slate-50">
        <div className="absolute right-0 top-0 h-80 w-80 rounded-full bg-blue-100/50 blur-3xl" />
        <div className="absolute bottom-0 left-0 h-64 w-64 rounded-full bg-indigo-100/40 blur-3xl" />

        <div className="relative mx-auto grid max-w-6xl items-center gap-14 px-5 py-16 sm:px-8 md:py-24 lg:grid-cols-2 lg:px-8">

          <div>
            <div className="inline-flex items-center gap-2 rounded-full border border-blue-200 bg-white px-4 py-2 shadow-sm">
              <span className="h-2 w-2 rounded-full bg-blue-700" />
              <span className="text-xs font-semibold uppercase tracking-wider text-blue-800">
                Praktik Kerja Lapangan
              </span>
            </div>

            <h1 className="mt-7 max-w-xl text-4xl font-bold leading-tight tracking-tight text-slate-950 sm:text-5xl lg:text-6xl">
              Dokumentasikan
              <span className="block text-blue-700">
                Perjalanan PKL
              </span>
              dengan Lebih Mudah.
            </h1>

            <p className="mt-6 max-w-lg text-base leading-8 text-slate-600 sm:text-lg">
              Aplikasi jurnal harian digital untuk membantu murid mencatat
              kegiatan PKL, memantau perkembangan jurnal, dan mendapatkan
              persetujuan dari guru pembimbing dalam satu tempat.
            </p>

            <div className="mt-9 flex flex-col gap-3 sm:flex-row">
              <Link
                href="/masuk"
                className="inline-flex items-center justify-center gap-3 rounded-xl bg-blue-700 px-7 py-4 text-sm font-semibold text-white shadow-lg shadow-blue-700/20 transition hover:-translate-y-0.5 hover:bg-blue-800"
              >
                Mulai Isi Jurnal
                <span aria-hidden="true">→</span>
              </Link>

              <Link
                href="/login"
                className="inline-flex items-center justify-center rounded-xl border border-slate-300 bg-white px-7 py-4 text-sm font-semibold text-slate-700 transition hover:border-blue-300 hover:bg-blue-50"
              >
                Login Admin
              </Link>
            </div>

            <div className="mt-10 flex flex-wrap gap-x-7 gap-y-3 border-t border-slate-200 pt-6">
              <p className="text-xs font-medium text-slate-500">
                <span className="mr-2 text-blue-700">✓</span>
                Pencatatan digital
              </p>
              <p className="text-xs font-medium text-slate-500">
                <span className="mr-2 text-blue-700">✓</span>
                Pemantauan status
              </p>
              <p className="text-xs font-medium text-slate-500">
                <span className="mr-2 text-blue-700">✓</span>
                Pemeriksaan guru
              </p>
            </div>
          </div>

          {/* Preview jurnal */}
          <div className="relative mx-auto w-full max-w-lg">
            <div className="absolute -inset-5 rounded-[2rem] bg-gradient-to-br from-blue-200/70 to-indigo-100/40 blur-2xl" />

            <div className="relative rounded-2xl border border-slate-200 bg-white p-5 shadow-2xl shadow-slate-300/40 sm:p-7">

              <div className="flex items-center justify-between border-b border-slate-100 pb-5">
                <div>
                  <p className="text-xs font-medium text-slate-400">
                    DASHBOARD MURID
                  </p>
                  <h2 className="mt-1 text-lg font-bold text-slate-900">
                    Ringkasan Jurnal
                  </h2>
                </div>

                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-blue-50 text-lg font-bold text-blue-700">
                  J
                </div>
              </div>

              <div className="mt-6 grid grid-cols-2 gap-3">
                <div className="rounded-xl bg-blue-50 p-4">
                  <p className="text-xs font-medium text-blue-700">
                    Sistem Jurnal
                  </p>
                  <p className="mt-2 text-xl font-bold text-slate-900">
                    Digital
                  </p>
                  <p className="mt-1 text-xs text-slate-500">
                    Pencatatan harian
                  </p>
                </div>

                <div className="rounded-xl bg-slate-50 p-4">
                  <p className="text-xs font-medium text-slate-500">
                    Pemeriksaan
                  </p>
                  <p className="mt-2 text-xl font-bold text-slate-900">
                    Guru
                  </p>
                  <p className="mt-1 text-xs text-slate-500">
                    Pembimbing PKL
                  </p>
                </div>
              </div>

              <div className="mt-7">
                <div className="flex items-center justify-between">
                  <h3 className="text-sm font-bold text-slate-900">
                    Contoh daftar jurnal
                  </h3>
                  <span className="rounded-md bg-slate-100 px-2 py-1 text-[10px] font-medium text-slate-500">
                    DATA FIKTIF
                  </span>
                </div>

                <ul className="mt-3 divide-y divide-slate-100">
                  {contohStatus.map((s, i) => (
                    <li
                      key={s.nama}
                      className="flex items-center justify-between gap-3 py-4"
                    >
                      <div className="flex min-w-0 items-center gap-3">
                        <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-slate-100 text-sm font-bold text-slate-600">
                          {String(i + 1).padStart(2, "0")}
                        </div>
                        <div className="min-w-0">
                          <p className="truncate text-sm font-semibold text-slate-800">
                            Jurnal hari ke-{i + 1}
                          </p>
                          <p className="mt-1 text-xs text-slate-500">
                            Durasi {6 + i} jam
                          </p>
                        </div>
                      </div>

                      <span
                        className={`shrink-0 rounded-full px-3 py-1.5 text-xs font-semibold ring-1 ring-inset ${s.gaya}`}
                      >
                        {s.nama}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-3 rounded-xl border border-blue-100 bg-blue-50/70 p-4">
                <p className="text-xs font-semibold text-blue-900">
                  Informasi jurnal
                </p>
                <p className="mt-1 text-xs leading-relaxed text-blue-800">
                  Pantau setiap pengajuan dan perhatikan catatan guru apabila
                  jurnal memerlukan revisi.
                </p>
              </div>
            </div>

            <div className="absolute -bottom-5 -left-5 hidden rounded-xl border border-slate-200 bg-white px-5 py-3 shadow-lg sm:block">
              <p className="text-xs font-semibold text-slate-800">
                Praktis dan terorganisir
              </p>
              <p className="mt-1 text-[11px] text-slate-500">
                Semua jurnal dalam satu sistem
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Fitur */}
      <section className="mx-auto max-w-6xl px-5 py-20 sm:px-8 md:py-24">
        <div className="flex flex-col justify-between gap-5 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-blue-700">
              Fitur utama
            </p>
            <h2 className="mt-3 text-3xl font-bold tracking-tight text-slate-950 sm:text-4xl">
              Semua kebutuhan jurnal PKL dalam satu sistem.
            </h2>
          </div>

          <p className="max-w-sm text-sm leading-7 text-slate-500">
            Dirancang untuk membuat proses pencatatan, pemantauan, dan
            pemeriksaan jurnal menjadi lebih teratur.
          </p>
        </div>

        <div className="mt-12 grid gap-5 md:grid-cols-3">
          {fitur.map((f) => (
            <div
              key={f.judul}
              className="group rounded-2xl border border-slate-200 bg-white p-7 transition duration-300 hover:-translate-y-1 hover:border-blue-200 hover:shadow-xl hover:shadow-slate-200/60"
            >
              <span className="text-sm font-bold tracking-widest text-blue-700">
                {f.nomor}
              </span>

              <div className="mt-6 h-1 w-12 rounded-full bg-blue-700 transition-all duration-300 group-hover:w-20" />

              <h3 className="mt-6 text-lg font-bold text-slate-900">
                {f.judul}
              </h3>

              <p className="mt-3 text-sm leading-7 text-slate-600">
                {f.isi}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Cara menggunakan */}
      <section className="border-y border-slate-200 bg-slate-50">
        <div className="mx-auto max-w-6xl px-5 py-20 sm:px-8 md:py-24">
          <div className="max-w-2xl">
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-blue-700">
              Panduan penggunaan
            </p>
            <h2 className="mt-3 text-3xl font-bold tracking-tight text-slate-950 sm:text-4xl">
              Tiga langkah sederhana untuk memulai.
            </h2>
            <p className="mt-4 text-sm leading-7 text-slate-600">
              Ikuti proses berikut agar kegiatan PKL tercatat dengan baik
              dan dapat diperiksa oleh guru pembimbing.
            </p>
          </div>

          <ol className="mt-12 grid gap-6 md:grid-cols-3">
            {langkah.map((l, i) => (
              <li
                key={l.judul}
                className="relative rounded-2xl border border-slate-200 bg-white p-7 shadow-sm"
              >
                <div className="flex items-center justify-between">
                  <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-blue-700 text-base font-bold text-white">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <span className="text-3xl font-bold text-slate-100">
                    0{i + 1}
                  </span>
                </div>

                <h3 className="mt-7 text-base font-bold text-slate-900">
                  {l.judul}
                </h3>

                <p className="mt-3 text-sm leading-7 text-slate-600">
                  {l.isi}
                </p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* Aturan */}
      <section className="mx-auto max-w-6xl px-5 py-20 sm:px-8 md:py-24">
        <div className="grid gap-10 lg:grid-cols-3 lg:items-start">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-blue-700">
              Ketentuan sistem
            </p>

            <h2 className="mt-3 text-3xl font-bold tracking-tight text-slate-950">
              Ketentuan pengisian jurnal.
            </h2>

            <p className="mt-4 text-sm leading-7 text-slate-600">
              Setiap jurnal akan diperiksa berdasarkan ketentuan berikut
              untuk menjaga kelengkapan dan konsistensi data.
            </p>
          </div>

          <ul className="grid gap-4 sm:grid-cols-2 lg:col-span-2">
            {aturan.map((a, i) => (
              <li
                key={a}
                className="flex gap-4 rounded-xl border border-slate-200 bg-white p-5 transition hover:border-blue-200 hover:shadow-md"
              >
                <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-blue-50 text-xs font-bold text-blue-700">
                  {String(i + 1).padStart(2, "0")}
                </span>

                <p className="text-sm leading-7 text-slate-700">
                  {a}
                </p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* CTA */}
      <section className="px-5 pb-20 sm:px-8 md:pb-24">
        <div className="relative mx-auto max-w-6xl overflow-hidden rounded-3xl bg-blue-800 px-7 py-12 text-center sm:px-12 sm:py-16">
          <div className="absolute -right-16 -top-24 h-64 w-64 rounded-full border-[35px] border-white/5" />
          <div className="absolute -bottom-32 -left-16 h-72 w-72 rounded-full border-[35px] border-white/5" />

          <div className="relative">
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-blue-200">
              Jurnal PKL Digital
            </p>

            <h2 className="mx-auto mt-4 max-w-2xl text-3xl font-bold leading-tight text-white sm:text-4xl">
              Mulai dokumentasikan kegiatan PKL kamu.
            </h2>

            <p className="mx-auto mt-4 max-w-xl text-sm leading-7 text-blue-100">
              Catat kegiatan harian dengan lebih mudah dan pantau proses
              pemeriksaan jurnal melalui satu platform.
            </p>

            <Link
              href="/masuk"
              className="mt-8 inline-flex items-center gap-3 rounded-xl bg-white px-7 py-4 text-sm font-bold text-blue-800 transition hover:-translate-y-0.5 hover:bg-blue-50"
            >
              Masuk sebagai murid
              <span aria-hidden="true">→</span>
            </Link>
          </div>
        </div>
      </section>

    </main>
  );
}
