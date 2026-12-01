"use client";

import { useActionState } from "react";
import type { HasilAksi } from "@/lib/validasi";

type Props = {
  aksi: (state: HasilAksi, formData: FormData) => Promise<HasilAksi>;
  nama: string;
};

const awal: HasilAksi = { ok: false };

export default function HapusSiswaForm({ aksi, nama }: Props) {
  const [hasil, formAksi, memproses] = useActionState(aksi, awal);

  return (
    <form
      action={formAksi}
      onSubmit={(e) => {
        if (!window.confirm(`Hapus siswa ${nama}?`)) e.preventDefault();
      }}
      className="text-right"
    >
      <button
        type="submit"
        disabled={memproses}
        className="text-sm font-semibold text-rose-700 hover:underline disabled:opacity-60"
      >
        {memproses ? "Menghapus..." : "Hapus"}
      </button>
      {hasil.pesan && !hasil.ok && (
        <p role="alert" className="mt-1 max-w-[14rem] text-xs text-rose-700">
          {hasil.pesan}
        </p>
      )}
    </form>
  );
}