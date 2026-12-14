const DAYS = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"];
const KEYS = {
    CATALOG: "nb_meals_v9",
    GROCERY_PRICES: "nb_grocery_prices_v3",
    USERS: "nb_users_v3",
    ORDERS: "nb_orders_v3",
    SETTINGS: "nb_settings_v3",
    SESSION: "nb_session_v3"
};

const DEFAULT_USERS = [
    { username: "admin", password: "admin123", role: "ADMIN", displayName: "Website Admin", active: true },
    { username: "rashmi", password: "rashmi123", role: "USER", displayName: "Rashmi N", active: true },
    { username: "student", password: "student123", role: "USER", displayName: "Hostel Student", active: true }
];

const FALLBACK_MEALS = [
    {
        id: 1, name: "Idli Sambar", category: "Breakfast", cuisine: "Indian", dietType: "VEG",
        calories: 350, proteinGrams: 14, carbsGrams: 62, fatGrams: 5, prepMins: 15, costInr: 30,
        imageUrl: "images/idli-sambar.png",
        caloriesPerRupee: 350 / 30, proteinPerRupee: 14 / 30,
        ingredients: { "Idli Batter": "0.15kg", "Toor Dal": "0.05kg" }
    },
    {
        id: 2, name: "Masala Dosa", category: "Breakfast", cuisine: "Indian", dietType: "VEG",
        calories: 420, proteinGrams: 11, carbsGrams: 66, fatGrams: 12, prepMins: 20, costInr: 40,
        imageUrl: "images/masala-dosa.jpeg",
        caloriesPerRupee: 420 / 40, proteinPerRupee: 11 / 40,
        ingredients: { "Idli Batter": "0.15kg", "Potato": "0.10kg", "Cooking Oil": "0.01L" }
    },
    {
        id: 3, name: "Aloo Paratha & Curd", category: "Breakfast", cuisine: "Indian", dietType: "VEG",
        calories: 410, proteinGrams: 12, carbsGrams: 60, fatGrams: 13, prepMins: 20, costInr: 40,
        imageUrl: "images/aloo-paratha.jpg",
        caloriesPerRupee: 410 / 40, proteinPerRupee: 12 / 40,
        ingredients: { "Whole Wheat Flour": "0.12kg", "Potato": "0.10kg", "Curd": "0.08kg" }
    },
    {
        id: 4, name: "Boiled Eggs & Brown Bread", category: "Breakfast", cuisine: "Indian", dietType: "EGGETARIAN",
        calories: 320, proteinGrams: 20, carbsGrams: 32, fatGrams: 12, prepMins: 10, costInr: 30,
        imageUrl: "images/boiled-eggs.jpg",
        caloriesPerRupee: 320 / 30, proteinPerRupee: 20 / 30,
        ingredients: { "Eggs": "3pc", "Brown Bread": "2slices" }
    },
    {
        id: 5, name: "Masala Omelette & Toast", category: "Breakfast", cuisine: "Continental", dietType: "EGGETARIAN",
        calories: 360, proteinGrams: 21, carbsGrams: 28, fatGrams: 17, prepMins: 12, costInr: 35,
        imageUrl: "images/omelette-toast.jpg",
        caloriesPerRupee: 360 / 35, proteinPerRupee: 21 / 35,
        ingredients: { "Eggs": "3pc", "Brown Bread": "2slices", "Onion": "0.04kg" }
    },
    {
        id: 6, name: "Chicken Keema Paratha", category: "Breakfast", cuisine: "Indian", dietType: "NON_VEG",
        calories: 460, proteinGrams: 28, carbsGrams: 48, fatGrams: 16, prepMins: 25, costInr: 55,
        imageUrl: "images/keema-paratha.jpg",
        caloriesPerRupee: 460 / 55, proteinPerRupee: 28 / 55,
        ingredients: { "Whole Wheat Flour": "0.12kg", "Chicken Breast": "0.10kg", "Onion": "0.04kg" }
    },
    {
        id: 7, name: "Veg Pulao & Raita", category: "Lunch", cuisine: "Indian", dietType: "VEG",
        calories: 500, proteinGrams: 15, carbsGrams: 78, fatGrams: 13, prepMins: 25, costInr: 55,
        imageUrl: "images/veg-pulao.jpg",
        caloriesPerRupee: 500 / 55, proteinPerRupee: 15 / 55,
        ingredients: { "Basmati Rice": "0.15kg", "Mixed Veg": "0.10kg", "Curd": "0.06kg" }
    },
    {
        id: 8, name: "Paneer Butter Masala & Rice", category: "Lunch", cuisine: "Indian", dietType: "VEG",
        calories: 580, proteinGrams: 24, carbsGrams: 68, fatGrams: 22, prepMins: 25, costInr: 75,
        imageUrl: "images/paneer-butter-masala.jpg",
        caloriesPerRupee: 580 / 75, proteinPerRupee: 24 / 75,
        ingredients: { "Paneer": "0.10kg", "Rice": "0.14kg", "Tomato": "0.08kg" }
    },
    {
        id: 9, name: "Rajma Chawal", category: "Lunch", cuisine: "Indian", dietType: "VEG",
        calories: 520, proteinGrams: 20, carbsGrams: 84, fatGrams: 9, prepMins: 25, costInr: 50,
        imageUrl: "images/rajma-chawal.jpg",
        caloriesPerRupee: 520 / 50, proteinPerRupee: 20 / 50,
        ingredients: { "Kidney Beans": "0.08kg", "Rice": "0.14kg", "Onion": "0.05kg" }
    },
    {
        id: 10, name: "Egg Fried Rice", category: "Lunch", cuisine: "East Asian", dietType: "EGGETARIAN",
        calories: 510, proteinGrams: 22, carbsGrams: 70, fatGrams: 15, prepMins: 20, costInr: 55,
        imageUrl: "images/egg-fried-rice.jpg",
        caloriesPerRupee: 510 / 55, proteinPerRupee: 22 / 55,
        ingredients: { "Rice": "0.15kg", "Eggs": "2pc", "Carrot": "0.05kg" }
    },
    {
        id: 11, name: "Chicken Curry & Steamed Rice", category: "Lunch", cuisine: "Indian", dietType: "NON_VEG",
        calories: 590, proteinGrams: 36, carbsGrams: 68, fatGrams: 18, prepMins: 30, costInr: 80,
        imageUrl: "images/chicken-curry.jpg",
        caloriesPerRupee: 590 / 80, proteinPerRupee: 36 / 80,
        ingredients: { "Chicken Breast": "0.15kg", "Rice": "0.15kg", "Onion": "0.06kg" }
    },
    {
        id: 12, name: "Grilled Chicken Bowl", category: "Lunch", cuisine: "Continental", dietType: "NON_VEG",
        calories: 540, proteinGrams: 40, carbsGrams: 52, fatGrams: 16, prepMins: 25, costInr: 85,
        imageUrl: "images/grilled-chicken.jpg",
        caloriesPerRupee: 540 / 85, proteinPerRupee: 40 / 85,
        ingredients: { "Chicken Breast": "0.16kg", "Brown Rice": "0.13kg", "Broccoli": "0.08kg" }
    },
    {
        id: 13, name: "Dal Khichdi", category: "Dinner", cuisine: "Indian", dietType: "VEG",
        calories: 440, proteinGrams: 18, carbsGrams: 68, fatGrams: 9, prepMins: 20, costInr: 40,
        imageUrl: "images/dal-khichdi.jpg",
        caloriesPerRupee: 440 / 40, proteinPerRupee: 18 / 40,
        ingredients: { "Rice": "0.11kg", "Moong Dal": "0.06kg", "Ghee": "0.01L" }
    },
    {
        id: 14, name: "Curd Rice & Papad", category: "Dinner", cuisine: "Indian", dietType: "VEG",
        calories: 390, proteinGrams: 13, carbsGrams: 60, fatGrams: 10, prepMins: 10, costInr: 35,
        imageUrl: "images/curd-rice.jpg",
        caloriesPerRupee: 390 / 35, proteinPerRupee: 13 / 35,
        ingredients: { "Rice": "0.13kg", "Curd": "0.12kg", "Papad": "1pc" }
    },
    {
        id: 15, name: "Chapati & Mixed Veg Curry", category: "Dinner", cuisine: "Indian", dietType: "VEG",
        calories: 430, proteinGrams: 14, carbsGrams: 66, fatGrams: 11, prepMins: 20, costInr: 45,
        imageUrl: "images/chapati-veg.jpg",
        caloriesPerRupee: 430 / 45, proteinPerRupee: 14 / 45,
        ingredients: { "Whole Wheat Flour": "0.11kg", "Mixed Veg": "0.12kg" }
    },
    {
        id: 16, name: "Egg Curry & Chapati", category: "Dinner", cuisine: "Indian", dietType: "EGGETARIAN",
        calories: 480, proteinGrams: 24, carbsGrams: 54, fatGrams: 18, prepMins: 20, costInr: 50,
        imageUrl: "images/egg-curry.jpg",
        caloriesPerRupee: 480 / 50, proteinPerRupee: 24 / 50,
        ingredients: { "Eggs": "2pc", "Whole Wheat Flour": "0.10kg", "Tomato": "0.07kg" }
    },
    {
        id: 17, name: "Chicken Biryani", category: "Dinner", cuisine: "Indian", dietType: "NON_VEG",
        calories: 610, proteinGrams: 34, carbsGrams: 72, fatGrams: 20, prepMins: 30, costInr: 85,
        imageUrl: "images/chicken-biryani.jpg",
        caloriesPerRupee: 610 / 85, proteinPerRupee: 34 / 85,
        ingredients: { "Chicken Breast": "0.15kg", "Basmati Rice": "0.15kg", "Curd": "0.05kg" }
    },
    {
        id: 18, name: "Pepper Chicken & Chapati", category: "Dinner", cuisine: "Indian", dietType: "NON_VEG",
        calories: 510, proteinGrams: 35, carbsGrams: 50, fatGrams: 17, prepMins: 25, costInr: 75,
        imageUrl: "images/pepper-chicken.jpg",
        caloriesPerRupee: 510 / 75, proteinPerRupee: 35 / 75,
        ingredients: { "Chicken Breast": "0.15kg", "Whole Wheat Flour": "0.10kg", "Onion": "0.05kg" }
    }
];

const DEFAULT_GROCERY_PRICES = {
    "Rolled Oats": { pricePerUnit: 135, unit: "kg", aisle: "Grains, Dal & Breads", stock: "IN_STOCK" },
    "Flattened Rice": { pricePerUnit: 58, unit: "kg", aisle: "Grains, Dal & Breads", stock: "IN_STOCK" },
    "Idli Batter": { pricePerUnit: 55, unit: "kg", aisle: "Grains, Dal & Breads", stock: "IN_STOCK" },
    "Toor Dal": { pricePerUnit: 148, unit: "kg", aisle: "Grains, Dal & Breads", stock: "IN_STOCK" },
    "Moong Dal": { pricePerUnit: 132, unit: "kg", aisle: "Grains, Dal & Breads", stock: "IN_STOCK" },
    "Rice": { pricePerUnit: 54, unit: "kg", aisle: "Grains, Dal & Breads", stock: "IN_STOCK" },
    "Basmati Rice": { pricePerUnit: 98, unit: "kg", aisle: "Grains, Dal & Breads", stock: "IN_STOCK" },
    "Brown Rice": { pricePerUnit: 82, unit: "kg", aisle: "Grains, Dal & Breads", stock: "IN_STOCK" },
    "Whole Wheat Flour": { pricePerUnit: 44, unit: "kg", aisle: "Grains, Dal & Breads", stock: "IN_STOCK" },
    "Ragi Flour": { pricePerUnit: 52, unit: "kg", aisle: "Grains, Dal & Breads", stock: "IN_STOCK" },
    "Kidney Beans": { pricePerUnit: 140, unit: "kg", aisle: "Grains, Dal & Breads", stock: "IN_STOCK" },
    "Chickpeas": { pricePerUnit: 118, unit: "kg", aisle: "Grains, Dal & Breads", stock: "IN_STOCK" },
    "Soya Chunks": { pricePerUnit: 130, unit: "kg", aisle: "Grains, Dal & Breads", stock: "IN_STOCK" },
    "Brown Bread": { pricePerUnit: 5, unit: "slices", aisle: "Grains, Dal & Breads", stock: "IN_STOCK" },
    "Papad": { pricePerUnit: 4, unit: "pc", aisle: "Grains, Dal & Breads", stock: "IN_STOCK" },
    "Eggs": { pricePerUnit: 7, unit: "pc", aisle: "Dairy, Eggs & Meat", stock: "IN_STOCK" },
    "Milk": { pricePerUnit: 56, unit: "L", aisle: "Dairy, Eggs & Meat", stock: "IN_STOCK" },
    "Curd": { pricePerUnit: 72, unit: "kg", aisle: "Dairy, Eggs & Meat", stock: "IN_STOCK" },
    "Paneer": { pricePerUnit: 380, unit: "kg", aisle: "Dairy, Eggs & Meat", stock: "IN_STOCK" },
    "Chicken Breast": { pricePerUnit: 290, unit: "kg", aisle: "Dairy, Eggs & Meat", stock: "IN_STOCK" },
    "Onion": { pricePerUnit: 38, unit: "kg", aisle: "Fresh Vegetables & Fruits", stock: "IN_STOCK" },
    "Tomato": { pricePerUnit: 36, unit: "kg", aisle: "Fresh Vegetables & Fruits", stock: "IN_STOCK" },
    "Potato": { pricePerUnit: 34, unit: "kg", aisle: "Fresh Vegetables & Fruits", stock: "IN_STOCK" },
    "Carrot": { pricePerUnit: 48, unit: "kg", aisle: "Fresh Vegetables & Fruits", stock: "IN_STOCK" },
    "Green Peas": { pricePerUnit: 95, unit: "kg", aisle: "Fresh Vegetables & Fruits", stock: "IN_STOCK" },
    "Spinach": { pricePerUnit: 45, unit: "kg", aisle: "Fresh Vegetables & Fruits", stock: "IN_STOCK" },
    "Broccoli": { pricePerUnit: 140, unit: "kg", aisle: "Fresh Vegetables & Fruits", stock: "IN_STOCK" },
    "Mixed Veg": { pricePerUnit: 65, unit: "kg", aisle: "Fresh Vegetables & Fruits", stock: "IN_STOCK" },
    "Garlic": { pricePerUnit: 160, unit: "kg", aisle: "Fresh Vegetables & Fruits", stock: "IN_STOCK" },
    "Banana": { pricePerUnit: 6, unit: "pc", aisle: "Fresh Vegetables & Fruits", stock: "IN_STOCK" },
    "Lemon": { pricePerUnit: 5, unit: "pc", aisle: "Fresh Vegetables & Fruits", stock: "IN_STOCK" },
    "Cooking Oil": { pricePerUnit: 145, unit: "L", aisle: "Cooking Oils, Nuts & Spices", stock: "IN_STOCK" },
    "Olive Oil": { pricePerUnit: 650, unit: "L", aisle: "Cooking Oils, Nuts & Spices", stock: "IN_STOCK" },
    "Ghee": { pricePerUnit: 580, unit: "L", aisle: "Cooking Oils, Nuts & Spices", stock: "IN_STOCK" },
    "Peanuts": { pricePerUnit: 145, unit: "kg", aisle: "Cooking Oils, Nuts & Spices", stock: "IN_STOCK" },
    "Jaggery": { pricePerUnit: 65, unit: "kg", aisle: "Cooking Oils, Nuts & Spices", stock: "IN_STOCK" },
    "Mustard Seeds": { pricePerUnit: 120, unit: "kg", aisle: "Cooking Oils, Nuts & Spices", stock: "IN_STOCK" }
};

const DEFAULT_SETTINGS = {
    minBudget: 350,
    deliveryFee: 25,
    freeDeliveryThreshold: 499,
    promoCode: "STUDENT10"
};

let activeSession = null;
let defaultCatalog = [...FALLBACK_MEALS];
let mealCatalog = [...FALLBACK_MEALS];
let groceryCatalog = JSON.parse(JSON.stringify(DEFAULT_GROCERY_PRICES));
let userAccounts = JSON.parse(JSON.stringify(DEFAULT_USERS));
let ordersList = [];
let storeSettings = { ...DEFAULT_SETTINGS };

let currentSchedule = [];
let pantryChecked = new Set();
let groceryFilterMode = "ALL";
let lastConfig = { budget: 1100, calories: 1450, cuisine: "ALL", diet: "ALL", goal: "BALANCED" };

let cart = [];
let appliedPromo = false;
let activeStoreTab = "MEALS";

function safeJsonParse(raw, fallback) {
    if (!raw) return fallback;
    try {
        return JSON.parse(raw);
    } catch {
        return fallback;
    }
}

function showToast(msg) {
    const t = document.getElementById("toastBanner");
    if (!t) return;
    t.textContent = msg;
    t.classList.remove("hidden");
    clearTimeout(window.__toastTimer);
    window.__toastTimer = setTimeout(() => t.classList.add("hidden"), 2500);
}

function getDishEmoji(name) {
    const n = (name || "").toLowerCase();
    const rules = [
        [/biryani|pulao|fried rice/, "🍛"],
        [/noodle|stir-fry|stir fry/, "🍜"],
        [/upma|oats/, "🥣"],
        [/idli/, "🍚"],
        [/dosa|paratha|chapati|roti/, "🫓"],
        [/omelette|bhurji|egg/, "🍳"],
        [/paneer/, "🧀"],
        [/chicken/, "🍗"],
        [/curd rice/, "🍚"],
        [/dal|rajma|khichdi|curry/, "🍲"],
        [/toast|bread/, "🍞"]
    ];
    for (const [re, emoji] of rules) if (re.test(n)) return emoji;
    return "🍽️";
}

function buildFallbackDishSvg(name, cuisine) {
    const colors = {
        Indian: ["#ea580c", "#fff1d6"],
        Mediterranean: ["#0284c7", "#e0f2fe"],
        "East Asian": ["#dc2626", "#fee2e2"],
        Mexican: ["#16a34a", "#dcfce7"],
        Continental: ["#7c3aed", "#ede9fe"]
    };
    const [fg, bg] = colors[cuisine] || ["#0d9488", "#ccfbf1"];
    const emoji = getDishEmoji(name);
    const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="400" height="300" viewBox="0 0 400 300">
        <defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stop-color="${bg}"/><stop offset="1" stop-color="#ffffff"/>
        </linearGradient></defs>
        <rect width="400" height="300" fill="url(#g)"/>
        <circle cx="200" cy="140" r="92" fill="#ffffff" stroke="${fg}" stroke-width="5" opacity="0.95"/>
        <text x="200" y="176" font-size="100" text-anchor="middle">${emoji}</text>
        <text x="200" y="272" font-family="Arial,sans-serif" font-size="20" font-weight="bold" fill="${fg}" text-anchor="middle">${cuisine || "Meal"}</text>
    </svg>`;
    return "data:image/svg+xml;charset=UTF-8," + encodeURIComponent(svg);
}

/* ==================== MEAL IMAGES ==================== */
const MEAL_IMAGE_KEYWORDS = {
    "vegetable oats upma": "upma",
    "idli sambar": "idli",
    "masala dosa": "dosa",
    "aloo paratha & curd": "paratha",
    "boiled eggs & brown bread": "boiled,eggs",
    "masala omelette & toast": "omelette",
    "chicken keema paratha": "paratha",
    "veg pulao & raita": "pulao",
    "paneer butter masala & rice": "paneer",
    "rajma chawal": "rajma",
    "egg fried rice": "fried,rice",
    "chicken curry & steamed rice": "chicken,curry",
    "grilled chicken bowl": "grilled,chicken",
    "dal khichdi": "khichdi",
    "curd rice & papad": "curd,rice",
    "chapati & mixed veg curry": "chapati",
    "egg curry & chapati": "egg,curry",
    "chicken biryani": "biryani",
    "pepper chicken & chapati": "pepper,chicken",
    "dal tadka & steamed rice": "dal,rice",
    "paneer bhurji & roti": "paneer",
    "grilled chicken & brown rice": "grilled,chicken",
    "moong dal khichdi & curd": "khichdi",
    "rajma & jeera rice": "rajma",
    "chicken stir-fry & noodles/rice": "stirfry,chicken",
    "egg bhurji & toast": "egg,toast"
};

function isDirectImageUrl(u) {
    if (!u) return false;
    return /\.(jpe?g|png|webp|gif|avif|svg)(\?.*)?$/i.test(u) ||
        /^https:\/\/(images\.unsplash\.com|upload\.wikimedia\.org|images\.pexels\.com|loremflickr\.com)\//i.test(u) ||
        /^data:image\//i.test(u);
}

function getMealImageSources(meal) {
    const sources = [];
    const own = (meal.imageUrl || "").trim();
    if (isDirectImageUrl(own)) sources.push(own);

    let kw = MEAL_IMAGE_KEYWORDS[(meal.name || "").toLowerCase()];
    if (!kw) {
        kw = (meal.name || "food").toLowerCase()
            .replace(/[^a-z\s&/]/g, "")
            .split(/&|\//)[0].trim()
            .split(/\s+/).slice(0, 2).join(",") || "meal";
    }
    sources.push(`https://loremflickr.com/400/300/${encodeURIComponent(kw)},food/all?lock=${meal.id}`);
    return sources;
}

function getMealImage(meal) {
    return getMealImageSources(meal)[0];
}

function mealImgError(img) {
    const meal = mealCatalog.find(m => String(m.id) === img.dataset.mid) ||
                 defaultCatalog.find(m => String(m.id) === img.dataset.mid);
    const step = (parseInt(img.dataset.step, 10) || 0) + 1;
    const sources = meal ? getMealImageSources(meal) : [];
    if (meal && step < sources.length) {
        img.dataset.step = step;
        img.src = sources[step];
    } else {
        img.onerror = null;
        img.dataset.done = "1";
        img.src = buildFallbackDishSvg(meal ? meal.name : "NB", meal ? meal.cuisine : "");
    }
}

function startImageWatchdog() {
    const watch = img => {
        if (!img.dataset || img.dataset.mid === undefined || img.dataset.watched) return;
        img.dataset.watched = "1";
        setTimeout(() => {
            if (img.dataset.done !== "1" && (!img.complete || img.naturalWidth === 0)) mealImgError(img);
        }, 4000);
    };
    new MutationObserver(muts => muts.forEach(m => m.addedNodes.forEach(n => {
        if (n.nodeType !== 1) return;
        if (n.tagName === "IMG") watch(n);
        n.querySelectorAll && n.querySelectorAll("img[data-mid]").forEach(watch);
    }))).observe(document.body, { childList: true, subtree: true });
}

function classifyAisle(name) {
    if (groceryCatalog[name]) return groceryCatalog[name].aisle;
    const n = name.toLowerCase();
    if (/rice|oats|dal|flour|batter|beans|chickpeas|soya|ragi|bread|papad|moong/.test(n)) return "Grains, Dal & Breads";
    if (/chicken|fish|egg|paneer|milk|curd/.test(n)) return "Dairy, Eggs & Meat";
    if (/oil|ghee|jaggery|seeds|peanuts/.test(n)) return "Cooking Oils, Nuts & Spices";
    return "Fresh Vegetables & Fruits";
}

function getGroceryRate(name, unit) {
    if (groceryCatalog[name]) return groceryCatalog[name].pricePerUnit;
    if (unit === "pc" || unit === "slices") return 6;
    return 80;
}

function parseCsvText(text) {
    const safeStr = (val) => (val == null ? "" : String(val).trim());
    const lines = safeStr(text)
        .split(/\r?\n/)
        .slice(1)
        .filter((l) => safeStr(l) !== "");

    return lines
        .map((line, idx) => {
            const parts = line.split(",").map(safeStr);
            const ingredients = {};

            safeStr(parts[12])
                .split("|")
                .forEach((pair) => {
                    const [k, v] = pair.split(":");
                    const key = safeStr(k);
                    const val = safeStr(v);
                    if (key && val) ingredients[key] = val;
                });

            const calories = parseInt(safeStr(parts[5]), 10) || 0;
            const proteinGrams = parseInt(safeStr(parts[6]), 10) || 0;
            const carbsGrams = parseInt(safeStr(parts[7]), 10) || 0;
            const fatGrams = parseInt(safeStr(parts[8]), 10) || 0;
            const prepMins = parseInt(safeStr(parts[9]), 10) || 0;
            const costInr = parseFloat(safeStr(parts[10])) || 0;

            return {
                id: parseInt(safeStr(parts[0]), 10) || (idx + 1),
                name: safeStr(parts[1]),
                category: safeStr(parts[2]) || "Lunch",
                cuisine: safeStr(parts[3]) || "Indian",
                dietType: (safeStr(parts[4]) || "VEG").toUpperCase().replace("-", "_"),
                calories,
                proteinGrams,
                carbsGrams,
                fatGrams,
                prepMins,
                costInr,
                imageUrl: safeStr(parts[11]),
                caloriesPerRupee: costInr > 0 ? calories / costInr : 0,
                proteinPerRupee: costInr > 0 ? proteinGrams / costInr : 0,
                ingredients
            };
        })
        .filter((item) => item.name !== "");
}

async function initDataStores() {
    try {
        const res = await fetch("data/meals.csv");
        if (res.ok) {
            const parsedCsv = parseCsvText(await res.text());
            if (parsedCsv.length > 0) {
                defaultCatalog = parsedCsv;
            }
        }
    } catch {
        // Keep FALLBACK_MEALS if fetch fails
    }

    const savedCatalog = safeJsonParse(localStorage.getItem(KEYS.CATALOG), null);
    mealCatalog = Array.isArray(savedCatalog) && savedCatalog.length > 0
        ? savedCatalog
        : [...defaultCatalog];

    groceryCatalog = safeJsonParse(localStorage.getItem(KEYS.GROCERY_PRICES), null) || JSON.parse(JSON.stringify(DEFAULT_GROCERY_PRICES));

    const savedUsers = safeJsonParse(localStorage.getItem(KEYS.USERS), null);
    userAccounts = Array.isArray(savedUsers) && savedUsers.length > 0
        ? savedUsers
        : JSON.parse(JSON.stringify(DEFAULT_USERS));

    const savedOrders = safeJsonParse(localStorage.getItem(KEYS.ORDERS), null);
    ordersList = Array.isArray(savedOrders) ? savedOrders : [];

    storeSettings = safeJsonParse(localStorage.getItem(KEYS.SETTINGS), null) || { ...DEFAULT_SETTINGS };
}

function saveAllState() {
    try {
        localStorage.setItem(KEYS.CATALOG, JSON.stringify(mealCatalog));
        localStorage.setItem(KEYS.GROCERY_PRICES, JSON.stringify(groceryCatalog));
        localStorage.setItem(KEYS.USERS, JSON.stringify(userAccounts));
        localStorage.setItem(KEYS.ORDERS, JSON.stringify(ordersList));
        localStorage.setItem(KEYS.SETTINGS, JSON.stringify(storeSettings));
    } catch {
        // Ignore storage quota errors
    }
    const countEl = document.getElementById("modalDishCount");
    if (countEl) countEl.textContent = mealCatalog.length;
}

/* ==================== NAVIGATION & AUTH ==================== */
function switchView(viewId) {
    document.querySelectorAll(".view-section").forEach(sec => sec.classList.add("hidden"));
    const targetSec = document.getElementById(viewId);
    if (targetSec) targetSec.classList.remove("hidden");

    document.querySelectorAll(".nav-tab").forEach(tab => {
        tab.classList.toggle("active", tab.dataset.view === viewId);
    });

    if (viewId === "storeView") renderStoreCatalog();
    if (viewId === "ordersView") renderUserOrders();
    if (viewId === "adminView") refreshAdminPortal();
}

function applySessionUI(session) {
    activeSession = session;
    try {
        sessionStorage.setItem(KEYS.SESSION, JSON.stringify(session));
    } catch {
        // Ignore storage errors
    }

    document.getElementById("authGate").classList.add("hidden");
    document.getElementById("appShell").classList.remove("hidden");
    document.getElementById("loginError").classList.add("hidden");

    const roleTag = session.role === "ADMIN" ? "Admin" : "User";
    document.getElementById("activeUserLabel").textContent = `${session.displayName} (${roleTag})`;

    const isAdmin = session.role === "ADMIN";
    document.querySelectorAll(".admin-only").forEach(el => el.classList.toggle("hidden", !isAdmin));

    cart = [];
    appliedPromo = false;
    pantryChecked.clear();
    updateCartBadges();
    updateOrderCountBadge();

    switchView("plannerView");
    try {
        buildSchedule(1100, 1450, "ALL", "ALL", "BALANCED");
    } catch (err) {
        const box = document.getElementById("errorBanner");
        if (box) {
            box.textContent = err.message;
            box.classList.remove("hidden");
        }
    }
}

function handleSignOut() {
    activeSession = null;
    try {
        sessionStorage.removeItem(KEYS.SESSION);
    } catch {
        // Ignore storage errors
    }
    cart = [];
    pantryChecked.clear();
    currentSchedule = [];
    document.getElementById("cartDrawerBackdrop").classList.add("hidden");
    document.getElementById("loginForm").reset();
    document.getElementById("signupForm").reset();
    document.getElementById("adminInviteField").classList.add("hidden");
    document.querySelectorAll(".auth-mode-btn").forEach(b => b.classList.toggle("active", b.dataset.authmode === "login"));
    document.getElementById("loginForm").classList.remove("hidden");
    document.getElementById("signupForm").classList.add("hidden");
    document.getElementById("loginRole").value = "USER";
    document.getElementById("loginError").classList.add("hidden");
    document.getElementById("appShell").classList.add("hidden");
    document.getElementById("authGate").classList.remove("hidden");
}

/* ==================== MEAL PLANNER ENGINE ==================== */
function matchesDiet(meal, dietMode) {
    if (!meal) return false;
    const d = (meal.dietType || "").toUpperCase().replace("-", "_");
    if (dietMode === "VEG") return d === "VEG";
    if (dietMode === "EGGETARIAN") return d === "VEG" || d === "EGGETARIAN";
    if (dietMode === "NON_VEG") return d === "NON_VEG";
    return true;
}

function getEligibleMeals(category, cuisineMode, dietMode) {
    const validCatalog = (mealCatalog && mealCatalog.length > 0) ? mealCatalog : defaultCatalog;
    if (!validCatalog || validCatalog.length === 0) return [];

    let list = validCatalog.filter(m =>
        m &&
        (m.category || "").toLowerCase() === category.toLowerCase() &&
        (cuisineMode === "ALL" || (m.cuisine || "").toLowerCase() === cuisineMode.toLowerCase()) &&
        matchesDiet(m, dietMode)
    );

    if (list.length === 0) {
        list = validCatalog.filter(m =>
            m &&
            (m.category || "").toLowerCase() === category.toLowerCase() &&
            matchesDiet(m, dietMode)
        );
    }

    if (list.length === 0) {
        list = validCatalog.filter(m =>
            m &&
            (m.category || "").toLowerCase() === category.toLowerCase()
        );
    }

    if (list.length === 0) {
        list = validCatalog.filter(Boolean);
    }

    return list;
}

function rankMeals(meals, goal) {
    const copy = [...meals];
    if (goal === "MAX_SAVINGS") return copy.sort((a, b) => (a.costInr || 0) - (b.costInr || 0));
    if (goal === "HIGH_PROTEIN") return copy.sort((a, b) => (b.proteinPerRupee || 0) - (a.proteinPerRupee || 0));
    return copy.sort((a, b) => (b.caloriesPerRupee || 0) - (a.caloriesPerRupee || 0));
}

function pickMeal(options, dayIdx, targetCost, targetCalories) {
    if (!options || options.length === 0) return null;
    const filtered = options.filter(
        m => m && (m.costInr || 0) <= targetCost * 1.22 && (m.calories || 0) >= targetCalories * 0.70
    );
    const pool = filtered.length > 0 ? filtered : options;
    return pool[dayIdx % pool.length] || options[0];
}

function buildSchedule(budget, minCalories, cuisineMode, dietMode, goal) {
    const minAllowed = storeSettings.minBudget || 350;
    if (isNaN(budget) || budget < minAllowed) {
        throw new Error(`Please enter a weekly budget of at least ₹${minAllowed}.`);
    }
    lastConfig = { budget, calories: minCalories, cuisine: cuisineMode, diet: dietMode, goal };

    const bList = rankMeals(getEligibleMeals("Breakfast", cuisineMode, dietMode), goal);
    const lList = rankMeals(getEligibleMeals("Lunch", cuisineMode, dietMode), goal);
    const dList = rankMeals(getEligibleMeals("Dinner", cuisineMode, dietMode), goal);

    if (bList.length === 0 || lList.length === 0 || dList.length === 0) {
        throw new Error("No meals available in the catalog. Please reload or reset the meal catalog.");
    }

    const schedule = [];
    let runningCost = 0;
    const dailyCap = budget / 7.0;

    for (let i = 0; i < 7; i++) {
        let b = pickMeal(bList, i, dailyCap * 0.25, minCalories * 0.25);
        let l = pickMeal(lList, i, dailyCap * 0.40, minCalories * 0.40);
        let d = pickMeal(dList, i, dailyCap * 0.35, minCalories * 0.35);

        let dayCost = (b.costInr || 0) + (l.costInr || 0) + (d.costInr || 0);
        if (runningCost + dayCost > budget) {
            b = [...bList].sort((x, y) => (x.costInr || 0) - (y.costInr || 0))[0];
            l = [...lList].sort((x, y) => (x.costInr || 0) - (y.costInr || 0))[0];
            d = [...dList].sort((x, y) => (x.costInr || 0) - (y.costInr || 0))[0];
            dayCost = (b.costInr || 0) + (l.costInr || 0) + (d.costInr || 0);
        }
        schedule.push({ day: DAYS[i], meals: [b, l, d] });
        runningCost += dayCost;
    }
    currentSchedule = schedule;
    refreshDashboard();
}

function swapMeal(dayIndex, slotIndex) {
    const currentMeal = currentSchedule[dayIndex].meals[slotIndex];
    const options = getEligibleMeals(currentMeal.category, lastConfig.cuisine, lastConfig.diet);
    if (options.length <= 1) return;
    const idx = options.findIndex(m => m.id === currentMeal.id);
    currentSchedule[dayIndex].meals[slotIndex] = options[(idx + 1) % options.length];
    refreshDashboard();
}

/* ==================== GROCERY AGGREGATION ==================== */
function aggregateGroceries(schedule) {
    const map = {};
    const qtyRegex = /^([0-9]+(?:\.[0-9]+)?)\s*([a-zA-Z]+)$/;

    schedule.forEach(dayObj => {
        dayObj.meals.forEach(meal => {
            if (!meal || !meal.ingredients) return;
            Object.entries(meal.ingredients).forEach(([name, raw]) => {
                const match = String(raw).match(qtyRegex);
                const qty = match ? parseFloat(match[1]) : 1;
                const unit = match ? match[2] : "unit";
                const key = `${name.toLowerCase()}_${unit.toLowerCase()}`;
                const rate = getGroceryRate(name, unit);

                if (!map[key]) {
                    map[key] = {
                        key,
                        name,
                        qty: 0,
                        unit,
                        aisle: classifyAisle(name),
                        mealCount: 0,
                        ratePerUnit: rate,
                        estPrice: 0
                    };
                }
                map[key].qty += qty;
                map[key].mealCount += 1;
                map[key].estPrice = Math.max(5, Math.round(map[key].qty * rate));
            });
        });
    });

    return Object.values(map).sort((a, b) => a.name.localeCompare(b.name));
}

function formatReadableQty(item) {
    const u = item.unit.toLowerCase();
    if (u === "pc" || u === "slices") {
        const count = Math.ceil(item.qty);
        return `${count} ${count === 1 && u === "pc" ? "piece" : item.unit}`;
    }
    if (u === "kg" && item.qty < 1) return `${Math.round(item.qty * 1000)} g (${item.qty.toFixed(2)} kg)`;
    if (u === "l" && item.qty < 1) return `${Math.round(item.qty * 1000)} ml (${item.qty.toFixed(2)} L)`;
    return `${item.qty.toFixed(2)} ${item.unit}`;
}

function refreshDashboard() {
    document.getElementById("errorBanner").classList.add("hidden");
    document.getElementById("dashboardContent").classList.remove("hidden");

    const budget = lastConfig.budget;
    let totalCost = 0, totalCal = 0, totalProt = 0, totalCarbs = 0, totalFat = 0;

    currentSchedule.forEach(d => {
        d.meals.forEach(m => {
            totalCost += m.costInr || 0;
            totalCal += m.calories || 0;
            totalProt += m.proteinGrams || 0;
            totalCarbs += m.carbsGrams || 0;
            totalFat += m.fatGrams || 0;
        });
    });

    const savings = budget - totalCost;
    const within = totalCost <= budget;

    const strip = document.getElementById("statusStrip");
    strip.classList.toggle("warn", !within);
    document.getElementById("statusTitle").textContent = within ? "7-Day Plan Ready" : "Budget Alert";
    document.getElementById("statusDetail").textContent = within
        ? `Total ₹${totalCost.toFixed(0)} fits within your ₹${budget.toFixed(0)} budget (₹${savings.toFixed(0)} saved).`
        : `Total ₹${totalCost.toFixed(0)} exceeds ₹${budget.toFixed(0)} by ₹${Math.abs(savings).toFixed(0)}.`;

    const badge = document.getElementById("budgetBadge");
    badge.textContent = within ? "Within Budget" : "Over Budget";
    badge.className = `kpi-tag ${within ? "tag-green" : "tag-red"}`;

    document.getElementById("kpiTotalCost").textContent = `₹${totalCost.toFixed(0)}`;
    const pct = Math.min(100, Math.round((totalCost / budget) * 100));
    document.getElementById("budgetMeterFill").style.width = `${pct}%`;
    document.getElementById("kpiBudgetFoot").textContent = `${pct}% of ₹${budget.toFixed(0)} weekly limit`;

    document.getElementById("kpiSavings").textContent = savings >= 0 ? `₹${savings.toFixed(0)}` : `-₹${Math.abs(savings).toFixed(0)}`;
    document.getElementById("kpiPerMeal").textContent = `Avg ₹${(totalCost / 21).toFixed(0)} per meal`;

    document.getElementById("kpiCalories").textContent = `${Math.round(totalCal / 7)} kcal/day`;
    document.getElementById("kpiMacros").textContent = `${Math.round(totalProt / 7)}g P • ${Math.round(totalCarbs / 7)}g C • ${Math.round(totalFat / 7)}g F`;

    renderScheduleViews();
    renderGroceries();
}

function getDietPill(dietType) {
    const d = (dietType || "").toUpperCase().replace("-", "_");
    if (d === "VEG") return `<span class="diet-pill pill-veg">VEG</span>`;
    if (d === "EGGETARIAN") return `<span class="diet-pill pill-egg">EGG</span>`;
    return `<span class="diet-pill pill-nonveg">NON-VEG</span>`;
}

function renderScheduleViews() {
    const grid = document.getElementById("scheduleCards");
    const tbody = document.getElementById("scheduleTableBody");
    grid.innerHTML = "";
    tbody.innerHTML = "";

    currentSchedule.forEach((dayObj, dIdx) => {
        const dayCost = dayObj.meals.reduce((s, m) => s + (m.costInr || 0), 0);
        const dayCal = dayObj.meals.reduce((s, m) => s + (m.calories || 0), 0);

        const card = document.createElement("div");
        card.className = "day-box";
        card.innerHTML = `
            <div class="day-top">
                <span class="day-name">Day ${dIdx + 1} &bull; ${dayObj.day}</span>
                <span class="day-badge">₹${dayCost.toFixed(0)} &bull; ${dayCal} kcal</span>
            </div>
            ${dayObj.meals.map((m, sIdx) => {
                return `
                    <div class="slot">
                        <div class="meal-thumb-wrap">
                            <img class="meal-thumb" src="${getMealImage(m)}" data-mid="${m.id}" data-step="0" loading="lazy" referrerpolicy="no-referrer" alt="${m.name}" onerror="mealImgError(this)">
                            <span class="cuisine-tag">${m.cuisine}</span>
                        </div>
                        <div class="slot-body">
                            <div class="slot-head">
                                <span class="slot-cat">${m.category}</span>
                                <div class="slot-actions">
                                    ${getDietPill(m.dietType)}
                                    <button type="button" class="mini-btn" onclick="swapMeal(${dIdx}, ${sIdx})">Swap</button>
                                    <button type="button" class="mini-btn mini-btn-buy" onclick="addMealToCart(${m.id})">+ Order</button>
                                </div>
                            </div>
                            <div class="slot-title" title="${m.name}">${m.name}</div>
                            <div class="slot-stats">₹${(m.costInr || 0).toFixed(0)} &bull; ${m.calories} kcal &bull; ${m.proteinGrams}g P</div>
                        </div>
                    </div>
                `;
            }).join("")}
        `;
        grid.appendChild(card);

        const tr = document.createElement("tr");
        const tds = dayObj.meals.map(m =>
            `<td><strong>${m.name}</strong><br><small>₹${(m.costInr || 0).toFixed(0)} | ${m.calories} kcal</small></td>`
        ).join("");
        tr.innerHTML = `<td><strong>${dayObj.day}</strong></td>${tds}<td><strong>₹${dayCost.toFixed(0)}</strong></td>`;
        tbody.appendChild(tr);
    });
}

function renderGroceries() {
    const allItems = aggregateGroceries(currentSchedule);
    const toBuyItems = allItems.filter(i => !pantryChecked.has(i.key));
    const haveHomeCount = allItems.length - toBuyItems.length;
    const estBuyCost = toBuyItems.reduce((s, i) => s + i.estPrice, 0);

    document.getElementById("kpiGroceryCount").textContent = `${toBuyItems.length} to buy`;
    document.getElementById("kpiPantrySaved").textContent = `Est. ₹${estBuyCost} (${haveHomeCount} at home)`;
    document.getElementById("shoppingProgressText").textContent =
        `Need to buy: ${toBuyItems.length} items (Est. ₹${estBuyCost}) • Already at home: ${haveHomeCount}`;

    const visibleItems = allItems.filter(item => {
        const isHome = pantryChecked.has(item.key);
        if (groceryFilterMode === "TO_BUY") return !isHome;
        if (groceryFilterMode === "HAVE_HOME") return isHome;
        return true;
    });

    const grouped = {};
    visibleItems.forEach(item => {
        if (!grouped[item.aisle]) grouped[item.aisle] = [];
        grouped[item.aisle].push(item);
    });

    const container = document.getElementById("aisleContainer");
    container.innerHTML = "";

    Object.entries(grouped).forEach(([aisle, list]) => {
        const box = document.createElement("div");
        box.className = "aisle-card";
        box.innerHTML = `<h4 class="aisle-title">${aisle}</h4>` + list.map(item => {
            const isHome = pantryChecked.has(item.key);
            return `
                <label class="g-check-row ${isHome ? "checked-home" : ""}">
                    <input type="checkbox" class="g-checkbox" data-key="${item.key}" ${isHome ? "checked" : ""}>
                    <div class="g-item-main">
                        <div class="g-item-top">
                            <span class="g-item-title">${item.name}</span>
                            <span class="g-qty-pill">${formatReadableQty(item)} &bull; ~₹${item.estPrice}</span>
                        </div>
                        <div class="g-used-in">Used in ${item.mealCount} ${item.mealCount === 1 ? "meal" : "meals"} this week</div>
                    </div>
                </label>
            `;
        }).join("");
        container.appendChild(box);
    });

    container.querySelectorAll(".g-checkbox").forEach(cb => {
        cb.addEventListener("change", () => {
            if (cb.checked) pantryChecked.add(cb.dataset.key);
            else pantryChecked.delete(cb.dataset.key);
            renderGroceries();
        });
    });
}

/* ==================== STOREFRONT: BUY FOOD & GROCERIES ==================== */
function renderStoreCatalog() {
    const grid = document.getElementById("storeCatalogGrid");
    const q = document.getElementById("storeSearchInput").value.trim().toLowerCase();
    const subSelect = document.getElementById("storeSubFilter");

    if (activeStoreTab === "MEALS") {
        if (subSelect.dataset.mode !== "MEALS") {
            subSelect.dataset.mode = "MEALS";
            subSelect.innerHTML = `
                <option value="ALL">All Meals</option>
                <option value="Breakfast">Breakfast</option>
                <option value="Lunch">Lunch</option>
                <option value="Dinner">Dinner</option>
                <option value="VEG">Pure Veg Only</option>
                <option value="EGGETARIAN">Eggetarian</option>
                <option value="NON_VEG">Non-Veg Only</option>
            `;
            subSelect.value = "ALL";
        }
        const sub = subSelect.value;
        const filtered = mealCatalog.filter(m => {
            const diet = (m.dietType || "").toUpperCase().replace("-", "_");
            if (q && !m.name.toLowerCase().includes(q) && !m.cuisine.toLowerCase().includes(q)) return false;
            if (sub === "VEG") return diet === "VEG";
            if (sub === "EGGETARIAN") return diet === "EGGETARIAN";
            if (sub === "NON_VEG") return diet === "NON_VEG";
            if (sub !== "ALL" && m.category !== sub) return false;
            return true;
        });

        grid.innerHTML = filtered.map(m => {
            return `
                <div class="store-card">
                    <img src="${getMealImage(m)}" data-mid="${m.id}" data-step="0" loading="lazy" referrerpolicy="no-referrer" alt="${m.name}" onerror="mealImgError(this)">
                    <div class="store-card-body">
                        <div>
                            <div style="display:flex;justify-content:space-between;align-items:center;">
                                <span class="slot-cat">${m.cuisine} &bull; ${m.category}</span>
                                ${getDietPill(m.dietType)}
                            </div>
                            <div class="store-card-title">${m.name}</div>
                            <div class="store-card-meta">${m.calories} kcal &bull; ${m.proteinGrams}g Protein &bull; Freshly Prepared</div>
                        </div>
                        <div class="store-card-foot">
                            <span class="store-price">₹${(m.costInr || 0).toFixed(0)}</span>
                            <button type="button" class="btn-buy-solid" onclick="addMealToCart(${m.id})">+ Add Meal</button>
                        </div>
                    </div>
                </div>
            `;
        }).join("");
    } else {
        if (subSelect.dataset.mode !== "GROCERIES") {
            subSelect.dataset.mode = "GROCERIES";
            subSelect.innerHTML = `
                <option value="ALL">All Supermarket Aisles</option>
                <option value="Grains, Dal & Breads">Grains, Dal &amp; Breads</option>
                <option value="Dairy, Eggs & Meat">Dairy, Eggs &amp; Meat</option>
                <option value="Fresh Vegetables & Fruits">Fresh Vegetables &amp; Fruits</option>
                <option value="Cooking Oils, Nuts & Spices">Cooking Oils, Nuts &amp; Spices</option>
            `;
            subSelect.value = "ALL";
        }
        const sub = subSelect.value;
        const entries = Object.entries(groceryCatalog).filter(([name, info]) => {
            if (q && !name.toLowerCase().includes(q)) return false;
            if (sub !== "ALL" && info.aisle !== sub) return false;
            return true;
        });

        grid.innerHTML = entries.map(([name, info]) => {
            const packLabel = info.unit === "kg" ? "500 g Pack" : info.unit === "L" ? "500 ml Pack" : `6 ${info.unit}`;
            const packPrice = info.unit === "kg" || info.unit === "L"
                ? Math.max(10, Math.round(info.pricePerUnit * 0.5))
                : Math.max(10, Math.round(info.pricePerUnit * 6));
            const outOfStock = info.stock === "OUT_OF_STOCK";

            return `
                <div class="store-card">
                    <div class="store-card-body">
                        <div>
                            <div style="display:flex;justify-content:space-between;align-items:center;">
                                <span class="slot-cat">${info.aisle}</span>
                                <span class="kpi-tag ${outOfStock ? "tag-red" : "tag-green"}">${outOfStock ? "Out of Stock" : "In Stock"}</span>
                            </div>
                            <div class="store-card-title">${name} (${packLabel})</div>
                            <div class="store-card-meta">Retail Rate: ₹${info.pricePerUnit}/${info.unit}</div>
                        </div>
                        <div class="store-card-foot">
                            <span class="store-price">₹${packPrice}</span>
                            <button type="button" class="btn-buy-solid" ${outOfStock ? "disabled style='opacity:0.45;cursor:not-allowed;'" : ""}
                                onclick="addGroceryPackToCart('${name.replace(/'/g, "\\'")}', '${packLabel}', ${packPrice})">
                                ${outOfStock ? "Unavailable" : "+ Add Grocery"}
                            </button>
                        </div>
                    </div>
                </div>
            `;
        }).join("");
    }
}

/* ==================== CART & CHECKOUT ==================== */
function addItemToCart(item) {
    const existing = cart.find(c => c.id === item.id);
    if (existing) {
        existing.qty += item.qty;
    } else {
        cart.push({ ...item });
    }
    updateCartBadges();
    showToast(`Added "${item.name}" to cart`);
}

function addMealToCart(mealId) {
    const m = mealCatalog.find(x => x.id === mealId);
    if (!m) return;
    addItemToCart({
        id: `meal_${m.id}`,
        type: "MEAL",
        name: m.name,
        unitLabel: "1 Prepared Serving",
        unitPrice: m.costInr,
        qty: 1
    });
}

function addGroceryPackToCart(name, packLabel, price) {
    addItemToCart({
        id: `groc_${name}_${packLabel}`,
        type: "GROCERY",
        name: `${name} (${packLabel})`,
        unitLabel: packLabel,
        unitPrice: price,
        qty: 1
    });
}

function addAllWeekMealsToCart() {
    currentSchedule.forEach(dayObj => {
        dayObj.meals.forEach(m => {
            const existing = cart.find(c => c.id === `meal_${m.id}`);
            if (existing) existing.qty += 1;
            else cart.push({ id: `meal_${m.id}`, type: "MEAL", name: m.name, unitLabel: "1 Prepared Serving", unitPrice: m.costInr, qty: 1 });
        });
    });
    updateCartBadges();
    openCartDrawer();
}

function addUncheckedGroceriesToCart() {
    const items = aggregateGroceries(currentSchedule).filter(i => !pantryChecked.has(i.key));
    if (items.length === 0) {
        showToast("All weekly groceries are already checked off as at home!");
        return;
    }
    items.forEach(i => {
        const readable = formatReadableQty(i);
        const id = `weekgroc_${i.key}`;
        const existing = cart.find(c => c.id === id);
        if (existing) existing.qty += 1;
        else cart.push({ id, type: "GROCERY", name: `${i.name} (${readable})`, unitLabel: readable, unitPrice: i.estPrice, qty: 1 });
    });
    updateCartBadges();
    openCartDrawer();
}

function updateCartBadges() {
    const count = cart.reduce((s, c) => s + c.qty, 0);
    const subtotal = cart.reduce((s, c) => s + c.unitPrice * c.qty, 0);
    document.getElementById("cartCountBadge").textContent = count;
    document.getElementById("cartTotalBadge").textContent = subtotal.toFixed(0);
}

function openCartDrawer() {
    document.getElementById("cartDrawerBackdrop").classList.remove("hidden");
    renderCartDrawer();
}

function renderCartDrawer() {
    const container = document.getElementById("cartItemsContainer");
    const billBox = document.getElementById("cartBillSummary");

    if (cart.length === 0) {
        container.innerHTML = `<p style="color:var(--muted);text-align:center;margin-top:40px;">Your cart is empty. Add prepared meals or weekly groceries to checkout.</p>`;
        billBox.innerHTML = `<div class="bill-line"><span>Subtotal</span><span>₹0</span></div>`;
        return;
    }

    container.innerHTML = cart.map((item, idx) => `
        <div class="cart-row">
            <div>
                <span class="kpi-tag ${item.type === "MEAL" ? "tag-teal" : "tag-amber"}">${item.type === "MEAL" ? "Prepared Meal" : "Raw Grocery"}</span>
                <div style="font-weight:700;font-size:13.5px;margin-top:3px;">${item.name}</div>
                <div style="font-size:12px;color:var(--muted);">₹${item.unitPrice} each</div>
            </div>
            <div class="qty-stepper">
                <button type="button" onclick="changeCartQty(${idx}, -1)">-</button>
                <strong>${item.qty}</strong>
                <button type="button" onclick="changeCartQty(${idx}, 1)">+</button>
            </div>
        </div>
    `).join("");

    const subtotal = cart.reduce((s, c) => s + c.unitPrice * c.qty, 0);
    const discount = appliedPromo ? Math.round(subtotal * 0.10) : 0;
    const afterDiscount = subtotal - discount;
    const delivery = afterDiscount >= storeSettings.freeDeliveryThreshold ? 0 : storeSettings.deliveryFee;
    const grandTotal = afterDiscount + delivery;

    billBox.innerHTML = `
        <div class="bill-line"><span>Items Subtotal</span><span>₹${subtotal.toFixed(0)}</span></div>
        ${appliedPromo ? `<div class="bill-line text-emerald"><span>Promo (${storeSettings.promoCode} 10%)</span><span>-₹${discount}</span></div>` : ""}
        <div class="bill-line"><span>Delivery Fee ${delivery === 0 ? "(Free above ₹" + storeSettings.freeDeliveryThreshold + ")" : ""}</span><span>₹${delivery}</span></div>
        <div class="bill-line bill-total"><span>Total Payable</span><span>₹${grandTotal.toFixed(0)}</span></div>
    `;
}

function changeCartQty(idx, delta) {
    cart[idx].qty += delta;
    if (cart[idx].qty <= 0) cart.splice(idx, 1);
    updateCartBadges();
    renderCartDrawer();
}

function updateOrderCountBadge() {
    if (!activeSession) return;
    const mine = ordersList.filter(o => o.username === activeSession.username);
    document.getElementById("myOrdersBadge").textContent = mine.length;
}

function renderUserOrders() {
    const container = document.getElementById("userOrdersList");
    const mine = ordersList.filter(o => o.username === activeSession.username);
    if (mine.length === 0) {
        container.innerHTML = `<div class="admin-card">You haven't placed any food or grocery orders yet.</div>`;
        return;
    }
    container.innerHTML = mine.map(o => `
        <div class="order-card">
            <div class="order-top">
                <div>
                    <strong>Order #${o.orderId}</strong> &bull; <small>${o.createdAt}</small>
                    <div style="font-size:12px;color:var(--muted);">Deliver to: ${o.address} &bull; Paid via ${o.paymentMethod}</div>
                </div>
                <div>
                    <span class="kpi-tag ${o.status === "DELIVERED" ? "tag-green" : o.status === "CANCELLED" ? "tag-red" : "tag-amber"}">${o.status}</span>
                    <strong style="margin-left:10px;font-size:16px;">₹${o.totalAmount}</strong>
                </div>
            </div>
            <div class="order-items-list">${o.items.map(i => `${i.name} × ${i.qty}`).join(" &bull; ")}</div>
        </div>
    `).join("");
}

/* ==================== FULL WEBSITE ADMIN PORTAL ==================== */
function refreshAdminPortal() {
    if (!activeSession || activeSession.role !== "ADMIN") return;
    renderAdminOverview();
    renderAdminDishes();
    renderAdminGroceries();
    renderAdminOrders();
    renderAdminUsers();
    loadAdminSettingsForm();
}

function renderAdminOverview() {
    const totalRevenue = ordersList.filter(o => o.status !== "CANCELLED").reduce((s, o) => s + o.totalAmount, 0);
    const activeOrders = ordersList.filter(o => o.status === "CONFIRMED" || o.status === "OUT_FOR_DELIVERY").length;

    document.getElementById("adminKpiGrid").innerHTML = `
        <div class="kpi-card">
            <div class="kpi-head"><span>Total Store Revenue</span><span class="kpi-tag tag-green">Live</span></div>
            <div class="kpi-num text-emerald">₹${totalRevenue}</div>
            <div class="kpi-foot">From ${ordersList.length} total orders</div>
        </div>
        <div class="kpi-card">
            <div class="kpi-head"><span>Active Orders</span><span class="kpi-tag tag-amber">Fulfillment</span></div>
            <div class="kpi-num">${activeOrders}</div>
            <div class="kpi-foot">Awaiting delivery completion</div>
        </div>
        <div class="kpi-card">
            <div class="kpi-head"><span>Menu &amp; Grocery SKUs</span><span class="kpi-tag tag-blue">Catalog</span></div>
            <div class="kpi-num">${mealCatalog.length + Object.keys(groceryCatalog).length}</div>
            <div class="kpi-foot">${mealCatalog.length} dishes &bull; ${Object.keys(groceryCatalog).length} groceries</div>
        </div>
        <div class="kpi-card">
            <div class="kpi-head"><span>Registered Accounts</span><span class="kpi-tag tag-teal">Users</span></div>
            <div class="kpi-num">${userAccounts.length}</div>
            <div class="kpi-foot">${userAccounts.filter(u => u.active).length} active accounts</div>
        </div>
    `;

    const preview = document.getElementById("adminRecentOrdersPreview");
    if (ordersList.length === 0) {
        preview.innerHTML = `<p style="color:var(--muted);font-size:13px;">No customer orders placed yet. Switch to "Buy Food & Groceries" and place a test order to manage it here.</p>`;
    } else {
        preview.innerHTML = ordersList.slice(0, 4).map(o => `
            <div style="display:flex;justify-content:space-between;padding:8px 0;border-bottom:1px solid var(--line);font-size:13px;">
                <span><strong>#${o.orderId}</strong> (${o.customerName}) — ${o.items.length} items</span>
                <span><strong>₹${o.totalAmount}</strong> &bull; <span class="kpi-tag tag-amber">${o.status}</span></span>
            </div>
        `).join("");
    }
}

function renderAdminDishes(filterText = "") {
    const q = filterText.toLowerCase();
    const filtered = mealCatalog.filter(m =>
        m.name.toLowerCase().includes(q) || m.cuisine.toLowerCase().includes(q) || m.category.toLowerCase().includes(q)
    );
    document.getElementById("modalDishCount").textContent = mealCatalog.length;
    document.getElementById("catalogTableContainer").innerHTML = filtered.map(m => {
        return `
            <div class="cat-item">
                <img src="${getMealImage(m)}" data-mid="${m.id}" data-step="0" loading="lazy" referrerpolicy="no-referrer" alt="${m.name}" onerror="mealImgError(this)">
                <div class="cat-info">
                    <strong title="${m.name}">${m.name}</strong>
                    <small>${m.cuisine} &bull; ${m.category} &bull; ${m.dietType}</small>
                    <small>₹${m.costInr} &bull; ${m.calories} kcal &bull; ${m.proteinGrams}g P</small>
                    <div class="cat-btns">
                        <button type="button" class="mini-btn" onclick="populateDishEditor(${m.id})">Edit</button>
                        <button type="button" class="mini-btn" onclick="deleteDish(${m.id})">Delete</button>
                    </div>
                </div>
            </div>
        `;
    }).join("");
}

function populateDishEditor(mealId) {
    const meal = mealCatalog.find(m => m.id === mealId);
    if (!meal) return;
    document.getElementById("editDishId").value = meal.id;
    document.getElementById("editorFormTitle").textContent = `Editing Dish: ${meal.name}`;
    document.getElementById("dishName").value = meal.name;
    document.getElementById("dishCategory").value = meal.category;
    document.getElementById("dishCuisine").value = meal.cuisine;
    document.getElementById("dishDiet").value = meal.dietType;
    document.getElementById("dishCost").value = meal.costInr;
    document.getElementById("dishCalories").value = meal.calories;
    document.getElementById("dishProtein").value = meal.proteinGrams;
    document.getElementById("dishCarbs").value = meal.carbsGrams;
    document.getElementById("dishFat").value = meal.fatGrams;
    document.getElementById("dishImage").value = meal.imageUrl || "";
    document.getElementById("dishIngredients").value = Object.entries(meal.ingredients).map(([k, v]) => `${k}:${v}`).join("|");
    document.getElementById("cancelEditBtn").classList.remove("hidden");
}

function resetDishForm() {
    document.getElementById("editDishId").value = "";
    document.getElementById("editorFormTitle").textContent = "Add New Prepared Dish";
    document.getElementById("dishForm").reset();
    document.getElementById("dishIngredients").value = "Rice:0.12kg|Toor Dal:0.06kg|Onion:0.05kg";
    document.getElementById("cancelEditBtn").classList.add("hidden");
}

function deleteDish(mealId) {
    if (mealCatalog.length <= 6) {
        showToast("Keep at least 6 dishes in the catalog.");
        return;
    }
    mealCatalog = mealCatalog.filter(m => m.id !== mealId);
    saveAllState();
    renderAdminDishes();
    buildSchedule(lastConfig.budget, lastConfig.calories, lastConfig.cuisine, lastConfig.diet, lastConfig.goal);
    showToast("Dish deleted from catalog");
}

function renderAdminGroceries() {
    const tbody = document.getElementById("adminGroceryTableBody");
    tbody.innerHTML = Object.entries(groceryCatalog).sort((a, b) => a[0].localeCompare(b[0])).map(([name, info]) => `
        <tr>
            <td><strong>${name}</strong></td>
            <td>${info.aisle}</td>
            <td>₹${info.pricePerUnit} / ${info.unit}</td>
            <td><span class="kpi-tag ${info.stock === "OUT_OF_STOCK" ? "tag-red" : info.stock === "LOW_STOCK" ? "tag-amber" : "tag-green"}">${info.stock}</span></td>
            <td>
                <button type="button" class="mini-btn" onclick="editGroceryItem('${name.replace(/'/g, "\\'")}')">Edit Rate</button>
                <button type="button" class="mini-btn" onclick="toggleGroceryStock('${name.replace(/'/g, "\\'")}')">Toggle Stock</button>
            </td>
        </tr>
    `).join("");
}

function editGroceryItem(name) {
    const info = groceryCatalog[name];
    if (!info) return;
    document.getElementById("gItemName").value = name;
    document.getElementById("gItemAisle").value = info.aisle;
    document.getElementById("gItemUnit").value = info.unit;
    document.getElementById("gItemPrice").value = info.pricePerUnit;
    document.getElementById("gItemStock").value = info.stock;
}

function toggleGroceryStock(name) {
    const info = groceryCatalog[name];
    if (!info) return;
    info.stock = info.stock === "IN_STOCK" ? "OUT_OF_STOCK" : "IN_STOCK";
    saveAllState();
    renderAdminGroceries();
    showToast(`${name} stock set to ${info.stock}`);
}

function renderAdminOrders() {
    const container = document.getElementById("adminOrdersContainer");
    if (ordersList.length === 0) {
        container.innerHTML = `<div class="admin-card">No orders placed yet.</div>`;
        return;
    }
    container.innerHTML = ordersList.map((o, idx) => `
        <div class="order-card">
            <div class="order-top">
                <div>
                    <strong>Order #${o.orderId}</strong> &bull; Customer: <strong>${o.customerName}</strong> (${o.username})
                    <div style="font-size:12px;color:var(--muted);">${o.createdAt} &bull; ${o.address} &bull; ${o.paymentMethod}</div>
                </div>
                <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap;">
                    <strong>₹${o.totalAmount}</strong>
                    <select onchange="updateOrderStatus(${idx}, this.value)" style="width:auto;height:32px;font-size:12px;">
                        <option value="CONFIRMED" ${o.status === "CONFIRMED" ? "selected" : ""}>CONFIRMED</option>
                        <option value="OUT_FOR_DELIVERY" ${o.status === "OUT_FOR_DELIVERY" ? "selected" : ""}>OUT FOR DELIVERY</option>
                        <option value="DELIVERED" ${o.status === "DELIVERED" ? "selected" : ""}>DELIVERED</option>
                        <option value="CANCELLED" ${o.status === "CANCELLED" ? "selected" : ""}>CANCELLED</option>
                    </select>
                </div>
            </div>
            <div class="order-items-list">${o.items.map(i => `${i.name} × ${i.qty}`).join(" &bull; ")}</div>
        </div>
    `).join("");
}

function updateOrderStatus(idx, newStatus) {
    ordersList[idx].status = newStatus;
    saveAllState();
    renderAdminOverview();
    showToast(`Order #${ordersList[idx].orderId} updated to ${newStatus}`);
}

function renderAdminUsers() {
    const tbody = document.getElementById("adminUsersTableBody");
    tbody.innerHTML = userAccounts.map((u, idx) => `
        <tr>
            <td><strong>${u.displayName}</strong></td>
            <td><code>${u.username}</code></td>
            <td><span class="kpi-tag ${u.role === "ADMIN" ? "tag-blue" : "tag-teal"}">${u.role}</span></td>
            <td><span class="kpi-tag ${u.active ? "tag-green" : "tag-red"}">${u.active ? "ACTIVE" : "SUSPENDED"}</span></td>
            <td>
                <button type="button" class="mini-btn" onclick="toggleUserRole(${idx})">Switch Role</button>
                <button type="button" class="mini-btn" onclick="toggleUserActive(${idx})">${u.active ? "Suspend" : "Activate"}</button>
            </td>
        </tr>
    `).join("");
}

function toggleUserRole(idx) {
    if (userAccounts[idx].username === "admin" || (activeSession && userAccounts[idx].username === activeSession.username)) {
        showToast("Primary or currently signed-in admin role cannot be downgraded.");
        return;
    }
    userAccounts[idx].role = userAccounts[idx].role === "ADMIN" ? "USER" : "ADMIN";
    saveAllState();
    renderAdminUsers();
    showToast(`Updated role for ${userAccounts[idx].username}`);
}

function toggleUserActive(idx) {
    if (userAccounts[idx].username === "admin" || (activeSession && userAccounts[idx].username === activeSession.username)) {
        showToast("Primary or currently signed-in admin cannot be suspended.");
        return;
    }
    userAccounts[idx].active = !userAccounts[idx].active;
    saveAllState();
    renderAdminUsers();
    showToast(`Updated status for ${userAccounts[idx].username}`);
}

function loadAdminSettingsForm() {
    document.getElementById("cfgMinBudget").value = storeSettings.minBudget;
    document.getElementById("cfgDeliveryFee").value = storeSettings.deliveryFee;
    document.getElementById("cfgFreeDeliveryThreshold").value = storeSettings.freeDeliveryThreshold;
    document.getElementById("cfgPromoCode").value = storeSettings.promoCode;
}

function exportCatalogCsv() {
    const header = "id,name,category,cuisine,dietType,calories,proteinGrams,carbsGrams,fatGrams,prepMins,costInr,imageUrl,ingredients";
    const rows = mealCatalog.map(m => {
        const ingStr = Object.entries(m.ingredients).map(([k, v]) => `${k}:${v}`).join("|");
        return `${m.id},${m.name.replace(/,/g, "")},${m.category},${m.cuisine},${m.dietType},${m.calories},${m.proteinGrams},${m.carbsGrams},${m.fatGrams},${m.prepMins || 20},${m.costInr},${m.imageUrl || ""},${ingStr}`;
    });
    const blob = new Blob([header + "\n" + rows.join("\n")], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "meals.csv";
    a.click();
    URL.revokeObjectURL(url);
}

/* ==================== BOOTSTRAP ==================== */
async function initApp() {
    startImageWatchdog();
    await initDataStores();

    const savedSession = safeJsonParse(sessionStorage.getItem(KEYS.SESSION), null);
    if (savedSession) {
        const validUser = userAccounts.find(
            u => u.username === savedSession.username && u.role === savedSession.role && u.active
        );
        if (validUser) {
            applySessionUI({
                username: validUser.username,
                role: validUser.role,
                displayName: validUser.displayName
            });
        } else {
            try {
                sessionStorage.removeItem(KEYS.SESSION);
            } catch {
                // Ignore storage errors
            }
        }
    }

    document.querySelectorAll(".auth-mode-btn").forEach(btn => {
        btn.addEventListener("click", () => {
            document.querySelectorAll(".auth-mode-btn").forEach(b => b.classList.remove("active"));
            btn.classList.add("active");
            const isSignup = btn.dataset.authmode === "signup";
            document.getElementById("loginForm").classList.toggle("hidden", isSignup);
            document.getElementById("signupForm").classList.toggle("hidden", !isSignup);
            document.getElementById("loginError").classList.add("hidden");
            document.getElementById("signupError").classList.add("hidden");
            document.getElementById("signupSuccess").classList.add("hidden");
        });
    });

    document.getElementById("signupRole").addEventListener("change", e => {
        const isAdminRole = e.target.value === "ADMIN";
        document.getElementById("adminInviteField").classList.toggle("hidden", !isAdminRole);
    });

    document.getElementById("signupForm").addEventListener("submit", e => {
        e.preventDefault();
        const errBox = document.getElementById("signupError");
        const okBox = document.getElementById("signupSuccess");
        errBox.classList.add("hidden");
        okBox.classList.add("hidden");

        const displayName = document.getElementById("signupDisplayName").value.trim();
        const username = document.getElementById("signupUsername").value.trim().toLowerCase();
        const role = document.getElementById("signupRole").value;
        const adminCode = document.getElementById("signupAdminCode").value.trim();
        const password = document.getElementById("signupPassword").value;
        const confirmPassword = document.getElementById("signupConfirmPassword").value;

        if (!/^[a-z0-9_.-]{3,24}$/.test(username)) {
            errBox.textContent = "User ID must be 3–24 characters using only letters, numbers, underscores, or dots.";
            errBox.classList.remove("hidden");
            return;
        }
        if (userAccounts.some(u => u.username === username)) {
            errBox.textContent = `User ID "${username}" is already taken. Please choose another ID or Sign In.`;
            errBox.classList.remove("hidden");
            return;
        }
        if (password !== confirmPassword) {
            errBox.textContent = "Passwords do not match. Please re-enter.";
            errBox.classList.remove("hidden");
            return;
        }
        if (role === "ADMIN" && adminCode !== "ADMIN2026") {
            errBox.textContent = "Invalid Admin Invite Code. Use ADMIN2026 or register as Student / Home User.";
            errBox.classList.remove("hidden");
            return;
        }

        const newAccount = {
            username,
            password,
            role,
            displayName,
            active: true
        };
        userAccounts.push(newAccount);
        saveAllState();

        document.getElementById("signupForm").reset();
        document.getElementById("adminInviteField").classList.add("hidden");
        showToast(`Welcome, ${displayName}! Account created.`);
        applySessionUI({ username: newAccount.username, role: newAccount.role, displayName: newAccount.displayName });
    });

    document.querySelectorAll(".demo-btn").forEach(btn => {
        btn.addEventListener("click", () => {
            document.querySelectorAll(".auth-mode-btn").forEach(b => b.classList.toggle("active", b.dataset.authmode === "login"));
            document.getElementById("loginForm").classList.remove("hidden");
            document.getElementById("signupForm").classList.add("hidden");
            document.getElementById("loginRole").value = btn.dataset.role;
            document.getElementById("loginUsername").value = btn.dataset.user;
            document.getElementById("loginPassword").value = btn.dataset.pass;
            document.getElementById("loginForm").dispatchEvent(new Event("submit"));
        });
    });

    document.getElementById("loginForm").addEventListener("submit", e => {
        e.preventDefault();
        const role = document.getElementById("loginRole").value;
        const username = document.getElementById("loginUsername").value.trim().toLowerCase();
        const password = document.getElementById("loginPassword").value;

        const matched = userAccounts.find(u => u.username === username && u.password === password && u.role === role);
        const errBox = document.getElementById("loginError");
        if (!matched) {
            errBox.textContent = "Invalid User ID, Password, or Role selection.";
            errBox.classList.remove("hidden");
            return;
        }
        if (!matched.active) {
            errBox.textContent = "This account has been suspended by the Website Admin.";
            errBox.classList.remove("hidden");
            return;
        }
        applySessionUI({ username: matched.username, role: matched.role, displayName: matched.displayName });
    });

    document.getElementById("logoutBtn").addEventListener("click", handleSignOut);

    document.querySelectorAll(".nav-tab").forEach(tab => {
        tab.addEventListener("click", () => switchView(tab.dataset.view));
    });

    document.querySelectorAll(".admin-nav-btn").forEach(btn => {
        btn.addEventListener("click", () => {
            document.querySelectorAll(".admin-nav-btn").forEach(b => b.classList.remove("active"));
            btn.classList.add("active");
            document.querySelectorAll(".admin-tab-pane").forEach(p => p.classList.add("hidden"));
            document.getElementById(`adminTab-${btn.dataset.admintab}`).classList.remove("hidden");
        });
    });

    document.querySelectorAll(".chip").forEach(chip => {
        chip.addEventListener("click", () => {
            document.querySelectorAll(".chip").forEach(c => c.classList.remove("active"));
            chip.classList.add("active");
            document.getElementById("budget").value = chip.dataset.budget;
            document.getElementById("calories").value = chip.dataset.calories;
            document.getElementById("diet").value = chip.dataset.diet;
            document.getElementById("goal").value = chip.dataset.goal;
            try {
                buildSchedule(parseFloat(chip.dataset.budget), parseInt(chip.dataset.calories, 10), "ALL", chip.dataset.diet, chip.dataset.goal);
            } catch (err) {
                const box = document.getElementById("errorBanner");
                box.textContent = err.message;
                box.classList.remove("hidden");
            }
        });
    });

    document.getElementById("plannerForm").addEventListener("submit", e => {
        e.preventDefault();
        try {
            buildSchedule(
                parseFloat(document.getElementById("budget").value),
                parseInt(document.getElementById("calories").value, 10),
                "ALL",
                document.getElementById("diet").value,
                document.getElementById("goal").value
            );
        } catch (err) {
            const box = document.getElementById("errorBanner");
            box.textContent = err.message;
            box.classList.remove("hidden");
        }
    });

    document.querySelectorAll(".seg-btn[data-mode]").forEach(btn => {
        btn.addEventListener("click", () => {
            document.querySelectorAll(".seg-btn[data-mode]").forEach(b => b.classList.remove("active"));
            btn.classList.add("active");
            const isGrid = btn.dataset.mode === "grid";
            document.getElementById("scheduleCards").classList.toggle("hidden", !isGrid);
            document.getElementById("scheduleTableWrap").classList.toggle("hidden", isGrid);
        });
    });

    document.querySelectorAll(".g-tab").forEach(tab => {
        tab.addEventListener("click", () => {
            document.querySelectorAll(".g-tab").forEach(t => t.classList.remove("active"));
            tab.classList.add("active");
            groceryFilterMode = tab.dataset.gfilter;
            renderGroceries();
        });
    });

    document.getElementById("resetPantryBtn").addEventListener("click", () => {
        pantryChecked.clear();
        renderGroceries();
    });

    document.getElementById("copyListBtn").addEventListener("click", async () => {
        const items = aggregateGroceries(currentSchedule).filter(i => !pantryChecked.has(i.key));
        const text = "NutriBudget Shopping List:\n" + items.map(i => `• ${i.name} — ${formatReadableQty(i)} (~₹${i.estPrice})`).join("\n");
        try { await navigator.clipboard.writeText(text); showToast("Grocery list copied!"); } catch { alert(text); }
    });

    document.getElementById("printPlanBtn").addEventListener("click", () => window.print());
    document.getElementById("buyAllWeekMealsBtn").addEventListener("click", addAllWeekMealsToCart);
    document.getElementById("buyAllWeekGroceriesBtn").addEventListener("click", addUncheckedGroceriesToCart);
    document.getElementById("addUncheckedToCartBtn").addEventListener("click", addUncheckedGroceriesToCart);

    document.querySelectorAll(".store-tab-btn").forEach(btn => {
        btn.addEventListener("click", () => {
            document.querySelectorAll(".store-tab-btn").forEach(b => b.classList.remove("active"));
            btn.classList.add("active");
            activeStoreTab = btn.dataset.storecat;
            renderStoreCatalog();
        });
    });
    document.getElementById("storeSearchInput").addEventListener("input", renderStoreCatalog);
    document.getElementById("storeSubFilter").addEventListener("change", renderStoreCatalog);

    document.getElementById("openCartBtn").addEventListener("click", openCartDrawer);
    document.getElementById("closeCartBtn").addEventListener("click", () => document.getElementById("cartDrawerBackdrop").classList.add("hidden"));
    document.getElementById("clearCartBtn").addEventListener("click", () => {
        cart = [];
        appliedPromo = false;
        updateCartBadges();
        renderCartDrawer();
    });

    document.getElementById("applyPromoBtn").addEventListener("click", () => {
        const code = document.getElementById("promoInput").value.trim().toUpperCase();
        if (code === storeSettings.promoCode.toUpperCase()) {
            appliedPromo = true;
            renderCartDrawer();
            showToast(`Promo code ${code} applied (10% off)!`);
        } else {
            showToast(`Invalid promo code. Try ${storeSettings.promoCode}`);
        }
    });

    document.getElementById("checkoutForm").addEventListener("submit", e => {
        e.preventDefault();
        if (cart.length === 0) {
            showToast("Add items to your cart first!");
            return;
        }
        const subtotal = cart.reduce((s, c) => s + c.unitPrice * c.qty, 0);
        const discount = appliedPromo ? Math.round(subtotal * 0.10) : 0;
        const afterDiscount = subtotal - discount;
        const delivery = afterDiscount >= storeSettings.freeDeliveryThreshold ? 0 : storeSettings.deliveryFee;
        const totalAmount = Math.round(afterDiscount + delivery);

        const order = {
            orderId: "NB-" + Math.floor(100000 + Math.random() * 900000),
            username: activeSession.username,
            customerName: activeSession.displayName,
            createdAt: new Date().toLocaleString(),
            address: document.getElementById("deliveryAddress").value.trim(),
            paymentMethod: document.getElementById("paymentMethod").value,
            items: cart.map(c => ({ name: c.name, qty: c.qty, unitPrice: c.unitPrice })),
            totalAmount,
            status: "CONFIRMED"
        };

        ordersList.unshift(order);
        saveAllState();
        cart = [];
        appliedPromo = false;
        updateCartBadges();
        updateOrderCountBadge();
        document.getElementById("cartDrawerBackdrop").classList.add("hidden");
        showToast(`Order #${order.orderId} placed successfully!`);
        switchView("ordersView");
    });

    document.getElementById("dishForm").addEventListener("submit", e => {
        e.preventDefault();
        const editId = document.getElementById("editDishId").value;
        const costInr = parseFloat(document.getElementById("dishCost").value);
        const calories = parseInt(document.getElementById("dishCalories").value, 10);
        const proteinGrams = parseInt(document.getElementById("dishProtein").value, 10);

        const ingredients = {};
        document.getElementById("dishIngredients").value.split("|").forEach(pair => {
            const [k, v] = pair.split(":");
            if (k && v) ingredients[k.trim()] = v.trim();
        });

        const dishObj = {
            id: editId ? parseInt(editId, 10) : (Math.max(0, ...mealCatalog.map(m => m.id)) + 1),
            name: document.getElementById("dishName").value.trim(),
            category: document.getElementById("dishCategory").value,
            cuisine: document.getElementById("dishCuisine").value,
            dietType: document.getElementById("dishDiet").value,
            calories,
            proteinGrams,
            carbsGrams: parseInt(document.getElementById("dishCarbs").value, 10),
            fatGrams: parseInt(document.getElementById("dishFat").value, 10),
            prepMins: 20,
            costInr,
            imageUrl: document.getElementById("dishImage").value.trim(),
            caloriesPerRupee: costInr > 0 ? calories / costInr : 0,
            proteinPerRupee: costInr > 0 ? proteinGrams / costInr : 0,
            ingredients
        };

        if (editId) {
            const idx = mealCatalog.findIndex(m => m.id === dishObj.id);
            if (idx !== -1) mealCatalog[idx] = dishObj;
        } else {
            mealCatalog.unshift(dishObj);
        }

        saveAllState();
        resetDishForm();
        renderAdminDishes();
        buildSchedule(lastConfig.budget, lastConfig.calories, lastConfig.cuisine, lastConfig.diet, lastConfig.goal);
        showToast("Dish saved to catalog!");
    });

    document.getElementById("cancelEditBtn").addEventListener("click", resetDishForm);
    document.getElementById("searchDishInput").addEventListener("input", e => renderAdminDishes(e.target.value));
    document.getElementById("adminResetDishesBtn").addEventListener("click", () => {
        mealCatalog = [...defaultCatalog];
        saveAllState();
        renderAdminDishes();
        showToast("Default catalog restored");
    });

    document.getElementById("groceryItemForm").addEventListener("submit", e => {
        e.preventDefault();
        const name = document.getElementById("gItemName").value.trim();
        groceryCatalog[name] = {
            aisle: document.getElementById("gItemAisle").value,
            unit: document.getElementById("gItemUnit").value,
            pricePerUnit: parseFloat(document.getElementById("gItemPrice").value),
            stock: document.getElementById("gItemStock").value
        };
        saveAllState();
        renderAdminGroceries();
        renderGroceries();
        e.target.reset();
        showToast(`Grocery item "${name}" saved!`);
    });

    document.getElementById("createUserForm").addEventListener("submit", e => {
        e.preventDefault();
        const username = document.getElementById("newUserId").value.trim().toLowerCase();
        if (userAccounts.some(u => u.username === username)) {
            showToast("User ID already exists!");
            return;
        }
        userAccounts.push({
            displayName: document.getElementById("newUserDisplay").value.trim(),
            username,
            password: document.getElementById("newUserPass").value.trim(),
            role: document.getElementById("newUserRole").value,
            active: true
        });
        saveAllState();
        renderAdminUsers();
        e.target.reset();
        showToast(`Created account for ${username}`);
    });

    document.getElementById("storeSettingsForm").addEventListener("submit", e => {
        e.preventDefault();
        storeSettings.minBudget = parseFloat(document.getElementById("cfgMinBudget").value);
        storeSettings.deliveryFee = parseFloat(document.getElementById("cfgDeliveryFee").value);
        storeSettings.freeDeliveryThreshold = parseFloat(document.getElementById("cfgFreeDeliveryThreshold").value);
        storeSettings.promoCode = document.getElementById("cfgPromoCode").value.trim().toUpperCase();
        saveAllState();
        showToast("Store settings updated!");
    });

    document.getElementById("exportCsvBtn").addEventListener("click", exportCatalogCsv);
    document.getElementById("clearAllOrdersBtn").addEventListener("click", () => {
        ordersList = [];
        saveAllState();
        refreshAdminPortal();
        updateOrderCountBadge();
        showToast("Order history cleared");
    });
}

if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", () => {
        initApp().catch(err => {
            const box = document.getElementById("loginError");
            if (box) {
                box.textContent = "Initialization error: " + err.message;
                box.classList.remove("hidden");
            }
        });
    });
} else {
    initApp().catch(err => {
        const box = document.getElementById("loginError");
        if (box) {
            box.textContent = "Initialization error: " + err.message;
            box.classList.remove("hidden");
        }
    });
}