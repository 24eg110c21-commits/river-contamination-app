# 🚀 Quick Start Guide

Get the River Contamination Monitoring Platform running in 5 minutes!

## Option 1: Docker (Recommended)

**Prerequisites:** Docker and Docker Compose installed

```bash
# 1. Clone the repository
git clone https://github.com/your-org/river-monitoring-platform.git
cd river-monitoring-platform

# 2. Create environment files
cp backend/.env.example backend/.env
cp frontend/.env.example frontend/.env

# 3. Start all services
docker-compose up -d

# 4. Initialize database (first time only)
docker-compose exec backend alembic upgrade head

# 5. Access the application
# Frontend: http://localhost:3000
# Backend API: http://localhost:8000
# API Docs: http://localhost:8000/api/docs
```

That's it! 🎉

## Option 2: Manual Setup

### Step 1: Database Setup

```bash
# Install PostgreSQL (if not installed)
# Ubuntu/Debian
sudo apt-get install postgresql postgresql-contrib

# macOS
brew install postgresql

# Start PostgreSQL
sudo service postgresql start  # Linux
brew services start postgresql # macOS

# Create database
psql -U postgres
CREATE DATABASE river_monitoring;
CREATE USER river_user WITH PASSWORD 'river_password';
GRANT ALL PRIVILEGES ON DATABASE river_monitoring TO river_user;
\q
```

### Step 2: Backend Setup

```bash
# Navigate to backend
cd backend

# Create virtual environment
python -m venv venv
source venv/bin/activate  # On Windows: venv\Scripts\activate

# Install dependencies
pip install -r requirements.txt

# Create .env file
cp .env.example .env
# Edit .env with your database credentials

# Run migrations
alembic upgrade head

# Start backend
uvicorn main:app --reload --port 8000
```

Backend running at http://localhost:8000 ✅

### Step 3: Frontend Setup

```bash
# Open new terminal, navigate to frontend
cd frontend

# Install dependencies
npm install

# Create .env file
cp .env.example .env

# Start development server
npm run dev
```

Frontend running at http://localhost:3000 ✅

### Step 4: Train ML Models (Optional)

```bash
# Navigate to ML models directory
cd ml-models/training

# Run training script
python train_models.py
```

Models will be saved to `ml-models/models/` 🤖

## 🎯 First Steps

### 1. Create an Account
- Navigate to http://localhost:3000
- Click "Sign In" → "Register"
- Create your account

### 2. View Dashboard
- Explore real-time sensor readings
- See contamination levels for different zones
- Check water quality parameters

### 3. AI Predictions
- Navigate to "AI Prediction" section
- View 7-day contamination forecasts
- Check confidence scores and risk analysis

### 4. Interactive Map
- Click on "Map" section
- Explore different monitoring zones
- Click markers to see detailed information

### 5. Treatment Recommendations
- Go to "Treatment" section
- View AI-recommended solutions
- Check cost estimates

## 🔧 Common Issues

### Port Already in Use
```bash
# Change ports in docker-compose.yml or:
# Frontend
VITE_PORT=3001 npm run dev

# Backend
uvicorn main:app --port 8001
```

### Database Connection Error
```bash
# Check PostgreSQL is running
sudo service postgresql status

# Verify connection string in backend/.env
DATABASE_URL=postgresql://river_user:river_password@localhost:5432/river_monitoring
```

### Module Not Found Error
```bash
# Backend
pip install -r requirements.txt

# Frontend
npm install
```

## 📚 Next Steps

- Read the [full documentation](README.md)
- Check [API documentation](http://localhost:8000/api/docs)
- Explore [frontend components](frontend/src/components)
- Train custom ML models
- Set up email notifications

## 💡 Tips

- Use **Chrome DevTools** to debug frontend issues
- Check **backend logs** for API errors
- Run **tests** before making changes:
  ```bash
  # Frontend
  npm run test
  
  # Backend
  pytest
  ```

## 🆘 Need Help?

- Check [GitHub Issues](https://github.com/your-org/river-monitoring-platform/issues)
- Read [Contributing Guide](CONTRIBUTING.md)
- Email: support@rcnmt.com

---

Happy Monitoring! 🌊💧
