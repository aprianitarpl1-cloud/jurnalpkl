import Link from "next/link";

export default function TidakDitemukan() {
  return (
    <main className="flex min-h-[60vh] items-center justify-center bg-slate-50 px-4 py-16">
      <div className="max-w-md text-center">
        <p className="text-sm font-semibold uppercase tracking-wider text-blue-700">
          404
        </p>
        <h1 className="mt-2 text-2xl font-bold text-slate-900">
          Halaman tidak ditemukan
        </h1>
        <p className="mt-2 text-sm text-slate-600">
          Halaman yang Anda cari tidak ada atau bukan milik Anda.
        </p>
        <Link
          href="/"
          className="mt-6 inline-flex rounded-lg bg-blue-700 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-blue-800"
        >
          Kembali ke beranda
        </Link>
      </div>
    </main>
  );
}