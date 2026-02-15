from sqlalchemy import Column, Integer, Float, String, DateTime, Boolean, ForeignKey, Enum
from sqlalchemy.ext.declarative import declarative_base
from sqlalchemy.orm import relationship
from datetime import datetime
import enum

Base = declarative_base()

class SeverityLevel(enum.Enum):
    SAFE = "safe"
    WARNING = "warning"
    CRITICAL = "critical"

class User(Base):
    __tablename__ = "users"
    
    id = Column(Integer, primary_key=True, index=True)
    email = Column(String, unique=True, index=True, nullable=False)
    hashed_password = Column(String, nullable=False)
    full_name = Column(String)
    is_active = Column(Boolean, default=True)
    is_admin = Column(Boolean, default=False)
    created_at = Column(DateTime, default=datetime.utcnow)

class SensorReading(Base):
    __tablename__ = "sensor_readings"
    
    id = Column(Integer, primary_key=True, index=True)
    zone_id = Column(Integer, ForeignKey("zones.id"))
    timestamp = Column(DateTime, default=datetime.utcnow, index=True)
    
    # Water Quality Parameters
    ph_level = Column(Float)
    turbidity = Column(Float)
    dissolved_oxygen = Column(Float)
    temperature = Column(Float)
    conductivity = Column(Float)
    heavy_metals = Column(Float)
    
    # Status
    contamination_level = Column(Float)
    severity = Column(Enum(SeverityLevel), default=SeverityLevel.SAFE)
    
    # Relationships
    zone = relationship("Zone", back_populates="readings")

class Zone(Base):
    __tablename__ = "zones"
    
    id = Column(Integer, primary_key=True, index=True)
    name = Column(String, nullable=False)
    latitude = Column(Float, nullable=False)
    longitude = Column(Float, nullable=False)
    description = Column(String)
    is_active = Column(Boolean, default=True)
    
    # Relationships
    readings = relationship("SensorReading", back_populates="zone")
    predictions = relationship("Prediction", back_populates="zone")

class Prediction(Base):
    __tablename__ = "predictions"
    
    id = Column(Integer, primary_key=True, index=True)
    zone_id = Column(Integer, ForeignKey("zones.id"))
    prediction_date = Column(DateTime, nullable=False)
    predicted_contamination = Column(Float, nullable=False)
    confidence_score = Column(Float, nullable=False)
    model_version = Column(String, nullable=False)
    created_at = Column(DateTime, default=datetime.utcnow)
    
    # Relationships
    zone = relationship("Zone", back_populates="predictions")

class Treatment(Base):
    __tablename__ = "treatments"
    
    id = Column(Integer, primary_key=True, index=True)
    zone_id = Column(Integer, ForeignKey("zones.id"))
    treatment_type = Column(String, nullable=False)
    effectiveness = Column(Float)
    cost_estimate = Column(Float)
    duration_hours = Column(Integer)
    status = Column(String, default="recommended")
    applied_at = Column(DateTime)
    created_at = Column(DateTime, default=datetime.utcnow)
    
    # Relationships
    zone = relationship("Zone")

class Alert(Base):
    __tablename__ = "alerts"
    
    id = Column(Integer, primary_key=True, index=True)
    zone_id = Column(Integer, ForeignKey("zones.id"))
    alert_type = Column(String, nullable=False)
    severity = Column(Enum(SeverityLevel), nullable=False)
    message = Column(String, nullable=False)
    is_resolved = Column(Boolean, default=False)
    created_at = Column(DateTime, default=datetime.utcnow)
    resolved_at = Column(DateTime)
    
    # Relationships
    zone = relationship("Zone")
