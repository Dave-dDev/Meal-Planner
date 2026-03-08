from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel

app = FastAPI(title="Nutrition & Meal Planner API")

app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:3000", "http://127.0.0.1:3000"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

class HealthCheck(BaseModel):
    status: str

@app.get("/health", response_model=HealthCheck)
def health_check():
    return {"status": "ok"}

@app.post("/api/generate_meals")
def generate_meals(preferences: dict):
    # Mock response for AI meal generation
    return {
        "weeklyPlan": [
            {
                "day": "Monday",
                "meals": [
                    {"id": "1", "name": "Oatmeal with Berries", "type": "Breakfast", "calories": 350, "protein": 10, "carbs": 60, "fat": 8},
                    {"id": "2", "name": "Grilled Chicken Salad", "type": "Lunch", "calories": 450, "protein": 40, "carbs": 20, "fat": 15},
                    {"id": "3", "name": "Baked Salmon with Quinoa", "type": "Dinner", "calories": 600, "protein": 45, "carbs": 40, "fat": 20},
                ]
            },
            {
                "day": "Tuesday",
                "meals": [
                    {"id": "4", "name": "Greek Yogurt Parfait", "type": "Breakfast", "calories": 300, "protein": 20, "carbs": 40, "fat": 5},
                    {"id": "5", "name": "Turkey Wrap", "type": "Lunch", "calories": 400, "protein": 30, "carbs": 35, "fat": 12},
                    {"id": "6", "name": "Vegetable Stir-fry with Tofu", "type": "Dinner", "calories": 500, "protein": 25, "carbs": 50, "fat": 18},
                ]
            }
        ]
    }
