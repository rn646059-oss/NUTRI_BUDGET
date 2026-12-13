package com.nutribudget.model;

import java.util.List;

public class MealItem {

    private String name;
    private String cuisine;
    private String diet;
    private int calories;
    private double cost;
    private List<String> ingredients;

    public MealItem(
            String name,
            String cuisine,
            String diet,
            int calories,
            double cost,
            List<String> ingredients) {

        this.name = name;
        this.cuisine = cuisine;
        this.diet = diet;
        this.calories = calories;
        this.cost = cost;
        this.ingredients = ingredients;
    }

    public String getName() {
        return name;
    }

    public String getCuisine() {
        return cuisine;
    }

    public String getDiet() {
        return diet;
    }

    public int getCalories() {
        return calories;
    }

    public double getCost() {
        return cost;
    }

    public List<String> getIngredients() {
        return ingredients;
    }

    @Override
    public String toString() {
        return name + " | " + calories +
                " Calories | Rs. " + cost;
    }
}