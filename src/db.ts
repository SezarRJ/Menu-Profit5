import Database from 'better-sqlite3';
import path from 'path';

const db = new Database('menuprofit.db');

// Enable foreign keys
db.pragma('foreign_keys = ON');

export function initDb() {
  // Tenants
  db.exec(`
    CREATE TABLE IF NOT EXISTS tenants (
      id TEXT PRIMARY KEY,
      name TEXT NOT NULL,
      plan TEXT DEFAULT 'free', -- 'free', 'pro', 'elite'
      currency TEXT DEFAULT 'USD', -- 'USD', 'IQD'
      target_margin REAL DEFAULT 70.0,
      min_margin_floor REAL DEFAULT 40.0,
      baseline_plates INTEGER DEFAULT 1000,
      created_at DATETIME DEFAULT CURRENT_TIMESTAMP
    )
  `);

  // Users
  db.exec(`
    CREATE TABLE IF NOT EXISTS users (
      id TEXT PRIMARY KEY,
      tenant_id TEXT NOT NULL,
      email TEXT UNIQUE NOT NULL,
      password TEXT NOT NULL,
      name TEXT NOT NULL,
      role TEXT NOT NULL, -- 'owner', 'manager', 'staff', 'admin'
      language TEXT DEFAULT 'en',
      created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
      FOREIGN KEY (tenant_id) REFERENCES tenants(id) ON DELETE CASCADE
    )
  `);

  // Suppliers
  db.exec(`
    CREATE TABLE IF NOT EXISTS suppliers (
      id TEXT PRIMARY KEY,
      tenant_id TEXT NOT NULL,
      name TEXT NOT NULL,
      contact_name TEXT,
      phone TEXT,
      email TEXT,
      address TEXT,
      created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
      FOREIGN KEY (tenant_id) REFERENCES tenants(id) ON DELETE CASCADE
    )
  `);

  // Ingredients
  db.exec(`
    CREATE TABLE IF NOT EXISTS ingredients (
      id TEXT PRIMARY KEY,
      tenant_id TEXT NOT NULL,
      supplier_id TEXT,
      name TEXT NOT NULL,
      unit_type TEXT NOT NULL, -- 'kg', 'g', 'l', 'ml', 'pcs', 'box'
      current_price REAL NOT NULL,
      currency TEXT DEFAULT 'USD',
      yield_percent REAL DEFAULT 100.0,
      waste_percent REAL DEFAULT 0.0,
      alert_threshold REAL,
      status TEXT DEFAULT 'active', -- 'active', 'draft', 'archived'
      created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
      FOREIGN KEY (tenant_id) REFERENCES tenants(id) ON DELETE CASCADE,
      FOREIGN KEY (supplier_id) REFERENCES suppliers(id) ON DELETE SET NULL
    )
  `);

  // Ingredient Price History
  db.exec(`
    CREATE TABLE IF NOT EXISTS ingredient_prices (
      id TEXT PRIMARY KEY,
      ingredient_id TEXT NOT NULL,
      price REAL NOT NULL,
      effective_date DATETIME DEFAULT CURRENT_TIMESTAMP,
      FOREIGN KEY (ingredient_id) REFERENCES ingredients(id) ON DELETE CASCADE
    )
  `);

  // Recipes
  db.exec(`
    CREATE TABLE IF NOT EXISTS recipes (
      id TEXT PRIMARY KEY,
      tenant_id TEXT NOT NULL,
      name TEXT NOT NULL,
      category TEXT NOT NULL,
      selling_price REAL NOT NULL,
      target_margin REAL,
      is_protected BOOLEAN DEFAULT 0,
      status TEXT DEFAULT 'active',
      kitchen_profile TEXT DEFAULT 'medium', -- 'light', 'medium', 'heavy'
      packaging_profile TEXT DEFAULT 'dine-in', -- 'dine-in', 'takeaway', 'delivery'
      notes TEXT,
      created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
      FOREIGN KEY (tenant_id) REFERENCES tenants(id) ON DELETE CASCADE
    )
  `);

  // Recipe Lines (Ingredients in Recipe)
  db.exec(`
    CREATE TABLE IF NOT EXISTS recipe_lines (
      id TEXT PRIMARY KEY,
      recipe_id TEXT NOT NULL,
      ingredient_id TEXT NOT NULL,
      quantity REAL NOT NULL,
      unit TEXT,
      notes TEXT,
      waste_override REAL,
      yield_override REAL,
      FOREIGN KEY (recipe_id) REFERENCES recipes(id) ON DELETE CASCADE,
      FOREIGN KEY (ingredient_id) REFERENCES ingredients(id) ON DELETE CASCADE
    )
  `);

  // Overhead Costs
  db.exec(`
    CREATE TABLE IF NOT EXISTS overhead_costs (
      id TEXT PRIMARY KEY,
      tenant_id TEXT NOT NULL,
      category TEXT NOT NULL, -- 'rent', 'salaries', 'utilities', 'marketing', 'other'
      amount REAL NOT NULL,
      frequency TEXT DEFAULT 'monthly',
      created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
      FOREIGN KEY (tenant_id) REFERENCES tenants(id) ON DELETE CASCADE
    )
  `);

  // Competitors
  db.exec(`
    CREATE TABLE IF NOT EXISTS competitors (
      id TEXT PRIMARY KEY,
      tenant_id TEXT NOT NULL,
      name TEXT NOT NULL,
      location TEXT,
      created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
      FOREIGN KEY (tenant_id) REFERENCES tenants(id) ON DELETE CASCADE
    )
  `);

  // Competitor Items
  db.exec(`
    CREATE TABLE IF NOT EXISTS competitor_items (
      id TEXT PRIMARY KEY,
      competitor_id TEXT NOT NULL,
      recipe_id TEXT, -- Link to own recipe
      name TEXT NOT NULL,
      price REAL NOT NULL,
      last_updated DATETIME DEFAULT CURRENT_TIMESTAMP,
      FOREIGN KEY (competitor_id) REFERENCES competitors(id) ON DELETE CASCADE,
      FOREIGN KEY (recipe_id) REFERENCES recipes(id) ON DELETE SET NULL
    )
  `);

  // Sales Data (Volume Only)
  db.exec(`
    CREATE TABLE IF NOT EXISTS sales_data (
      id TEXT PRIMARY KEY,
      tenant_id TEXT NOT NULL,
      recipe_id TEXT NOT NULL,
      sale_date DATE NOT NULL,
      quantity INTEGER NOT NULL,
      channel TEXT, -- 'dine-in', 'takeaway', 'delivery'
      FOREIGN KEY (tenant_id) REFERENCES tenants(id) ON DELETE CASCADE,
      FOREIGN KEY (recipe_id) REFERENCES recipes(id) ON DELETE CASCADE
    )
  `);

  // Import Jobs
  db.exec(`
    CREATE TABLE IF NOT EXISTS import_jobs (
      id TEXT PRIMARY KEY,
      tenant_id TEXT NOT NULL,
      user_id TEXT NOT NULL,
      type TEXT NOT NULL, -- 'ingredients', 'recipes'
      status TEXT NOT NULL, -- 'pending', 'processing', 'completed', 'failed'
      file_name TEXT,
      total_rows INTEGER DEFAULT 0,
      processed_rows INTEGER DEFAULT 0,
      error_count INTEGER DEFAULT 0,
      created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
      FOREIGN KEY (tenant_id) REFERENCES tenants(id) ON DELETE CASCADE
    )
  `);

  // Import Job Errors
  db.exec(`
    CREATE TABLE IF NOT EXISTS import_job_errors (
      id TEXT PRIMARY KEY,
      job_id TEXT NOT NULL,
      row_number INTEGER,
      error_message TEXT,
      raw_data TEXT,
      FOREIGN KEY (job_id) REFERENCES import_jobs(id) ON DELETE CASCADE
    )
  `);

  // Audit Logs
  db.exec(`
    CREATE TABLE IF NOT EXISTS audit_logs (
      id TEXT PRIMARY KEY,
      tenant_id TEXT NOT NULL,
      user_id TEXT NOT NULL,
      action TEXT NOT NULL,
      entity_type TEXT NOT NULL,
      entity_id TEXT NOT NULL,
      old_value TEXT,
      new_value TEXT,
      created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
      FOREIGN KEY (tenant_id) REFERENCES tenants(id) ON DELETE CASCADE
    )
  `);

  // AI Recommendations
  db.exec(`
    CREATE TABLE IF NOT EXISTS recommendations (
      id TEXT PRIMARY KEY,
      tenant_id TEXT NOT NULL,
      type TEXT NOT NULL, -- 'IncreasePrice', 'Promote', 'Remove', etc.
      target_entity_type TEXT,
      target_entity_id TEXT,
      reason TEXT,
      impact REAL,
      confidence REAL,
      status TEXT DEFAULT 'new', -- 'new', 'approved', 'dismissed', 'snoozed'
      created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
      FOREIGN KEY (tenant_id) REFERENCES tenants(id) ON DELETE CASCADE
    )
  `);

  // Actions
  db.exec(`
    CREATE TABLE IF NOT EXISTS actions (
      id TEXT PRIMARY KEY,
      tenant_id TEXT NOT NULL,
      recommendation_id TEXT,
      title TEXT NOT NULL,
      type TEXT,
      assignee_id TEXT,
      due_date DATETIME,
      priority TEXT, -- 'low', 'medium', 'high'
      status TEXT DEFAULT 'new', -- 'new', 'approved', 'in-progress', 'done', 'cancelled'
      notes TEXT,
      created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
      FOREIGN KEY (tenant_id) REFERENCES tenants(id) ON DELETE CASCADE,
      FOREIGN KEY (recommendation_id) REFERENCES recommendations(id) ON DELETE SET NULL
    )
  `);
}

export default db;
