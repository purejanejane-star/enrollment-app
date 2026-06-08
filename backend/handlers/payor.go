package handlers

import (
	"database/sql"
	"fmt"
	"net/http"
	"strconv"
	"time"

	"github.com/gin-gonic/gin"
	"github.com/hutamijane/enrollment-backend/config"
	"github.com/hutamijane/enrollment-backend/models"
	"github.com/hutamijane/enrollment-backend/utils"
)

// GET /api/v1/payor
func GetAllPayor(c *gin.Context) {
	var err error
	var total int
	page := c.DefaultQuery("page", "1")
	limit := c.DefaultQuery("limit", "10")

	fmt.Println("PAGE :", page)
	fmt.Println("LIMIT :", limit)
	pageInt, _ := strconv.Atoi(page)
	limitInt, _ := strconv.Atoi(limit)

	offset := (pageInt - 1) * limitInt

	fmt.Println("OFFSET :", offset)

	
	err = config.DB.QueryRow(`
	SELECT COUNT(*)
	FROM POOLDATA.T_ENROLL_POLICY_LIST
	`).Scan(&total)

	if err != nil {
	utils.Error(c, http.StatusInternalServerError, "Gagal menghitung total data")
	return
	}

	rows, err := config.DB.Query(`
	SELECT 
		PAYOR_ID,
		POLICY_NO,
		PAYOR_NAME,
		START_DATE,
		END_DATE
	FROM (
		SELECT 
			PAYOR_ID,
			POLICY_NO,
			PAYOR_NAME,
			START_DATE,
			END_DATE,
			ROW_NUMBER() OVER (ORDER BY PAYOR_ID ASC) AS RN
		FROM POOLDATA.T_ENROLL_POLICY_LIST
	)
	WHERE RN BETWEEN :1 AND :2
`, offset+1, offset+limitInt)

	

	if err != nil {
		utils.Error(c, http.StatusInternalServerError, "Gagal mengambil data payor")
		return
	}
	defer rows.Close()

	var payors []models.PolicyList
	for rows.Next() {
		var p models.PolicyList
		err := rows.Scan(&p.PayorID, &p.PolicyNo, &p.PayorName, &p.StartDate, &p.EndDate)
		if err != nil {
			continue
		}
		payors = append(payors, p)
	}

	utils.Success(c, http.StatusOK, "Data payor berhasil diambil", gin.H{
		"data": payors,
		"total": total,
	})
}

// GET /api/v1/payor/:payor_id
func GetPayorByID(c *gin.Context) {
	payorID := c.Param("payor_id")

	var policy models.PolicyList
	err := config.DB.QueryRow(`
		SELECT PAYOR_ID, POLICY_NO, PAYOR_NAME, START_DATE, END_DATE
		FROM POOLDATA.T_ENROLL_POLICY_LIST
		WHERE PAYOR_ID = :1
	`, payorID).Scan(&policy.PayorID, &policy.PolicyNo, &policy.PayorName, &policy.StartDate, &policy.EndDate)

	if err == sql.ErrNoRows {
		utils.Error(c, http.StatusNotFound, "Payor tidak ditemukan")
		return
	}
	if err != nil {
		utils.Error(c, http.StatusInternalServerError, "Gagal mengambil data payor")
		return
	}

	// Ambil addresses
	addrRows, _ := config.DB.Query(`
		SELECT PAYOR_ID, ADDRESS_TYPE, ADDRESS
		FROM POOLDATA.T_ENROLL_ADDRESS_LIST
		WHERE PAYOR_ID = :1
	`, payorID)
	defer addrRows.Close()

	var addresses []models.AddressList
	for addrRows.Next() {
		var a models.AddressList
		addrRows.Scan(&a.PayorID, &a.AddressType, &a.Address)
		addresses = append(addresses, a)
	}

	// Ambil telfax
	telRows, _ := config.DB.Query(`
		SELECT PAYOR_ID, TELFAX_TYPE, TELFAX_VALUE
		FROM POOLDATA.T_ENROLL_TELFAX_LIST
		WHERE PAYOR_ID = :1
	`, payorID)
	defer telRows.Close()

	var telfaxes []models.TelfaxList
	for telRows.Next() {
		var t models.TelfaxList
		telRows.Scan(&t.PayorID, &t.TelfaxType, &t.TelfaxValue)
		telfaxes = append(telfaxes, t)
	}

	result := models.PayorDetail{
		Policy:    policy,
		Addresses: addresses,
		Telfaxes:  telfaxes,
	}

	utils.Success(c, http.StatusOK, "Detail payor berhasil diambil", result)
}

// POST /api/v1/payor
func CreatePayor(c *gin.Context) {
	var req models.PayorRequest
	var err error

	err = c.ShouldBindJSON(&req)

if err != nil {
	utils.Error(c, http.StatusBadRequest, "Data tidak valid: "+err.Error())
	return
}

	startDate, _ := time.Parse("2006-01-02", req.StartDate)
	endDate, _ := time.Parse("2006-01-02", req.EndDate)
	fmt.Println("======================")
	fmt.Println("CREATE PAYOR HIT")
	fmt.Println("TOTAL CONTACT :", len(req.Contacts))
	fmt.Println("======================")
	var existing string

	err = config.DB.QueryRow(`
		SELECT PAYOR_ID
		FROM POOLDATA.T_ENROLL_POLICY_LIST
		WHERE PAYOR_ID = :1
	`, req.PayorID).Scan(&existing)
	
	if err == nil {
		utils.Error(c, http.StatusBadRequest, "Payor ID sudah terdaftar")
		return
	}
	
	if err != sql.ErrNoRows {
		utils.Error(c, http.StatusInternalServerError, "Gagal validasi Payor ID")
		return
	}

	
	_, err = config.DB.Exec(`
		INSERT INTO POOLDATA.T_ENROLL_POLICY_LIST
			(PAYOR_ID, POLICY_NO, PAYOR_NAME, START_DATE, END_DATE)
		VALUES (:1, :2, :3, :4, :5)
	`, req.PayorID, req.PolicyNo, req.PayorName, startDate, endDate)

	if err != nil {
		utils.Error(c, http.StatusInternalServerError, "Gagal menyimpan payor: "+err.Error())
		return
	}

	for _, contact := range req.Contacts {

		// INSERT ADDRESS
		_, err := config.DB.Exec(`
			INSERT INTO POOLDATA.T_ENROLL_ADDRESS_LIST
				(PAYOR_ID, ADDRESS_TYPE, ADDRESS)
			VALUES (:1, :2, :3)
		`,
			req.PayorID,
			contact.AddressType,
			contact.Address,
		)
	
		if err != nil {
			fmt.Println("ERROR INSERT ADDRESS :", err)
		}
	
		// INSERT TELFAX
		_, err = config.DB.Exec(`
			INSERT INTO POOLDATA.T_ENROLL_TELFAX_LIST
				(PAYOR_ID, TELFAX_TYPE, TELFAX_VALUE)
			VALUES (:1, :2, :3)
		`,
			req.PayorID,
			contact.TelfaxType,
			contact.TelfaxValue,
		)
	
		if err != nil {
			fmt.Println("ERROR INSERT TELFAX :", err)
		}
	}


	
	utils.Success(c, http.StatusCreated, "Payor berhasil didaftarkan", nil)
}

// PUT /api/v1/payor/:payor_id
func UpdatePayor(c *gin.Context) {
	payorID := c.Param("payor_id")

	var req models.PayorRequest
	if err := c.ShouldBindJSON(&req); err != nil {
		utils.Error(c, http.StatusBadRequest, "Data tidak valid: "+err.Error())
		return
	}

	startDate, _ := time.Parse("2006-01-02", req.StartDate)
	endDate, _ := time.Parse("2006-01-02", req.EndDate)

	_, err := config.DB.Exec(`
		UPDATE POOLDATA.T_ENROLL_POLICY_LIST
		SET POLICY_NO = :1, PAYOR_NAME = :2, START_DATE = :3, END_DATE = :4
		WHERE PAYOR_ID = :5
	`, req.PolicyNo, req.PayorName, startDate, endDate, payorID)

	if err != nil {
		utils.Error(c, http.StatusInternalServerError, "Gagal update payor: "+err.Error())
		return
	}

	config.DB.Exec(`DELETE FROM POOLDATA.T_ENROLL_ADDRESS_LIST WHERE PAYOR_ID = :1`, payorID)
	for _, addr := range req.Addresses {
		config.DB.Exec(`
			INSERT INTO POOLDATA.T_ENROLL_ADDRESS_LIST (PAYOR_ID, ADDRESS_TYPE, ADDRESS)
			VALUES (:1, :2, :3)
		`, payorID, addr.AddressType, addr.Address)
	}

	config.DB.Exec(`DELETE FROM POOLDATA.T_ENROLL_TELFAX_LIST WHERE PAYOR_ID = :1`, payorID)
	for _, tel := range req.Telfaxes {
		config.DB.Exec(`
			INSERT INTO POOLDATA.T_ENROLL_TELFAX_LIST (PAYOR_ID, TELFAX_TYPE, TELFAX_VALUE)
			VALUES (:1, :2, :3)
		`, payorID, tel.TelfaxType, tel.TelfaxValue)
	}

	utils.Success(c, http.StatusOK, "Payor berhasil diupdate", nil)
}

// DELETE /api/v1/payor/:payor_id
func DeletePayor(c *gin.Context) {
	payorID := c.Param("payor_id")

	config.DB.Exec(`DELETE FROM POOLDATA.T_ENROLL_ADDRESS_LIST WHERE PAYOR_ID = :1`, payorID)
	config.DB.Exec(`DELETE FROM POOLDATA.T_ENROLL_TELFAX_LIST WHERE PAYOR_ID = :1`, payorID)

	_, err := config.DB.Exec(`
		DELETE FROM POOLDATA.T_ENROLL_POLICY_LIST WHERE PAYOR_ID = :1
	`, payorID)

	if err != nil {
		utils.Error(c, http.StatusInternalServerError, "Gagal menghapus payor")
		return
	}

	utils.Success(c, http.StatusOK, "Payor berhasil dihapus", nil)
}