import Link from "next/link";
import { wajibMurid } from "@/lib/auth";
import { supabaseServer } from "@/lib/supabase-server";
import { formatTanggal } from "@/lib/utils";
import type { Jurnal, Siswa } from "@/lib/tipe";
import StatusBadge from "@/components/status-badge";
import KeluarMuridButton from "@/components/keluar-murid-button";

export const metadata = { title: "Jurnal Saya | Jurnal PKL" };

export default async function HalamanJurnal() {
  const sesi = await wajibMurid();
  const db = supabaseServer();

  const [resSiswa, resJurnal] = await Promise.all([
    db
      .from("siswa")
      .select("id, nama, kelas, tempat_pkl, pembimbing")
      .eq("id", sesi.siswaId)
      .maybeSingle(),
    db
      .from("jurnal")
      .select(
        "id, siswa_id, tanggal, kegiatan, kompetensi, durasi_jam, status, catatan, dibuat"
      )
      .eq("siswa_id", sesi.siswaId)
      .order("tanggal", { ascending: false }),
  ]);

  const siswa = resSiswa.data as Siswa | null;

  if (resSiswa.error || resJurnal.error || !siswa) {
    return (
      <main className="mx-auto max-w-2xl px-4 py-16 text-center sm:px-6">
        <h1 className="text-2xl font-bold text-slate-900">
          Data tidak dapat ditampilkan
        </h1>
        <p className="mt-2 text-slate-600">
          Terjadi gangguan atau akun Anda tidak ditemukan. Silakan keluar lalu
          masuk kembali.
        </p>
        <div className="mt-6 flex justify-center">
          <KeluarMuridButton />
        </div>
      </main>
    );
  }

  const daftar = (resJurnal.data ?? []) as Jurnal[];
  const totalJam = daftar.reduce((a, j) => a + j.durasi_jam, 0);
  const menunggu = daftar.filter((j) => j.status === "diajukan").length;
  const perluRevisi = daftar.filter((j) => j.status === "revisi").length;

  const ringkasan = [
    { label: "Total jurnal", nilai: daftar.length },
    { label: "Total jam", nilai: totalJam },
    { label: "Menunggu persetujuan", nilai: menunggu },
    { label: "Perlu revisi", nilai: perluRevisi },
  ];

  return (
    <main className="bg-slate-50">
      <div className="mx-auto max-w-5xl px-4 py-10 sm:px-6 lg:px-8">
        {/* Kepala halaman */}
        <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
          <div>
            <p className="text-sm font-semibold uppercase tracking-wider text-blue-700">
              Jurnal PKL
            </p>
            <h1 className="mt-1 text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
              {siswa.nama}
            </h1>
            <p className="mt-1 text-sm text-slate-600">
              Kelas {siswa.kelas} &middot; {siswa.tempat_pkl} &middot;
              Pembimbing: {siswa.pembimbing}
            </p>
          </div>
          <div className="flex items-center gap-3">
            <Link
              href="/jurnal/baru"
              className="inline-flex items-center justify-center rounded-lg bg-blue-700 px-5 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:bg-blue-800 focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-700 focus-visible:ring-offset-2"
            >
              Tulis jurnal baru
            </Link>
            <KeluarMuridButton />
          </div>
        </div>

        {/* Ringkasan */}
        <dl className="mt-8 grid grid-cols-2 gap-4 lg:grid-cols-4">
          {ringkasan.map((r) => (
            <div
              key={r.label}
              className="rounded-xl border border-slate-200 bg-white p-4 shadow-sm"
            >
              <dt className="text-xs font-medium text-slate-500">{r.label}</dt>
              <dd className="mt-1 text-2xl font-bold text-slate-900">
                {r.nilai}
              </dd>
            </div>
          ))}
        </dl>

        {/* Daftar jurnal */}
        <h2 className="mt-10 text-lg font-semibold text-slate-900">
          Daftar jurnal
        </h2>

        {daftar.length === 0 ? (
          <div className="mt-4 rounded-xl border border-dashed border-slate-300 bg-white p-10 text-center">
            <p className="text-sm text-slate-600">
              Belum ada jurnal. Mulai dengan menulis jurnal untuk hari ini.
            </p>
            <Link
              href="/jurnal/baru"
              className="mt-4 inline-flex rounded-lg bg-blue-700 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-blue-800"
            >
              Tulis jurnal pertama
            </Link>
          </div>
        ) : (
          <ul className="mt-4 space-y-4">
            {daftar.map((j) => (
              <li
                key={j.id}
                className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm"
              >
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div>
                    <p className="text-sm font-semibold text-slate-900">
                      {formatTanggal(j.tanggal)}
                    </p>
                    <p className="text-xs text-slate-500">
                      {j.kompetensi} &middot; {j.durasi_jam} jam
                    </p>
                  </div>
                  <StatusBadge status={j.status} />
                </div>

                <p className="mt-3 line-clamp-3 whitespace-pre-line text-sm leading-relaxed text-slate-700">
                  {j.kegiatan}
                </p>

                {j.status === "revisi" && j.catatan && (
                  <div className="mt-4 rounded-lg border border-rose-200 bg-rose-50 p-3">
                    <p className="text-xs font-semibold text-rose-800">
                      Catatan revisi dari guru
                    </p>
                    <p className="mt-1 text-sm text-rose-900">{j.catatan}</p>
                  </div>
                )}

                <div className="mt-4 flex justify-end">
                  {j.status === "disetujui" ? (
                    <span className="text-xs font-medium text-slate-500">
                      Terkunci karena sudah disetujui
                    </span>
                  ) : (
                    <Link
                      href={`/jurnal/${j.id}/ubah`}
                      className="text-sm font-semibold text-blue-700 hover:underline"
                    >
                      Ubah jurnal
                    </Link>
                  )}
                </div>
              </li>
            ))}
          </ul>
        )}
      </div>
    </main>
  );
}