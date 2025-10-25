-- AdminFlow Database Initialization Script
-- This script creates the database and prepares it for use with the AdminFlow API

-- Drop database if exists (CAUTION: This will delete all data)
-- DROP DATABASE IF EXISTS adminflow_db;

-- Create the database
CREATE DATABASE adminflow_db
    WITH 
    OWNER = postgres
    ENCODING = 'UTF8'
    LC_COLLATE = 'en_US.utf8'
    LC_CTYPE = 'en_US.utf8'
    TABLESPACE = pg_default
    CONNECTION LIMIT = -1;

-- Connect to the database
\c adminflow_db;

-- Create extensions if needed
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- Note: TypeORM will automatically create all tables when the application starts
-- in development mode (synchronize: true in database.config.ts)

-- The following tables will be created automatically by TypeORM:
-- - users
-- - projects
-- - tasks

-- You can verify the tables were created with:
-- \dt

-- Sample queries to verify data after running the application:
-- SELECT * FROM users;
-- SELECT * FROM projects;
-- SELECT * FROM tasks;

-- Grant necessary permissions (if using a different user)
-- GRANT ALL PRIVILEGES ON DATABASE adminflow_db TO your_user;
-- GRANT ALL PRIVILEGES ON ALL TABLES IN SCHEMA public TO your_user;
-- GRANT ALL PRIVILEGES ON ALL SEQUENCES IN SCHEMA public TO your_user;

COMMENT ON DATABASE adminflow_db IS 'AdminFlow Dashboard - Panel de administración para gestión de proyectos, tareas, usuarios y métricas';
