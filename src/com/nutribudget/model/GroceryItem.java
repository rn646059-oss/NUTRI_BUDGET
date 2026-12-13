package com.nutribudget.model;

import java.util.Objects;

public class GroceryItem {
    private final String ingredientName;
    private final String unit;
    private final String aisle;
    private double totalQuantity;

    public GroceryItem(String ingredientName, double initialQuantity, String unit) {
        this.ingredientName = ingredientName.trim();
        this.totalQuantity = initialQuantity;
        this.unit = unit.trim();
        this.aisle = classifyAisle(this.ingredientName);
    }

    public static String classifyAisle(String itemName) {
        String lower = itemName.toLowerCase();
        if (lower.contains("rice") || lower.contains("oats") || lower.contains("dal")
                || lower.contains("flour") || lower.contains("batter") || lower.contains("beans")
                || lower.contains("chickpeas") || lower.contains("soya") || lower.contains("ragi")
                || lower.contains("bread") || lower.contains("papad") || lower.contains("moong")) {
            return "Grains, Dal & Breads";
        }
        if (lower.contains("chicken") || lower.contains("fish") || lower.contains("egg")
                || lower.contains("paneer") || lower.contains("milk") || lower.contains("curd")) {
            return "Dairy, Eggs & Meat";
        }
        if (lower.contains("oil") || lower.contains("ghee") || lower.contains("jaggery")
                || lower.contains("seeds") || lower.contains("peanuts")) {
            return "Cooking Oils, Nuts & Spices";
        }
        return "Fresh Vegetables & Fruits";
    }

    public void addQuantity(double amount) { this.totalQuantity += amount; }
    public String getIngredientName() { return ingredientName; }
    public String getUnit() { return unit; }
    public String getAisle() { return aisle; }
    public double getTotalQuantity() { return totalQuantity; }

    public String getFormattedQuantity() {
        if ("pc".equalsIgnoreCase(unit) || "slices".equalsIgnoreCase(unit)) {
            return String.format("%.0f %s", Math.ceil(totalQuantity), unit);
        }
        if ("kg".equalsIgnoreCase(unit) && totalQuantity < 1.0) {
            return String.format("%.0f g (%.2f kg)", totalQuantity * 1000.0, totalQuantity);
        }
        if ("l".equalsIgnoreCase(unit) && totalQuantity < 1.0) {
            return String.format("%.0f ml (%.2f L)", totalQuantity * 1000.0, totalQuantity);
        }
        return String.format("%.2f %s", totalQuantity, unit);
    }

    @Override
    public boolean equals(Object o) {
        if (this == o) return true;
        if (!(o instanceof GroceryItem)) return false;
        GroceryItem that = (GroceryItem) o;
        return ingredientName.equalsIgnoreCase(that.ingredientName) && unit.equalsIgnoreCase(that.unit);
    }

    @Override
    public int hashCode() { return Objects.hash(ingredientName.toLowerCase(), unit.toLowerCase()); }

    @Override
    public String toString() { return ingredientName + " (" + aisle + ") : " + getFormattedQuantity(); }
}
