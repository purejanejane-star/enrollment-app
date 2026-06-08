package handlers

import (
	"database/sql"
	"fmt"
	"net/http"
	"time"

	"github.com/gin-gonic/gin"
	"github.com/hutamijane/enrollment-backend/config"
	"github.com/hutamijane/enrollment-backend/models"
	"github.com/hutamijane/enrollment-backend/utils"
)

// GET /api/v1/peserta
func GetAllPeserta(c *gin.Context) {
	page := 1
	limit := 10
	if p := c.Query("page"); p != "" {
		fmt.Sscan(p, &page)
	}
	if l := c.Query("limit"); l != "" {
		fmt.Sscan(l, &limit)
	}
	if page < 1 {
		page = 1
	}
	offset := (page - 1) * limit

	payorID := c.Query("payor_id")
	keyword := c.Query("keyword")
	statusAktif := c.Query("status_aktif")

	where := "WHERE 1=1"
	args := []interface{}{}
	i := 1

	if payorID != "" {
		where += fmt.Sprintf(" AND PAYOR_ID = :%d", i)
		args = append(args, payorID)
		i++
	}
	if keyword != "" {
		where += fmt.Sprintf(" AND (UPPER(NAMA) LIKE UPPER(:%d) OR REG_NO_FULL LIKE :%d)", i, i+1)
		args = append(args, "%"+keyword+"%", "%"+keyword+"%")
		i += 2
	}
	if statusAktif != "" {
		where += fmt.Sprintf(" AND STATUS_AKTIF = :%d", i)
		args = append(args, statusAktif)
		i++
	}

	var total int64
	config.DB.QueryRow(`SELECT COUNT(*) FROM POOLDATA.T_ENROLL_PESERTA `+where, args...).Scan(&total)

	dataArgs := append(args, offset, limit)
	rows, err := config.DB.Query(fmt.Sprintf(`
		SELECT PESERTA_ID, REG_NO, REGNOHURUF, REG_NO_FULL,
		       NAMA, RELASI, TGL_EFEKTIF, STATUS_AKTIF
		FROM POOLDATA.T_ENROLL_PESERTA
		%s
		ORDER BY REG_NO ASC, REGNOHURUF ASC
		OFFSET :%d ROWS FETCH NEXT :%d ROWS ONLY`,
		where, i, i+1,
	), dataArgs...)
	if err != nil {
		utils.Error(c, http.StatusInternalServerError, "Gagal mengambil data peserta")
		return
	}
	defer rows.Close()

	// Group by REG_NO
	familyMap := map[int64]*models.PesertaKeluargaRow{}
	familyOrder := []int64{}

	for rows.Next() {
		var pesertaID, regNo int64
		var regNoHuruf, regNoFull, nama, relasi, statusAktifRow string
		var tglEfektif time.Time

		if err := rows.Scan(&pesertaID, &regNo, &regNoHuruf, &regNoFull,
			&nama, &relasi, &tglEfektif, &statusAktifRow); err != nil {
			continue
		}

		if _, ok := familyMap[regNo]; !ok {
			familyMap[regNo] = &models.PesertaKeluargaRow{
				RegNo:   regNo,
				Anggota: []models.PesertaSummary{},
			}
			familyOrder = append(familyOrder, regNo)
		}

		summary := models.PesertaSummary{
			PesertaID:   pesertaID,
			RegNoFull:   regNoFull,
			Nama:        nama,
			Relasi:      relasi,
			TglEfektif:  tglEfektif,
			StatusAktif: statusAktifRow,
		}
		if regNoHuruf == "a" {
			familyMap[regNo].Utama = summary
		} else {
			familyMap[regNo].Anggota = append(familyMap[regNo].Anggota, summary)
		}
	}

	data := []models.PesertaKeluargaRow{}
	for _, rn := range familyOrder {
		data = append(data, *familyMap[rn])
	}

	utils.Success(c, http.StatusOK, "Data peserta berhasil diambil", gin.H{
		"data":  data,
		"total": total,
		"page":  page,
		"limit": limit,
	})
}

// GET /api/v1/peserta/:id
func GetPesertaByID(c *gin.Context) {
	var id int64
	fmt.Sscan(c.Param("id"), &id)

	var p models.TEnrollPeserta
	err := config.DB.QueryRow(`
		SELECT PESERTA_ID, REG_NO, REGNOHURUF, REG_NO_FULL, NO_KARTU, PAYOR_ID,
		       RELASI, REG_NO_UTAMA, NAMA, TGL_LAHIR, JENIS_KELAMIN, STATUS_KAWIN,
		       NIK, NO_PASSPORT, NO_BPJS_KESEHATAN, MOBILE_PHONE, EMAIL, ALAMAT,
		       EMPLOYEE_NAME, PEKERJAAN, NPWP, NAMA_DIVISI, DIVISION_CODE, ID_CARD,
		       TGL_EFEKTIF, TGL_AKHIR, STATUS_AKTIF
		FROM POOLDATA.T_ENROLL_PESERTA WHERE PESERTA_ID = :1`, id,
	).Scan(
		&p.PesertaID, &p.RegNo, &p.RegNoHuruf, &p.RegNoFull, &p.NoKartu, &p.PayorID,
		&p.Relasi, &p.RegNoUtama, &p.Nama, &p.TglLahir, &p.JenisKelamin, &p.StatusKawin,
		&p.NIK, &p.NoPassport, &p.NoBPJS, &p.MobilePhone, &p.Email, &p.Alamat,
		&p.EmployeeName, &p.Pekerjaan, &p.NPWP, &p.NamaDivisi, &p.DivisionCode, &p.IDCard,
		&p.TglEfektif, &p.TglAkhir, &p.StatusAktif,
	)
	if err == sql.ErrNoRows {
		utils.Error(c, http.StatusNotFound, "Peserta tidak ditemukan")
		return
	}
	if err != nil {
		utils.Error(c, http.StatusInternalServerError, "Gagal mengambil data peserta")
		return
	}

	// Bank — hanya peserta utama (suffix 'a')
	var bankDetail *models.BankDetail
	if p.RegNoHuruf == "a" {
		var b models.TEnrollBank
		bankErr := config.DB.QueryRow(`
			SELECT BANK_ID, NAMA_BANK, KODE_BANK, NAMA_REKENING, NO_REKENING,
			       TGL_MASUK, STATUS_VIP, EFFECTIVE_DATE, STATUS_AKTIF
			FROM POOLDATA.T_ENROLL_BANK
			WHERE PESERTA_ID = :1 AND STATUS_AKTIF = 'Y'
			FETCH FIRST 1 ROWS ONLY`, id,
		).Scan(
			&b.BankID, &b.NamaBank, &b.KodeBank, &b.NamaRekening, &b.NoRekening,
			&b.TglMasuk, &b.StatusVIP, &b.EffectiveDate, &b.StatusAktif,
		)
		if bankErr == nil {
			tglMasukStr := ""
			if b.TglMasuk != nil {
				tglMasukStr = b.TglMasuk.Format("2006-01-02")
			}
			bankDetail = &models.BankDetail{
				BankID:        b.BankID,
				NamaBank:      b.NamaBank,
				KodeBank:      b.KodeBank,
				NamaRekening:  b.NamaRekening,
				NoRekening:    b.NoRekening,
				TglMasuk:      tglMasukStr,
				StatusVIP:     b.StatusVIP,
				EffectiveDate: b.EffectiveDate.Format("2006-01-02"),
				StatusAktif:   b.StatusAktif,
			}
		}
	}

	// Coverages
	covRows, _ := config.DB.Query(`
		SELECT COVERAGE_ID, PLAN_CODE, PROGRAM_ID, GOLONGAN_GAJI, ORIGINAL_CATEGORY,
		       PLAN_LIMIT, LIMIT_KELUARGA, STATUS_VIP, EFFECTIVE_DATE, END_DATE, STATUS_AKTIF
		FROM POOLDATA.T_ENROLL_COVERAGE
		WHERE PESERTA_ID = :1 ORDER BY EFFECTIVE_DATE ASC`, id)
	defer covRows.Close()

	covDetails := []models.CoverageDetail{}
	for covRows.Next() {
		var cov models.TEnrollCoverage
		covRows.Scan(
			&cov.CoverageID, &cov.PlanCode, &cov.ProgramID, &cov.GolonganGaji, &cov.OriginalCategory,
			&cov.PlanLimit, &cov.LimitKeluarga, &cov.StatusVIP, &cov.EffectiveDate, &cov.EndDate, &cov.StatusAktif,
		)
		endDateStr := ""
		if cov.EndDate != nil {
			endDateStr = cov.EndDate.Format("2006-01-02")
		}
		covDetails = append(covDetails, models.CoverageDetail{
			CoverageID:       cov.CoverageID,
			PlanCode:         cov.PlanCode,
			ProgramID:        cov.ProgramID,
			GolonganGaji:     cov.GolonganGaji,
			OriginalCategory: cov.OriginalCategory,
			PlanLimit:        cov.PlanLimit,
			LimitKeluarga:    cov.LimitKeluarga,
			StatusVIP:        cov.StatusVIP,
			EffectiveDate:    cov.EffectiveDate.Format("2006-01-02"),
			EndDate:          endDateStr,
			StatusAktif:      cov.StatusAktif,
		})
	}

	tglAkhirStr := ""
	if p.TglAkhir != nil {
		tglAkhirStr = p.TglAkhir.Format("2006-01-02")
	}
	now := time.Now()
	usia := now.Year() - p.TglLahir.Year()
	if now.YearDay() < p.TglLahir.YearDay() {
		usia--
	}

	utils.Success(c, http.StatusOK, "Detail peserta berhasil diambil", models.DetailPesertaResponse{
		PesertaID:    p.PesertaID,
		RegNoFull:    p.RegNoFull,
		PayorID:      p.PayorID,
		NoKartu:      p.NoKartu,
		NIK:          p.NIK,
		NoPassport:   p.NoPassport,
		NoBPJS:       p.NoBPJS,
		IDCard:       p.IDCard,
		Nama:         p.Nama,
		TglLahir:     p.TglLahir.Format("2006-01-02"),
		Usia:         usia,
		JenisKelamin: p.JenisKelamin,
		StatusKawin:  p.StatusKawin,
		Relasi:       p.Relasi,
		MobilePhone:  p.MobilePhone,
		Email:        p.Email,
		Alamat:       p.Alamat,
		EmployeeName: p.EmployeeName,
		Pekerjaan:    p.Pekerjaan,
		NPWP:         p.NPWP,
		NamaDivisi:   p.NamaDivisi,
		DivisionCode: p.DivisionCode,
		TglEfektif:   p.TglEfektif.Format("2006-01-02"),
		TglAkhir:     tglAkhirStr,
		StatusAktif:  p.StatusAktif,
		Bank:         bankDetail,
		Coverages:    covDetails,
	})
}

// POST /api/v1/peserta
func CreatePeserta(c *gin.Context) {
	var req models.CreatePesertaRequest
	if err := c.ShouldBindJSON(&req); err != nil {
		utils.Error(c, http.StatusBadRequest, "Data tidak valid: "+err.Error())
		return
	}

	createdBy := c.GetString("username")
	if createdBy == "" {
		createdBy = "SYSTEM"
	}

	tx, err := config.DB.Begin()
	if err != nil {
		utils.Error(c, http.StatusInternalServerError, "Gagal memulai transaksi")
		return
	}
	defer func() {
		if err != nil {
			tx.Rollback()
		}
	}()

	// 1. Generate Reg.No baru
	var regNo int64
	err = tx.QueryRow(`SELECT NVL(MAX(REG_NO), 100) + 1 FROM POOLDATA.T_ENROLL_PESERTA`).Scan(&regNo)
	if err != nil {
		utils.Error(c, http.StatusInternalServerError, "Gagal generate reg no")
		return
	}

	// 2. Parse tanggal peserta utama
	tglLahirUtama, err := time.Parse("2006-01-02", req.Utama.TglLahir)
	if err != nil {
		utils.Error(c, http.StatusBadRequest, "Format tgl_lahir tidak valid (gunakan YYYY-MM-DD)")
		return
	}
	tglEfektifUtama, err := time.Parse("2006-01-02", req.Utama.TglEfektif)
	if err != nil {
		utils.Error(c, http.StatusBadRequest, "Format tgl_efektif tidak valid")
		return
	}

	// 3. Insert peserta utama (suffix 'a')
	utamaID, err := insertPesertaTx(tx, models.TEnrollPeserta{
		RegNo:        regNo,
		RegNoHuruf:   "a",
		NoKartu:      req.Utama.NoKartu,
		PayorID:      req.Utama.PayorID,
		Relasi:       "Tertanggung Utama",
		RegNoUtama:   nil,
		Nama:         req.Utama.Nama,
		TglLahir:     tglLahirUtama,
		JenisKelamin: req.Utama.JenisKelamin,
		StatusKawin:  req.Utama.StatusKawin,
		NIK:          req.Utama.NIK,
		NoPassport:   req.Utama.NoPassport,
		NoBPJS:       req.Utama.NoBPJS,
		MobilePhone:  req.Utama.MobilePhone,
		Email:        req.Utama.Email,
		Alamat:       req.Utama.Alamat,
		EmployeeName: req.Utama.EmployeeName,
		Pekerjaan:    req.Utama.Pekerjaan,
		NPWP:         req.Utama.NPWP,
		NamaDivisi:   req.Utama.NamaDivisi,
		DivisionCode: req.Utama.DivisionCode,
		IDCard:       req.Utama.IDCard,
		TglEfektif:   tglEfektifUtama,
		CreatedBy:    createdBy,
	})
	if err != nil {
		utils.Error(c, http.StatusInternalServerError, "Gagal menyimpan peserta utama: "+err.Error())
		return
	}

	// 4. Insert bank (hanya peserta utama)
	if req.Utama.Bank != nil {
		effBank, parseErr := time.Parse("2006-01-02", req.Utama.Bank.EffectiveDate)
		if parseErr != nil {
			err = parseErr
			utils.Error(c, http.StatusBadRequest, "Format effective_date bank tidak valid")
			return
		}
		var tglMasuk *time.Time
		if req.Utama.Bank.TglMasuk != "" {
			t, _ := time.Parse("2006-01-02", req.Utama.Bank.TglMasuk)
			tglMasuk = &t
		}
		statusVIP := req.Utama.Bank.StatusVIP
		if statusVIP == "" {
			statusVIP = "N"
		}
		_, err = tx.Exec(`
			INSERT INTO POOLDATA.T_ENROLL_BANK (
				PESERTA_ID, NAMA_BANK, KODE_BANK, NAMA_REKENING, NO_REKENING,
				TGL_MASUK, STATUS_VIP, EFFECTIVE_DATE, STATUS_AKTIF, CREATED_DATE, CREATED_BY
			) VALUES (:1, :2, :3, :4, :5, :6, :7, :8, 'Y', SYSDATE, :9)`,
			utamaID, req.Utama.Bank.NamaBank, req.Utama.Bank.KodeBank,
			req.Utama.Bank.NamaRekening, req.Utama.Bank.NoRekening,
			tglMasuk, statusVIP, effBank, createdBy,
		)
		if err != nil {
			utils.Error(c, http.StatusInternalServerError, "Gagal menyimpan data bank: "+err.Error())
			return
		}
	}

	// 5. Insert coverage peserta utama
	for _, cov := range req.Utama.Coverages {
		if err = insertCoverageTx(tx, utamaID, cov, createdBy); err != nil {
			utils.Error(c, http.StatusInternalServerError, "Gagal menyimpan coverage: "+err.Error())
			return
		}
	}

	// 6. Insert anggota keluarga
	summaryAnggota := []models.PesertaSummary{}
	anakKe := 0

	for _, anggota := range req.Anggota {
		if anggota.Relasi == "anak" {
			anakKe++
		}
		suffix := models.AnggotaRelasiToSuffix(anggota.Relasi, anakKe)
		if suffix == "" {
			err = fmt.Errorf("relasi tidak valid atau melebihi batas anggota")
			utils.Error(c, http.StatusBadRequest, err.Error())
			return
		}
		relasiLabel := models.AnggotaRelasiToLabel(anggota.Relasi, anakKe)
		employeeName := models.AnggotaEmployeeName(relasiLabel, req.Utama.EmployeeName)

		tglLahir, parseErr := time.Parse("2006-01-02", anggota.TglLahir)
		if parseErr != nil {
			err = parseErr
			utils.Error(c, http.StatusBadRequest, "Format tgl_lahir anggota tidak valid")
			return
		}
		tglEfektif, parseErr := time.Parse("2006-01-02", anggota.TglEfektif)
		if parseErr != nil {
			err = parseErr
			utils.Error(c, http.StatusBadRequest, "Format tgl_efektif anggota tidak valid")
			return
		}

		anggotaID, insertErr := insertPesertaTx(tx, models.TEnrollPeserta{
			RegNo:        regNo,
			RegNoHuruf:   suffix,
			NoKartu:      anggota.NoKartu,
			PayorID:      req.Utama.PayorID,
			Relasi:       relasiLabel,
			RegNoUtama:   &regNo,
			Nama:         anggota.Nama,
			TglLahir:     tglLahir,
			JenisKelamin: anggota.JenisKelamin,
			StatusKawin:  anggota.StatusKawin,
			NIK:          anggota.NIK,
			NoPassport:   anggota.NoPassport,
			NoBPJS:       anggota.NoBPJS,
			MobilePhone:  anggota.MobilePhone,
			Email:        anggota.Email,
			Alamat:       anggota.Alamat,
			EmployeeName: employeeName,
			TglEfektif:   tglEfektif,
			CreatedBy:    createdBy,
		})
		if insertErr != nil {
			err = insertErr
			utils.Error(c, http.StatusInternalServerError, fmt.Sprintf("Gagal menyimpan anggota (%s): %s", relasiLabel, err.Error()))
			return
		}

		for _, cov := range anggota.Coverages {
			if err = insertCoverageTx(tx, anggotaID, cov, createdBy); err != nil {
				utils.Error(c, http.StatusInternalServerError, "Gagal menyimpan coverage anggota: "+err.Error())
				return
			}
		}

		summaryAnggota = append(summaryAnggota, models.PesertaSummary{
			PesertaID:   anggotaID,
			RegNoFull:   fmt.Sprintf("%d%s", regNo, suffix),
			Nama:        anggota.Nama,
			Relasi:      relasiLabel,
			TglEfektif:  tglEfektif,
			StatusAktif: "Y",
		})
	}

	// 7. Commit
	if err = tx.Commit(); err != nil {
		utils.Error(c, http.StatusInternalServerError, "Gagal menyimpan data")
		return
	}

	utils.Success(c, http.StatusCreated, "Peserta berhasil didaftarkan", models.CreatePesertaResponse{
		RegNo: regNo,
		Utama: models.PesertaSummary{
			PesertaID:   utamaID,
			RegNoFull:   fmt.Sprintf("%da", regNo),
			Nama:        req.Utama.Nama,
			Relasi:      "Tertanggung Utama",
			TglEfektif:  tglEfektifUtama,
			StatusAktif: "Y",
		},
		Anggota: summaryAnggota,
	})
}

// DELETE /api/v1/peserta/:id (soft delete)
func DeletePeserta(c *gin.Context) {
	var id int64
	fmt.Sscan(c.Param("id"), &id)

	updatedBy := c.GetString("username")
	if updatedBy == "" {
		updatedBy = "SYSTEM"
	}

	_, err := config.DB.Exec(`
		UPDATE POOLDATA.T_ENROLL_PESERTA
		SET STATUS_AKTIF = 'N', TGL_AKHIR = SYSDATE,
		    UPDATED_DATE = SYSDATE, UPDATED_BY = :1
		WHERE PESERTA_ID = :2`, updatedBy, id)
	if err != nil {
		utils.Error(c, http.StatusInternalServerError, "Gagal menonaktifkan peserta")
		return
	}

	utils.Success(c, http.StatusOK, "Peserta berhasil dinonaktifkan", nil)
}

// ───────────────────────────────────────────────
// Helper functions (private)
// ───────────────────────────────────────────────

func insertPesertaTx(tx *sql.Tx, p models.TEnrollPeserta) (int64, error) {
	var id int64
	_, err := tx.Exec(`
		INSERT INTO POOLDATA.T_ENROLL_PESERTA (
			REG_NO, REGNOHURUF, NO_KARTU, PAYOR_ID, RELASI, REG_NO_UTAMA,
			NAMA, TGL_LAHIR, JENIS_KELAMIN, STATUS_KAWIN,
			NIK, NO_PASSPORT, NO_BPJS_KESEHATAN,
			MOBILE_PHONE, EMAIL, ALAMAT,
			EMPLOYEE_NAME, PEKERJAAN, NPWP, NAMA_DIVISI, DIVISION_CODE, ID_CARD,
			TGL_EFEKTIF, STATUS_AKTIF, CREATED_DATE, CREATED_BY
		) VALUES (
			:1, :2, :3, :4, :5, :6,
			:7, :8, :9, :10,
			:11, :12, :13,
			:14, :15, :16,
			:17, :18, :19, :20, :21, :22,
			:23, 'Y', SYSDATE, :24
		) RETURNING PESERTA_ID INTO :25`,
		p.RegNo, p.RegNoHuruf, p.NoKartu, p.PayorID, p.Relasi, p.RegNoUtama,
		p.Nama, p.TglLahir, p.JenisKelamin, p.StatusKawin,
		p.NIK, p.NoPassport, p.NoBPJS,
		p.MobilePhone, p.Email, p.Alamat,
		p.EmployeeName, p.Pekerjaan, p.NPWP, p.NamaDivisi, p.DivisionCode, p.IDCard,
		p.TglEfektif, p.CreatedBy,
		sql.Out{Dest: &id},
	)
	return id, err
}

func insertCoverageTx(tx *sql.Tx, pesertaID int64, cov models.CoverageInput, createdBy string) error {
	effDate, err := time.Parse("2006-01-02", cov.EffectiveDate)
	if err != nil {
		return fmt.Errorf("format effective_date coverage tidak valid")
	}
	statusVIP := cov.StatusVIP
	if statusVIP == "" {
		statusVIP = "N"
	}
	_, err = tx.Exec(`
		INSERT INTO POOLDATA.T_ENROLL_COVERAGE (
			PESERTA_ID, PLAN_CODE, PROGRAM_ID, GOLONGAN_GAJI, ORIGINAL_CATEGORY,
			PLAN_LIMIT, LIMIT_KELUARGA, STATUS_VIP,
			EFFECTIVE_DATE, STATUS_AKTIF, CREATED_DATE, CREATED_BY
		) VALUES (:1, :2, :3, :4, :5, :6, :7, :8, :9, 'Y', SYSDATE, :10)`,
		pesertaID, cov.PlanCode, cov.ProgramID, cov.GolonganGaji, cov.OriginalCategory,
		cov.PlanLimit, cov.LimitKeluarga, statusVIP, effDate, createdBy,
	)
	return err
}