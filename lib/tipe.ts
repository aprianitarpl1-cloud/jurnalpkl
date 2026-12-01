export type StatusJurnal = "diajukan" | "disetujui" | "revisi";

export type Jurnal = {
  id: number;
  siswa_id: number;
  tanggal: string; // YYYY-MM-DD
  kegiatan: string;
  kompetensi: string;
  durasi_jam: number;
  status: StatusJurnal;
  catatan: string | null;
  dibuat: string;
};

// Sengaja tanpa kolom kode: kode siswa tidak boleh ikut dikirim ke tampilan.
export type Siswa = {
  id: number;
  nama: string;
  kelas: string;
  tempat_pkl: string;
  pembimbing: string;
};