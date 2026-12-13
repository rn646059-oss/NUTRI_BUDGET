package com.nutribudget;

import com.nutribudget.model.GroceryItem;
import com.nutribudget.model.MealItem;
import com.nutribudget.model.MealPlan;
import com.nutribudget.repository.FoodRepository;
import com.nutribudget.service.MealPlannerEngine;

import java.io.IOException;
import java.util.List;
import java.util.Map;
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        String csvPath = "data/meals.csv";
        FoodRepository repository = new FoodRepository();
        try {
            repository.loadFromCsv(csvPath);
            Scanner scanner = new Scanner(System.in);
            System.out.print("Enter Weekly Budget (INR, e.g., 1100): ");
            double budget = Double.parseDouble(scanner.nextLine().trim());
            System.out.print("Enter Minimum Daily Calories (e.g., 1450): ");
            int minCalories = Integer.parseInt(scanner.nextLine().trim());
            System.out.print("Cuisine (ALL / Indian / Mediterranean / East Asian / Mexican / Continental): ");
            String cuisine = scanner.nextLine().trim();
            System.out.print("Diet Mode (VEG / EGGETARIAN / ALL): ");
            String diet = scanner.nextLine().trim().toUpperCase();

            MealPlannerEngine engine = new MealPlannerEngine(repository);
            MealPlan plan = engine.generateWeeklyPlan(budget, minCalories, cuisine, diet, MealPlannerEngine.Strategy.BALANCED);

            System.out.println("\nStatus: " + plan.getStatusMessage());
            System.out.printf("Total Cost: Rs. %.2f / Rs. %.2f%n", plan.getTotalCost(), plan.getWeeklyBudget());
            for (Map.Entry<String, List<MealItem>> entry : plan.getDailySchedule().entrySet()) {
                System.out.println(entry.getKey() + ":");
                for (MealItem meal : entry.getValue()) System.out.println("  - " + meal);
            }
            System.out.println("\nConsolidated Grocery List:");
            for (GroceryItem item : plan.getGroceryList()) System.out.println("  * " + item);
            scanner.close();
        } catch (IOException | RuntimeException e) {
            System.err.println("Error: " + e.getMessage());
        }
    }
}
