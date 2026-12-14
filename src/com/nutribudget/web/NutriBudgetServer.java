package com.nutribudget.web;

import com.sun.net.httpserver.HttpExchange;
import com.sun.net.httpserver.HttpServer;

import java.awt.Desktop;
import java.io.IOException;
import java.io.OutputStream;
import java.net.InetSocketAddress;
import java.net.URI;
import java.nio.charset.StandardCharsets;
import java.nio.file.Files;
import java.nio.file.Path;
import java.nio.file.Paths;
import java.util.List;

public class NutriBudgetServer {
    private static final int PORT = 8080;

    public static void main(String[] args) {
        try {
            HttpServer server = HttpServer.create(new InetSocketAddress(PORT), 0);
            server.createContext("/", exchange -> {
                String requestPath = exchange.getRequestURI().getPath();
                if ("/".equals(requestPath) || "/index.html".equals(requestPath)) {
                    serveStaticFile(exchange, Paths.get("index.html"), "text/html; charset=UTF-8");
                } else if ("/styles.css".equals(requestPath)) {
                    serveStaticFile(exchange, Paths.get("styles.css"), "text/css; charset=UTF-8");
                } else if ("/app.js".equals(requestPath)) {
                    serveStaticFile(exchange, Paths.get("app.js"), "application/javascript; charset=UTF-8");
                } else if ("/data/meals.csv".equals(requestPath)) {
                    serveStaticFile(exchange, Paths.get("data/meals.csv"), "text/csv; charset=UTF-8");
                } else if (requestPath.startsWith("/images/")) {
                    String lower = requestPath.toLowerCase();
                    String contentType = lower.endsWith(".png") ? "image/png"
                            : lower.endsWith(".webp") ? "image/webp"
                            : lower.endsWith(".gif") ? "image/gif"
                            : "image/jpeg";
                    serveStaticFile(exchange, Paths.get(requestPath.substring(1)), contentType);
                } else if ("/api/stats".equals(requestPath)) {
                    try {
                        List<String> lines = Files.readAllLines(Paths.get("data/meals.csv"), StandardCharsets.UTF_8);
                        int totalMeals = Math.max(0, lines.size() - 1);
                        String json = "{\"status\":\"ONLINE\",\"service\":\"NutriBudget Java Server\",\"totalCatalogMeals\":" + totalMeals + ",\"port\":" + PORT + "}";
                        sendResponse(exchange, 200, "application/json; charset=UTF-8", json);
                    } catch (Exception ex) {
                        sendResponse(exchange, 500, "application/json; charset=UTF-8", "{\"status\":\"ERROR\",\"message\":\"Unable to load meal catalog\"}");
                    }
                } else {
                    sendResponse(exchange, 404, "text/plain; charset=UTF-8", "404 Not Found");
                }
            });
            server.setExecutor(null);
            server.start();
            String url = "http://localhost:" + PORT;
            System.out.println("NutriBudget Server running at: " + url);
            openBrowser(url);
        } catch (IOException e) {
            System.err.println("Failed to start NutriBudget server: " + e.getMessage());
        }
    }

    private static void serveStaticFile(HttpExchange exchange, Path filePath, String contentType) throws IOException {
        Path baseDir = Paths.get(".").toAbsolutePath().normalize();
        Path resolved = baseDir.resolve(filePath).normalize();
        if (!resolved.startsWith(baseDir) || !Files.isRegularFile(resolved)) {
            sendResponse(exchange, 404, "text/plain; charset=UTF-8", "File not found: " + filePath);
            return;
        }
        byte[] bytes = Files.readAllBytes(resolved);
        exchange.getResponseHeaders().set("Content-Type", contentType);
        exchange.sendResponseHeaders(200, bytes.length);
        try (OutputStream os = exchange.getResponseBody()) { os.write(bytes); }
    }

    private static void sendResponse(HttpExchange exchange, int statusCode, String contentType, String body) throws IOException {
        byte[] bytes = body.getBytes(StandardCharsets.UTF_8);
        exchange.getResponseHeaders().set("Content-Type", contentType);
        exchange.sendResponseHeaders(statusCode, bytes.length);
        try (OutputStream os = exchange.getResponseBody()) { os.write(bytes); }
    }

    private static void openBrowser(String url) {
        try {
            if (Desktop.isDesktopSupported() && Desktop.getDesktop().isSupported(Desktop.Action.BROWSE)) {
                Desktop.getDesktop().browse(new URI(url));
            }
        } catch (Exception ignored) {}
    }
}