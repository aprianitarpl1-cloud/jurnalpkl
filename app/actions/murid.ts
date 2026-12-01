"use server";

import { redirect } from "next/navigation";
import { supabaseServer } from "@/lib/supabase-server";
import { bacaSesi, buatSesi, hapusSesi } from "@/lib/session";
import { skemaMasuk, galatPerKolom, type HasilAksi } from "@/lib/validasi";

export async function masuk(
  _sebelumnya: HasilAksi,
  formData: FormData
): Promise<HasilAksi> {
  const mentah = String(formData.get("kode") ?? "");
  const nilai = { kode: mentah };

  const cek = skemaMasuk.safeParse({ kode: mentah });
  if (!cek.success) {
    return { ok: false, galat: galatPerKolom(cek.error), nilai };
  }

  // Kode disimpan huruf besar. Pakai eq (bukan ilike) agar karakter % dan _
  // tidak bisa dipakai sebagai wildcard untuk menebak kode.
  const kode = cek.data.kode.toUpperCase();

  const { data, error } = await supabaseServer()
    .from("siswa")
    .select("id")
    .eq("kode", kode)
    .maybeSingle();

  if (error) {
    return {
      ok: false,
      pesan: "Terjadi gangguan pada sistem. Silakan coba lagi sebentar lagi.",
      nilai,
    };
  }

  if (!data) {
    // Jeda singkat memperlambat orang yang menebak kode berulang kali.
    await new Promise((r) => setTimeout(r, 500));
    return {
      ok: false,
      galat: { kode: "Kode siswa tidak ditemukan. Periksa kembali kode Anda." },
      nilai,
    };
  }

  await buatSesi({ peran: "murid", siswaId: Number(data.id) });
  redirect("/jurnal"); // jangan taruh di dalam try/catch
}

export async function keluar() {
  const sesi = await bacaSesi();
  if (sesi?.peran === "murid") await hapusSesi();
  redirect("/masuk");
}