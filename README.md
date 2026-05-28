# Nexus Security Scanner

Nexus Security Scanner is a production-style web vulnerability scanning platform developed using FastAPI and React.

The project performs:

* Network scanning using Nmap
* Vulnerability assessment
* SSL analysis
* Security header analysis
* Open port detection
* PDF/Text report generation
* Authentication system
* Dashboard monitoring

---

# Features

## Frontend

* React + Vite
* Tailwind CSS
* Enterprise Dashboard UI
* JWT Authentication
* Protected Routes
* Dynamic Scan Results
* Report Download
* Scan History

---

## Backend

* FastAPI
* SQLite Database
* JWT Security
* Nmap Integration
* OpenVAS Ready
* Nessus Ready
* Qualys Ready
* Report Generation

---

# Technologies Used

## Frontend

* React
* Tailwind CSS
* Axios
* React Router DOM
* Lucide React

## Backend

* FastAPI
* SQLAlchemy
* Passlib
* JWT
* Uvicorn
* Python-Nmap

---

# Project Structure

```bash
nexus/

│
├── backend/
│   ├── auth/
│   ├── routes/
│   ├── services/
│   ├── reports/
│   ├── main.py
│   ├── models.py
│   ├── schemas.py
│   ├── db.py
│   └── requirements.txt
│
├── clients/
│   ├── src/
│   ├── public/
│   ├── package.json
│   └── vite.config.js
```

---

# Installation

## Backend Setup

```bash
cd backend

pip install -r requirements.txt

python -m uvicorn main:app --reload
```

Backend Runs On:

```bash
http://127.0.0.1:8000
```

---

## Frontend Setup

```bash
cd clients

npm install

npm run dev
```

Frontend Runs On:

```bash
http://localhost:5173
```

---

# API Endpoints

## Authentication

```bash
POST /register
POST /login
```

## Scanning

```bash
POST /scan
```

## Reports

```bash
GET /report/{id}
GET /history
```

## Integrations

```bash
GET /nessus
GET /openvas
GET /qualys
```

---

# Scan Workflow

1. User Login
2. Enter Target Domain
3. Backend Starts Scan
4. Nmap Scans Target
5. Vulnerabilities Collected
6. Results Stored In Database
7. Dashboard Displays Results
8. Report Generated

---

# Future Enhancements

* AI Risk Prediction
* Real OpenVAS Integration
* Real Nessus Integration
* CVE Database Matching
* Docker Deployment
* Cloud Deployment
* Email Alert System



