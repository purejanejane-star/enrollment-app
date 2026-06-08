package main

import (
	"log"
	"os"

	"github.com/gin-gonic/gin"
	"github.com/hutamijane/enrollment-backend/config"
	"github.com/hutamijane/enrollment-backend/routes"
	"github.com/joho/godotenv"
)

func main() {
	// Load .env
	if err := godotenv.Load(".env"); err != nil {
		log.Println("⚠️  .env file tidak ditemukan:", err)
	}

	// Init database
	config.InitDB()

	// Setup Gin
	r := gin.Default()

	// Setup routes
	routes.SetupRoutes(r)

	port := os.Getenv("PORT")
	if port == "" {
		port = "8080"
	}

	log.Printf("🚀 Server berjalan di port %s", port)
	r.Run(":" + port)
}