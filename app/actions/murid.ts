"use server";

import { redirect } from "next/navigation";
import { supabaseServer } from "@/lib/supabase-server";
import { bacaSesi, buatSesi, hapusSesi } from "@/lib/session";
import { skemaMasuk, galatPerKolom, type HasilAksi } from "@/lib/validasi";

const PESAN_GANGGUAN =
  "Terjadi gangguan pada sistem. Silakan coba lagi sebentar lagi.";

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

  let siswaId: number | null = null;

  try {
    const { data, error } = await supabaseServer()
      .from("siswa")
      .select("id")
      .eq("kode", kode)
      .maybeSingle();

    if (error) {
      console.error("[masuk] Supabase:", error.message);
      return { ok: false, pesan: PESAN_GANGGUAN, nilai };
    }
    siswaId = data ? Number(data.id) : null;
  } catch (e) {
    console.error("[masuk] koneksi/konfigurasi gagal:", e);
    return { ok: false, pesan: PESAN_GANGGUAN, nilai };
  }

  if (siswaId === null) {
    // Jeda singkat memperlambat orang yang menebak kode berulang kali.
    await new Promise((r) => setTimeout(r, 500));
    return {
      ok: false,
      galat: { kode: "Kode siswa tidak ditemukan. Periksa kembali kode Anda." },
      nilai,
    };
  }

  await buatSesi({ peran: "murid", siswaId });
  redirect("/jurnal"); // jangan taruh di dalam try/catch
}

export async function keluar() {
  const sesi = await bacaSesi();
  if (sesi?.peran === "murid") await hapusSesi();
  redirect("/masuk");
}