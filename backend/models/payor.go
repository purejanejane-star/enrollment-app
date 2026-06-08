package models

import "time"

// T_ENROLL_POLICY_LIST
type PolicyList struct {
    PayorID   string    `json:"payor_id"`
    PolicyNo  string    `json:"policy_no"`
    PayorName string    `json:"payor_name"`
    StartDate time.Time `json:"start_date"`
    EndDate   time.Time `json:"end_date"`
}

// T_ENROLL_ADDRESS_LIST
type AddressList struct {
    PayorID     string `json:"payor_id"`
    AddressType string `json:"address_type"`
    Address     string `json:"address"`
}

// T_ENROLL_TELFAX_LIST
type TelfaxList struct {
    PayorID     string `json:"payor_id"`
    TelfaxType  string `json:"telfax_type"`
    TelfaxValue string `json:"telfax_value"`
}

// Gabungan untuk response detail payor
type PayorDetail struct {
    Policy    PolicyList    `json:"policy"`
    Addresses []AddressList `json:"addresses"`
    Telfaxes  []TelfaxList  `json:"telfaxes"`
}

// Request body untuk registrasi payor
type PayorRequest struct {
    PayorID   string        `json:"payor_id"   binding:"required"`
    PolicyNo  string        `json:"policy_no"  binding:"required"`
    PayorName string        `json:"payor_name" binding:"required"`
    StartDate string        `json:"start_date" binding:"required"`
    EndDate   string        `json:"end_date"   binding:"required"`
    Contacts []Contact `json:"contacts"`
}

type Contact struct {
	AddressType string `json:"address_type"`
	Address     string `json:"address"`
	TelfaxType  string `json:"telfax_type"`
	TelfaxValue string `json:"telfax_value"`
}