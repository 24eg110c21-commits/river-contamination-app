"""
ML Model Training Script for River Contamination Prediction

This script trains LSTM, Random Forest, and XGBoost models
for predicting water contamination levels.
"""

import numpy as np
import pandas as pd
from sklearn.model_selection import train_test_split
from sklearn.preprocessing import StandardScaler
from sklearn.ensemble import RandomForestRegressor
from sklearn.metrics import mean_squared_error, r2_score
import xgboost as xgb
import tensorflow as tf
from tensorflow import keras
from tensorflow.keras.models import Sequential
from tensorflow.keras.layers import LSTM, Dense, Dropout
import joblib
import matplotlib.pyplot as plt
import seaborn as sns

def generate_synthetic_data(n_samples=10000):
    """Generate synthetic sensor data for training"""
    np.random.seed(42)
    
    # Generate features
    ph = np.random.normal(7.0, 1.0, n_samples)
    turbidity = np.random.exponential(10, n_samples)
    dissolved_oxygen = np.random.normal(8.0, 1.5, n_samples)
    temperature = np.random.normal(20, 5, n_samples)
    conductivity = np.random.normal(400, 100, n_samples)
    heavy_metals = np.random.exponential(0.05, n_samples)
    
    # Calculate contamination level (target variable)
    contamination = (
        np.abs(ph - 7.0) * 10 +
        turbidity * 2 +
        np.maximum(0, 10 - dissolved_oxygen) * 5 +
        heavy_metals * 100 +
        np.random.normal(0, 5, n_samples)  # Add noise
    )
    
    # Clip to 0-100 range
    contamination = np.clip(contamination, 0, 100)
    
    # Create DataFrame
    data = pd.DataFrame({
        'ph': ph,
        'turbidity': turbidity,
        'dissolved_oxygen': dissolved_oxygen,
        'temperature': temperature,
        'conductivity': conductivity,
        'heavy_metals': heavy_metals,
        'contamination': contamination
    })
    
    return data

def train_random_forest(X_train, X_test, y_train, y_test):
    """Train Random Forest model"""
    print("\n=== Training Random Forest ===")
    
    model = RandomForestRegressor(
        n_estimators=100,
        max_depth=10,
        min_samples_split=5,
        random_state=42,
        n_jobs=-1
    )
    
    model.fit(X_train, y_train)
    
    # Predictions
    y_pred = model.predict(X_test)
    
    # Metrics
    mse = mean_squared_error(y_test, y_pred)
    r2 = r2_score(y_test, y_pred)
    
    print(f"MSE: {mse:.4f}")
    print(f"R² Score: {r2:.4f}")
    
    # Save model
    joblib.dump(model, '../models/random_forest.pkl')
    print("Model saved to ../models/random_forest.pkl")
    
    return model, y_pred

def train_xgboost(X_train, X_test, y_train, y_test):
    """Train XGBoost model"""
    print("\n=== Training XGBoost ===")
    
    model = xgb.XGBRegressor(
        n_estimators=100,
        max_depth=6,
        learning_rate=0.1,
        subsample=0.8,
        colsample_bytree=0.8,
        random_state=42
    )
    
    model.fit(X_train, y_train)
    
    # Predictions
    y_pred = model.predict(X_test)
    
    # Metrics
    mse = mean_squared_error(y_test, y_pred)
    r2 = r2_score(y_test, y_pred)
    
    print(f"MSE: {mse:.4f}")
    print(f"R² Score: {r2:.4f}")
    
    # Save model
    joblib.dump(model, '../models/xgboost.pkl')
    print("Model saved to ../models/xgboost.pkl")
    
    return model, y_pred

def train_lstm(X_train, X_test, y_train, y_test, epochs=50):
    """Train LSTM model"""
    print("\n=== Training LSTM ===")
    
    # Reshape for LSTM [samples, timesteps, features]
    X_train_lstm = X_train.reshape((X_train.shape[0], 1, X_train.shape[1]))
    X_test_lstm = X_test.reshape((X_test.shape[0], 1, X_test.shape[1]))
    
    model = Sequential([
        LSTM(128, activation='relu', input_shape=(1, X_train.shape[1]), 
             return_sequences=True),
        Dropout(0.2),
        LSTM(64, activation='relu'),
        Dropout(0.2),
        Dense(32, activation='relu'),
        Dense(1)
    ])
    
    model.compile(optimizer='adam', loss='mse', metrics=['mae'])
    
    history = model.fit(
        X_train_lstm, y_train,
        epochs=epochs,
        batch_size=32,
        validation_split=0.2,
        verbose=1
    )
    
    # Predictions
    y_pred = model.predict(X_test_lstm).flatten()
    
    # Metrics
    mse = mean_squared_error(y_test, y_pred)
    r2 = r2_score(y_test, y_pred)
    
    print(f"MSE: {mse:.4f}")
    print(f"R² Score: {r2:.4f}")
    
    # Save model
    model.save('../models/lstm_model.h5')
    print("Model saved to ../models/lstm_model.h5")
    
    return model, y_pred, history

def plot_results(y_test, predictions_dict):
    """Plot prediction results"""
    plt.figure(figsize=(15, 5))
    
    for idx, (name, y_pred) in enumerate(predictions_dict.items(), 1):
        plt.subplot(1, 3, idx)
        plt.scatter(y_test, y_pred, alpha=0.5)
        plt.plot([y_test.min(), y_test.max()], [y_test.min(), y_test.max()], 
                 'r--', lw=2)
        plt.xlabel('Actual Contamination')
        plt.ylabel('Predicted Contamination')
        plt.title(f'{name} Predictions')
        
        r2 = r2_score(y_test, y_pred)
        plt.text(0.05, 0.95, f'R² = {r2:.4f}', 
                transform=plt.gca().transAxes, 
                verticalalignment='top')
    
    plt.tight_layout()
    plt.savefig('../models/model_comparison.png', dpi=300)
    print("\nComparison plot saved to ../models/model_comparison.png")

def main():
    print("River Contamination ML Model Training")
    print("=" * 50)
    
    # Generate data
    print("\nGenerating synthetic training data...")
    data = generate_synthetic_data(10000)
    print(f"Generated {len(data)} samples")
    print(f"\nData statistics:\n{data.describe()}")
    
    # Prepare features and target
    features = ['ph', 'turbidity', 'dissolved_oxygen', 
                'temperature', 'conductivity', 'heavy_metals']
    X = data[features].values
    y = data['contamination'].values
    
    # Split data
    X_train, X_test, y_train, y_test = train_test_split(
        X, y, test_size=0.2, random_state=42
    )
    
    # Scale features
    scaler = StandardScaler()
    X_train_scaled = scaler.fit_transform(X_train)
    X_test_scaled = scaler.transform(X_test)
    
    # Save scaler
    joblib.dump(scaler, '../models/scaler.pkl')
    print("\nScaler saved to ../models/scaler.pkl")
    
    # Train models
    rf_model, rf_pred = train_random_forest(X_train_scaled, X_test_scaled, 
                                            y_train, y_test)
    xgb_model, xgb_pred = train_xgboost(X_train_scaled, X_test_scaled, 
                                         y_train, y_test)
    lstm_model, lstm_pred, history = train_lstm(X_train_scaled, X_test_scaled, 
                                                 y_train, y_test, epochs=30)
    
    # Plot results
    predictions_dict = {
        'Random Forest': rf_pred,
        'XGBoost': xgb_pred,
        'LSTM': lstm_pred
    }
    plot_results(y_test, predictions_dict)
    
    print("\n" + "=" * 50)
    print("Training complete! All models saved.")
    print("=" * 50)

if __name__ == "__main__":
    main()
