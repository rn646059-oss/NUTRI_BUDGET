package com.nutribudget;

import com.nutribudget.model.*;
import com.nutribudget.repository.FoodRepository;
import com.nutribudget.service.MealPlannerEngine;

import java.io.IOException;
import java.util.List;
import java.util.Map;
import java.util.Scanner;

public class Main {

    public static void main(String[] args) {

        Scanner sc = new Scanner(System.in);

        try {
            FoodRepository repository = new FoodRepository();
            repository.loadFromCsv("data/meals.csv");

            System.out.println("===== NUTRIBUDGET =====");

            System.out.print("Enter Weekly Budget: ");
            double budget = Double.parseDouble(sc.nextLine().trim());

            System.out.print("Enter Minimum Daily Calories: ");
            int calories = Integer.parseInt(sc.nextLine().trim());

            System.out.print("Enter Cuisine (ALL/Indian): ");
            String cuisine = sc.nextLine().trim();

            System.out.print("Enter Diet (VEG/EGGETARIAN/ALL): ");
            String diet = sc.nextLine().trim();

            MealPlannerEngine engine =
                    new MealPlannerEngine(repository);

            MealPlan plan = engine.generateWeeklyPlan(
                    budget,
                    calories,
                    cuisine,
                    diet,
                    MealPlannerEngine.Strategy.BALANCED
            );

            System.out.println("\nStatus: " + plan.getStatusMessage());

            System.out.printf(
                    "Total Cost: Rs. %.2f / Rs. %.2f%n",
                    plan.getTotalCost(),
                    plan.getWeeklyBudget()
            );

            System.out.println("\n===== 7 DAY MEAL PLAN =====");

            for (Map.Entry<String, List<MealItem>> entry :
                    plan.getDailySchedule().entrySet()) {

                System.out.println("\n" + entry.getKey());

                for (MealItem meal : entry.getValue()) {
                    System.out.println("  " + meal);
                }
            }

            System.out.println("\n===== GROCERY LIST =====");

            for (GroceryItem item : plan.getGroceryList()) {
                System.out.println(item);
            }

        } catch (IOException | RuntimeException e) {
            System.out.println("Error: " + e.getMessage());
        } finally {
            sc.close();
        }
    }
}