import Link from "next/link";
import { wajibAdmin } from "@/lib/auth";
import { supabaseServer } from "@/lib/supabase-server";
import { formatTanggal } from "@/lib/utils";
import type { Jurnal, Siswa, StatusJurnal } from "@/lib/tipe";
import { setujuiJurnal, mintaRevisi } from "@/app/actions/admin";
import StatusBadge from "@/components/status-badge";
import KeluarAdminButton from "@/components/keluar-admin-button";
import RevisiForm from "@/components/revisi-form";

export const metadata = { title: "Admin | Jurnal PKL" };

const STATUS_VALID: StatusJurnal[] = ["diajukan", "disetujui", "revisi"];

export default async function HalamanAdmin({
  searchParams,
}: {
  searchParams: Promise<{ status?: string; siswa?: string }>;
}) {
  await wajibAdmin();

  // Saringan dari URL divalidasi; nilai yang aneh diabaikan.
  const sp = await searchParams;
  const filterStatus = STATUS_VALID.includes(sp.status as StatusJurnal)
    ? (sp.status as StatusJurnal)
    : "";
  const angkaSiswa = Number(sp.siswa);
  const filterSiswa =
    Number.isInteger(angkaSiswa) && angkaSiswa > 0 ? angkaSiswa : 0;

  const db = supabaseServer();
  const [resSiswa, resJurnal] = await Promise.all([
    db
      .from("siswa")
      .select("id, nama, kelas, tempat_pkl, pembimbing")
      .order("nama"),
    db
      .from("jurnal")
      .select(
        "id, siswa_id, tanggal, kegiatan, kompetensi, durasi_jam, status, catatan, dibuat"
      )
      .order("tanggal", { ascending: false }),
  ]);

  if (resSiswa.error || resJurnal.error) {
    return (
      <main className="mx-auto max-w-2xl px-4 py-16 text-center sm:px-6">
        <h1 className="text-2xl font-bold text-slate-900">
          Data tidak dapat ditampilkan
        </h1>
        <p className="mt-2 text-slate-600">
          Terjadi gangguan pada sistem. Muat ulang halaman sebentar lagi.
        </p>
        <div className="mt-6 flex justify-center">
          <KeluarAdminButton />
        </div>
      </main>
    );
  }

  const daftarSiswa = (resSiswa.data ?? []) as Siswa[];
  const semuaJurnal = (resJurnal.data ?? []) as Jurnal[];
  const namaSiswa = new Map(daftarSiswa.map((s) => [s.id, s.nama]));

  const rekap = daftarSiswa.map((s) => {
    const milik = semuaJurnal.filter((j) => j.siswa_id === s.id);
    return {
      ...s,
      jumlah: milik.length,
      jam: milik.reduce((a, j) => a + j.durasi_jam, 0),
      menunggu: milik.filter((j) => j.status === "diajukan").length,
      revisi: milik.filter((j) => j.status === "revisi").length,
    };
  });

  const tampil = semuaJurnal.filter(
    (j) =>
      (!filterStatus || j.status === filterStatus) &&
      (!filterSiswa || j.siswa_id === filterSiswa)
  );

  const ringkasan = [
    { label: "Jumlah siswa", nilai: daftarSiswa.length },
    { label: "Total jurnal", nilai: semuaJurnal.length },
    {
      label: "Menunggu persetujuan",
      nilai: semuaJurnal.filter((j) => j.status === "diajukan").length,
    },
    {
      label: "Total jam",
      nilai: semuaJurnal.reduce((a, j) => a + j.durasi_jam, 0),
    },
  ];

  return (
    <main className="bg-slate-50">
      <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6 lg:px-8">
        {/* Kepala halaman */}
        <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
          <div>
            <p className="text-sm font-semibold uppercase tracking-wider text-blue-700">
              Panel admin
            </p>
            <h1 className="mt-1 text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
              Rekap dan persetujuan jurnal
            </h1>
          </div>
          <div className="flex items-center gap-3">
            <Link
              href="/admin/siswa"
              className="inline-flex items-center justify-center rounded-lg bg-blue-700 px-5 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:bg-blue-800 focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-700 focus-visible:ring-offset-2"
            >
              Kelola siswa
            </Link>
            <KeluarAdminButton />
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

        {/* Rekap per siswa */}
        <h2 className="mt-10 text-lg font-semibold text-slate-900">
          Rekap per siswa
        </h2>
        <div className="mt-4 overflow-x-auto rounded-xl border border-slate-200 bg-white shadow-sm">
          <table className="min-w-full divide-y divide-slate-200 text-sm">
            <thead className="bg-slate-100 text-left text-xs font-semibold uppercase tracking-wide text-slate-600">
              <tr>
                <th className="px-4 py-3">Siswa</th>
                <th className="px-4 py-3">Tempat PKL</th>
                <th className="px-4 py-3 text-right">Jurnal</th>
                <th className="px-4 py-3 text-right">Total jam</th>
                <th className="px-4 py-3 text-right">Menunggu</th>
                <th className="px-4 py-3 text-right">Revisi</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {rekap.length === 0 ? (
                <tr>
                  <td colSpan={6} className="px-4 py-8 text-center text-slate-500">
                    Belum ada siswa. Tambahkan siswa di halaman Kelola siswa.
                  </td>
                </tr>
              ) : (
                rekap.map((r) => (
                  <tr key={r.id}>
                    <td className="px-4 py-3">
                      <Link
                        href={`/admin?siswa=${r.id}`}
                        className="font-medium text-blue-700 hover:underline"
                      >
                        {r.nama}
                      </Link>
                      <p className="text-xs text-slate-500">Kelas {r.kelas}</p>
                    </td>
                    <td className="px-4 py-3 text-slate-700">{r.tempat_pkl}</td>
                    <td className="px-4 py-3 text-right">{r.jumlah}</td>
                    <td className="px-4 py-3 text-right">{r.jam}</td>
                    <td className="px-4 py-3 text-right">{r.menunggu}</td>
                    <td className="px-4 py-3 text-right">{r.revisi}</td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>

        {/* Saringan (lewat URL) */}
        <h2 className="mt-10 text-lg font-semibold text-slate-900">
          Daftar jurnal
        </h2>
        <form
          method="get"
          className="mt-4 flex flex-col gap-3 rounded-xl border border-slate-200 bg-white p-4 shadow-sm sm:flex-row sm:items-end"
        >
          <div className="flex-1">
            <label
              htmlFor="status"
              className="block text-xs font-medium text-slate-600"
            >
              Status
            </label>
            <select
              id="status"
              name="status"
              defaultValue={filterStatus}
              className="mt-1 block w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900 outline-none focus:border-blue-700 focus:ring-2 focus:ring-blue-200"
            >
              <option value="">Semua status</option>
              <option value="diajukan">Diajukan</option>
              <option value="disetujui">Disetujui</option>
              <option value="revisi">Revisi</option>
            </select>
          </div>
          <div className="flex-1">
            <label
              htmlFor="siswa"
              className="block text-xs font-medium text-slate-600"
            >
              Siswa
            </label>
            <select
              id="siswa"
              name="siswa"
              defaultValue={filterSiswa ? String(filterSiswa) : ""}
              className="mt-1 block w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900 outline-none focus:border-blue-700 focus:ring-2 focus:ring-blue-200"
            >
              <option value="">Semua siswa</option>
              {daftarSiswa.map((s) => (
                <option key={s.id} value={s.id}>
                  {s.nama}
                </option>
              ))}
            </select>
          </div>
          <div className="flex gap-2">
            <button
              type="submit"
              className="rounded-lg bg-blue-700 px-5 py-2 text-sm font-semibold text-white transition hover:bg-blue-800"
            >
              Terapkan
            </button>
            <Link
              href="/admin"
              className="rounded-lg border border-slate-300 bg-white px-5 py-2 text-sm font-semibold text-slate-700 transition hover:bg-slate-50"
            >
              Atur ulang
            </Link>
          </div>
        </form>

        {/* Daftar jurnal */}
        {tampil.length === 0 ? (
          <div className="mt-4 rounded-xl border border-dashed border-slate-300 bg-white p-10 text-center text-sm text-slate-600">
            Tidak ada jurnal yang cocok dengan saringan ini.
          </div>
        ) : (
          <ul className="mt-4 space-y-4">
            {tampil.map((j) => (
              <li
                key={j.id}
                className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm"
              >
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div>
                    <p className="text-sm font-semibold text-slate-900">
                      {namaSiswa.get(j.siswa_id) ?? "Siswa tidak dikenal"}
                    </p>
                    <p className="text-xs text-slate-500">
                      {formatTanggal(j.tanggal)} &middot; {j.kompetensi}{" "}
                      &middot; {j.durasi_jam} jam
                    </p>
                  </div>
                  <StatusBadge status={j.status} />
                </div>

                <p className="mt-3 whitespace-pre-line text-sm leading-relaxed text-slate-700">
                  {j.kegiatan}
                </p>

                {j.status === "revisi" && j.catatan && (
                  <div className="mt-4 rounded-lg border border-rose-200 bg-rose-50 p-3">
                    <p className="text-xs font-semibold text-rose-800">
                      Catatan revisi yang dikirim
                    </p>
                    <p className="mt-1 text-sm text-rose-900">{j.catatan}</p>
                  </div>
                )}

                {j.status === "diajukan" && (
                  <div className="mt-4 flex flex-col gap-3 border-t border-slate-100 pt-4 sm:flex-row sm:items-start sm:justify-end">
                    <form action={setujuiJurnal.bind(null, j.id)}>
                      <button
                        type="submit"
                        className="w-full rounded-lg bg-emerald-600 px-4 py-2 text-sm font-semibold text-white transition hover:bg-emerald-700 focus:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500 focus-visible:ring-offset-2 sm:w-auto"
                      >
                        Setujui
                      </button>
                    </form>
                    <RevisiForm aksi={mintaRevisi.bind(null, j.id)} />
                  </div>
                )}
              </li>
            ))}
          </ul>
        )}
      </div>
    </main>
  );
}