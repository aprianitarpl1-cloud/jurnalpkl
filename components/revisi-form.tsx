"use client";

import { useActionState } from "react";
import type { HasilAksi } from "@/lib/validasi";

type Props = {
  aksi: (state: HasilAksi, formData: FormData) => Promise<HasilAksi>;
};

const awal: HasilAksi = { ok: false };

export default function RevisiForm({ aksi }: Props) {
  const [hasil, formAksi, memproses] = useActionState(aksi, awal);
  const galat = hasil.galat?.catatan;

  return (
    <details className="group w-full sm:w-auto sm:min-w-[22rem]">
      <summary className="cursor-pointer list-none rounded-lg border border-rose-300 bg-white px-4 py-2 text-center text-sm font-semibold text-rose-700 transition hover:bg-rose-50 focus:outline-none focus-visible:ring-2 focus-visible:ring-rose-400">
        Minta revisi
      </summary>

      <form action={formAksi} className="mt-3 space-y-3" noValidate>
        {hasil.pesan && !hasil.ok && (
          <p role="alert" className="text-sm text-rose-700">
            {hasil.pesan}
          </p>
        )}
        <div>
          <label
            htmlFor="catatan"
            className="block text-xs font-medium text-slate-700"
          >
            Catatan untuk murid (minimal 5 huruf)
          </label>
          <textarea
            name="catatan"
            rows={3}
            defaultValue={hasil.nilai?.catatan ?? ""}
            aria-invalid={galat ? true : undefined}
            className={`mt-1 block w-full rounded-lg border bg-white px-3 py-2 text-sm text-slate-900 outline-none focus:ring-2 ${
              galat
                ? "border-rose-400 focus:ring-rose-300"
                : "border-slate-300 focus:border-blue-700 focus:ring-blue-200"
            }`}
          />
          {galat && (
            <p role="alert" className="mt-1 text-xs text-rose-700">
              {galat}
            </p>
          )}
        </div>
        <button
          type="submit"
          disabled={memproses}
          className="rounded-lg bg-rose-600 px-4 py-2 text-sm font-semibold text-white transition hover:bg-rose-700 disabled:cursor-not-allowed disabled:opacity-60"
        >
          {memproses ? "Mengirim..." : "Kirim revisi"}
        </button>
      </form>
    </details>
  );
}