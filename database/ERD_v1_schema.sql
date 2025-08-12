
-- ERD v1 – PostgreSQL schema scaffold for ALMEHBOOB ERP

CREATE TABLE users (
  id BIGSERIAL PRIMARY KEY,
  username TEXT UNIQUE NOT NULL,
  email TEXT UNIQUE NOT NULL,
  password_hash TEXT NOT NULL,
  status TEXT DEFAULT 'active',
  created_at TIMESTAMPTZ DEFAULT now(),
  updated_at TIMESTAMPTZ DEFAULT now()
);
CREATE TABLE roles (
  id BIGSERIAL PRIMARY KEY,
  name TEXT UNIQUE NOT NULL,
  description TEXT
);

CREATE TABLE permissions (
  id BIGSERIAL PRIMARY KEY,
  code TEXT UNIQUE NOT NULL,
  description TEXT
);

CREATE TABLE user_roles (
  user_id BIGINT REFERENCES users(id),
  role_id BIGINT REFERENCES roles(id),
  PRIMARY KEY(user_id, role_id)
);

CREATE TABLE role_permissions (
  role_id BIGINT REFERENCES roles(id),
  permission_id BIGINT REFERENCES permissions(id),
  PRIMARY KEY(role_id, permission_id)
);

CREATE TABLE audit_log (
  id BIGSERIAL PRIMARY KEY,
  user_id BIGINT REFERENCES users(id),
  action TEXT NOT NULL,
  entity TEXT NOT NULL,
  entity_id TEXT,
  meta_json JSONB,
  created_at TIMESTAMPTZ DEFAULT now()
);

CREATE TABLE currencies (
  code TEXT PRIMARY KEY,
  name TEXT NOT NULL,
  symbol TEXT,
  decimals SMALLINT DEFAULT 2
);

CREATE TABLE exchange_rates (
  id BIGSERIAL PRIMARY KEY,
  base_code TEXT REFERENCES currencies(code),
  quote_code TEXT REFERENCES currencies(code),
  rate NUMERIC(18,8) NOT NULL,
  as_of DATE NOT NULL
);

CREATE TABLE branches (
  id BIGSERIAL PRIMARY KEY,
  code TEXT UNIQUE NOT NULL,
  name TEXT NOT NULL,
  city TEXT,
  active BOOLEAN DEFAULT TRUE
);

CREATE TABLE warehouses (
  id BIGSERIAL PRIMARY KEY,
  branch_id BIGINT NOT NULL REFERENCES branches(id),
  code TEXT NOT NULL,
  name TEXT NOT NULL,
  active BOOLEAN DEFAULT TRUE
);

CREATE TABLE categories (
  id BIGSERIAL PRIMARY KEY,
  parent_id BIGINT REFERENCES categories(id),
  name TEXT NOT NULL,
  name_ur TEXT
);

CREATE TABLE items (
  id BIGSERIAL PRIMARY KEY,
  sku TEXT UNIQUE NOT NULL,
  barcode TEXT,
  name TEXT NOT NULL,
  name_ur TEXT,
  uom TEXT NOT NULL,
  category_id BIGINT REFERENCES categories(id),
  tax_code TEXT,
  is_active BOOLEAN DEFAULT TRUE
);

CREATE TABLE parties (
  id BIGSERIAL PRIMARY KEY,
  code TEXT UNIQUE NOT NULL,
  name TEXT NOT NULL,
  name_ur TEXT,
  type TEXT NOT NULL, -- customer|vendor|supplier
  phone TEXT,
  email TEXT,
  address TEXT,
  city TEXT
);

CREATE TABLE lots_batches (
  id BIGSERIAL PRIMARY KEY,
  item_id BIGINT NOT NULL REFERENCES items(id),
  lot_no TEXT NOT NULL,
  mfg_date DATE,
  exp_date DATE,
  attrs_json JSONB
);

CREATE TABLE vouchers (
  id BIGSERIAL PRIMARY KEY,
  voucher_no TEXT UNIQUE NOT NULL,
  voucher_type TEXT NOT NULL, -- CRV|CPV|BPV|JV|PO|PI|SO|SI|GRN|... 
  date DATE NOT NULL,
  branch_id BIGINT REFERENCES branches(id),
  warehouse_id BIGINT REFERENCES warehouses(id),
  party_id BIGINT REFERENCES parties(id),
  currency_code TEXT REFERENCES currencies(code),
  fx_rate NUMERIC(18,6) DEFAULT 1,
  total_amount NUMERIC(18,2) DEFAULT 0,
  status TEXT DEFAULT 'draft',
  notes TEXT
);

CREATE TABLE voucher_lines (
  id BIGSERIAL PRIMARY KEY,
  voucher_id BIGINT NOT NULL REFERENCES vouchers(id) ON DELETE CASCADE,
  line_no INT NOT NULL,
  item_id BIGINT REFERENCES items(id),
  lot_id BIGINT REFERENCES lots_batches(id),
  qty NUMERIC(18,3) NOT NULL DEFAULT 0,
  uom TEXT NOT NULL,
  unit_price NUMERIC(18,4) DEFAULT 0,
  discount NUMERIC(18,4) DEFAULT 0,
  tax_amount NUMERIC(18,4) DEFAULT 0,
  line_total NUMERIC(18,2) DEFAULT 0
);

CREATE TABLE stock_ledger (
  id BIGSERIAL PRIMARY KEY,
  date TIMESTAMPTZ NOT NULL DEFAULT now(),
  branch_id BIGINT REFERENCES branches(id),
  warehouse_id BIGINT REFERENCES warehouses(id),
  item_id BIGINT REFERENCES items(id),
  lot_id BIGINT REFERENCES lots_batches(id),
  voucher_id BIGINT REFERENCES vouchers(id),
  qty_in NUMERIC(18,3) DEFAULT 0,
  qty_out NUMERIC(18,3) DEFAULT 0,
  balance_qty NUMERIC(18,3) DEFAULT 0
);

CREATE TABLE chart_accounts (
  id BIGSERIAL PRIMARY KEY,
  code TEXT UNIQUE NOT NULL,
  name TEXT NOT NULL,
  level SMALLINT NOT NULL,
  parent_id BIGINT REFERENCES chart_accounts(id),
  type TEXT NOT NULL -- asset|liability|equity|income|expense
);

CREATE TABLE gl_vouchers (
  id BIGSERIAL PRIMARY KEY,
  voucher_no TEXT UNIQUE NOT NULL,
  date DATE NOT NULL,
  branch_id BIGINT REFERENCES branches(id),
  narration TEXT
);

CREATE TABLE gl_entries (
  id BIGSERIAL PRIMARY KEY,
  gl_voucher_id BIGINT NOT NULL REFERENCES gl_vouchers(id) ON DELETE CASCADE,
  account_id BIGINT NOT NULL REFERENCES chart_accounts(id),
  debit NUMERIC(18,2) DEFAULT 0,
  credit NUMERIC(18,2) DEFAULT 0,
  line_no INT NOT NULL
);

-- Recommended indexes (add more during performance tuning)
CREATE INDEX idx_voucher_date ON vouchers(date);
CREATE INDEX idx_voucher_type ON vouchers(voucher_type);
CREATE INDEX idx_voucher_party ON vouchers(party_id);
CREATE INDEX idx_vl_voucher ON voucher_lines(voucher_id);
CREATE INDEX idx_stock_item ON stock_ledger(item_id, date);
