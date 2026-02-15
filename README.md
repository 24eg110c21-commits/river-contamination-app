# River Contamination Monitoring & Treatment Platform

<div align="center">

![Platform Banner](https://via.placeholder.com/1200x300/0a0e1a/00e6e6?text=RCNMT+Platform)

**AI-Powered River Water Quality Monitoring & Prediction System**

[![FastAPI](https://img.shields.io/badge/FastAPI-009688?style=for-the-badge&logo=fastapi&logoColor=white)](https://fastapi.tiangolo.com/)
[![React](https://img.shields.io/badge/React-61DAFB?style=for-the-badge&logo=react&logoColor=black)](https://reactjs.org/)
[![TensorFlow](https://img.shields.io/badge/TensorFlow-FF6F00?style=for-the-badge&logo=tensorflow&logoColor=white)](https://tensorflow.org/)
[![PostgreSQL](https://img.shields.io/badge/PostgreSQL-4169E1?style=for-the-badge&logo=postgresql&logoColor=white)](https://postgresql.org/)

</div>

## 🌊 Overview

A cutting-edge, full-stack environmental monitoring platform that combines IoT sensor data, machine learning, and real-time analytics to predict and prevent river water contamination.

### ✨ Key Features

- 🎯 **Real-time Monitoring** - Live sensor data from pH, turbidity, dissolved oxygen, and more
- 🤖 **AI Predictions** - LSTM + XGBoost hybrid model forecasts contamination 7 days ahead
- 🗺️ **Interactive Maps** - Visualize pollution zones with severity-based color coding
- 💊 **Treatment Recommendations** - AI-powered suggestions for optimal remediation
- 📊 **Advanced Analytics** - Comprehensive dashboards with beautiful data visualizations
- 🔔 **Alert System** - Automated notifications for critical contamination levels
- 📱 **Responsive Design** - Works seamlessly on desktop, tablet, and mobile

## 🏗️ Architecture

```
┌─────────────────────────────────────────────────────────┐
│                     Frontend (React)                     │
│  ┌─────────────┐  ┌─────────────┐  ┌─────────────┐     │
│  │  Dashboard  │  │  AI Predict │  │     Map     │     │
│  └─────────────┘  └─────────────┘  └─────────────┘     │
└──────────────────────┬──────────────────────────────────┘
                       │ REST API
┌──────────────────────▼──────────────────────────────────┐
│                  Backend (FastAPI)                       │
│  ┌──────────┐  ┌──────────┐  ┌──────────┐              │
│  │   Auth   │  │ Sensors  │  │   ML     │              │
│  └──────────┘  └──────────┘  └──────────┘              │
└──────────────────────┬──────────────────────────────────┘
                       │
        ┌──────────────┼──────────────┐
        │              │              │
┌───────▼───────┐ ┌───▼──────┐ ┌────▼──────┐
│  PostgreSQL   │ │ ML Models│ │   Redis   │
│   Database    │ │  LSTM+XGB│ │   Cache   │
└───────────────┘ └──────────┘ └───────────┘
```

## 🚀 Tech Stack

### Frontend
- **React 18** - Modern UI framework
- **Vite** - Lightning-fast build tool
- **Tailwind CSS** - Utility-first styling
- **Framer Motion** - Smooth animations
- **Recharts** - Data visualization
- **React Leaflet** - Interactive maps

### Backend
- **FastAPI** - High-performance Python API
- **SQLAlchemy** - ORM for database
- **PostgreSQL** - Production database
- **JWT** - Secure authentication
- **Pydantic** - Data validation

### ML/AI
- **TensorFlow** - LSTM neural networks
- **XGBoost** - Gradient boosting
- **Scikit-learn** - ML utilities
- **Pandas** - Data processing
- **NumPy** - Numerical computing

## 📦 Installation

### Prerequisites

- Node.js 18+ and npm
- Python 3.10+
- PostgreSQL 14+
- Git

### 1. Clone Repository

```bash
git clone https://github.com/your-org/river-monitoring-platform.git
cd river-monitoring-platform
```

### 2. Frontend Setup

```bash
cd frontend
npm install
cp .env.example .env
npm run dev
```

Frontend will run on `http://localhost:3000`

### 3. Backend Setup

```bash
cd backend
python -m venv venv
source venv/bin/activate  # On Windows: venv\Scripts\activate
pip install -r requirements.txt

# Create .env file
cat > .env << EOF
DATABASE_URL=postgresql://user:password@localhost:5432/river_monitoring
SECRET_KEY=your-secret-key-change-this
EOF

# Initialize database
alembic upgrade head

# Start server
uvicorn main:app --reload --port 8000
```

Backend API will run on `http://localhost:8000`

### 4. ML Model Training

```bash
cd ml-models/training
python train_models.py
```

This generates:
- `random_forest.pkl`
- `xgboost.pkl`
- `lstm_model.h5`
- `scaler.pkl`

## 🎨 Design Philosophy

### Color Palette
- **River Dark**: `#0a0e1a` - Primary background
- **Aqua**: `#00e6e6` - Primary accent
- **Neon Green**: `#39ff14` - Success/Safe
- **Teal**: `#00ced1` - Secondary accent

### Typography
- **Display**: Orbitron (headings)
- **Body**: Rajdhani (content)
- **Mono**: Fira Code (code/data)

### UI Principles
- Glassmorphism effects for depth
- Animated data streams
- Gradient backgrounds
- Scan-line effects for futuristic feel

## 📡 API Documentation

### Authentication
```bash
POST /api/auth/register
POST /api/auth/login
GET  /api/auth/me
```

### Sensors
```bash
GET  /api/sensors/readings
POST /api/sensors/readings
GET  /api/sensors/readings/latest
GET  /api/sensors/zones
POST /api/sensors/zones
```

### Predictions
```bash
GET  /api/predictions/forecast?zone_id=1&days=7
POST /api/predictions/train
GET  /api/predictions/model/info
GET  /api/predictions/risk-analysis
```

### Treatments
```bash
GET  /api/treatments/recommendations?zone_id=1
POST /api/treatments/apply
GET  /api/treatments/history
GET  /api/treatments/effectiveness/{id}
```

Full API documentation: `http://localhost:8000/api/docs`

## 🔐 Environment Variables

### Frontend (.env)
```env
VITE_API_URL=http://localhost:8000
```

### Backend (.env)
```env
DATABASE_URL=postgresql://user:password@localhost:5432/river_monitoring
SECRET_KEY=your-secret-key-here
ALGORITHM=HS256
ACCESS_TOKEN_EXPIRE_MINUTES=30
MODEL_PATH=../ml-models/models
SMTP_HOST=smtp.gmail.com
SMTP_PORT=587
SMTP_USER=your-email@gmail.com
SMTP_PASSWORD=your-app-password
```

## 📊 Database Schema

### Main Tables
- **users** - Authentication and user management
- **zones** - Monitoring zone locations
- **sensor_readings** - Water quality measurements
- **predictions** - ML model forecasts
- **treatments** - Remediation records
- **alerts** - Notification system

## 🚢 Deployment

### Frontend (Vercel)
```bash
cd frontend
npm run build
vercel --prod
```

### Backend (Railway)
```bash
cd backend
railway login
railway init
railway up
```

### Database (Supabase)
1. Create project on Supabase
2. Copy connection string
3. Update `DATABASE_URL` in backend `.env`
4. Run migrations: `alembic upgrade head`

## 📈 Performance

- Frontend: Lighthouse score 95+
- Backend: <50ms average response time
- ML Inference: <100ms
- Database: Optimized with indexes

## 🧪 Testing

### Frontend
```bash
npm run test
npm run test:e2e
```

### Backend
```bash
pytest tests/
pytest --cov=app tests/
```

## 🤝 Contributing

We welcome contributions! Please see [CONTRIBUTING.md](CONTRIBUTING.md) for guidelines.

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit changes (`git commit -m 'Add AmazingFeature'`)
4. Push to branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## 📄 License

This project is licensed under the MIT License - see [LICENSE](LICENSE) file.

## 👥 Team

- **AI/ML** - Contamination prediction models
- **Backend** - FastAPI development
- **Frontend** - React/UI design
- **DevOps** - Deployment & infrastructure

## 📧 Contact

- Website: [rcnmt.com](https://rcnmt.com)
- Email: contact@rcnmt.com
- Twitter: [@rcnmt_platform](https://twitter.com/rcnmt_platform)

## 🙏 Acknowledgments

- OpenStreetMap for map tiles
- CartoDB for dark map theme
- Anthropic for Claude AI assistance
- Environmental research communities

---

<div align="center">

**Made with 💧 for a cleaner future**

[Website](https://rcnmt.com) • [Documentation](https://docs.rcnmt.com) • [API](https://api.rcnmt.com)

</div>
