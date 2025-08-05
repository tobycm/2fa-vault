package models

import (
	"gorm.io/gorm"
)

type TOTP struct {
	Secret      string `json:"secret" gorm:"type:text"` // should be encrypted
	Issuer      string `json:"issuer" gorm:"type:text"`
	AccountName string `json:"label" gorm:"type:text"`
	Algorithm   string `json:"algorithm" gorm:"type:text"`
	Digits      int    `json:"digits" gorm:"type:int"`
	Period      int    `json:"period" gorm:"type:int"`
}

type GTOTP struct {
	gorm.Model
	TOTP
}
