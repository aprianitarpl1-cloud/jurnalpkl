import Link from "next/link";
import { notFound } from "next/navigation";
import { wajibMurid } from "@/lib/auth";
import { supabaseServer } from "@/lib/supabase-server";
import { hariIni, geserHari } from "@/lib/utils";
import { ubahJurnal } from "@/app/actions/jurnal";
import type { Jurnal } from "@/lib/tipe";
import JurnalForm from "@/components/jurnal-form";

export const metadata = { title: "Ubah Jurnal | Jurnal PKL" };

export default async function UbahJurnal({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const sesi = await wajibMurid();

  const idJurnal = Number(id);
  if (!Number.isInteger(idJurnal) || idJurnal <= 0) notFound();

  // Hanya jurnal milik sendiri; milik siswa lain atau tidak ada => 404.
  const { data, error } = await supabaseServer()
    .from("jurnal")
    .select(
      "id, siswa_id, tanggal, kegiatan, kompetensi, durasi_jam, status, catatan, dibuat"
    )
    .eq("id", idJurnal)
    .eq("siswa_id", sesi.siswaId)
    .maybeSingle();

  if (error) {
    return (
      <main className="mx-auto max-w-2xl px-4 py-16 text-center sm:px-6">
        <h1 className="text-2xl font-bold text-slate-900">
          Data tidak dapat ditampilkan
        </h1>
        <p className="mt-2 text-slate-600">
          Terjadi gangguan pada sistem. Silakan coba lagi sebentar lagi.
        </p>
        <Link
          href="/jurnal"
          className="mt-6 inline-flex text-sm font-semibold text-blue-700 hover:underline"
        >
          Kembali ke daftar jurnal
        </Link>
      </main>
    );
  }
  if (!data) notFound();

  const jurnal = data as Jurnal;

  if (jurnal.status === "disetujui") {
    return (
      <main className="mx-auto max-w-2xl px-4 py-16 text-center sm:px-6">
        <h1 className="text-2xl font-bold text-slate-900">
          Jurnal sudah disetujui
        </h1>
        <p className="mt-2 text-slate-600">
          Jurnal yang sudah disetujui terkunci dan tidak dapat diubah.
        </p>
        <Link
          href="/jurnal"
          className="mt-6 inline-flex rounded-lg bg-blue-700 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-blue-800"
        >
          Kembali ke daftar jurnal
        </Link>
      </main>
    );
  }

  const hari = hariIni();
  const batasBawah = geserHari(hari, -7);
  const tanggalMin = jurnal.tanggal < batasBawah ? jurnal.tanggal : batasBawah;

  return (
    <main className="bg-slate-50">
      <div className="mx-auto max-w-2xl px-4 py-10 sm:px-6">
        <Link
          href="/jurnal"
          className="text-sm font-medium text-blue-700 hover:underline"
        >
          Kembali ke daftar jurnal
        </Link>
        <h1 className="mt-3 text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
          Ubah jurnal
        </h1>
        <p className="mt-2 text-sm text-slate-600">
          Setelah disimpan, jurnal diajukan kembali dan catatan guru dihapus.
        </p>

        {jurnal.status === "revisi" && jurnal.catatan && (
          <div className="mt-6 rounded-lg border border-rose-200 bg-rose-50 p-4">
            <p className="text-xs font-semibold text-rose-800">
              Catatan revisi dari guru
            </p>
            <p className="mt-1 text-sm text-rose-900">{jurnal.catatan}</p>
          </div>
        )}

        <div className="mt-6 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8">
          <JurnalForm
            aksi={ubahJurnal.bind(null, jurnal.id)}
            awal={{
              tanggal: jurnal.tanggal,
              kegiatan: jurnal.kegiatan,
              kompetensi: jurnal.kompetensi,
              durasi_jam: String(jurnal.durasi_jam),
            }}
            tanggalMin={tanggalMin}
            tanggalMaks={hari}
            labelTombol="Simpan perubahan"
          />
        </div>
      </div>
    </main>
  );
}