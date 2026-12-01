import Link from "next/link";
import { wajibMurid } from "@/lib/auth";
import { hariIni, geserHari } from "@/lib/utils";
import { buatJurnal } from "@/app/actions/jurnal";
import JurnalForm from "@/components/jurnal-form";

export const metadata = { title: "Jurnal Baru | Jurnal PKL" };

export default async function JurnalBaru() {
  await wajibMurid();
  const hari = hariIni();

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
          Tulis jurnal baru
        </h1>
        <p className="mt-2 text-sm text-slate-600">
          Satu jurnal untuk satu hari. Pastikan setiap kolom terisi sesuai
          ketentuan.
        </p>

        <div className="mt-6 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8">
          <JurnalForm
            aksi={buatJurnal}
            awal={{ tanggal: hari, kegiatan: "", kompetensi: "", durasi_jam: "" }}
            tanggalMin={geserHari(hari, -7)}
            tanggalMaks={hari}
            labelTombol="Simpan jurnal"
          />
        </div>
      </div>
    </main>
  );
}