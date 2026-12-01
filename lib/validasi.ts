import { z } from "zod";

export const skemaMasuk = z.object({
  kode: z
    .string()
    .trim()
    .min(6, "Kode siswa terdiri dari 6 sampai 12 karakter.")
    .max(12, "Kode siswa terdiri dari 6 sampai 12 karakter."),
});

export const skemaJurnal = z.object({
  tanggal: z
    .string()
    .regex(/^\d{4}-\d{2}-\d{2}$/, "Tanggal wajib diisi dengan format yang benar."),
  kegiatan: z
    .string()
    .trim()
    .min(30, "Kegiatan minimal 30 huruf.")
    .max(500, "Kegiatan maksimal 500 huruf."),
  kompetensi: z
    .string()
    .trim()
    .min(3, "Kompetensi minimal 3 huruf.")
    .max(60, "Kompetensi maksimal 60 huruf."),
  durasi_jam: z.coerce
    .number("Durasi wajib diisi dengan angka.")
    .int("Durasi harus berupa bilangan bulat.")
    .min(1, "Durasi minimal 1 jam.")
    .max(10, "Durasi maksimal 10 jam."),
});

export const skemaSiswa = z.object({
  nama: z
    .string()
    .trim()
    .min(3, "Nama minimal 3 huruf.")
    .max(40, "Nama maksimal 40 huruf."),
  kelas: z.string().trim().min(1, "Kelas wajib diisi."),
  tempat_pkl: z.string().trim().min(1, "Tempat PKL wajib diisi."),
  pembimbing: z.string().trim().min(1, "Pembimbing wajib diisi."),
});

export const skemaRevisi = z.object({
  catatan: z
    .string()
    .trim()
    .min(5, "Catatan revisi minimal 5 huruf."),
});

/** Ubah galat zod menjadi { namaKolom: pesan } (satu pesan per kolom). */
export function galatPerKolom(error: z.ZodError): Record<string, string> {
  const hasil: Record<string, string> = {};
  for (const isu of error.issues) {
    const kolom = String(isu.path[0] ?? "_");
    if (!(kolom in hasil)) hasil[kolom] = isu.message;
  }
  return hasil;
}

/** Bentuk hasil standar semua Server Action (tidak ada throw ke pengguna). */
export type HasilAksi = {
  ok: boolean;
  pesan?: string;
  galat?: Record<string, string>;
  nilai?: Record<string, string>; // isian dikembalikan agar tidak hilang saat galat
};