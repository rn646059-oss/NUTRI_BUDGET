package com.nutribudget.service;

import com.nutribudget.model.GroceryItem;
import com.nutribudget.model.MealItem;
import com.nutribudget.model.MealPlan;
import com.nutribudget.repository.FoodRepository;

import java.util.ArrayList;
import java.util.Comparator;
import java.util.HashMap;
import java.util.LinkedHashMap;
import java.util.List;
import java.util.Map;
import java.util.regex.Matcher;
import java.util.regex.Pattern;

public class MealPlannerEngine {
    public enum Strategy { BALANCED, MAX_SAVINGS, HIGH_PROTEIN }

    private static final String[] DAYS = { "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday" };
    private static final Pattern QTY_PATTERN = Pattern.compile("^([0-9]+(?:\\.[0-9]+)?)\\s*([a-zA-Z]+)$");
    private final FoodRepository repository;

    public MealPlannerEngine(FoodRepository repository) { this.repository = repository; }

    public MealPlan generateWeeklyPlan(double weeklyBudget, int minDailyCalories, String cuisineMode, String dietMode, Strategy strategy) {
        if (weeklyBudget < 350.0) throw new IllegalArgumentException("Weekly budget must be at least Rs. 350.");

        List<MealItem> breakfasts = rankMeals(getEligible("Breakfast", cuisineMode, dietMode), strategy);
        List<MealItem> lunches = rankMeals(getEligible("Lunch", cuisineMode, dietMode), strategy);
        List<MealItem> dinners = rankMeals(getEligible("Dinner", cuisineMode, dietMode), strategy);

        Map<String, List<MealItem>> schedule = new LinkedHashMap<>();
        double runningCost = 0.0;
        int totalCalories = 0;
        int totalProtein = 0;
        double dailyBudgetCap = weeklyBudget / 7.0;

        for (int dayIdx = 0; dayIdx < 7; dayIdx++) {
            MealItem b = selectMealForDay(breakfasts, dayIdx, dailyBudgetCap * 0.25, minDailyCalories * 0.25);
            MealItem l = selectMealForDay(lunches, dayIdx, dailyBudgetCap * 0.40, minDailyCalories * 0.40);
            MealItem d = selectMealForDay(dinners, dayIdx, dailyBudgetCap * 0.35, minDailyCalories * 0.35);

            double dayCost = b.getCostInr() + l.getCostInr() + d.getCostInr();
            if (runningCost + dayCost > weeklyBudget) {
                b = getCheapest(breakfasts);
                l = getCheapest(lunches);
                d = getCheapest(dinners);
                dayCost = b.getCostInr() + l.getCostInr() + d.getCostInr();
            }

            List<MealItem> dayMeals = new ArrayList<>();
            dayMeals.add(b);
            dayMeals.add(l);
            dayMeals.add(d);

            schedule.put(DAYS[dayIdx], dayMeals);
            runningCost += dayCost;
            totalCalories += (b.getCalories() + l.getCalories() + d.getCalories());
            totalProtein += (b.getProteinGrams() + l.getProteinGrams() + d.getProteinGrams());
        }

        List<GroceryItem> groceryList = consolidateGroceries(schedule);
        String status = runningCost <= weeklyBudget
                ? "Optimal 7-day meal plan generated within your budget."
                : "Warning: Minimum food cost exceeds target budget by Rs. " + String.format("%.2f", runningCost - weeklyBudget);

        return new MealPlan(weeklyBudget, schedule, groceryList, runningCost, totalCalories, totalProtein, status);
    }

    private List<MealItem> getEligible(String category, String cuisineMode, String dietMode) {
        List<MealItem> meals = repository.filterMeals(category, cuisineMode, dietMode);
        if (meals.isEmpty()) meals = repository.filterMeals(category, "ALL", dietMode);
        return meals;
    }

    private List<MealItem> rankMeals(List<MealItem> meals, Strategy strategy) {
        List<MealItem> sorted = new ArrayList<>(meals);
        if (strategy == Strategy.MAX_SAVINGS) sorted.sort(Comparator.comparingDouble(MealItem::getCostInr));
        else if (strategy == Strategy.HIGH_PROTEIN) sorted.sort(Comparator.comparingDouble(MealItem::getProteinPerRupee).reversed());
        else sorted.sort(Comparator.comparingDouble(MealItem::getCaloriesPerRupee).reversed());
        return sorted;
    }

    private MealItem selectMealForDay(List<MealItem> options, int dayOffset, double targetCost, double targetCalories) {
        List<MealItem> affordable = new ArrayList<>();
        for (MealItem item : options) {
            if (item.getCostInr() <= targetCost * 1.22 && item.getCalories() >= targetCalories * 0.70) affordable.add(item);
        }
        List<MealItem> pool = affordable.isEmpty() ? options : affordable;
        return pool.get(dayOffset % pool.size());
    }

    private MealItem getCheapest(List<MealItem> options) {
        return options.stream().min(Comparator.comparingDouble(MealItem::getCostInr)).orElse(options.get(0));
    }

    private List<GroceryItem> consolidateGroceries(Map<String, List<MealItem>> schedule) {
        Map<String, GroceryItem> consolidated = new HashMap<>();
        for (List<MealItem> dayMeals : schedule.values()) {
            for (MealItem meal : dayMeals) {
                for (Map.Entry<String, String> entry : meal.getIngredients().entrySet()) {
                    String itemName = entry.getKey();
                    String rawQty = entry.getValue();
                    Matcher matcher = QTY_PATTERN.matcher(rawQty);
                    double qty = 1.0;
                    String unit = "unit";
                    if (matcher.matches()) {
                        qty = Double.parseDouble(matcher.group(1));
                        unit = matcher.group(2);
                    }
                    String key = itemName.toLowerCase() + "_" + unit.toLowerCase();
                    if (consolidated.containsKey(key)) consolidated.get(key).addQuantity(qty);
                    else consolidated.put(key, new GroceryItem(itemName, qty, unit));
                }
            }
        }
        List<GroceryItem> result = new ArrayList<>(consolidated.values());
        result.sort(Comparator.comparing(GroceryItem::getIngredientName));
        return result;
    }
}
