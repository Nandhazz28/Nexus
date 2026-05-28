from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

from database.db import engine
from database.models import Base

from routes.scan_routes import router as scan_router
from auth.auth_handler import router as auth_router
from routes.report_routes import router as report_router


# Create database tables
Base.metadata.create_all(bind=engine)


# FastAPI app
app = FastAPI(
    title="Smart Vulnerability Scanner",
    version="1.0.0"
)


# CORS
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


# Routes
app.include_router(
    scan_router,
    tags=["Scanning"]
)

app.include_router(
    auth_router,
    tags=["Authentication"]
)

app.include_router(
    report_router,
    tags=["Reports"]
)


# Home Route
@app.get("/")
def home():

    return {

        "project":
        "Smart Vulnerability Scanner",

        "status":
        "Backend Running",

        "features": [

            "Nmap Scanner",

            "SSL Checker",

            "Header Analysis",

            "Risk Analyzer",

            "Authentication",

            "PDF Reports",

            "OpenVAS Ready",

            "Nessus Integration Ready",

            "Qualys Integration Ready"
        ]
    }