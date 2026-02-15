import numpy as np
import pandas as pd
from sklearn.preprocessing import StandardScaler
from sklearn.ensemble import RandomForestRegressor
import xgboost as xgb
import joblib
from typing import List, Dict
import os

class MLService:
    def __init__(self, model_path: str = "../ml-models/models"):
        self.model_path = model_path
        self.scaler = StandardScaler()
        self.rf_model = None
        self.xgb_model = None
        self.load_models()
    
    def load_models(self):
        """Load pre-trained models"""
        try:
            rf_path = os.path.join(self.model_path, "random_forest.pkl")
            xgb_path = os.path.join(self.model_path, "xgboost.pkl")
            scaler_path = os.path.join(self.model_path, "scaler.pkl")
            
            if os.path.exists(rf_path):
                self.rf_model = joblib.load(rf_path)
            if os.path.exists(xgb_path):
                self.xgb_model = joblib.load(xgb_path)
            if os.path.exists(scaler_path):
                self.scaler = joblib.load(scaler_path)
        except Exception as e:
            print(f"Error loading models: {e}")
    
    def predict_contamination(self, features: Dict) -> Dict:
        """
        Predict contamination level based on water quality parameters
        
        Args:
            features: Dict with keys: ph, turbidity, dissolved_oxygen, 
                     temperature, conductivity, heavy_metals
        
        Returns:
            Dict with prediction and confidence
        """
        # Feature extraction
        feature_vector = np.array([[
            features.get('ph', 7.0),
            features.get('turbidity', 0),
            features.get('dissolved_oxygen', 0),
            features.get('temperature', 0),
            features.get('conductivity', 0),
            features.get('heavy_metals', 0)
        ]])
        
        # Scale features
        scaled_features = self.scaler.transform(feature_vector)
        
        # Make prediction
        if self.rf_model and self.xgb_model:
            rf_pred = self.rf_model.predict(scaled_features)[0]
            xgb_pred = self.xgb_model.predict(scaled_features)[0]
            prediction = (rf_pred + xgb_pred) / 2
            confidence = 0.95
        else:
            # Fallback to rule-based prediction
            prediction = self._rule_based_prediction(features)
            confidence = 0.75
        
        return {
            "predicted_contamination": float(prediction),
            "confidence_score": float(confidence),
            "severity": self._determine_severity(prediction)
        }
    
    def _rule_based_prediction(self, features: Dict) -> float:
        """Simple rule-based prediction when models not available"""
        score = 0
        
        # pH deviation from neutral
        ph = features.get('ph', 7.0)
        score += abs(ph - 7.0) * 10
        
        # Turbidity
        turbidity = features.get('turbidity', 0)
        score += turbidity * 2
        
        # Dissolved oxygen (lower is worse)
        do_level = features.get('dissolved_oxygen', 8.0)
        score += (10 - do_level) * 5
        
        # Heavy metals
        heavy_metals = features.get('heavy_metals', 0)
        score += heavy_metals * 100
        
        return min(score, 100)
    
    def _determine_severity(self, contamination_level: float) -> str:
        """Determine severity based on contamination level"""
        if contamination_level < 20:
            return "safe"
        elif contamination_level < 50:
            return "warning"
        else:
            return "critical"
    
    def train_model(self, X_train: np.ndarray, y_train: np.ndarray, 
                    model_type: str = "random_forest") -> Dict:
        """Train a new model"""
        if model_type == "random_forest":
            model = RandomForestRegressor(
                n_estimators=100,
                max_depth=10,
                random_state=42
            )
        elif model_type == "xgboost":
            model = xgb.XGBRegressor(
                n_estimators=100,
                max_depth=6,
                learning_rate=0.1,
                random_state=42
            )
        else:
            raise ValueError(f"Unknown model type: {model_type}")
        
        # Fit scaler
        X_scaled = self.scaler.fit_transform(X_train)
        
        # Train model
        model.fit(X_scaled, y_train)
        
        # Save model
        model_filename = f"{model_type}.pkl"
        joblib.dump(model, os.path.join(self.model_path, model_filename))
        joblib.dump(self.scaler, os.path.join(self.model_path, "scaler.pkl"))
        
        return {
            "model_type": model_type,
            "status": "trained",
            "samples": len(X_train)
        }
