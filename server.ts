import express from "express";
import { createServer as createViteServer } from "vite";
import { initDb } from "./src/db.ts";
import jwt from "jsonwebtoken";
import bcrypt from "bcryptjs";
import { v4 as uuidv4 } from "uuid";
import db from "./src/db.ts";
import dotenv from "dotenv";

dotenv.config();

const app = express();
const PORT = 3000;
const JWT_SECRET = process.env.JWT_SECRET || "menu-profit-secret-key-2026";

app.use(express.json());

// Initialize Database
initDb();

// Seed Demo Data
const seedDemoData = async () => {
  const userCount = db.prepare("SELECT COUNT(*) as count FROM users").get() as any;
  if (userCount.count === 0) {
    console.log("Seeding demo data...");
    const tenantId = uuidv4();
    const userId = uuidv4();
    const hashedPassword = await bcrypt.hash("password123", 10);

    db.transaction(() => {
      db.prepare("INSERT INTO tenants (id, name, plan, currency) VALUES (?, ?, ?, ?)")
        .run(tenantId, "The Gourmet Kitchen", "pro", "USD");
      
      db.prepare("INSERT INTO users (id, tenant_id, email, password, name, role) VALUES (?, ?, ?, ?, ?, ?)")
        .run(userId, tenantId, "demo@menuprofit.com", hashedPassword, "Demo Owner", "owner");

      // Seed Suppliers
      const supplierId = uuidv4();
      db.prepare("INSERT INTO suppliers (id, tenant_id, name) VALUES (?, ?, ?)")
        .run(supplierId, tenantId, "Global Foods Inc.");

      // Seed Ingredients
      const ingredients = [
        { name: 'Wagyu Beef', unit: 'kg', price: 45.0, yield: 95 },
        { name: 'Truffle Oil', unit: 'l', price: 120.0, yield: 100 },
        { name: 'Brioche Buns', unit: 'pcs', price: 0.8, yield: 100 },
        { name: 'Aged Cheddar', unit: 'kg', price: 18.5, yield: 98 },
        { name: 'Organic Potatoes', unit: 'kg', price: 2.2, yield: 85 }
      ];

      ingredients.forEach(ing => {
        const ingId = uuidv4();
        db.prepare("INSERT INTO ingredients (id, tenant_id, supplier_id, name, unit_type, current_price, yield_percent) VALUES (?, ?, ?, ?, ?, ?, ?)")
          .run(ingId, tenantId, supplierId, ing.name, ing.unit, ing.price, ing.yield);
        db.prepare("INSERT INTO ingredient_prices (id, ingredient_id, price) VALUES (?, ?, ?)").run(uuidv4(), ingId, ing.price);
      });

      // Seed Recipes
      const recipeId = uuidv4();
      db.prepare("INSERT INTO recipes (id, tenant_id, name, category, selling_price, target_margin) VALUES (?, ?, ?, ?, ?, ?)")
        .run(recipeId, tenantId, "Signature Wagyu Burger", "Main Course", 24.50, 70);

      // Link ingredients to recipe
      const wagyuId = db.prepare("SELECT id FROM ingredients WHERE name = 'Wagyu Beef'").get() as any;
      const bunId = db.prepare("SELECT id FROM ingredients WHERE name = 'Brioche Buns'").get() as any;
      
      db.prepare("INSERT INTO recipe_lines (id, recipe_id, ingredient_id, quantity) VALUES (?, ?, ?, ?)")
        .run(uuidv4(), recipeId, wagyuId.id, 0.2); // 200g
      db.prepare("INSERT INTO recipe_lines (id, recipe_id, ingredient_id, quantity) VALUES (?, ?, ?, ?)")
        .run(uuidv4(), recipeId, bunId.id, 1); // 1 bun
    })();
    console.log("Demo data seeded.");
  }
};
seedDemoData();

// --- Auth Middleware ---
const authenticate = (req: any, res: any, next: any) => {
  const authHeader = req.headers.authorization;
  if (!authHeader) return res.status(401).json({ error: "No token provided" });

  const token = authHeader.split(" ")[1];
  try {
    const decoded = jwt.verify(token, JWT_SECRET) as any;
    req.user = decoded;
    next();
  } catch (err) {
    res.status(401).json({ error: "Invalid token" });
  }
};

// --- Auth Routes ---
app.post("/api/auth/register", async (req, res) => {
  const { email, password, name, restaurantName } = req.body;
  
  try {
    const tenantId = uuidv4();
    const userId = uuidv4();
    const hashedPassword = await bcrypt.hash(password, 10);

    db.transaction(() => {
      db.prepare("INSERT INTO tenants (id, name) VALUES (?, ?)").run(tenantId, restaurantName);
      db.prepare("INSERT INTO users (id, tenant_id, email, password, name, role) VALUES (?, ?, ?, ?, ?, ?)")
        .run(userId, tenantId, email, hashedPassword, name, "owner");
    })();

    res.status(201).json({ message: "User registered successfully" });
  } catch (err: any) {
    res.status(400).json({ error: err.message });
  }
});

app.post("/api/auth/login", async (req, res) => {
  const { email, password } = req.body;
  const user = db.prepare("SELECT * FROM users WHERE email = ?").get(email) as any;

  if (!user || !(await bcrypt.compare(password, user.password))) {
    return res.status(401).json({ error: "Invalid credentials" });
  }

  const tenant = db.prepare("SELECT * FROM tenants WHERE id = ?").get(user.tenant_id) as any;
  const token = jwt.sign({ id: user.id, tenant_id: user.tenant_id, role: user.role }, JWT_SECRET, { expiresIn: "24h" });

  res.json({ token, user: { id: user.id, name: user.name, email: user.email, role: user.role, tenant_id: user.tenant_id }, tenant });
});

app.get("/api/auth/me", authenticate, (req: any, res) => {
  const user = db.prepare("SELECT id, name, email, role, tenant_id FROM users WHERE id = ?").get(req.user.id) as any;
  const tenant = db.prepare("SELECT * FROM tenants WHERE id = ?").get(req.user.tenant_id) as any;
  res.json({ user, tenant });
});

// --- Tenant Data Routes (Isolated by tenant_id) ---

// Ingredients
app.get("/api/ingredients", authenticate, (req: any, res) => {
  const ingredients = db.prepare("SELECT * FROM ingredients WHERE tenant_id = ?").all(req.user.tenant_id);
  res.json(ingredients);
});

app.post("/api/ingredients", authenticate, (req: any, res) => {
  const { name, unit_type, current_price, currency, supplier_id, yield_percent, waste_percent } = req.body;
  const id = uuidv4();
  db.prepare("INSERT INTO ingredients (id, tenant_id, name, unit_type, current_price, currency, supplier_id, yield_percent, waste_percent) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)")
    .run(id, req.user.tenant_id, name, unit_type, current_price, currency || 'USD', supplier_id, yield_percent || 100, waste_percent || 0);
  
  // Log price history
  db.prepare("INSERT INTO ingredient_prices (id, ingredient_id, price) VALUES (?, ?, ?)").run(uuidv4(), id, current_price);
  
  res.status(201).json({ id });
});

// Recipes
app.get("/api/recipes", authenticate, (req: any, res) => {
  const recipes = db.prepare(`
    SELECT r.*, 
    (SELECT SUM(rl.quantity * i.current_price * (100 / i.yield_percent)) 
     FROM recipe_lines rl 
     JOIN ingredients i ON rl.ingredient_id = i.id 
     WHERE rl.recipe_id = r.id) as food_cost
    FROM recipes r 
    WHERE r.tenant_id = ?
  `).all(req.user.tenant_id);
  res.json(recipes);
});

app.get("/api/recipes/:id", authenticate, (req: any, res) => {
  const recipe = db.prepare("SELECT * FROM recipes WHERE id = ? AND tenant_id = ?").get(req.params.id, req.user.tenant_id) as any;
  if (!recipe) return res.status(404).json({ error: "Recipe not found" });
  
  const lines = db.prepare(`
    SELECT rl.*, i.name as ingredient_name, i.current_price, i.unit_type, i.yield_percent
    FROM recipe_lines rl
    JOIN ingredients i ON rl.ingredient_id = i.id
    WHERE rl.recipe_id = ?
  `).all(req.params.id);
  
  res.json({ ...recipe, lines });
});

// Overhead
app.get("/api/overhead", authenticate, (req: any, res) => {
  const overhead = db.prepare("SELECT * FROM overhead_costs WHERE tenant_id = ?").all(req.user.tenant_id);
  res.json(overhead);
});

// Recommendations
app.get("/api/recommendations", authenticate, (req: any, res) => {
  const recommendations = db.prepare("SELECT * FROM recommendations WHERE tenant_id = ? AND status = 'new'").all(req.user.tenant_id);
  res.json(recommendations);
});

// --- Vite Middleware ---
async function startServer() {
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    app.use(express.static("dist"));
    app.get("*", (req, res) => {
      res.sendFile(express.static("dist/index.html") as any);
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on http://localhost:${PORT}`);
  });
}

startServer();
