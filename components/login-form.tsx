"use client";

import { useActionState } from "react";
import { loginAdmin } from "@/app/actions/admin";
import type { HasilAksi } from "@/lib/validasi";

const awal: HasilAksi = { ok: false };

export default function LoginForm() {
  const [hasil, aksi, memproses] = useActionState(loginAdmin, awal);
  const galat = hasil.galat?.sandi;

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
          htmlFor="sandi"
          className="block text-sm font-medium text-slate-800"
        >
          Kata sandi admin
        </label>
        <input
          id="sandi"
          name="sandi"
          type="password"
          autoComplete="current-password"
          aria-invalid={galat ? true : undefined}
          aria-describedby={galat ? "sandi-galat" : undefined}
          className={`mt-2 block w-full rounded-lg border bg-white px-4 py-3 text-sm text-slate-900 shadow-sm outline-none transition focus:ring-2 ${
            galat
              ? "border-rose-400 focus:ring-rose-300"
              : "border-slate-300 focus:border-blue-700 focus:ring-blue-200"
          }`}
        />
        {galat && (
          <p id="sandi-galat" role="alert" className="mt-2 text-sm text-rose-700">
            {galat}
          </p>
        )}
      </div>

      <button
        type="submit"
        disabled={memproses}
        className="inline-flex w-full items-center justify-center rounded-lg bg-blue-700 px-6 py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-blue-800 focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-700 focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-60"
      >
        {memproses ? "Memproses..." : "Login"}
      </button>
    </form>
  );
}