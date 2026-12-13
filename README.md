# NutriBudget — Full-Stack Role-Based Meal Planner, Store & Admin Portal

Built with **Core Java** (`src/com/nutribudget/`) and a responsive HTML/CSS/JavaScript frontend (`index.html`, `styles.css`, `app.js`).

## Key Features
1. **Multi-Role Authentication & Clean Sign-Out**:
   - **Admin (`admin` / `admin123`)**: Full Admin Control Center with 6 management modules (Analytics Overview, Dish & Recipe Catalog, Grocery Store & Unit Pricing, User & Role Management, Customer Orders & Fulfillment, Platform Settings & CSV Backup).
   - **Student / Planner (`rashmi` / `rashmi123` or `student` / `student123`)**: 7-Day Meal Planner, Dish Swapping, Weekly Grocery List, and direct **Buy Prepared Meals & Groceries** cart + checkout.
2. **Direct Food & Grocery Ordering**:
   - Buy individual dishes or the entire weekly meal plan, plus unchecked weekly groceries or individual grocery items, with delivery/pickup scheduling, payment selection, and live order tracking synced to the Admin Orders board.

## Run in VS Code (PowerShell)
```powershell
javac -d bin -sourcepath src src/com/nutribudget/web/NutriBudgetServer.java src/com/nutribudget/Main.java
java -cp bin com.nutribudget.web.NutriBudgetServer
```
