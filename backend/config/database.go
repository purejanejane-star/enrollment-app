package config

import (
	"database/sql"
	"fmt"
	"log"
	"os"

	_ "github.com/godror/godror"
)

var DB *sql.DB

func InitDB() {
    user := os.Getenv("DB_USER")
    password := os.Getenv("DB_PASSWORD")
    host := os.Getenv("DB_HOST")
    port := os.Getenv("DB_PORT")
    service := os.Getenv("DB_SERVICE")


    dsn := fmt.Sprintf(`user="%s" password="%s" connectString="%s:%s/%s"`,
        user, password, host, port, service)

    db, err := sql.Open("godror", dsn)
    if err != nil {
        log.Fatalf("❌ Gagal membuka koneksi DB: %v", err)
    }

    if err = db.Ping(); err != nil {
        log.Fatalf("❌ Gagal ping DB: %v", err)
    }

    db.SetMaxOpenConns(10)
    db.SetMaxIdleConns(5)

    DB = db
    log.Println("✅ Koneksi Oracle berhasil!")
}