package com.nutribudget.model;

import java.util.Collections;
import java.util.LinkedHashMap;
import java.util.Map;

public class MealItem {
    private final int id;
    private final String name;
    private final String category;
    private final String cuisine;
    private final String dietType;
    private final int calories;
    private final int proteinGrams;
    private final int carbsGrams;
    private final int fatGrams;
    private final int prepMins;
    private final double costInr;
    private final String imageUrl;
    private final Map<String, String> ingredients;

    public MealItem(int id, String name, String category, String cuisine, String dietType,
                    int calories, int proteinGrams, int carbsGrams, int fatGrams,
                    int prepMins, double costInr, String imageUrl, Map<String, String> ingredients) {
        this.id = id;
        this.name = name;
        this.category = category;
        this.cuisine = cuisine;
        this.dietType = dietType;
        this.calories = calories;
        this.proteinGrams = proteinGrams;
        this.carbsGrams = carbsGrams;
        this.fatGrams = fatGrams;
        this.prepMins = prepMins;
        this.costInr = costInr;
        this.imageUrl = imageUrl;
        this.ingredients = ingredients == null
                ? Collections.emptyMap()
                : Collections.unmodifiableMap(new LinkedHashMap<>(ingredients));
    }

    public int getId() { return id; }
    public String getName() { return name; }
    public String getCategory() { return category; }
    public String getCuisine() { return cuisine; }
    public String getDietType() { return dietType; }
    public int getCalories() { return calories; }
    public int getProteinGrams() { return proteinGrams; }
    public int getCarbsGrams() { return carbsGrams; }
    public int getFatGrams() { return fatGrams; }
    public int getPrepMins() { return prepMins; }
    public double getCostInr() { return costInr; }
    public String getImageUrl() { return imageUrl; }
    public Map<String, String> getIngredients() { return ingredients; }

    public double getCaloriesPerRupee() { return costInr > 0 ? calories / costInr : 0.0; }
    public double getProteinPerRupee() { return costInr > 0 ? proteinGrams / costInr : 0.0; }
    public boolean isBudgetFriendly(double maxCostInr) { return costInr <= maxCostInr; }

    @Override
    public String toString() {
        return String.format("%s (%s) [%s | %d kcal | %dg P | Rs. %.2f]",
                name, cuisine, dietType, calories, proteinGrams, costInr);
    }
}