import { Suspense } from "react";
import Link from "next/link";
import { redirect } from "next/navigation";
import { bacaSesi } from "@/lib/session";
import MasukForm from "@/components/masuk-form";

export const metadata = { title: "Masuk | Jurnal PKL" };

async function CekSudahMasuk() {
  const sesi = await bacaSesi();
  if (sesi?.peran === "murid") redirect("/jurnal");
  return null;
}

export default function HalamanMasuk() {
  return (
    <main className="flex min-h-[calc(100vh-4rem)] items-center justify-center bg-slate-50 px-4 py-12 sm:px-6">
      <Suspense fallback={null}>
        <CekSudahMasuk />
      </Suspense>

      <div className="w-full max-w-md">
        <div className="mb-8 text-center">
          <p className="text-sm font-semibold uppercase tracking-wider text-blue-700">
            Jurnal PKL
          </p>
          <h1 className="mt-2 text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
            Masuk sebagai murid
          </h1>
          <p className="mt-2 text-sm text-slate-600">
            Gunakan kode siswa Anda untuk menulis dan memantau jurnal harian.
          </p>
        </div>

        <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8">
          <MasukForm />
        </div>

        <p className="mt-6 text-center text-sm text-slate-500">
          <Link href="/" className="font-medium text-blue-700 hover:underline">
            Kembali ke beranda
          </Link>
          <span className="mx-2 text-slate-300">|</span>
          <Link
            href="/login"
            className="font-medium text-blue-700 hover:underline"
          >
            Login admin
          </Link>
        </p>
      </div>
    </main>
  );
}