"use server";

import { createHash, timingSafeEqual } from "node:crypto";
import { redirect } from "next/navigation";
import { revalidatePath } from "next/cache";
import { supabaseServer } from "@/lib/supabase-server";
import { bacaSesi, buatSesi, hapusSesi } from "@/lib/session";
import { wajibAdmin } from "@/lib/auth";
import {
  skemaSiswa,
  skemaRevisi,
  galatPerKolom,
  type HasilAksi,
} from "@/lib/validasi";
import { buatKodeSiswa } from "@/lib/utils";

const PESAN_GANGGUAN =
  "Terjadi gangguan pada sistem. Silakan coba lagi sebentar lagi.";

const tunggu = (ms: number) => new Promise((r) => setTimeout(r, ms));

/** Perbandingan kata sandi yang tahan serangan pengukuran waktu. */
function samaAman(a: string, b: string) {
  const ha = createHash("sha256").update(a).digest();
  const hb = createHash("sha256").update(b).digest();
  return timingSafeEqual(ha, hb);
}

/* ---------- Login dan logout admin ---------- */

export async function loginAdmin(
  _sebelumnya: HasilAksi,
  formData: FormData
): Promise<HasilAksi> {
  const sandi = String(formData.get("sandi") ?? "");
  const benar = process.env.ADMIN_PASSWORD;

  if (!benar) {
    console.error("[loginAdmin] ADMIN_PASSWORD belum diatur.");
    return { ok: false, pesan: PESAN_GANGGUAN };
  }
  if (sandi.length === 0) {
    return { ok: false, galat: { sandi: "Kata sandi wajib diisi." } };
  }
  if (!samaAman(sandi, benar)) {
    await tunggu(600); // memperlambat percobaan menebak
    return {
      ok: false,
      galat: { sandi: "Kata sandi salah. Silakan coba lagi." },
    };
  }

  await buatSesi({ peran: "admin" });
  redirect("/admin");
}

export async function keluarAdmin() {
  const sesi = await bacaSesi();
  if (sesi?.peran === "admin") await hapusSesi();
  redirect("/login");
}

/* ---------- Persetujuan jurnal ---------- */

export async function setujuiJurnal(
  id: number,
  _formData: FormData
): Promise<void> {
  await wajibAdmin();
  if (!Number.isInteger(id) || id <= 0) return;

  try {
    const { error } = await supabaseServer()
      .from("jurnal")
      .update({ status: "disetujui", catatan: null })
      .eq("id", id)
      .eq("status", "diajukan");
    if (error) console.error("[setujuiJurnal]", error);
  } catch (e) {
    console.error("[setujuiJurnal] koneksi gagal:", e);
  }
  revalidatePath("/admin");
}

export async function mintaRevisi(
  id: number,
  _sebelumnya: HasilAksi,
  formData: FormData
): Promise<HasilAksi> {
  await wajibAdmin();
  const nilai = { catatan: String(formData.get("catatan") ?? "") };

  if (!Number.isInteger(id) || id <= 0) {
    return { ok: false, pesan: "Jurnal tidak ditemukan.", nilai };
  }

  const cek = skemaRevisi.safeParse(nilai);
  if (!cek.success) {
    return { ok: false, galat: galatPerKolom(cek.error), nilai };
  }

  try {
    const { data, error } = await supabaseServer()
      .from("jurnal")
      .update({ status: "revisi", catatan: cek.data.catatan })
      .eq("id", id)
      .eq("status", "diajukan")
      .select("id");

    if (error) {
      console.error("[mintaRevisi]", error);
      return { ok: false, pesan: PESAN_GANGGUAN, nilai };
    }
    if (!data || data.length === 0) {
      return {
        ok: false,
        pesan: "Jurnal tidak dapat direvisi karena statusnya sudah berubah.",
        nilai,
      };
    }
  } catch (e) {
    console.error("[mintaRevisi] koneksi gagal:", e);
    return { ok: false, pesan: PESAN_GANGGUAN, nilai };
  }

  revalidatePath("/admin");
  return { ok: true, pesan: "Permintaan revisi terkirim." };
}

/* ---------- Kelola siswa ---------- */

export async function tambahSiswa(
  _sebelumnya: HasilAksi,
  formData: FormData
): Promise<HasilAksi> {
  await wajibAdmin();
  const nilai = {
    nama: String(formData.get("nama") ?? ""),
    kelas: String(formData.get("kelas") ?? ""),
    tempat_pkl: String(formData.get("tempat_pkl") ?? ""),
    pembimbing: String(formData.get("pembimbing") ?? ""),
  };

  const cek = skemaSiswa.safeParse(nilai);
  if (!cek.success) {
    return { ok: false, galat: galatPerKolom(cek.error), nilai };
  }

  try {
    const db = supabaseServer();
    // Kode acak dibuat otomatis; ulangi bila kebetulan bentrok (kolom UNIK).
    for (let i = 0; i < 5; i++) {
      const kode = buatKodeSiswa();
      const { error } = await db.from("siswa").insert({
        nama: cek.data.nama,
        kelas: cek.data.kelas,
        tempat_pkl: cek.data.tempat_pkl,
        pembimbing: cek.data.pembimbing,
        kode,
      });

      if (!error) {
        revalidatePath("/admin/siswa");
        revalidatePath("/admin");
        return {
          ok: true,
          pesan: `Siswa ${cek.data.nama} ditambahkan. Kode masuk: ${kode}`,
        };
      }
      if (error.code !== "23505") {
        console.error("[tambahSiswa]", error);
        return { ok: false, pesan: PESAN_GANGGUAN, nilai };
      }
    }
  } catch (e) {
    console.error("[tambahSiswa] koneksi gagal:", e);
  }
  return { ok: false, pesan: PESAN_GANGGUAN, nilai };
}

export async function hapusSiswa(
  id: number,
  _sebelumnya: HasilAksi,
  _formData: FormData
): Promise<HasilAksi> {
  await wajibAdmin();
  if (!Number.isInteger(id) || id <= 0) {
    return { ok: false, pesan: "Siswa tidak ditemukan." };
  }

  try {
    const { error } = await supabaseServer()
      .from("siswa")
      .delete()
      .eq("id", id);

    if (error) {
      // 23503: masih dipakai jurnal (kunci asing, on delete restrict)
      if (error.code === "23503") {
        return {
          ok: false,
          pesan: "Siswa yang sudah punya jurnal tidak bisa dihapus.",
        };
      }
      console.error("[hapusSiswa]", error);
      return { ok: false, pesan: PESAN_GANGGUAN };
    }
  } catch (e) {
    console.error("[hapusSiswa] koneksi gagal:", e);
    return { ok: false, pesan: PESAN_GANGGUAN };
  }

  revalidatePath("/admin/siswa");
  revalidatePath("/admin");
  return { ok: true };
}