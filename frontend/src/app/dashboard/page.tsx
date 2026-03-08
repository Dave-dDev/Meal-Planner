"use client";

import { useEffect, useState } from "react";

interface Meal {
  id: string;
  name: string;
  type: string;
  calories: number;
  protein: number;
  carbs: number;
  fat: number;
}

interface DailyPlan {
  day: string;
  meals: Meal[];
}

export default function Dashboard() {
  const [mealPlan, setMealPlan] = useState<DailyPlan[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch("http://localhost:8000/api/generate_meals", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ preferences: {} }),
    })
      .then((res) => res.json())
      .then((data) => {
        setMealPlan(data.weeklyPlan);
        setLoading(false);
      })
      .catch((err) => {
        console.error("Failed to fetch meal plan:", err);
        setLoading(false);
      });
  }, []);

  return (
    <div className="min-h-screen bg-gray-50 py-8 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <h1 className="text-3xl font-bold text-gray-900 mb-8">Your Weekly Meal Plan</h1>
        
        {loading ? (
          <div className="text-center py-12">
            <p className="text-gray-500">Generating your personalized meal plan...</p>
          </div>
        ) : (
          <div className="space-y-8">
            {mealPlan.map((dayPlan) => (
              <div key={dayPlan.day} className="bg-white shadow overflow-hidden sm:rounded-lg">
                <div className="px-4 py-5 sm:px-6 border-b border-gray-200">
                  <h3 className="text-lg leading-6 font-medium text-gray-900">{dayPlan.day}</h3>
                </div>
                <ul className="divide-y divide-gray-200">
                  {dayPlan.meals.map((meal) => (
                    <li key={meal.id} className="px-4 py-4 sm:px-6 hover:bg-gray-50">
                      <div className="flex items-center justify-between">
                        <div className="flex flex-col">
                          <p className="text-sm font-medium text-indigo-600 truncate">{meal.type}</p>
                          <p className="mt-1 text-sm text-gray-900">{meal.name}</p>
                        </div>
                        <div className="flex flex-col text-right">
                          <p className="text-sm text-gray-500">{meal.calories} kcal</p>
                          <p className="text-xs text-gray-400">
                            P: {meal.protein}g | C: {meal.carbs}g | F: {meal.fat}g
                          </p>
                        </div>
                      </div>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
