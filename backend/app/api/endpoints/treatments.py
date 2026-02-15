from fastapi import APIRouter, Depends, Query
from sqlalchemy.orm import Session
from typing import List
from app.schemas import schemas
from app.models import models
from app.core.database import get_db

router = APIRouter()

@router.get("/recommendations", response_model=schemas.TreatmentResponse)
async def get_treatment_recommendations(
    zone_id: int = Query(...),
    contamination_level: float = Query(..., ge=0),
    db: Session = Depends(get_db)
):
    """Get AI-recommended treatments based on contamination analysis"""
    
    treatments = []
    
    # Determine appropriate treatments based on contamination level
    if contamination_level > 70:
        treatments.extend([
            {
                "id": 1,
                "zone_id": zone_id,
                "treatment_type": "Activated Carbon Filtration",
                "effectiveness": 95.0,
                "cost_estimate": 15000.0,
                "duration_hours": 36,
                "status": "recommended",
                "created_at": "2024-02-15T10:00:00Z"
            },
            {
                "id": 2,
                "zone_id": zone_id,
                "treatment_type": "Chemical Neutralization",
                "effectiveness": 90.0,
                "cost_estimate": 12000.0,
                "duration_hours": 18,
                "status": "recommended",
                "created_at": "2024-02-15T10:00:00Z"
            }
        ])
    elif contamination_level > 30:
        treatments.append({
            "id": 3,
            "zone_id": zone_id,
            "treatment_type": "Bioremediation",
            "effectiveness": 85.0,
            "cost_estimate": 8000.0,
            "duration_hours": 96,
            "status": "recommended",
            "created_at": "2024-02-15T10:00:00Z"
        })
    else:
        treatments.append({
            "id": 4,
            "zone_id": zone_id,
            "treatment_type": "UV Disinfection",
            "effectiveness": 99.0,
            "cost_estimate": 10000.0,
            "duration_hours": 2,
            "status": "recommended",
            "created_at": "2024-02-15T10:00:00Z"
        })
    
    cost_analysis = {
        "total_setup_cost": sum(t["cost_estimate"] for t in treatments),
        "monthly_operational_cost": sum(t["cost_estimate"] * 0.15 for t in treatments),
        "estimated_duration_days": max(t["duration_hours"] for t in treatments) / 24,
        "roi_months": 12
    }
    
    return {
        "recommended_treatments": treatments,
        "cost_analysis": cost_analysis
    }

@router.post("/apply")
async def apply_treatment(
    treatment: schemas.TreatmentCreate,
    db: Session = Depends(get_db)
):
    """Mark a treatment as applied"""
    db_treatment = models.Treatment(**treatment.dict())
    db_treatment.status = "applied"
    db.add(db_treatment)
    db.commit()
    db.refresh(db_treatment)
    
    return {
        "message": "Treatment application recorded",
        "treatment": db_treatment
    }

@router.get("/history")
async def get_treatment_history(
    zone_id: int = Query(None),
    limit: int = Query(50, le=200),
    db: Session = Depends(get_db)
):
    """Get treatment history"""
    query = db.query(models.Treatment)
    
    if zone_id:
        query = query.filter(models.Treatment.zone_id == zone_id)
    
    treatments = query.order_by(models.Treatment.created_at.desc()).limit(limit).all()
    
    return {
        "treatments": treatments,
        "total": len(treatments)
    }

@router.get("/effectiveness/{treatment_id}")
async def get_treatment_effectiveness(
    treatment_id: int,
    db: Session = Depends(get_db)
):
    """Get effectiveness metrics for a specific treatment"""
    
    # Mock effectiveness data
    return {
        "treatment_id": treatment_id,
        "effectiveness_score": 92.5,
        "before_contamination": 75.3,
        "after_contamination": 8.2,
        "reduction_percentage": 89.1,
        "monitoring_duration_days": 14,
        "success": True
    }
