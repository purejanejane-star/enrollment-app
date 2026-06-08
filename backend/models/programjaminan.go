package models

// T_ENROLL_MASTER_JAMINAN
type MasterJaminan struct {
	ProgramID   string `json:"program_id" db:"PROGRAM_ID"`
	PayorID     string `json:"payor_id" db:"PAYOR_ID"`
	Coverage    string `json:"coverage" db:"COVERAGE"`
	ProgramName string `json:"program_name" db:"PROGRAM_NAME"`
}

type CreateMasterJaminanRequest struct {
	ProgramID   string `json:"program_id" binding:"required"`
	PayorID     string `json:"payor_id"`
	Coverage    string `json:"coverage"`
	ProgramName string `json:"program_name"`
}

type UpdateMasterJaminanRequest struct {
	PayorID     string `json:"payor_id"`
	Coverage    string `json:"coverage"`
	ProgramName string `json:"program_name"`
}

// T_ENROLL_PLAN
type Plan struct {
	PlanCode  string `json:"plan_code" db:"PLAN_CODE"`
	ProgramID string `json:"program_id" db:"PROGRAM_ID"`
	PayorID   string `json:"payor_id" db:"PAYOR_ID"`
	Coverage  string `json:"coverage" db:"COVERAGE"`
	YearLimit string `json:"year_limit" db:"YEAR_LIMIT"`
	PlanName  string `json:"plan_name" db:"PLAN_NAME"`
	PlanDesc  string `json:"plan_desc" db:"PLAN_DESC"`
	PlanType  string `json:"plan_type" db:"PLAN_TYPE"`
}

type CreatePlanRequest struct {
	PlanCode  string `json:"plan_code" binding:"required"`
	ProgramID string `json:"program_id" binding:"required"`
	PayorID   string `json:"payor_id"`
	Coverage  string `json:"coverage"`
	YearLimit string `json:"year_limit"`
	PlanName  string `json:"plan_name"`
	PlanDesc  string `json:"plan_desc"`
	PlanType  string `json:"plan_type"`
}

type UpdatePlanRequest struct {
	PayorID   string `json:"payor_id"`
	Coverage  string `json:"coverage"`
	YearLimit string `json:"year_limit"`
	PlanName  string `json:"plan_name"`
	PlanDesc  string `json:"plan_desc"`
	PlanType  string `json:"plan_type"`
}

// T_ENROLL_BENEFIT_LIST
type Benefit struct {
	BenefitID     string `json:"benefit_id" db:"BENEFIT_ID"`
	PayorID       string `json:"payor_id" db:"PAYOR_ID"`
	Coverage      string `json:"coverage" db:"COVERAGE"`
	PlanCode      string `json:"plan_code" db:"PLAN_CODE"`
	BenefitName   string `json:"benefit_name" db:"BENEFIT_NAME"`
	Description   string `json:"description" db:"DESCRIPTION"`
	Limit         string `json:"limit" db:"LIMIT"`
	BenefitStatus string `json:"benefit_status" db:"BENEFIT_STATUS"`
	ProgramID     string `json:"program_id" db:"PROGRAM_ID"`
}

type CreateBenefitRequest struct {
	BenefitID     string `json:"benefit_id" binding:"required"`
	PayorID       string `json:"payor_id"`
	Coverage      string `json:"coverage"`
	PlanCode      string `json:"plan_code" binding:"required"`
	BenefitName   string `json:"benefit_name"`
	Description   string `json:"description"`
	Limit         string `json:"limit"`
	BenefitStatus string `json:"benefit_status"`
	ProgramID     string `json:"program_id" binding:"required"`
}

type UpdateBenefitRequest struct {
	PayorID       string `json:"payor_id"`
	Coverage      string `json:"coverage"`
	BenefitName   string `json:"benefit_name"`
	Description   string `json:"description"`
	Limit         string `json:"limit"`
	BenefitStatus string `json:"benefit_status"`
}