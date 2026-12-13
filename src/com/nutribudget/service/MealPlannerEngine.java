package com.nutribudget.service;

import com.nutribudget.model.*;
import com.nutribudget.repository.FoodRepository;

import java.util.*;

public class MealPlannerEngine {

    public enum Strategy {
        BALANCED
    }

    private FoodRepository repository;

    public MealPlannerEngine(FoodRepository repository) {
        this.repository = repository;
    }

    public MealPlan generateWeeklyPlan(
            double budget,
            int minCalories,
            String cuisine,
            String diet,
            Strategy strategy) {

        if (budget <= 0 || minCalories <= 0) {
            throw new IllegalArgumentException(
                    "Budget and calories must be positive."
            );
        }

        // Filter meals
        List<MealItem> filtered = new ArrayList<>();

        for (MealItem meal : repository.getAllMeals()) {

            boolean cuisineMatch =
                    cuisine.equalsIgnoreCase("ALL") ||
                    meal.getCuisine().equalsIgnoreCase(cuisine);

            boolean dietMatch =
                    diet.equalsIgnoreCase("ALL") ||
                    meal.getDiet().equalsIgnoreCase(diet);

            if (cuisineMatch && dietMatch) {
                filtered.add(meal);
            }
        }

        if (filtered.isEmpty()) {
            throw new IllegalArgumentException(
                    "No meals available for your selection."
            );
        }

        // Weekly schedule
        Map<String, List<MealItem>> schedule =
                new LinkedHashMap<>();

        Map<String, Integer> groceries =
                new TreeMap<>();

        String[] days = {
                "Monday", "Tuesday", "Wednesday",
                "Thursday", "Friday", "Saturday", "Sunday"
        };

        double totalCost = 0;
        int index = 0;
        boolean caloriesMet = true;

        // Generate meals for seven days
        for (String day : days) {

            List<MealItem> dailyMeals = new ArrayList<>();
            int dailyCalories = 0;

            for (int i = 0; i < 3; i++) {

                MealItem meal =
                        filtered.get(index % filtered.size());

                dailyMeals.add(meal);

                dailyCalories += meal.getCalories();
                totalCost += meal.getCost();

                // Grocery ingredients
                for (String ingredient : meal.getIngredients()) {

                    String item = ingredient.trim();

                    if (!item.isEmpty()) {
                        groceries.put(
                                item,
                                groceries.getOrDefault(item, 0) + 1
                        );
                    }
                }

                index++;
            }

            // Check daily calories
            if (dailyCalories < minCalories) {
                caloriesMet = false;
            }

            // Store daily meals
            schedule.put(day, dailyMeals);
        }

        // Create grocery list
        List<GroceryItem> groceryList = new ArrayList<>();

        for (Map.Entry<String, Integer> entry :
                groceries.entrySet()) {

            groceryList.add(
                    new GroceryItem(
                            entry.getKey(),
                            entry.getValue()
                    )
            );
        }

        // Generate status
        String status;

        if (totalCost > budget) {

            status = "Warning! Weekly budget exceeded.";

        } else if (!caloriesMet) {

            status = "Budget OK, but minimum daily calories not reached.";

        } else {

            status = "Success! Budget and calorie requirements satisfied.";
        }

        // Return final meal plan
        return new MealPlan(
                budget,
                totalCost,
                status,
                schedule,
                groceryList
        );
    }
}