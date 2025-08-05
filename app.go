package main

import (
	"context"
	"fmt"

	"gorm.io/driver/sqlite"
	"gorm.io/gorm"

	"2fa-vault/models"
)

// App struct
type App struct {
	ctx context.Context
	db  *gorm.DB
}

// NewApp creates a new App application struct
func NewApp() *App {
	return &App{}
}

// startup is called when the app starts. The context is saved
// so we can call the runtime methods
func (a *App) startup(ctx context.Context) {
	a.ctx = ctx

	db, err := gorm.Open(sqlite.Open("2fa-vault.db"), &gorm.Config{})
	if err != nil {
		panic("failed to connect database")
	}
	db.AutoMigrate(&models.GTOTP{})

	a.db = db
}

func (a *App) GetTOTPs() ([]models.GTOTP, error) {
	var gtotps []models.GTOTP
	if err := a.db.Find(&gtotps).Error; err != nil {
		return nil, fmt.Errorf("Failed to get TOTPs: %w", err)
	}
	return gtotps, nil
}

func (a *App) AddTOTP(totp models.TOTP) error {
	if err := a.db.Create(&models.GTOTP{TOTP: totp}).Error; err != nil {
		return fmt.Errorf("Failed to add TOTP: %w", err)
	}
	return nil
}
