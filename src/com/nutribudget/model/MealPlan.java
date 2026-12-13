package com.nutribudget.model;

import java.util.ArrayList;
import java.util.Collections;
import java.util.LinkedHashMap;
import java.util.List;
import java.util.Map;

public class MealPlan {
    private final double weeklyBudget;
    private final Map<String, List<MealItem>> dailySchedule;
    private final List<GroceryItem> groceryList;
    private final double totalCost;
    private final int totalCalories;
    private final int totalProteinGrams;
    private final String statusMessage;

    public MealPlan(double weeklyBudget,
                    Map<String, List<MealItem>> dailySchedule,
                    List<GroceryItem> groceryList,
                    double totalCost,
                    int totalCalories,
                    int totalProteinGrams,
                    String statusMessage) {
        this.weeklyBudget = weeklyBudget;
        this.dailySchedule = Collections.unmodifiableMap(new LinkedHashMap<>(dailySchedule));
        this.groceryList = Collections.unmodifiableList(new ArrayList<>(groceryList));
        this.totalCost = totalCost;
        this.totalCalories = totalCalories;
        this.totalProteinGrams = totalProteinGrams;
        this.statusMessage = statusMessage;
    }

    public double getWeeklyBudget() { return weeklyBudget; }
    public Map<String, List<MealItem>> getDailySchedule() { return dailySchedule; }
    public List<GroceryItem> getGroceryList() { return groceryList; }
    public double getTotalCost() { return totalCost; }
    public double getRemainingBudget() { return weeklyBudget - totalCost; }
    public int getTotalCalories() { return totalCalories; }
    public int getAverageDailyCalories() { return totalCalories / 7; }
    public int getTotalProteinGrams() { return totalProteinGrams; }
    public int getAverageDailyProtein() { return totalProteinGrams / 7; }
    public String getStatusMessage() { return statusMessage; }
}
