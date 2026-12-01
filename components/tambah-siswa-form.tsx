"use client";

import { useActionState } from "react";
import { tambahSiswa } from "@/app/actions/admin";
import type { HasilAksi } from "@/lib/validasi";

const awal: HasilAksi = { ok: false };

const kolom = [
  { name: "nama", label: "Nama lengkap", hint: "3 sampai 40 huruf" },
  { name: "kelas", label: "Kelas", hint: "Contoh: XII RPL 1" },
  { name: "tempat_pkl", label: "Tempat PKL", hint: "Nama perusahaan atau instansi" },
  { name: "pembimbing", label: "Guru pembimbing", hint: "Nama pembimbing" },
] as const;

export default function TambahSiswaForm() {
  const [hasil, aksi, memproses] = useActionState(tambahSiswa, awal);
  const g = hasil.galat ?? {};

  return (
    <form action={aksi} className="space-y-5" noValidate>
      {hasil.pesan && (
        <div
          role={hasil.ok ? "status" : "alert"}
          className={`rounded-lg border px-4 py-3 text-sm ${
            hasil.ok
              ? "border-emerald-200 bg-emerald-50 text-emerald-800"
              : "border-rose-200 bg-rose-50 text-rose-800"
          }`}
        >
          {hasil.pesan}
        </div>
      )}

      <div className="grid gap-5 sm:grid-cols-2">
        {kolom.map((k) => (
          <div key={k.name}>
            <label
              htmlFor={k.name}
              className="block text-sm font-medium text-slate-800"
            >
              {k.label}
            </label>
            <input
              id={k.name}
              name={k.name}
              type="text"
              defaultValue={hasil.nilai?.[k.name] ?? ""}
              aria-invalid={g[k.name] ? true : undefined}
              className={`mt-2 block w-full rounded-lg border bg-white px-4 py-2.5 text-sm text-slate-900 shadow-sm outline-none transition focus:ring-2 ${
                g[k.name]
                  ? "border-rose-400 focus:ring-rose-300"
                  : "border-slate-300 focus:border-blue-700 focus:ring-blue-200"
              }`}
            />
            {g[k.name] ? (
              <p role="alert" className="mt-1.5 text-sm text-rose-700">
                {g[k.name]}
              </p>
            ) : (
              <p className="mt-1.5 text-xs text-slate-500">{k.hint}</p>
            )}
          </div>
        ))}
      </div>

      <p className="text-xs text-slate-500">
        Kode masuk siswa dibuat acak secara otomatis setelah data disimpan.
      </p>

      <div className="flex justify-end">
        <button
          type="submit"
          disabled={memproses}
          className="inline-flex items-center justify-center rounded-lg bg-blue-700 px-6 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:bg-blue-800 focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-700 focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-60"
        >
          {memproses ? "Menyimpan..." : "Tambah siswa"}
        </button>
      </div>
    </form>
  );
}