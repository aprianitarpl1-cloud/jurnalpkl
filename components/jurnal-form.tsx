"use client";

import { useActionState } from "react";
import Link from "next/link";
import type { HasilAksi } from "@/lib/validasi";

type Nilai = {
  tanggal: string;
  kegiatan: string;
  kompetensi: string;
  durasi_jam: string;
};

type Props = {
  aksi: (state: HasilAksi, formData: FormData) => Promise<HasilAksi>;
  awal: Nilai;
  tanggalMin: string;
  tanggalMaks: string;
  labelTombol: string;
};

const kosong: HasilAksi = { ok: false };

function kelasInput(galat?: string) {
  return `mt-2 block w-full rounded-lg border bg-white px-4 py-3 text-sm text-slate-900 shadow-sm outline-none transition placeholder:text-slate-400 focus:ring-2 ${
    galat
      ? "border-rose-400 focus:ring-rose-300"
      : "border-slate-300 focus:border-blue-700 focus:ring-blue-200"
  }`;
}

function Kolom({
  id,
  label,
  galat,
  bantuan,
  children,
}: {
  id: string;
  label: string;
  galat?: string;
  bantuan: string;
  children: React.ReactNode;
}) {
  return (
    <div>
      <label htmlFor={id} className="block text-sm font-medium text-slate-800">
        {label}
      </label>
      {children}
      {galat ? (
        <p id={`${id}-galat`} role="alert" className="mt-2 text-sm text-rose-700">
          {galat}
        </p>
      ) : (
        <p id={`${id}-bantuan`} className="mt-2 text-xs text-slate-500">
          {bantuan}
        </p>
      )}
    </div>
  );
}

export default function JurnalForm({
  aksi,
  awal,
  tanggalMin,
  tanggalMaks,
  labelTombol,
}: Props) {
  const [hasil, formAksi, memproses] = useActionState(aksi, kosong);
  const n = { ...awal, ...(hasil.nilai ?? {}) };
  const g = hasil.galat ?? {};

  const desc = (id: string, galat?: string) =>
    galat ? `${id}-galat` : `${id}-bantuan`;

  return (
    <form action={formAksi} className="space-y-6" noValidate>
      {hasil.pesan && (
        <div
          role="alert"
          className="rounded-lg border border-rose-200 bg-rose-50 px-4 py-3 text-sm text-rose-800"
        >
          {hasil.pesan}
        </div>
      )}

      <div className="grid gap-6 sm:grid-cols-2">
        <Kolom
          id="tanggal"
          label="Tanggal"
          galat={g.tanggal}
          bantuan="Tidak boleh di masa depan, paling jauh 7 hari ke belakang."
        >
          <input
            id="tanggal"
            name="tanggal"
            type="date"
            min={tanggalMin}
            max={tanggalMaks}
            defaultValue={n.tanggal}
            aria-invalid={g.tanggal ? true : undefined}
            aria-describedby={desc("tanggal", g.tanggal)}
            className={kelasInput(g.tanggal)}
          />
        </Kolom>

        <Kolom
          id="durasi_jam"
          label="Durasi kerja (jam)"
          galat={g.durasi_jam}
          bantuan="Bilangan bulat, 1 sampai 10 jam."
        >
          <input
            id="durasi_jam"
            name="durasi_jam"
            type="number"
            inputMode="numeric"
            min={1}
            max={10}
            step={1}
            defaultValue={n.durasi_jam}
            aria-invalid={g.durasi_jam ? true : undefined}
            aria-describedby={desc("durasi_jam", g.durasi_jam)}
            className={kelasInput(g.durasi_jam)}
          />
        </Kolom>
      </div>

      <Kolom
        id="kompetensi"
        label="Kompetensi yang dilatih"
        galat={g.kompetensi}
        bantuan="3 sampai 60 huruf."
      >
        <input
          id="kompetensi"
          name="kompetensi"
          type="text"
          defaultValue={n.kompetensi}
          placeholder="Contoh: Pemasangan jaringan LAN"
          aria-invalid={g.kompetensi ? true : undefined}
          aria-describedby={desc("kompetensi", g.kompetensi)}
          className={kelasInput(g.kompetensi)}
        />
      </Kolom>

      <Kolom
        id="kegiatan"
        label="Kegiatan"
        galat={g.kegiatan}
        bantuan="Jelaskan pekerjaan yang dilakukan, 30 sampai 500 huruf."
      >
        <textarea
          id="kegiatan"
          name="kegiatan"
          rows={6}
          defaultValue={n.kegiatan}
          aria-invalid={g.kegiatan ? true : undefined}
          aria-describedby={desc("kegiatan", g.kegiatan)}
          className={kelasInput(g.kegiatan)}
        />
      </Kolom>

      <div className="flex flex-col-reverse gap-3 sm:flex-row sm:justify-end">
        <Link
          href="/jurnal"
          className="inline-flex items-center justify-center rounded-lg border border-slate-300 bg-white px-6 py-3 text-sm font-semibold text-slate-700 transition hover:bg-slate-50 focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-700 focus-visible:ring-offset-2"
        >
          Batal
        </Link>
        <button
          type="submit"
          disabled={memproses}
          className="inline-flex items-center justify-center rounded-lg bg-blue-700 px-6 py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-blue-800 focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-700 focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-60"
        >
          {memproses ? "Menyimpan..." : labelTombol}
        </button>
      </div>
    </form>
  );
}