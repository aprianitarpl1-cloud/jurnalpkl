"use server";

import { redirect } from "next/navigation";
import { revalidatePath } from "next/cache";
import { supabaseServer } from "@/lib/supabase-server";
import { wajibMurid } from "@/lib/auth";
import { skemaJurnal, galatPerKolom, type HasilAksi } from "@/lib/validasi";
import { cekRentangTanggal } from "@/lib/utils";

const PESAN_GANGGUAN =
  "Terjadi gangguan pada sistem. Silakan coba lagi sebentar lagi.";

function ambilNilai(formData: FormData) {
  return {
    tanggal: String(formData.get("tanggal") ?? ""),
    kegiatan: String(formData.get("kegiatan") ?? ""),
    kompetensi: String(formData.get("kompetensi") ?? ""),
    durasi_jam: String(formData.get("durasi_jam") ?? ""),
  };
}

/** Terjemahkan galat database menjadi pesan yang ramah. */
function galatDariDatabase(
  error: { code?: string; message?: string },
  nilai: Record<string, string>
): HasilAksi {
  // 23505: pelanggaran unique (satu jurnal per siswa per hari)
  if (error.code === "23505") {
    return {
      ok: false,
      galat: {
        tanggal: "Anda sudah menulis jurnal pada tanggal ini. Satu jurnal per hari.",
      },
      nilai,
    };
  }
  // P0001: pesan dari trigger tanggal di database
  if (error.code === "P0001" && error.message) {
    return { ok: false, galat: { tanggal: error.message }, nilai };
  }
  // 23514: pelanggaran check constraint
  if (error.code === "23514") {
    return {
      ok: false,
      pesan: "Isian tidak sesuai ketentuan. Periksa kembali setiap kolom.",
      nilai,
    };
  }
  console.error("[jurnal] galat database:", error);
  return { ok: false, pesan: PESAN_GANGGUAN, nilai };
}

export async function buatJurnal(
  _sebelumnya: HasilAksi,
  formData: FormData
): Promise<HasilAksi> {
  // Identitas murid dari sesi, TIDAK dari formulir atau URL.
  const sesi = await wajibMurid();
  const nilai = ambilNilai(formData);

  const cek = skemaJurnal.safeParse(nilai);
  if (!cek.success) {
    return { ok: false, galat: galatPerKolom(cek.error), nilai };
  }

  const pesanTanggal = cekRentangTanggal(cek.data.tanggal);
  if (pesanTanggal) {
    return { ok: false, galat: { tanggal: pesanTanggal }, nilai };
  }

  try {
    const { error } = await supabaseServer().from("jurnal").insert({
      siswa_id: sesi.siswaId,
      tanggal: cek.data.tanggal,
      kegiatan: cek.data.kegiatan,
      kompetensi: cek.data.kompetensi,
      durasi_jam: cek.data.durasi_jam,
    });
    if (error) return galatDariDatabase(error, nilai);
  } catch (e) {
    console.error("[buatJurnal] koneksi gagal:", e);
    return { ok: false, pesan: PESAN_GANGGUAN, nilai };
  }

  revalidatePath("/jurnal");
  redirect("/jurnal");
}

export async function ubahJurnal(
  id: number,
  _sebelumnya: HasilAksi,
  formData: FormData
): Promise<HasilAksi> {
  const sesi = await wajibMurid();
  const nilai = ambilNilai(formData);

  if (!Number.isInteger(id) || id <= 0) {
    return { ok: false, pesan: "Jurnal tidak ditemukan.", nilai };
  }

  const cek = skemaJurnal.safeParse(nilai);
  if (!cek.success) {
    return { ok: false, galat: galatPerKolom(cek.error), nilai };
  }

  try {
    const db = supabaseServer();

    // Hanya jurnal milik sendiri yang bisa ditemukan.
    const { data: lama, error: galatBaca } = await db
      .from("jurnal")
      .select("tanggal, status")
      .eq("id", id)
      .eq("siswa_id", sesi.siswaId)
      .maybeSingle();

    if (galatBaca) {
      console.error("[ubahJurnal] baca:", galatBaca);
      return { ok: false, pesan: PESAN_GANGGUAN, nilai };
    }
    if (!lama) {
      return { ok: false, pesan: "Jurnal tidak ditemukan.", nilai };
    }
    if (lama.status === "disetujui") {
      return {
        ok: false,
        pesan: "Jurnal yang sudah disetujui terkunci dan tidak dapat diubah.",
        nilai,
      };
    }

    // Rentang tanggal hanya diperiksa bila tanggalnya diganti, agar jurnal
    // lama yang diminta revisi tetap bisa diperbaiki.
    if (cek.data.tanggal !== lama.tanggal) {
      const pesanTanggal = cekRentangTanggal(cek.data.tanggal);
      if (pesanTanggal) {
        return { ok: false, galat: { tanggal: pesanTanggal }, nilai };
      }
    }

    // Setelah diubah: status kembali "diajukan" dan catatan hilang.
    const { data: baris, error: galatUbah } = await db
      .from("jurnal")
      .update({
        tanggal: cek.data.tanggal,
        kegiatan: cek.data.kegiatan,
        kompetensi: cek.data.kompetensi,
        durasi_jam: cek.data.durasi_jam,
        status: "diajukan",
        catatan: null,
      })
      .eq("id", id)
      .eq("siswa_id", sesi.siswaId)
      .neq("status", "disetujui")
      .select("id");

    if (galatUbah) return galatDariDatabase(galatUbah, nilai);
    if (!baris || baris.length === 0) {
      return { ok: false, pesan: "Jurnal tidak dapat diubah.", nilai };
    }
  } catch (e) {
    console.error("[ubahJurnal] koneksi gagal:", e);
    return { ok: false, pesan: PESAN_GANGGUAN, nilai };
  }

  revalidatePath("/jurnal");
  redirect("/jurnal");
}