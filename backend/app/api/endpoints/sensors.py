from fastapi import APIRouter, Depends, HTTPException, Query
from sqlalchemy.orm import Session
from typing import List
from datetime import datetime, timedelta
from app.schemas import schemas
from app.models import models
from app.core.database import get_db
import random

router = APIRouter()

@router.get("/readings", response_model=schemas.SensorDataResponse)
async def get_sensor_readings(
    zone_id: int = Query(None),
    start_date: datetime = Query(None),
    end_date: datetime = Query(None),
    limit: int = Query(100, le=1000),
    db: Session = Depends(get_db)
):
    """Get sensor readings with optional filters"""
    query = db.query(models.SensorReading)
    
    if zone_id:
        query = query.filter(models.SensorReading.zone_id == zone_id)
    if start_date:
        query = query.filter(models.SensorReading.timestamp >= start_date)
    if end_date:
        query = query.filter(models.SensorReading.timestamp <= end_date)
    
    readings = query.order_by(models.SensorReading.timestamp.desc()).limit(limit).all()
    
    return {
        "readings": readings,
        "total": len(readings)
    }

@router.post("/readings", response_model=schemas.SensorReading)
async def create_sensor_reading(
    reading: schemas.SensorReadingCreate,
    db: Session = Depends(get_db)
):
    """Create a new sensor reading"""
    # Calculate contamination level (simplified)
    contamination_level = (
        abs(reading.ph_level - 7.0) * 10 +
        reading.turbidity * 2 +
        (10 - reading.dissolved_oxygen) * 5 +
        reading.heavy_metals * 100
    )
    
    # Determine severity
    if contamination_level < 20:
        severity = models.SeverityLevel.SAFE
    elif contamination_level < 50:
        severity = models.SeverityLevel.WARNING
    else:
        severity = models.SeverityLevel.CRITICAL
    
    db_reading = models.SensorReading(
        **reading.dict(),
        contamination_level=contamination_level,
        severity=severity
    )
    
    db.add(db_reading)
    db.commit()
    db.refresh(db_reading)
    
    return db_reading

@router.get("/readings/latest", response_model=List[schemas.SensorReading])
async def get_latest_readings(
    db: Session = Depends(get_db)
):
    """Get latest readings for all active zones"""
    # Mock data for demonstration
    mock_readings = [
        {
            "id": 1,
            "zone_id": 1,
            "timestamp": datetime.utcnow(),
            "ph_level": 7.2 + random.uniform(-0.5, 0.5),
            "turbidity": 12.5 + random.uniform(-2, 2),
            "dissolved_oxygen": 8.3 + random.uniform(-0.5, 0.5),
            "temperature": 22.4 + random.uniform(-1, 1),
            "conductivity": 450 + random.uniform(-20, 20),
            "heavy_metals": 0.05 + random.uniform(-0.01, 0.01),
            "contamination_level": random.uniform(10, 30),
            "severity": "safe"
        }
    ]
    
    return mock_readings

@router.get("/zones", response_model=List[schemas.Zone])
async def get_zones(
    is_active: bool = Query(True),
    db: Session = Depends(get_db)
):
    """Get all monitoring zones"""
    return db.query(models.Zone).filter(models.Zone.is_active == is_active).all()

@router.post("/zones", response_model=schemas.Zone)
async def create_zone(
    zone: schemas.ZoneCreate,
    db: Session = Depends(get_db)
):
    """Create a new monitoring zone"""
    db_zone = models.Zone(**zone.dict())
    db.add(db_zone)
    db.commit()
    db.refresh(db_zone)
    return db_zone
