package com.nutribudget.repository;

import com.nutribudget.model.MealItem;

import java.io.BufferedReader;
import java.io.FileReader;
import java.io.IOException;
import java.util.ArrayList;
import java.util.Arrays;
import java.util.List;

public class FoodRepository {

    private List<MealItem> meals = new ArrayList<>();

    public void loadFromCsv(String filePath) throws IOException {

        meals.clear();

        try (BufferedReader br =
                     new BufferedReader(new FileReader(filePath))) {

            String line;

            // Skip CSV header
            br.readLine();

            while ((line = br.readLine()) != null) {

                if (line.trim().isEmpty()) {
                    continue;
                }

                String[] data = line.split(",", -1);

                if (data.length != 6) {
                    throw new IOException("Invalid CSV row: " + line);
                }

                String name = data[0].trim();
                String cuisine = data[1].trim();
                String diet = data[2].trim();

                int calories =
                        Integer.parseInt(data[3].trim());

                double cost =
                        Double.parseDouble(data[4].trim());

                List<String> ingredients =
                        Arrays.asList(data[5].split(";"));

                MealItem meal = new MealItem(
                        name,
                        cuisine,
                        diet,
                        calories,
                        cost,
                        ingredients
                );

                meals.add(meal);
            }
        }

        if (meals.isEmpty()) {
            throw new IOException("No meals found in CSV file.");
        }
    }

    public List<MealItem> getAllMeals() {
        return meals;
    }
}