package com.nutribudget.model;

import java.util.List;
import java.util.Map;

public class MealPlan {

    private double weeklyBudget;
    private double totalCost;
    private String statusMessage;

    private Map<String, List<MealItem>> dailySchedule;
    private List<GroceryItem> groceryList;

    public MealPlan(
            double weeklyBudget,
            double totalCost,
            String statusMessage,
            Map<String, List<MealItem>> dailySchedule,
            List<GroceryItem> groceryList) {

        this.weeklyBudget = weeklyBudget;
        this.totalCost = totalCost;
        this.statusMessage = statusMessage;
        this.dailySchedule = dailySchedule;
        this.groceryList = groceryList;
    }

    public double getWeeklyBudget() {
        return weeklyBudget;
    }

    public double getTotalCost() {
        return totalCost;
    }

    public String getStatusMessage() {
        return statusMessage;
    }

    public Map<String, List<MealItem>> getDailySchedule() {
        return dailySchedule;
    }

    public List<GroceryItem> getGroceryList() {
        return groceryList;
    }
}