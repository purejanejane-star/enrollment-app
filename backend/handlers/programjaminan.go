package handlers

import (
	"net/http"

	"github.com/gin-gonic/gin"
	"github.com/hutamijane/enrollment-backend/config"
	"github.com/hutamijane/enrollment-backend/models"
	"github.com/hutamijane/enrollment-backend/utils"
)

// ─────────────────────────────────────────────
// MASTER JAMINAN
// ─────────────────────────────────────────────

func GetAllMasterJaminan(c *gin.Context) {
	rows, err := config.DB.Query(`
		SELECT PROGRAM_ID, NVL(PAYOR_ID,''), NVL(COVERAGE,''), NVL(PROGRAM_NAME,'')
		FROM POOLDATA.T_ENROLL_MASTER_JAMINAN
		ORDER BY PROGRAM_ID`)
	if err != nil {
		utils.Error(c, http.StatusInternalServerError, "Gagal mengambil data master jaminan")
		return
	}
	defer rows.Close()

	var list []models.MasterJaminan
	for rows.Next() {
		var m models.MasterJaminan
		if err := rows.Scan(&m.ProgramID, &m.PayorID, &m.Coverage, &m.ProgramName); err != nil {
			continue
		}
		list = append(list, m)
	}
	if list == nil {
		list = []models.MasterJaminan{}
	}
	utils.Success(c, http.StatusOK, "Berhasil mengambil data master jaminan", list)
}

func CreateMasterJaminan(c *gin.Context) {
	var req models.CreateMasterJaminanRequest
	if err := c.ShouldBindJSON(&req); err != nil {
		utils.Error(c, http.StatusBadRequest, "Data tidak valid: "+err.Error())
		return
	}
	_, err := config.DB.Exec(`
		INSERT INTO POOLDATA.T_ENROLL_MASTER_JAMINAN (PROGRAM_ID, PAYOR_ID, COVERAGE, PROGRAM_NAME)
		VALUES (:1, :2, :3, :4)`,
		req.ProgramID, req.PayorID, req.Coverage, req.ProgramName)
	if err != nil {
		utils.Error(c, http.StatusInternalServerError, "Gagal menambah master jaminan: "+err.Error())
		return
	}
	utils.Success(c, http.StatusCreated, "Master jaminan berhasil ditambahkan", nil)
}

func UpdateMasterJaminan(c *gin.Context) {
	programID := c.Param("program_id")
	var req models.UpdateMasterJaminanRequest
	if err := c.ShouldBindJSON(&req); err != nil {
		utils.Error(c, http.StatusBadRequest, "Data tidak valid: "+err.Error())
		return
	}
	_, err := config.DB.Exec(`
		UPDATE POOLDATA.T_ENROLL_MASTER_JAMINAN
		SET PAYOR_ID=:1, COVERAGE=:2, PROGRAM_NAME=:3
		WHERE PROGRAM_ID=:4`,
		req.PayorID, req.Coverage, req.ProgramName, programID)
	if err != nil {
		utils.Error(c, http.StatusInternalServerError, "Gagal update master jaminan: "+err.Error())
		return
	}
	utils.Success(c, http.StatusOK, "Master jaminan berhasil diupdate", nil)
}

func DeleteMasterJaminan(c *gin.Context) {
	programID := c.Param("program_id")
	_, err := config.DB.Exec(`DELETE FROM POOLDATA.T_ENROLL_MASTER_JAMINAN WHERE PROGRAM_ID=:1`, programID)
	if err != nil {
		utils.Error(c, http.StatusInternalServerError, "Gagal menghapus master jaminan")
		return
	}
	utils.Success(c, http.StatusOK, "Master jaminan berhasil dihapus", nil)
}

// ─────────────────────────────────────────────
// PLAN
// ─────────────────────────────────────────────

func GetPlansByProgram(c *gin.Context) {
	programID := c.Param("program_id")
	rows, err := config.DB.Query(`
		SELECT PLAN_CODE, PROGRAM_ID, NVL(PAYOR_ID,''), NVL(COVERAGE,''),
		       NVL(YEAR_LIMIT,''), NVL(PLAN_NAME,''), NVL(PLAN_DESC,''), NVL(PLAN_TYPE,'')
		FROM POOLDATA.T_ENROLL_PLAN
		WHERE PROGRAM_ID=:1
		ORDER BY PLAN_CODE`, programID)
	if err != nil {
		utils.Error(c, http.StatusInternalServerError, "Gagal mengambil data plan")
		return
	}
	defer rows.Close()

	var list []models.Plan
	for rows.Next() {
		var p models.Plan
		if err := rows.Scan(&p.PlanCode, &p.ProgramID, &p.PayorID, &p.Coverage,
			&p.YearLimit, &p.PlanName, &p.PlanDesc, &p.PlanType); err != nil {
			continue
		}
		list = append(list, p)
	}
	if list == nil {
		list = []models.Plan{}
	}
	utils.Success(c, http.StatusOK, "Berhasil mengambil data plan", list)
}

func CreatePlan(c *gin.Context) {
	var req models.CreatePlanRequest
	if err := c.ShouldBindJSON(&req); err != nil {
		utils.Error(c, http.StatusBadRequest, "Data tidak valid: "+err.Error())
		return
	}
	_, err := config.DB.Exec(`
		INSERT INTO POOLDATA.T_ENROLL_PLAN
		(PLAN_CODE, PROGRAM_ID, PAYOR_ID, COVERAGE, YEAR_LIMIT, PLAN_NAME, PLAN_DESC, PLAN_TYPE)
		VALUES (:1,:2,:3,:4,:5,:6,:7,:8)`,
		req.PlanCode, req.ProgramID, req.PayorID, req.Coverage,
		req.YearLimit, req.PlanName, req.PlanDesc, req.PlanType)
	if err != nil {
		utils.Error(c, http.StatusInternalServerError, "Gagal menambah plan: "+err.Error())
		return
	}
	utils.Success(c, http.StatusCreated, "Plan berhasil ditambahkan", nil)
}

func UpdatePlan(c *gin.Context) {
	planCode := c.Param("plan_code")
	var req models.UpdatePlanRequest
	if err := c.ShouldBindJSON(&req); err != nil {
		utils.Error(c, http.StatusBadRequest, "Data tidak valid: "+err.Error())
		return
	}
	_, err := config.DB.Exec(`
		UPDATE POOLDATA.T_ENROLL_PLAN
		SET PAYOR_ID=:1, COVERAGE=:2, YEAR_LIMIT=:3, PLAN_NAME=:4, PLAN_DESC=:5, PLAN_TYPE=:6
		WHERE PLAN_CODE=:7`,
		req.PayorID, req.Coverage, req.YearLimit, req.PlanName, req.PlanDesc, req.PlanType, planCode)
	if err != nil {
		utils.Error(c, http.StatusInternalServerError, "Gagal update plan: "+err.Error())
		return
	}
	utils.Success(c, http.StatusOK, "Plan berhasil diupdate", nil)
}

func DeletePlan(c *gin.Context) {
	planCode := c.Param("plan_code")
	_, err := config.DB.Exec(`DELETE FROM POOLDATA.T_ENROLL_PLAN WHERE PLAN_CODE=:1`, planCode)
	if err != nil {
		utils.Error(c, http.StatusInternalServerError, "Gagal menghapus plan")
		return
	}
	utils.Success(c, http.StatusOK, "Plan berhasil dihapus", nil)
}

// ─────────────────────────────────────────────
// BENEFIT LIST
// ─────────────────────────────────────────────

func GetBenefitsByPlan(c *gin.Context) {
	planCode := c.Param("plan_code")
	rows, err := config.DB.Query(`
		SELECT BENEFIT_ID, NVL(PAYOR_ID,''), NVL(COVERAGE,''), NVL(PLAN_CODE,''),
		       NVL(BENEFIT_NAME,''), NVL(DESCRIPTION,''), NVL(LIMIT,''),
		       NVL(BENEFIT_STATUS,''), NVL(PROGRAM_ID,'')
		FROM POOLDATA.T_ENROLL_BENEFIT_LIST
		WHERE PLAN_CODE=:1
		ORDER BY BENEFIT_ID`, planCode)
	if err != nil {
		utils.Error(c, http.StatusInternalServerError, "Gagal mengambil data benefit")
		return
	}
	defer rows.Close()

	var list []models.Benefit
	for rows.Next() {
		var b models.Benefit
		if err := rows.Scan(&b.BenefitID, &b.PayorID, &b.Coverage, &b.PlanCode,
			&b.BenefitName, &b.Description, &b.Limit, &b.BenefitStatus, &b.ProgramID); err != nil {
			continue
		}
		list = append(list, b)
	}
	if list == nil {
		list = []models.Benefit{}
	}
	utils.Success(c, http.StatusOK, "Berhasil mengambil data benefit", list)
}

func CreateBenefit(c *gin.Context) {
	var req models.CreateBenefitRequest
	if err := c.ShouldBindJSON(&req); err != nil {
		utils.Error(c, http.StatusBadRequest, "Data tidak valid: "+err.Error())
		return
	}
	_, err := config.DB.Exec(`
		INSERT INTO POOLDATA.T_ENROLL_BENEFIT_LIST
		(BENEFIT_ID, PAYOR_ID, COVERAGE, PLAN_CODE, BENEFIT_NAME, DESCRIPTION, LIMIT, BENEFIT_STATUS, PROGRAM_ID)
		VALUES (:1,:2,:3,:4,:5,:6,:7,:8,:9)`,
		req.BenefitID, req.PayorID, req.Coverage, req.PlanCode,
		req.BenefitName, req.Description, req.Limit, req.BenefitStatus, req.ProgramID)
	if err != nil {
		utils.Error(c, http.StatusInternalServerError, "Gagal menambah benefit: "+err.Error())
		return
	}
	utils.Success(c, http.StatusCreated, "Benefit berhasil ditambahkan", nil)
}

func UpdateBenefit(c *gin.Context) {
	benefitID := c.Param("benefit_id")
	var req models.UpdateBenefitRequest
	if err := c.ShouldBindJSON(&req); err != nil {
		utils.Error(c, http.StatusBadRequest, "Data tidak valid: "+err.Error())
		return
	}
	_, err := config.DB.Exec(`
		UPDATE POOLDATA.T_ENROLL_BENEFIT_LIST
		SET PAYOR_ID=:1, COVERAGE=:2, BENEFIT_NAME=:3, DESCRIPTION=:4, LIMIT=:5, BENEFIT_STATUS=:6
		WHERE BENEFIT_ID=:7`,
		req.PayorID, req.Coverage, req.BenefitName, req.Description,
		req.Limit, req.BenefitStatus, benefitID)
	if err != nil {
		utils.Error(c, http.StatusInternalServerError, "Gagal update benefit: "+err.Error())
		return
	}
	utils.Success(c, http.StatusOK, "Benefit berhasil diupdate", nil)
}

func DeleteBenefit(c *gin.Context) {
	benefitID := c.Param("benefit_id")
	_, err := config.DB.Exec(`DELETE FROM POOLDATA.T_ENROLL_BENEFIT_LIST WHERE BENEFIT_ID=:1`, benefitID)
	if err != nil {
		utils.Error(c, http.StatusInternalServerError, "Gagal menghapus benefit")
		return
	}
	utils.Success(c, http.StatusOK, "Benefit berhasil dihapus", nil)
}