# 📁 Project Structure

Complete folder structure and file organization for the River Contamination Monitoring Platform.

```
river-monitoring-platform/
│
├── 📄 README.md                          # Main documentation
├── 📄 QUICKSTART.md                      # Quick setup guide
├── 📄 docker-compose.yml                 # Docker orchestration
├── 📄 LICENSE                            # MIT License
│
├── 📂 frontend/                          # React Frontend Application
│   ├── 📄 package.json                   # NPM dependencies
│   ├── 📄 vite.config.js                 # Vite configuration
│   ├── 📄 tailwind.config.js             # Tailwind CSS config
│   ├── 📄 postcss.config.js              # PostCSS configuration
│   ├── 📄 index.html                     # HTML entry point
│   ├── 📄 Dockerfile                     # Frontend Docker image
│   ├── 📄 .env.example                   # Environment variables template
│   │
│   ├── 📂 public/                        # Static assets
│   │   ├── vite.svg
│   │   └── favicon.ico
│   │
│   └── 📂 src/                           # Source code
│       ├── 📄 main.jsx                   # React entry point
│       ├── 📄 App.jsx                    # Main App component
│       │
│       ├── 📂 components/                # React components
│       │   ├── 📂 hero/
│       │   │   └── 📄 Hero.jsx           # Hero section component
│       │   │
│       │   ├── 📂 dashboard/
│       │   │   └── 📄 Dashboard.jsx      # Real-time dashboard
│       │   │
│       │   ├── 📂 ai-prediction/
│       │   │   └── 📄 AIPrediction.jsx   # AI forecasting panel
│       │   │
│       │   ├── 📂 map/
│       │   │   └── 📄 ContaminationMap.jsx  # Interactive map
│       │   │
│       │   ├── 📂 treatment/
│       │   │   └── 📄 Treatment.jsx      # Treatment recommendations
│       │   │
│       │   ├── 📂 research/
│       │   │   └── 📄 Research.jsx       # Research & reports
│       │   │
│       │   ├── 📂 admin/
│       │   │   └── 📄 Admin.jsx          # Admin panel
│       │   │
│       │   └── 📂 shared/
│       │       ├── 📄 Navbar.jsx         # Navigation bar
│       │       ├── 📄 Footer.jsx         # Footer component
│       │       └── 📄 Button.jsx         # Reusable button
│       │
│       ├── 📂 styles/
│       │   └── 📄 index.css              # Global styles & utilities
│       │
│       ├── 📂 hooks/                     # Custom React hooks
│       │   ├── 📄 useSensorData.js       # Sensor data hook
│       │   └── 📄 useAuth.js             # Authentication hook
│       │
│       ├── 📂 services/                  # API services
│       │   ├── 📄 api.js                 # Axios configuration
│       │   ├── 📄 sensors.js             # Sensor API calls
│       │   └── 📄 predictions.js         # Prediction API calls
│       │
│       ├── 📂 utils/                     # Utility functions
│       │   ├── 📄 formatters.js          # Data formatters
│       │   └── 📄 validators.js          # Input validators
│       │
│       └── 📂 assets/                    # Images & icons
│           ├── logo.svg
│           └── icons/
│
├── 📂 backend/                           # FastAPI Backend Application
│   ├── 📄 main.py                        # FastAPI entry point
│   ├── 📄 requirements.txt               # Python dependencies
│   ├── 📄 Dockerfile                     # Backend Docker image
│   ├── 📄 .env.example                   # Environment variables template
│   ├── 📄 alembic.ini                    # Alembic configuration
│   │
│   ├── 📂 app/
│   │   ├── 📂 api/
│   │   │   └── 📂 endpoints/
│   │   │       ├── 📄 auth.py            # Authentication endpoints
│   │   │       ├── 📄 sensors.py         # Sensor CRUD operations
│   │   │       ├── 📄 predictions.py     # AI prediction endpoints
│   │   │       └── 📄 treatments.py      # Treatment endpoints
│   │   │
│   │   ├── 📂 core/
│   │   │   ├── 📄 config.py              # Configuration settings
│   │   │   ├── 📄 database.py            # Database connection
│   │   │   └── 📄 security.py            # JWT & password utils
│   │   │
│   │   ├── 📂 models/
│   │   │   └── 📄 models.py              # SQLAlchemy models
│   │   │
│   │   ├── 📂 schemas/
│   │   │   └── 📄 schemas.py             # Pydantic schemas
│   │   │
│   │   ├── 📂 services/
│   │   │   ├── 📄 ml_service.py          # ML model service
│   │   │   └── 📄 email_service.py       # Email notifications
│   │   │
│   │   └── 📂 ml/
│   │       ├── 📄 predictor.py           # Prediction logic
│   │       └── 📄 trainer.py             # Model training
│   │
│   └── 📂 tests/                         # Backend tests
│       ├── 📄 test_auth.py
│       ├── 📄 test_sensors.py
│       └── 📄 test_predictions.py
│
├── 📂 ml-models/                         # Machine Learning Models
│   ├── 📂 training/
│   │   ├── 📄 train_models.py            # Training script
│   │   ├── 📄 evaluate.py                # Model evaluation
│   │   └── 📄 data_preprocessing.py      # Data processing
│   │
│   ├── 📂 models/                        # Saved models
│   │   ├── 📄 random_forest.pkl          # Random Forest model
│   │   ├── 📄 xgboost.pkl                # XGBoost model
│   │   ├── 📄 lstm_model.h5              # LSTM neural network
│   │   └── 📄 scaler.pkl                 # Feature scaler
│   │
│   └── 📂 data/                          # Training datasets
│       ├── 📄 sensor_data.csv            # Historical sensor data
│       └── 📄 contamination_labels.csv   # Training labels
│
├── 📂 database/                          # Database Files
│   ├── 📄 init.sql                       # Initial schema
│   ├── 📂 migrations/                    # Alembic migrations
│   │   └── versions/
│   │       └── 📄 001_initial.py
│   └── 📂 seeds/
│       └── 📄 seed_data.sql              # Sample data
│
└── 📂 docs/                              # Documentation
    ├── 📄 API.md                         # API documentation
    ├── 📄 ARCHITECTURE.md                # System architecture
    ├── 📄 DEPLOYMENT.md                  # Deployment guide
    └── 📄 CONTRIBUTING.md                # Contribution guidelines
```

## 🎯 Key Directories Explained

### Frontend (`/frontend`)
- **components/**: React components organized by feature
- **styles/**: Global CSS and Tailwind configuration
- **hooks/**: Custom React hooks for data fetching
- **services/**: API integration layer
- **utils/**: Helper functions and utilities

### Backend (`/backend`)
- **api/endpoints/**: REST API route handlers
- **core/**: Core functionality (config, database, security)
- **models/**: Database table definitions (SQLAlchemy)
- **schemas/**: Request/response validation (Pydantic)
- **services/**: Business logic and external services
- **ml/**: Machine learning integration

### ML Models (`/ml-models`)
- **training/**: Scripts for training ML models
- **models/**: Serialized trained models
- **data/**: Training and test datasets

### Database (`/database`)
- **init.sql**: Database initialization
- **migrations/**: Version-controlled schema changes
- **seeds/**: Sample data for development

## 📝 File Naming Conventions

- **React Components**: PascalCase (e.g., `Dashboard.jsx`)
- **Python Modules**: snake_case (e.g., `ml_service.py`)
- **Config Files**: lowercase with extensions (e.g., `vite.config.js`)
- **Documentation**: UPPERCASE (e.g., `README.md`)

## 🔄 Data Flow

```
User Interface (React)
    ↓
API Calls (Axios)
    ↓
FastAPI Endpoints
    ↓
Business Logic (Services)
    ↓
┌─────────────┬──────────────┐
│  Database   │  ML Models   │
│ (PostgreSQL)│  (Pickled)   │
└─────────────┴──────────────┘
```

## 🚀 Development Workflow

1. **Frontend Changes**: Edit files in `frontend/src/components/`
2. **Backend Changes**: Edit files in `backend/app/`
3. **Database Changes**: Create migration in `database/migrations/`
4. **ML Model Updates**: Update scripts in `ml-models/training/`

## 📦 Build Outputs

- **Frontend**: `frontend/dist/` (after `npm run build`)
- **Backend**: Containerized with Docker
- **ML Models**: `ml-models/models/*.pkl`

---

This structure supports scalability, maintainability, and clear separation of concerns.
