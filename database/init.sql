-- River Contamination Monitoring Database Initialization Script
-- This script creates the initial database schema and seed data

-- Enable UUID extension
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- Create ENUM types
CREATE TYPE severity_level AS ENUM ('safe', 'warning', 'critical');

-- Users table
CREATE TABLE IF NOT EXISTS users (
    id SERIAL PRIMARY KEY,
    email VARCHAR(255) UNIQUE NOT NULL,
    hashed_password VARCHAR(255) NOT NULL,
    full_name VARCHAR(255),
    is_active BOOLEAN DEFAULT TRUE,
    is_admin BOOLEAN DEFAULT FALSE,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Zones table
CREATE TABLE IF NOT EXISTS zones (
    id SERIAL PRIMARY KEY,
    name VARCHAR(255) NOT NULL,
    latitude FLOAT NOT NULL,
    longitude FLOAT NOT NULL,
    description TEXT,
    is_active BOOLEAN DEFAULT TRUE,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Sensor readings table
CREATE TABLE IF NOT EXISTS sensor_readings (
    id SERIAL PRIMARY KEY,
    zone_id INTEGER REFERENCES zones(id) ON DELETE CASCADE,
    timestamp TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    ph_level FLOAT,
    turbidity FLOAT,
    dissolved_oxygen FLOAT,
    temperature FLOAT,
    conductivity FLOAT,
    heavy_metals FLOAT,
    contamination_level FLOAT,
    severity severity_level DEFAULT 'safe'
);

-- Predictions table
CREATE TABLE IF NOT EXISTS predictions (
    id SERIAL PRIMARY KEY,
    zone_id INTEGER REFERENCES zones(id) ON DELETE CASCADE,
    prediction_date TIMESTAMP NOT NULL,
    predicted_contamination FLOAT NOT NULL,
    confidence_score FLOAT NOT NULL,
    model_version VARCHAR(100) NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Treatments table
CREATE TABLE IF NOT EXISTS treatments (
    id SERIAL PRIMARY KEY,
    zone_id INTEGER REFERENCES zones(id) ON DELETE CASCADE,
    treatment_type VARCHAR(255) NOT NULL,
    effectiveness FLOAT,
    cost_estimate FLOAT,
    duration_hours INTEGER,
    status VARCHAR(50) DEFAULT 'recommended',
    applied_at TIMESTAMP,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Alerts table
CREATE TABLE IF NOT EXISTS alerts (
    id SERIAL PRIMARY KEY,
    zone_id INTEGER REFERENCES zones(id) ON DELETE CASCADE,
    alert_type VARCHAR(100) NOT NULL,
    severity severity_level NOT NULL,
    message TEXT NOT NULL,
    is_resolved BOOLEAN DEFAULT FALSE,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    resolved_at TIMESTAMP
);

-- Create indexes for performance
CREATE INDEX idx_sensor_readings_zone_id ON sensor_readings(zone_id);
CREATE INDEX idx_sensor_readings_timestamp ON sensor_readings(timestamp DESC);
CREATE INDEX idx_predictions_zone_id ON predictions(zone_id);
CREATE INDEX idx_predictions_date ON predictions(prediction_date);
CREATE INDEX idx_alerts_zone_id ON alerts(zone_id);
CREATE INDEX idx_alerts_created ON alerts(created_at DESC);

-- Insert seed data for zones
INSERT INTO zones (name, latitude, longitude, description, is_active) VALUES
('Industrial District Alpha', 40.7128, -74.0060, 'Heavy industrial area with multiple manufacturing plants', true),
('Residential Area Beta', 40.7580, -73.9855, 'Dense residential zone with urban runoff concerns', true),
('Agricultural Belt Gamma', 40.6782, -73.9442, 'Agricultural zone with potential pesticide runoff', true),
('Forest Reserve Delta', 40.7489, -73.9680, 'Protected forest area with minimal contamination', true);

-- Insert sample admin user (password: admin123 - CHANGE IN PRODUCTION)
-- Password hash generated with bcrypt
INSERT INTO users (email, hashed_password, full_name, is_admin) VALUES
('admin@rcnmt.com', '$2b$12$LQv3c1yqBWVHxkd0LHAkCOYz6TtxMQJqhN8/LewY5GyYqOjKpZ5bO', 'System Administrator', true);

-- Grant permissions
GRANT ALL PRIVILEGES ON ALL TABLES IN SCHEMA public TO river_user;
GRANT ALL PRIVILEGES ON ALL SEQUENCES IN SCHEMA public TO river_user;
