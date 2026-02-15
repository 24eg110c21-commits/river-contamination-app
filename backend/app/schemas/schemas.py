from pydantic import BaseModel, EmailStr, Field
from datetime import datetime
from typing import Optional, List
from enum import Enum

class SeverityLevel(str, Enum):
    SAFE = "safe"
    WARNING = "warning"
    CRITICAL = "critical"

# Sensor Schemas
class SensorReadingBase(BaseModel):
    zone_id: int
    ph_level: float = Field(..., ge=0, le=14)
    turbidity: float = Field(..., ge=0)
    dissolved_oxygen: float = Field(..., ge=0)
    temperature: float
    conductivity: float = Field(..., ge=0)
    heavy_metals: float = Field(..., ge=0)

class SensorReadingCreate(SensorReadingBase):
    pass

class SensorReading(SensorReadingBase):
    id: int
    timestamp: datetime
    contamination_level: float
    severity: SeverityLevel
    
    class Config:
        from_attributes = True

# Zone Schemas
class ZoneBase(BaseModel):
    name: str
    latitude: float = Field(..., ge=-90, le=90)
    longitude: float = Field(..., ge=-180, le=180)
    description: Optional[str] = None

class ZoneCreate(ZoneBase):
    pass

class Zone(ZoneBase):
    id: int
    is_active: bool
    
    class Config:
        from_attributes = True

# Prediction Schemas
class PredictionBase(BaseModel):
    zone_id: int
    prediction_date: datetime
    predicted_contamination: float
    confidence_score: float = Field(..., ge=0, le=1)
    model_version: str

class PredictionCreate(PredictionBase):
    pass

class Prediction(PredictionBase):
    id: int
    created_at: datetime
    
    class Config:
        from_attributes = True

# Treatment Schemas
class TreatmentBase(BaseModel):
    zone_id: int
    treatment_type: str
    effectiveness: Optional[float] = Field(None, ge=0, le=100)
    cost_estimate: Optional[float] = None
    duration_hours: Optional[int] = None

class TreatmentCreate(TreatmentBase):
    pass

class Treatment(TreatmentBase):
    id: int
    status: str
    created_at: datetime
    applied_at: Optional[datetime] = None
    
    class Config:
        from_attributes = True

# User Schemas
class UserBase(BaseModel):
    email: EmailStr
    full_name: Optional[str] = None

class UserCreate(UserBase):
    password: str

class User(UserBase):
    id: int
    is_active: bool
    is_admin: bool
    created_at: datetime
    
    class Config:
        from_attributes = True

# Auth Schemas
class Token(BaseModel):
    access_token: str
    token_type: str

class TokenData(BaseModel):
    email: Optional[str] = None

# Response Schemas
class SensorDataResponse(BaseModel):
    readings: List[SensorReading]
    total: int
    
class PredictionResponse(BaseModel):
    predictions: List[Prediction]
    next_7_days: List[dict]
    
class TreatmentResponse(BaseModel):
    recommended_treatments: List[Treatment]
    cost_analysis: dict
