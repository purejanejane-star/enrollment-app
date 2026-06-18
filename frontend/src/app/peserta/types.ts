export const PER_PAGE = 10;

export type AlertState = {
  type: "success" | "error";
  msg: string;
} | null;

// ── Tab aktif di form ────────────────────────────────────────────────────────
export type TabForm = "dataUmum" | "bank" | "coverage" | "jaminan";
export type TabAnggota = "dataUmum" | "coverage" | "jaminan";

// ── Relasi anggota ───────────────────────────────────────────────────────────
export const RELASI_OPTIONS = [
  { value: "istri", label: "Istri" },
  { value: "anak", label: "Anak" },
];

export const JENIS_KELAMIN_OPTIONS = [
  { value: "L", label: "Laki-laki" },
  { value: "P", label: "Perempuan" },
];

export const STATUS_KAWIN_OPTIONS = [
  { value: "BELUM KAWIN", label: "Belum Kawin" },
  { value: "KAWIN", label: "Kawin" },
  { value: "CERAI", label: "Cerai" },
];

// ── Form data ────────────────────────────────────────────────────────────────

export type BankForm = {
  nama_bank: string;
  kode_bank: string;
  nama_rekening: string;
  no_rekening: string;
  tgl_masuk: string;
  status_vip: string;
  effective_date: string;
};

export type CoverageForm = {
  plan_code: string;
  program_id: string;
  golongan_gaji: string;
  original_category: string;
  plan_limit: number;
  limit_keluarga: number;
  status_vip: string;
  effective_date: string;
};

export type PesertaUtamaForm = {
  payor_id: string;
  no_kartu: string;
  nik: string;
  no_passport: string;
  no_bpjs_kesehatan: string;
  id_card: string;
  nama: string;
  tgl_lahir: string;
  jenis_kelamin: string;
  status_kawin: string;
  mobile_phone: string;
  email: string;
  alamat: string;
  employee_name: string;
  pekerjaan: string;
  npwp: string;
  nama_divisi: string;
  division_code: string;
  tgl_efektif: string;
  bank: BankForm;
  coverages: CoverageForm[];
};

export type AnggotaForm = {
  no_kartu: string;
  nik: string;
  no_passport: string;
  no_bpjs_kesehatan: string;
  id_card: string;
  nama: string;
  tgl_lahir: string;
  jenis_kelamin: string;
  status_kawin: string;
  relasi: string;
  mobile_phone: string;
  email: string;
  alamat: string;
  tgl_efektif: string;
  pekerjaan: string;
  coverages: CoverageForm[];
};

export const EMPTY_BANK: BankForm = {
  nama_bank: "",
  kode_bank: "",
  nama_rekening: "",
  no_rekening: "",
  tgl_masuk: "",
  status_vip: "N",
  effective_date: "",
};

export const EMPTY_COVERAGE: CoverageForm = {
  plan_code: "",
  program_id: "",
  golongan_gaji: "",
  original_category: "",
  plan_limit: 0,
  limit_keluarga: 0,
  status_vip: "N",
  effective_date: "",
};

export const EMPTY_UTAMA: PesertaUtamaForm = {
  payor_id: "",
  no_kartu: "",
  nik: "",
  no_passport: "",
  no_bpjs_kesehatan: "",
  id_card: "",
  nama: "",
  tgl_lahir: "",
  jenis_kelamin: "",
  status_kawin: "",
  mobile_phone: "",
  email: "",
  alamat: "",
  employee_name: "",
  pekerjaan: "",
  npwp: "",
  nama_divisi: "",
  division_code: "",
  tgl_efektif: "",
  bank: EMPTY_BANK,
  coverages: [],
};

export const EMPTY_ANGGOTA: AnggotaForm = {
  no_kartu: "",
  nik: "",
  no_passport: "",
  no_bpjs_kesehatan: "",
  id_card: "",
  nama: "",
  tgl_lahir: "",
  jenis_kelamin: "",
  status_kawin: "",
  relasi: "istri",
  mobile_phone: "",
  email: "",
  alamat: "",
  tgl_efektif: "",
  pekerjaan: "",
  coverages: [],
};

// ── Response types ───────────────────────────────────────────────────────────

export type PesertaSummary = {
  peserta_id: number;
  reg_no_full: string;
  nama: string;
  relasi: string;
  tgl_efektif: string;
  status_aktif: string;
};

export type PesertaKeluargaRow = {
  reg_no: number;
  utama: PesertaSummary;
  anggota: PesertaSummary[];
};

export type DetailPeserta = {
  peserta_id: number;
  reg_no_full: string;
  payor_id: string;
  no_kartu: string;
  nik: string;
  no_passport: string;
  no_bpjs_kesehatan: string;
  id_card: string;
  nama: string;
  tgl_lahir: string;
  usia: number;
  jenis_kelamin: string;
  status_kawin: string;
  relasi: string;
  mobile_phone: string;
  email: string;
  alamat: string;
  employee_name: string;
  pekerjaan: string;
  npwp: string;
  nama_divisi: string;
  division_code: string;
  tgl_efektif: string;
  tgl_akhir: string;
  status_aktif: string;
  bank?: {
    bank_id: number;
    nama_bank: string;
    kode_bank: string;
    nama_rekening: string;
    no_rekening: string;
    tgl_masuk: string;
    status_vip: string;
    effective_date: string;
    status_aktif: string;
  };
  coverages: {
    coverage_id: number;
    plan_code: string;
    program_id: string;
    nama_plan: string;
    golongan_gaji: string;
    original_category: string;
    plan_limit: number;
    limit_keluarga: number;
    status_vip: string;
    effective_date: string;
    end_date: string;
    status_aktif: string;
  }[];
};

// ── Badge helper ─────────────────────────────────────────────────────────────

export const STATUS_BADGE_COLOR: Record<string, string> = {
  Y: "bg-green-50 text-green-700",
  N: "bg-red-50 text-red-700",
};

export const RELASI_BADGE_COLOR: Record<string, string> = {
  "Tertanggung Utama": "bg-blue-50 text-blue-700",
  Istri: "bg-pink-50 text-pink-700",
  "Anak 1": "bg-purple-50 text-purple-700",
  "Anak 2": "bg-purple-50 text-purple-700",
  "Anak 3": "bg-purple-50 text-purple-700",
};
