import Link from "next/link";
import { wajibAdmin } from "@/lib/auth";
import { supabaseServer } from "@/lib/supabase-server";
import { hapusSiswa } from "@/app/actions/admin";
import TambahSiswaForm from "@/components/tambah-siswa-form";
import HapusSiswaForm from "@/components/hapus-siswa-form";

export const metadata = { title: "Kelola Siswa | Jurnal PKL" };

type BarisSiswa = {
  id: number;
  nama: string;
  kelas: string;
  tempat_pkl: string;
  pembimbing: string;
  kode: string;
};

export default async function HalamanKelolaSiswa() {
  await wajibAdmin();

  // Kode siswa hanya dibaca di halaman admin ini.
  const { data, error } = await supabaseServer()
    .from("siswa")
    .select("id, nama, kelas, tempat_pkl, pembimbing, kode")
    .order("nama");

  const daftar = (data ?? []) as BarisSiswa[];

  return (
    <main className="bg-slate-50">
      <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6 lg:px-8">
        <Link
          href="/admin"
          className="text-sm font-medium text-blue-700 hover:underline"
        >
          Kembali ke panel admin
        </Link>
        <h1 className="mt-3 text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
          Kelola siswa
        </h1>
        <p className="mt-2 text-sm text-slate-600">
          Tambahkan siswa dan bagikan kode masuknya secara pribadi. Siswa yang
          sudah punya jurnal tidak dapat dihapus.
        </p>

        <section className="mt-6 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8">
          <h2 className="mb-5 text-lg font-semibold text-slate-900">
            Tambah siswa
          </h2>
          <TambahSiswaForm />
        </section>

        <h2 className="mt-10 text-lg font-semibold text-slate-900">
          Daftar siswa
        </h2>

        {error ? (
          <p role="alert" className="mt-4 text-sm text-rose-700">
            Terjadi gangguan pada sistem. Muat ulang halaman sebentar lagi.
          </p>
        ) : (
          <div className="mt-4 overflow-x-auto rounded-xl border border-slate-200 bg-white shadow-sm">
            <table className="min-w-full divide-y divide-slate-200 text-sm">
              <thead className="bg-slate-100 text-left text-xs font-semibold uppercase tracking-wide text-slate-600">
                <tr>
                  <th className="px-4 py-3">Nama</th>
                  <th className="px-4 py-3">Kelas</th>
                  <th className="px-4 py-3">Tempat PKL</th>
                  <th className="px-4 py-3">Pembimbing</th>
                  <th className="px-4 py-3">Kode masuk</th>
                  <th className="px-4 py-3 text-right">Aksi</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {daftar.length === 0 ? (
                  <tr>
                    <td colSpan={6} className="px-4 py-8 text-center text-slate-500">
                      Belum ada siswa.
                    </td>
                  </tr>
                ) : (
                  daftar.map((s) => (
                    <tr key={s.id}>
                      <td className="px-4 py-3 font-medium text-slate-900">
                        {s.nama}
                      </td>
                      <td className="px-4 py-3 text-slate-700">{s.kelas}</td>
                      <td className="px-4 py-3 text-slate-700">{s.tempat_pkl}</td>
                      <td className="px-4 py-3 text-slate-700">{s.pembimbing}</td>
                      <td className="px-4 py-3">
                        <code className="rounded bg-slate-100 px-2 py-1 text-xs tracking-wider text-slate-800">
                          {s.kode}
                        </code>
                      </td>
                      <td className="px-4 py-3">
                        <HapusSiswaForm
                          aksi={hapusSiswa.bind(null, s.id)}
                          nama={s.nama}
                        />
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </main>
  );
}