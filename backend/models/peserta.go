package models

import "time"

// ───────────────────────────────────────────────
// DB MODEL — mapping ke tabel Oracle
// ───────────────────────────────────────────────

// TEnrollPeserta mapping ke POOLDATA.T_ENROLL_PESERTA
type TEnrollPeserta struct {
	PesertaID    int64      `db:"PESERTA_ID"`
	RegNo        int64      `db:"REG_NO"`
	RegNoHuruf   string     `db:"REGNOHURUF"`
	RegNoFull    string     `db:"REG_NO_FULL"` // virtual column
	NoKartu      string     `db:"NO_KARTU"`
	PayorID      string     `db:"PAYOR_ID"`
	Relasi       string     `db:"RELASI"`
	RegNoUtama   *int64     `db:"REG_NO_UTAMA"` // NULL jika peserta utama
	Nama         string     `db:"NAMA"`
	TglLahir     time.Time  `db:"TGL_LAHIR"`
	JenisKelamin string     `db:"JENIS_KELAMIN"`
	StatusKawin  string     `db:"STATUS_KAWIN"`
	NIK          string     `db:"NIK"`
	NoPassport   string     `db:"NO_PASSPORT"`
	NoBPJS       string     `db:"NO_BPJS_KESEHATAN"`
	MobilePhone  string     `db:"MOBILE_PHONE"`
	Email        string     `db:"EMAIL"`
	Alamat       string     `db:"ALAMAT"`
	EmployeeName string     `db:"EMPLOYEE_NAME"`
	Pekerjaan    string     `db:"PEKERJAAN"`
	NPWP         string     `db:"NPWP"`
	NamaDivisi   string     `db:"NAMA_DIVISI"`
	DivisionCode string     `db:"DIVISION_CODE"`
	IDCard       string     `db:"ID_CARD"`
	TglEfektif   time.Time  `db:"TGL_EFEKTIF"`
	TglAkhir     *time.Time `db:"TGL_AKHIR"`
	StatusAktif  string     `db:"STATUS_AKTIF"`
	CreatedDate  time.Time  `db:"CREATED_DATE"`
	CreatedBy    string     `db:"CREATED_BY"`
	UpdatedDate  *time.Time `db:"UPDATED_DATE"`
	UpdatedBy    *string    `db:"UPDATED_BY"`
}

// TEnrollBank mapping ke POOLDATA.T_ENROLL_BANK
type TEnrollBank struct {
	BankID        int64      `db:"BANK_ID"`
	PesertaID     int64      `db:"PESERTA_ID"`
	NamaBank      string     `db:"NAMA_BANK"`
	KodeBank      string     `db:"KODE_BANK"`
	NamaRekening  string     `db:"NAMA_REKENING"`
	NoRekening    string     `db:"NO_REKENING"`
	TglMasuk      *time.Time `db:"TGL_MASUK"`
	StatusVIP     string     `db:"STATUS_VIP"`
	EffectiveDate time.Time  `db:"EFFECTIVE_DATE"`
	StatusAktif   string     `db:"STATUS_AKTIF"`
	CreatedDate   time.Time  `db:"CREATED_DATE"`
	CreatedBy     string     `db:"CREATED_BY"`
	UpdatedDate   *time.Time `db:"UPDATED_DATE"`
	UpdatedBy     *string    `db:"UPDATED_BY"`
}

// TEnrollCoverage mapping ke POOLDATA.T_ENROLL_COVERAGE
type TEnrollCoverage struct {
	CoverageID       int64      `db:"COVERAGE_ID"`
	PesertaID        int64      `db:"PESERTA_ID"`
	PlanCode         string     `db:"PLAN_CODE"`  // FK composite ke T_ENROLL_PLAN
	ProgramID        string     `db:"PROGRAM_ID"` // FK composite ke T_ENROLL_PLAN
	GolonganGaji     string     `db:"GOLONGAN_GAJI"`
	OriginalCategory string     `db:"ORIGINAL_CATEGORY"`
	PlanLimit        float64    `db:"PLAN_LIMIT"`
	LimitKeluarga    float64    `db:"LIMIT_KELUARGA"`
	StatusVIP        string     `db:"STATUS_VIP"`
	EffectiveDate    time.Time  `db:"EFFECTIVE_DATE"`
	EndDate          *time.Time `db:"END_DATE"`
	StatusAktif      string     `db:"STATUS_AKTIF"`
	CreatedDate      time.Time  `db:"CREATED_DATE"`
	CreatedBy        string     `db:"CREATED_BY"`
	UpdatedDate      *time.Time `db:"UPDATED_DATE"`
	UpdatedBy        *string    `db:"UPDATED_BY"`
}

// ───────────────────────────────────────────────
// REQUEST — payload dari frontend
// ───────────────────────────────────────────────

type CreatePesertaRequest struct {
	Utama   PesertaUtamaInput `json:"utama"    binding:"required"`
	Anggota []AnggotaInput    `json:"anggota"`
}

type PesertaUtamaInput struct {
	PayorID      string          `json:"payor_id"          binding:"required"`
	NoKartu      string          `json:"no_kartu"`
	NIK          string          `json:"nik"`
	NoPassport   string          `json:"no_passport"`
	NoBPJS       string          `json:"no_bpjs_kesehatan"`
	IDCard       string          `json:"id_card"`
	Nama         string          `json:"nama"              binding:"required"`
	TglLahir     string          `json:"tgl_lahir"         binding:"required"`
	JenisKelamin string          `json:"jenis_kelamin"     binding:"required,oneof=L P"`
	StatusKawin  string          `json:"status_kawin"`
	MobilePhone  string          `json:"mobile_phone"`
	Email        string          `json:"email"`
	Alamat       string          `json:"alamat"`
	EmployeeName string          `json:"employee_name"`
	Pekerjaan    string          `json:"pekerjaan"`
	NPWP         string          `json:"npwp"`
	NamaDivisi   string          `json:"nama_divisi"`
	DivisionCode string          `json:"division_code"`
	TglEfektif   string          `json:"tgl_efektif"       binding:"required"`
	Bank         *BankInput      `json:"bank"`
	Coverages    []CoverageInput `json:"coverages"`
}

type AnggotaInput struct {
	NoKartu      string          `json:"no_kartu"`
	NIK          string          `json:"nik"`
	NoPassport   string          `json:"no_passport"`
	NoBPJS       string          `json:"no_bpjs_kesehatan"`
	Nama         string          `json:"nama"          binding:"required"`
	TglLahir     string          `json:"tgl_lahir"     binding:"required"`
	JenisKelamin string          `json:"jenis_kelamin" binding:"required,oneof=L P"`
	StatusKawin  string          `json:"status_kawin"`
	Relasi       string          `json:"relasi"        binding:"required,oneof=istri anak"`
	MobilePhone  string          `json:"mobile_phone"`
	Email        string          `json:"email"`
	Alamat       string          `json:"alamat"`
	TglEfektif   string          `json:"tgl_efektif"   binding:"required"`
	Coverages    []CoverageInput `json:"coverages"`
}

type BankInput struct {
	NamaBank      string `json:"nama_bank"      binding:"required"`
	KodeBank      string `json:"kode_bank"`
	NamaRekening  string `json:"nama_rekening"  binding:"required"`
	NoRekening    string `json:"no_rekening"    binding:"required"`
	TglMasuk      string `json:"tgl_masuk"`
	StatusVIP     string `json:"status_vip"`
	EffectiveDate string `json:"effective_date" binding:"required"`
}

type CoverageInput struct {
	PlanCode         string  `json:"plan_code"      binding:"required"`
	ProgramID        string  `json:"program_id"     binding:"required"`
	GolonganGaji     string  `json:"golongan_gaji"`
	OriginalCategory string  `json:"original_category"`
	PlanLimit        float64 `json:"plan_limit"`
	LimitKeluarga    float64 `json:"limit_keluarga"`
	StatusVIP        string  `json:"status_vip"`
	EffectiveDate    string  `json:"effective_date" binding:"required"`
}

// ───────────────────────────────────────────────
// RESPONSE — data yang dikembalikan ke frontend
// ───────────────────────────────────────────────

type CreatePesertaResponse struct {
	RegNo   int64            `json:"reg_no"`
	Utama   PesertaSummary   `json:"utama"`
	Anggota []PesertaSummary `json:"anggota"`
}

type PesertaSummary struct {
	PesertaID   int64     `json:"peserta_id"`
	RegNoFull   string    `json:"reg_no_full"`
	Nama        string    `json:"nama"`
	Relasi      string    `json:"relasi"`
	TglEfektif  time.Time `json:"tgl_efektif"`
	StatusAktif string    `json:"status_aktif"`
}

type ListPesertaResponse struct {
	Data  []PesertaKeluargaRow `json:"data"`
	Total int64                `json:"total"`
	Page  int                  `json:"page"`
	Limit int                  `json:"limit"`
}

type PesertaKeluargaRow struct {
	RegNo   int64            `json:"reg_no"`
	Utama   PesertaSummary   `json:"utama"`
	Anggota []PesertaSummary `json:"anggota"`
}

type DetailPesertaResponse struct {
	PesertaID    int64            `json:"peserta_id"`
	RegNoFull    string           `json:"reg_no_full"`
	PayorID      string           `json:"payor_id"`
	NoKartu      string           `json:"no_kartu"`
	NIK          string           `json:"nik"`
	NoPassport   string           `json:"no_passport"`
	NoBPJS       string           `json:"no_bpjs_kesehatan"`
	IDCard       string           `json:"id_card"`
	Nama         string           `json:"nama"`
	TglLahir     string           `json:"tgl_lahir"`
	Usia         int              `json:"usia"`
	JenisKelamin string           `json:"jenis_kelamin"`
	StatusKawin  string           `json:"status_kawin"`
	Relasi       string           `json:"relasi"`
	MobilePhone  string           `json:"mobile_phone"`
	Email        string           `json:"email"`
	Alamat       string           `json:"alamat"`
	EmployeeName string           `json:"employee_name"`
	Pekerjaan    string           `json:"pekerjaan"`
	NPWP         string           `json:"npwp"`
	NamaDivisi   string           `json:"nama_divisi"`
	DivisionCode string           `json:"division_code"`
	TglEfektif   string           `json:"tgl_efektif"`
	TglAkhir     string           `json:"tgl_akhir"`
	StatusAktif  string           `json:"status_aktif"`
	Bank         *BankDetail      `json:"bank,omitempty"`
	Coverages    []CoverageDetail `json:"coverages"`
}

type BankDetail struct {
	BankID        int64  `json:"bank_id"`
	NamaBank      string `json:"nama_bank"`
	KodeBank      string `json:"kode_bank"`
	NamaRekening  string `json:"nama_rekening"`
	NoRekening    string `json:"no_rekening"`
	TglMasuk      string `json:"tgl_masuk"`
	StatusVIP     string `json:"status_vip"`
	EffectiveDate string `json:"effective_date"`
	StatusAktif   string `json:"status_aktif"`
}

type CoverageDetail struct {
	CoverageID       int64   `json:"coverage_id"`
	PlanCode         string  `json:"plan_code"`
	ProgramID        string  `json:"program_id"`
	NamaPlan         string  `json:"nama_plan"`
	GolonganGaji     string  `json:"golongan_gaji"`
	OriginalCategory string  `json:"original_category"`
	PlanLimit        float64 `json:"plan_limit"`
	LimitKeluarga    float64 `json:"limit_keluarga"`
	StatusVIP        string  `json:"status_vip"`
	EffectiveDate    string  `json:"effective_date"`
	EndDate          string  `json:"end_date"`
	StatusAktif      string  `json:"status_aktif"`
}

// ───────────────────────────────────────────────
// HELPER — mapping relasi ke suffix & label
// ───────────────────────────────────────────────

var RelasiSuffixOrder = []string{"a", "b", "c", "d", "e"}

var RelasiLabel = map[string]string{
	"a": "Tertanggung Utama",
	"b": "Istri",
	"c": "Anak 1",
	"d": "Anak 2",
	"e": "Anak 3",
}

func AnggotaRelasiToSuffix(relasi string, anakKe int) string {
	switch relasi {
	case "istri":
		return "b"
	case "anak":
		suffixes := []string{"c", "d", "e"}
		if anakKe-1 < len(suffixes) {
			return suffixes[anakKe-1]
		}
	}
	return ""
}

func AnggotaRelasiToLabel(relasi string, anakKe int) string {
	switch relasi {
	case "istri":
		return "Istri"
	case "anak":
		labels := []string{"Anak 1", "Anak 2", "Anak 3"}
		if anakKe-1 < len(labels) {
			return labels[anakKe-1]
		}
	}
	return relasi
}

func AnggotaEmployeeName(relasiLabel string, employeeNameUtama string) string {
	return relasiLabel + " dari " + employeeNameUtama
}