package com.nutribudget.repository;

import com.nutribudget.model.MealItem;

import java.io.BufferedReader;
import java.io.IOException;
import java.nio.charset.StandardCharsets;
import java.nio.file.Files;
import java.nio.file.Paths;
import java.util.ArrayList;
import java.util.LinkedHashMap;
import java.util.List;
import java.util.Map;
import java.util.Optional;
import java.util.stream.Collectors;

public class FoodRepository {
    private final List<MealItem> mealCatalog = new ArrayList<>();

    public void loadFromCsv(String csvFilePath) throws IOException {
        mealCatalog.clear();
        try (BufferedReader reader = Files.newBufferedReader(Paths.get(csvFilePath), StandardCharsets.UTF_8)) {
            String line = reader.readLine();
            int lineNumber = 1;
            while ((line = reader.readLine()) != null) {
                lineNumber++;
                if (line.trim().isEmpty()) continue;
                try {
                    mealCatalog.add(parseMealLine(line));
                } catch (IllegalArgumentException ex) {
                    System.err.println("Skipping malformed CSV row " + lineNumber + ": " + ex.getMessage());
                }
            }
        }
    }

    private MealItem parseMealLine(String line) {
        String[] parts = line.split(",", 13);
        if (parts.length < 13) throw new IllegalArgumentException("Expected 13 columns, found " + parts.length);
        int id = Integer.parseInt(parts[0].trim());
        String name = parts[1].trim();
        String category = parts[2].trim();
        String cuisine = parts[3].trim();
        String dietType = parts[4].trim().toUpperCase();
        int calories = Integer.parseInt(parts[5].trim());
        int protein = Integer.parseInt(parts[6].trim());
        int carbs = Integer.parseInt(parts[7].trim());
        int fat = Integer.parseInt(parts[8].trim());
        int prepMins = Integer.parseInt(parts[9].trim());
        double cost = Double.parseDouble(parts[10].trim());
        String imageUrl = parts[11].trim();
        Map<String, String> ingredients = parseIngredients(parts[12].trim());
        return new MealItem(id, name, category, cuisine, dietType, calories, protein, carbs, fat, prepMins, cost, imageUrl, ingredients);
    }

    private Map<String, String> parseIngredients(String rawIngredients) {
        Map<String, String> map = new LinkedHashMap<>();
        for (String entry : rawIngredients.split("\\|")) {
            String[] kv = entry.split(":", 2);
            if (kv.length == 2) map.put(kv[0].trim(), kv[1].trim());
        }
        return map;
    }

    public int getMealCount() { return mealCatalog.size(); }

    public Optional<MealItem> findById(int id) {
        return mealCatalog.stream().filter(m -> m.getId() == id).findFirst();
    }

    public List<MealItem> getAllMeals() { return new ArrayList<>(mealCatalog); }

    public List<MealItem> getMealsWithinCost(double maxCostInr) {
        return mealCatalog.stream()
                .filter(m -> m.getCostInr() <= maxCostInr)
                .collect(Collectors.toList());
    }

    public List<MealItem> filterMeals(String category, String cuisineMode, String dietMode) {
        return mealCatalog.stream()
                .filter(m -> m.getCategory().equalsIgnoreCase(category))
                .filter(m -> "ALL".equalsIgnoreCase(cuisineMode) || m.getCuisine().equalsIgnoreCase(cuisineMode))
                .filter(m -> {
                    if ("VEG".equalsIgnoreCase(dietMode)) return "VEG".equalsIgnoreCase(m.getDietType());
                    if ("EGGETARIAN".equalsIgnoreCase(dietMode)) {
                        return "VEG".equalsIgnoreCase(m.getDietType()) || "EGGETARIAN".equalsIgnoreCase(m.getDietType());
                    }
                    return true;
                })
                .collect(Collectors.toList());
    }
}