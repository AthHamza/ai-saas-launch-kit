-- =====================================================================
-- LaunchKit PostgreSQL Database Schema Blueprint
-- 
-- =========================================================================
-- 🛠️ DATABASE SCHEMA MIGRATION GUIDE
-- =========================================================================
-- How to apply this schema to your production PostgreSQL / Supabase DB:
--
-- Option A: Supabase Dashboard (Recommended)
-- 1. Open your Supabase Project Dashboard.
-- 2. Navigate to the "SQL Editor" section on the left sidebar.
-- 3. Click "New Query" and paste the contents of this schema.sql file.
-- 4. Click "Run" to create your tables, relationships, check constraints, and indexes.
--
-- Option B: Command Line (CLI Integration)
-- 1. If hosting on a standard PostgreSQL database, pipe the schema directly using psql:
--    `psql -h <your-host-address> -U <your-username> -d <your-db-name> -f db/schema.sql`
--
-- Compatibility: PostgreSQL 12+ (Requires uuid-ossp extension)
-- =====================================================================

-- Enable the UUID generation extension to support globally unique IDs (v4)
-- which prevent enumeration attacks and simplify client-side ID generation.
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- =====================================================================
-- 1. Users Table
-- Represents individual accounts with authentication credentials and profiles.
-- =====================================================================
CREATE TABLE IF NOT EXISTS users (
    -- Unique identifier using v4 UUIDs
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    
    -- Display name of the user
    name VARCHAR(255) NOT NULL,
    
    -- Unique email address, used for login identification
    email VARCHAR(255) UNIQUE NOT NULL,
    
    -- Secure hashed password representation (e.g., bcrypt/argon2 hash)
    password_hash VARCHAR(255) NOT NULL,
    
    -- Optional profile image URI
    image_url TEXT,
    
    -- Record creation timestamp with timezone support
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
    
    -- Record update timestamp, should be modified on edits
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

-- =====================================================================
-- 2. Workspaces Table
-- Represents the SaaS tenant/billing unit. Users belong to workspaces.
-- =====================================================================
CREATE TABLE IF NOT EXISTS workspaces (
    -- Unique workspace identifier
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    
    -- Reference to the user who owns this workspace
    owner_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    
    -- Display name for the workspace (e.g., "Acme Inc.")
    name VARCHAR(255) NOT NULL DEFAULT 'My Workspace',
    
    -- Subscription pricing tier (Starter, Pro, or Enterprise)
    plan_type VARCHAR(50) NOT NULL DEFAULT 'Starter' CHECK (plan_type IN ('Starter', 'Pro', 'Enterprise')),
    
    -- Maximum number of users/seats allowed in the workspace
    seat_capacity INTEGER NOT NULL DEFAULT 1,
    
    -- Workspace creation timestamp
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
    
    -- Workspace modification timestamp
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

-- =====================================================================
-- 3. API Secret Credentials Table
-- Manages access tokens created by workspaces for external API access.
-- =====================================================================
CREATE TABLE IF NOT EXISTS api_keys (
    -- Unique key identifier
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    
    -- Workspace context that owns this API key
    workspace_id UUID NOT NULL REFERENCES workspaces(id) ON DELETE CASCADE,
    
    -- Human-readable label to identify this key (e.g., "Production Key")
    key_name VARCHAR(100) NOT NULL,
    
    -- Hashed version of the API key for secure verification comparison
    secret_hash VARCHAR(255) UNIQUE NOT NULL,
    
    -- Creation timestamp
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
    
    -- Flag to temporarily enable or disable the key's access
    is_active BOOLEAN NOT NULL DEFAULT TRUE
);

-- =====================================================================
-- 4. Usage Metric Logs Table
-- Appending telemetry log entries to track billing, API metrics, and limits.
-- =====================================================================
CREATE TABLE IF NOT EXISTS usage_logs (
    -- Unique log entry ID
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    
    -- The API key used to make the request
    key_id UUID NOT NULL REFERENCES api_keys(id) ON DELETE CASCADE,
    
    -- Quantity of units/tokens consumed during the transaction
    tokens_consumed INTEGER NOT NULL DEFAULT 0,
    
    -- Network/server execution latency measured in milliseconds
    latency_ms INTEGER NOT NULL DEFAULT 0,
    
    -- Relative route endpoint called (e.g., "/api/v1/generate")
    endpoint VARCHAR(255) NOT NULL,
    
    -- Telemetry record timestamp
    timestamp TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

-- =====================================================================
-- High-Performance Indices
-- Optimized index targets for rapid lookups and analytics dashboard aggregation.
-- =====================================================================

-- Accelerates retrieving workspaces owned by a specific user
CREATE INDEX IF NOT EXISTS idx_workspaces_owner ON workspaces(owner_id);

-- Accelerates retrieving API keys associated with a workspace
CREATE INDEX IF NOT EXISTS idx_api_keys_workspace ON api_keys(workspace_id);

-- Accelerates loading usage telemetry for a specific API Key
CREATE INDEX IF NOT EXISTS idx_usage_logs_key ON usage_logs(key_id);

-- Speeds up time-series filters (e.g., "logs from the last 30 days")
CREATE INDEX IF NOT EXISTS idx_usage_logs_timestamp ON usage_logs(timestamp);

-- =====================================================================
-- Seed Mock Data (For Development Environments)
-- To enable: uncomment the insert queries below to populate local DB instances.
-- =====================================================================
-- INSERT INTO users (id, name, email, password_hash) VALUES 
-- ('a9a8a8a8-b8b8-c8c8-d8d8-e8e8e8e8e8e8', 'Demo User', 'user@yourdomain.com', '$2b$10$abcdefghijklmnopqrstuv');

-- INSERT INTO workspaces (owner_id, name, plan_type, seat_capacity) VALUES 
-- ('a9a8a8a8-b8b8-c8c8-d8d8-e8e8e8e8e8e8', 'My Workspace', 'Pro', 10);
