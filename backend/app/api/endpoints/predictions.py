from fastapi import APIRouter, Depends, HTTPException, Query
from sqlalchemy.orm import Session
from typing import List
from datetime import datetime, timedelta
from app.schemas import schemas
from app.models import models
from app.core.database import get_db
from app.services.ml_service import MLService
import random

router = APIRouter()
ml_service = MLService()

@router.get("/forecast", response_model=schemas.PredictionResponse)
async def get_predictions(
    zone_id: int = Query(...),
    days: int = Query(7, ge=1, le=30),
    db: Session = Depends(get_db)
):
    """Get contamination predictions for the next N days"""
    
    # Generate mock predictions for demonstration
    predictions = []
    next_7_days = []
    base_contamination = random.uniform(15, 25)
    
    for i in range(days):
        prediction_date = datetime.utcnow() + timedelta(days=i+1)
        predicted_value = base_contamination + random.uniform(-3, 5) + (i * 0.5)
        confidence = 0.95 - (i * 0.02)  # Confidence decreases over time
        
        next_7_days.append({
            "day": prediction_date.strftime("%a"),
            "date": prediction_date.isoformat(),
            "predicted": round(predicted_value, 2),
            "confidence": round(confidence * 100, 1)
        })
        
        prediction = models.Prediction(
            zone_id=zone_id,
            prediction_date=prediction_date,
            predicted_contamination=predicted_value,
            confidence_score=confidence,
            model_version="LSTM-XGBoost-v1.0"
        )
        predictions.append(prediction)
    
    return {
        "predictions": predictions,
        "next_7_days": next_7_days
    }

@router.post("/train")
async def train_model(
    model_type: str = Query("lstm", regex="^(lstm|random_forest|xgboost|hybrid)$"),
    epochs: int = Query(100, ge=10, le=1000),
    batch_size: int = Query(32, ge=8, le=128)
):
    """Train ML model with uploaded sensor data"""
    
    # Mock training process
    return {
        "status": "training_started",
        "model_type": model_type,
        "parameters": {
            "epochs": epochs,
            "batch_size": batch_size
        },
        "estimated_duration": f"{epochs * 2} seconds",
        "training_id": f"train_{random.randint(1000, 9999)}"
    }

@router.get("/model/info")
async def get_model_info():
    """Get current ML model information"""
    return {
        "model_version": "LSTM-XGBoost-v1.0",
        "accuracy": 99.2,
        "last_trained": "2024-02-15T10:30:00Z",
        "training_samples": 50000,
        "features": ["ph", "turbidity", "dissolved_oxygen", "temperature", "conductivity", "heavy_metals"],
        "architecture": {
            "type": "Hybrid",
            "lstm_layers": 3,
            "lstm_units": 128,
            "xgboost_trees": 100,
            "dropout": 0.2
        }
    }

@router.get("/risk-analysis")
async def get_risk_analysis(
    zone_id: int = Query(None),
    db: Session = Depends(get_db)
):
    """Get risk analysis for all zones"""
    
    # Mock risk analysis
    zones = [
        {
            "zone_id": 1,
            "zone_name": "Industrial District Alpha",
            "risk_level": "high",
            "probability": 85,
            "factors": ["heavy_metals", "industrial_runoff", "low_ph"],
            "recommendation": "Immediate monitoring increase"
        },
        {
            "zone_id": 2,
            "zone_name": "Residential Area Beta",
            "risk_level": "medium",
            "probability": 45,
            "factors": ["organic_matter", "nitrogen"],
            "recommendation": "Regular monitoring"
        },
        {
            "zone_id": 3,
            "zone_name": "Agricultural Belt Gamma",
            "risk_level": "low",
            "probability": 15,
            "factors": ["minimal_sediment"],
            "recommendation": "Standard monitoring"
        }
    ]
    
    if zone_id:
        zones = [z for z in zones if z["zone_id"] == zone_id]
    
    return {
        "zones": zones,
        "overall_risk": "medium",
        "last_updated": datetime.utcnow().isoformat()
    }
