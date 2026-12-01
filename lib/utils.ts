import { randomInt } from "node:crypto";

const ZONA = "Asia/Jakarta";

/** Tanggal hari ini (YYYY-MM-DD) menurut zona waktu WIB. */
export function hariIni(): string {
  return new Intl.DateTimeFormat("en-CA", { timeZone: ZONA }).format(new Date());
}

export function geserHari(tanggal: string, hari: number): string {
  const d = new Date(`${tanggal}T00:00:00Z`);
  d.setUTCDate(d.getUTCDate() + hari);
  return d.toISOString().slice(0, 10);
}

export function tanggalValid(tanggal: string): boolean {
  const d = new Date(`${tanggal}T00:00:00Z`);
  return !Number.isNaN(d.getTime()) && d.toISOString().slice(0, 10) === tanggal;
}

/** Null bila tanggal boleh dipakai, selain itu berisi pesan yang ramah. */
export function cekRentangTanggal(tanggal: string): string | null {
  if (!tanggalValid(tanggal)) return "Tanggal tidak valid.";
  const sekarang = hariIni();
  if (tanggal > sekarang) return "Tanggal tidak boleh di masa depan.";
  if (tanggal < geserHari(sekarang, -7)) {
    return "Tanggal paling jauh 7 hari ke belakang.";
  }
  return null;
}

export function formatTanggal(tanggal: string): string {
  return new Intl.DateTimeFormat("id-ID", {
    day: "numeric",
    month: "long",
    year: "numeric",
    timeZone: "UTC",
  }).format(new Date(`${tanggal}T00:00:00Z`));
}

/** Kode siswa acak, contoh: PKL-7KQ4. Tanpa huruf/angka yang mirip. */
export function buatKodeSiswa(): string {
  const huruf = "ABCDEFGHJKMNPQRSTUVWXYZ23456789";
  let isi = "";
  for (let i = 0; i < 4; i++) isi += huruf[randomInt(huruf.length)];
  return `PKL-${isi}`;
}