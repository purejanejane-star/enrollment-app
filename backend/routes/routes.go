package routes

import (
	"github.com/gin-contrib/cors"
	"github.com/gin-gonic/gin"
	"github.com/hutamijane/enrollment-backend/handlers"
)

func SetupRoutes(r *gin.Engine) {
	r.Use(cors.New(cors.Config{
		AllowOrigins:     []string{"http://localhost:3000"},
		AllowMethods:     []string{"GET", "POST", "PUT", "DELETE"},
		AllowHeaders:     []string{"Origin", "Content-Type", "Authorization"},
		AllowCredentials: true,
	}))

	api := r.Group("/api/v1")
	{
		// ── PAYOR ─────────────────────────────────
		payor := api.Group("/payor")
		{
			payor.GET("", handlers.GetAllPayor)
			payor.GET("/:payor_id", handlers.GetPayorByID)
			payor.POST("", handlers.CreatePayor)
			payor.PUT("/:payor_id", handlers.UpdatePayor)
			payor.DELETE("/:payor_id", handlers.DeletePayor)
		}

		// ── MASTER JAMINAN ────────────────────────
		program := api.Group("/program")
		{
			program.GET("", handlers.GetAllMasterJaminan)
			program.POST("", handlers.CreateMasterJaminan)
			program.PUT("/:program_id", handlers.UpdateMasterJaminan)
			program.DELETE("/:program_id", handlers.DeleteMasterJaminan)
			program.GET("/:program_id/plan", handlers.GetPlansByProgram)
		}

		// ── PLAN ──────────────────────────────────
		plan := api.Group("/plan")
		{
			plan.POST("", handlers.CreatePlan)
			plan.PUT("/:plan_code", handlers.UpdatePlan)
			plan.DELETE("/:plan_code", handlers.DeletePlan)
			plan.GET("/:plan_code/benefit", handlers.GetBenefitsByPlan)
		}

		// ── BENEFIT ───────────────────────────────
		benefit := api.Group("/benefit")
		{
			benefit.POST("", handlers.CreateBenefit)
			benefit.PUT("/:benefit_id", handlers.UpdateBenefit)
			benefit.DELETE("/:benefit_id", handlers.DeleteBenefit)
		}

		// ── PESERTA ───────────────────────────────
		peserta := api.Group("/peserta")
		{
    		peserta.POST("", handlers.CreatePeserta)
    		peserta.GET("", handlers.GetAllPeserta)
    		peserta.GET("/:id", handlers.GetPesertaByID)
    		peserta.DELETE("/:id", handlers.DeletePeserta)
		}
	}
}