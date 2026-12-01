"use client";

import { useActionState } from "react";
import { masuk } from "@/app/actions/murid";
import type { HasilAksi } from "@/lib/validasi";

const awal: HasilAksi = { ok: false };

export default function MasukForm() {
  const [hasil, aksi, memproses] = useActionState(masuk, awal);
  const galatKode = hasil.galat?.kode;

  return (
    <form action={aksi} className="space-y-5" noValidate>
      {hasil.pesan && (
        <div
          role="alert"
          className="rounded-lg border border-rose-200 bg-rose-50 px-4 py-3 text-sm text-rose-800"
        >
          {hasil.pesan}
        </div>
      )}

      <div>
        <label
          htmlFor="kode"
          className="block text-sm font-medium text-slate-800"
        >
          Kode siswa
        </label>
        <input
          id="kode"
          name="kode"
          type="text"
          autoComplete="off"
          autoCapitalize="characters"
          spellCheck={false}
          defaultValue={hasil.nilai?.kode ?? ""}
          aria-invalid={galatKode ? true : undefined}
          aria-describedby={galatKode ? "kode-galat" : "kode-bantuan"}
          placeholder="Contoh: PKL-A1N1"
          className={`mt-2 block w-full rounded-lg border bg-white px-4 py-3 text-sm uppercase tracking-wider text-slate-900 shadow-sm outline-none transition placeholder:normal-case placeholder:tracking-normal placeholder:text-slate-400 focus:ring-2 ${
            galatKode
              ? "border-rose-400 focus:ring-rose-300"
              : "border-slate-300 focus:border-blue-700 focus:ring-blue-200"
          }`}
        />
        {galatKode ? (
          <p id="kode-galat" role="alert" className="mt-2 text-sm text-rose-700">
            {galatKode}
          </p>
        ) : (
          <p id="kode-bantuan" className="mt-2 text-xs text-slate-500">
            Kode diberikan oleh sekolah dan bersifat rahasia.
          </p>
        )}
      </div>

      <button
        type="submit"
        disabled={memproses}
        className="inline-flex w-full items-center justify-center rounded-lg bg-blue-700 px-6 py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-blue-800 focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-700 focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-60"
      >
        {memproses ? "Memproses..." : "Masuk"}
      </button>
    </form>
  );
}