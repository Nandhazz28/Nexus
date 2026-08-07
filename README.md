# 🛡️ Nexus — Smart Vulnerability Scanner

> A full-stack vulnerability assessment platform that combines Nmap port scanning, SSL/TLS inspection, HTTP security-header analysis, risk classification, authentication, scan history, and security report generation.

**Nexus** is a security-focused web application designed to provide a centralized interface for performing basic vulnerability and infrastructure assessments against authorized targets.

The application combines a **React + Vite frontend** with a **FastAPI backend** and uses **SQLite with SQLAlchemy** for authentication and scan-related persistence.

The scanner currently integrates:

* Nmap port scanning
* SSL/TLS certificate inspection
* HTTP security-header analysis
* Risk classification
* JWT authentication
* Scan history
* Security report generation
* Integration-ready interfaces for Nessus, OpenVAS, and Qualys

---

# ⚠️ Authorized Use Only

Nexus is intended for **authorized security testing, security research, lab environments, and systems you own or have explicit permission to assess**.

Do not scan systems or networks without authorization.

---

# ✨ Features

## 🔍 Vulnerability Scanning

Nexus accepts a hostname or IP address and runs multiple security checks against the target.

The current scanning pipeline performs:

```text
Target
  │
  ▼
Target Cleaning
  │
  ├───────────────┐
  ▼               ▼
Nmap            SSL/TLS
  │               │
  ▼               ▼
Open Ports     Certificate
  │
  ▼
HTTP Headers
  │
  ▼
Risk Analyzer
  │
  ▼
Scan Result
```

---

## 🔌 Nmap Port Scanning

Nexus uses **Nmap** through the Python `python-nmap` library.

The current scanner checks ports:

```text
1 - 1000
```

using:

```text
-T4 -F
```

The application identifies open ports and extracts:

* Port number
* Protocol
* Service
* State

Example:

```json
{
  "port": 443,
  "service": "https",
  "state": "open"
}
```

---

# 🔐 SSL/TLS Analysis

Nexus checks the target's TLS configuration by establishing a secure connection on:

```text
Port 443
```

The SSL scanner retrieves:

* TLS version
* Certificate issuer
* Certificate status

Example:

```json
{
  "status": "Valid",
  "tls_version": "TLSv1.3",
  "issuer": "..."
}
```

If the connection fails, the scanner reports:

```json
{
  "status": "Invalid",
  "error": "..."
}
```

---

# 🛡️ HTTP Security Header Analysis

The application checks HTTPS responses for important security headers.

Currently checked headers include:

```text
Content-Security-Policy
X-Frame-Options
Strict-Transport-Security
X-Content-Type-Options
```

Each header is classified as:

```text
Present
Missing
```

Example:

```json
{
  "Content-Security-Policy": "Present",
  "X-Frame-Options": "Missing",
  "Strict-Transport-Security": "Present",
  "X-Content-Type-Options": "Present"
}
```

---

# 📊 Risk Analysis

Nexus currently calculates an overall risk level based on the number of open ports discovered by the Nmap scan.

```text
Open Ports      Risk
──────────────────────
0 - 3           Low
4 - 7           Medium
8+              High
```

The risk analyzer is implemented as a dedicated scanner module:

```text
server/scanners/risk_analyzer.py
```

This provides a simple foundation for expanding the risk engine with additional vulnerability indicators.

---

# 🧹 Target Normalization

Before scanning, Nexus cleans the supplied target.

The target cleaner removes:

```text
https://
http://
www.
trailing /
```

Example:

```text
https://www.example.com/
```

becomes:

```text
example.com
```

This normalized target is then passed to the scanning engines.

---

# 🔐 Authentication

Nexus includes user authentication using:

* FastAPI
* SQLAlchemy
* SQLite
* bcrypt password hashing
* JWT access tokens

### Registration

Users register with:

```text
Username
Email
Password
```

Passwords are hashed before storage.

### Login

During login:

```text
Username
   │
   ▼
Find User
   │
   ▼
Verify Password
   │
   ▼
Generate JWT
   │
   ▼
Access Token
```

---

# 🎫 JWT Authentication

Authenticated requests use a bearer token.

```http
Authorization: Bearer <token>
```

JWT payload contains the authenticated username as:

```json
{
  "sub": "username",
  "exp": "..."
}
```

The current token lifetime is:

```text
5 hours
```

---

# 📑 Security Reports

Nexus provides a report endpoint:

```http
GET /report/{scan_id}
```

The backend generates a text-based report containing information such as:

```text
Security Report For Scan ID: 1

Risk Level: Medium

Open Ports: 80, 443

Security Headers Missing
```

The generated file follows the pattern:

```text
report_<scan_id>.txt
```

> The current backend implementation generates a **plain-text report**, although the frontend currently labels the export interface as PDF.

---

# 🧩 Scanner Integrations

Nexus has separate modules for additional vulnerability-scanner integrations.

## Nessus

Current status:

```text
Integration Ready
```

Module:

```text
server/scanners/nessus_scanner.py
```

---

## OpenVAS

Current status:

```text
Integration Ready
```

Module:

```text
server/scanners/openvas_scanner.py
```

---

## Qualys

Current status:

```text
Integration Ready
```

Module:

```text
server/scanners/qualys_scanner.py
```

These modules currently provide integration placeholders rather than active external scanner execution.

---

# 🧰 Technology Stack

## Frontend

| Technology   | Purpose             |
| ------------ | ------------------- |
| React 19     | User interface      |
| Vite         | Frontend tooling    |
| React Router | Client-side routing |
| Axios        | API communication   |
| Tailwind CSS | Styling             |
| Lucide React | Icons               |

## Backend

| Technology  | Purpose                       |
| ----------- | ----------------------------- |
| Python      | Backend language              |
| FastAPI     | REST API framework            |
| Pydantic    | Request validation            |
| SQLAlchemy  | Database ORM                  |
| SQLite      | Local persistence             |
| Passlib     | Password hashing              |
| bcrypt      | Password hashing algorithm    |
| python-jose | JWT handling                  |
| Requests    | HTTP security-header analysis |
| python-nmap | Nmap integration              |

---

# 🏗️ Project Structure

```text
Nexus/
│
├── clients/
│   │
│   ├── public/
│   │   ├── favicon.svg
│   │   └── icons.svg
│   │
│   ├── src/
│   │   ├── assets/
│   │   │   ├── hero.png
│   │   │   ├── react.svg
│   │   │   └── vite.svg
│   │   │
│   │   ├── components/
│   │   │   ├── ActivityLog.jsx
│   │   │   ├── HeaderTable.jsx
│   │   │   ├── LoadingSpinner.jsx
│   │   │   ├── Navbar.jsx
│   │   │   ├── PortTable.jsx
│   │   │   ├── ProtectedRoute.jsx
│   │   │   ├── ResultCard.jsx
│   │   │   ├── RiskBadge.jsx
│   │   │   ├── ScanForm.jsx
│   │   │   ├── Sidebar.jsx
│   │   │   └── StatCard.jsx
│   │   │
│   │   ├── pages/
│   │   │   ├── Dashboard.jsx
│   │   │   ├── History.jsx
│   │   │   ├── Login.jsx
│   │   │   ├── Register.jsx
│   │   │   ├── Reports.jsx
│   │   │   └── Settings.jsx
│   │   │
│   │   ├── services/
│   │   │   └── api.js
│   │   │
│   │   ├── App.jsx
│   │   ├── App.css
│   │   ├── index.css
│   │   └── main.jsx
│   │
│   ├── eslint.config.js
│   ├── package.json
│   ├── postcss.config.cjs
│   ├── tailwind.config.cjs
│   └── vite.config.js
│
├── server/
│   │
│   ├── auth/
│   │   ├── auth_handler.py
│   │   ├── password_handler.py
│   │   └── token_handler.py
│   │
│   ├── database/
│   │   ├── db.py
│   │   ├── models.py
│   │   └── schemas.py
│   │
│   ├── reports/
│   │
│   ├── routes/
│   │   ├── auth_routes.py
│   │   ├── report_routes.py
│   │   └── scan_routes.py
│   │
│   ├── scanners/
│   │   ├── header_scanner.py
│   │   ├── nessus_scanner.py
│   │   ├── nmap_scanner.py
│   │   ├── openvas_scanner.py
│   │   ├── qualys_scanner.py
│   │   ├── risk_analyzer.py
│   │   └── ssl_scanner.py
│   │
│   ├── utils/
│   │   └── target_cleaner.py
│   │
│   └── main.py
│
└── .gitignore
```

---

# 🏛️ System Architecture

```text
                         ┌─────────────────┐
                         │      User       │
                         └────────┬────────┘
                                  │
                                  ▼
                         ┌─────────────────┐
                         │ React + Vite    │
                         │    Frontend     │
                         └────────┬────────┘
                                  │
                                Axios
                                  │
                                  ▼
                         ┌─────────────────┐
                         │    FastAPI      │
                         │     Backend     │
                         └────────┬────────┘
                                  │
              ┌───────────────────┼───────────────────┐
              │                   │                   │
              ▼                   ▼                   ▼
        Authentication       Scan Routes        Report Routes
              │                   │                   │
              ▼                   ▼                   ▼
         SQLAlchemy          Scanner Engine       Report File
              │                   │
              ▼          ┌────────┼────────┐
           SQLite        │        │        │
                         ▼        ▼        ▼
                       Nmap     SSL     Headers
                                  │
                                  ▼
                             Risk Analyzer
```

---

# 🔄 Scan Pipeline

A scan follows the following process:

```text
Target Input
     │
     ▼
Target Cleaner
     │
     ▼
Normalized Target
     │
     ├───────────────┐
     │               │
     ▼               ▼
 Nmap Scanner    SSL Scanner
     │               │
     │               ▼
     │          TLS Analysis
     │
     ▼
Open Port Results
     │
     ▼
Risk Analyzer
     │
     └───────────────┐
                     ▼
              HTTP Header Scanner
                     │
                     ▼
                Scan Response
```

The scan endpoint returns:

```json
{
  "target": "example.com",
  "open_ports": [],
  "ssl": {},
  "headers": {},
  "risk": "Low"
}
```

---

# 🔌 REST API

## Health / Root

```http
GET /
```

Returns backend status and available feature declarations.

Example:

```json
{
  "project": "Smart Vulnerability Scanner",
  "status": "Backend Running",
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
```

---

# 🔐 Authentication API

## Register

```http
POST /register
```

### Request

```json
{
  "username": "security_user",
  "email": "user@example.com",
  "password": "strong-password"
}
```

### Response

```json
{
  "message": "User Registered"
}
```

---

## Login

```http
POST /login
```

### Request

```json
{
  "username": "security_user",
  "password": "strong-password"
}
```

### Response

```json
{
  "access_token": "JWT_TOKEN",
  "token_type": "bearer"
}
```

---

# 🔍 Scan API

## Start Scan

```http
POST /scan
```

### Request

```json
{
  "target": "example.com"
}
```

### Response Structure

```json
{
  "target": "example.com",
  "open_ports": [
    {
      "port": 443,
      "service": "https",
      "state": "open"
    }
  ],
  "ssl": {
    "status": "Valid",
    "tls_version": "TLSv1.3",
    "issuer": "..."
  },
  "headers": {
    "Content-Security-Policy": "Present",
    "X-Frame-Options": "Missing",
    "Strict-Transport-Security": "Present",
    "X-Content-Type-Options": "Present"
  },
  "risk": "Low"
}
```

---

# 📄 Report API

## Generate Report

```http
GET /report/{scan_id}
```

Example:

```http
GET /report/1
```

The endpoint creates the report if it does not already exist and returns the report file.

Current output:

```text
reports/report_1.txt
```

---

# 🗄️ Database

Nexus currently uses **SQLite** through SQLAlchemy.

Database:

```text
scanner.db
```

Connection:

```text
sqlite:///./scanner.db
```

---

# 👤 User Model

The `User` table contains:

```text
User
│
├── id
├── username
├── email
└── password
```

Both username and email are configured as unique fields.

Passwords are stored as bcrypt hashes rather than plaintext.

---

# 📋 Scan History Model

The backend also defines a `ScanHistory` table.

```text
ScanHistory
│
├── id
├── target
├── risk
└── result
```

This provides the database foundation for storing previous scan information.

---

# 🖥️ Frontend Pages

## Dashboard

The Dashboard provides the primary scanning interface.

Users can:

* Enter a target
* Start a scan
* View scan results
* View open ports
* View SSL results
* View security headers
* View risk level

---

## History

The History page presents previous scan information in a table-style interface.

Displayed information includes:

* Target
* Scan type
* Port information
* Timestamp
* Risk level

---

## Reports

The Reports page provides an interface for exporting security reports.

The frontend requests:

```text
/report/{scan_id}
```

and downloads the returned report data.

---

## Settings

The Settings page provides scanner configuration controls and displays system configuration information.

Current settings include:

* Scanner engine selection
* Thread configuration
* API logging
* UI theme context
* FastAPI core information

---

## Login

Provides the authentication interface for existing users.

---

## Register

Allows new users to create an account.

---

# 🎨 Frontend Design

The interface follows a dark security-console aesthetic.

The UI uses:

* Tailwind CSS
* Cyan accent colors
* Dark backgrounds
* Glass-style panels
* Security dashboards
* Responsive tables
* Risk badges
* Loading indicators
* Interactive cards
* Responsive navigation

Risk levels are visually represented as:

```text
Low       → Green
Medium    → Amber
High      → Red
```

---

# 🧩 Frontend Components

## `ScanForm`

Responsible for:

* Target input
* Scan initiation
* Loading state
* Error handling

---

## `PortTable`

Displays:

* Port number
* Protocol
* Service
* State
* Service version when available

---

## `RiskBadge`

Displays the calculated risk level:

```text
Low Severity
Medium Severity
High Severity
```

---

## `ResultCard`

Displays individual scanner results in dashboard cards.

---

## `StatCard`

Displays summarized scanner statistics.

---

## `ProtectedRoute`

Controls access to authenticated frontend routes.

---

## `LoadingSpinner`

Displays the scanning/loading state while backend operations are executing.

---

# 🔒 Security Architecture

Nexus includes several security-related mechanisms.

### Password Hashing

Uses:

```text
Passlib + bcrypt
```

### JWT Authentication

Uses:

```text
python-jose
```

### Protected Client Routes

The frontend stores the JWT and attaches it to API requests using an Axios interceptor.

```http
Authorization: Bearer <token>
```

### Target Normalization

Targets are normalized before scanner execution.

### HTTPS Inspection

SSL/TLS certificates are inspected using Python's standard `ssl` and `socket` modules.

### HTTP Security Headers

The scanner checks important defensive HTTP headers.

---

# ⚙️ Environment & Configuration

The current source contains several configuration values directly in Python files, including:

```text
SQLite database URL
JWT secret
FastAPI port
Frontend API URL
```

For a production deployment, these values should be moved into environment variables.

Recommended configuration:

```env
DATABASE_URL=sqlite:///./scanner.db

JWT_SECRET=change_this_secret

ACCESS_TOKEN_EXPIRE_HOURS=5

API_HOST=127.0.0.1
API_PORT=8000

CLIENT_URL=http://localhost:5173
```

> Never use example secrets in a real environment. Replace them with strong, private values.

---

# 🚀 Getting Started

## Prerequisites

Install:

* Python 3.10+
* Node.js
* npm
* MongoDB is **not required by the current implementation**
* Nmap

The current backend uses **SQLite**, not MongoDB.

---

# 🐍 Backend Setup

Navigate to the backend:

```bash
cd server
```

Create a virtual environment:

### Windows

```bash
python -m venv venv
venv\Scripts\activate
```

### Linux / macOS

```bash
python3 -m venv venv
source venv/bin/activate
```

Install the required Python packages:

```bash
pip install fastapi uvicorn sqlalchemy pydantic python-jose passlib bcrypt requests python-nmap
```

Make sure Nmap is installed and available in your system PATH.

Start the FastAPI server:

```bash
uvicorn main:app --reload --port 8000
```

The API will be available at:

```text
http://127.0.0.1:8000
```

FastAPI's interactive API documentation is available at:

```text
http://127.0.0.1:8000/docs
```

---

# ⚛️ Frontend Setup

Open another terminal.

Navigate to:

```bash
cd clients
```

Install dependencies:

```bash
npm install
```

Start the Vite development server:

```bash
npm run dev
```

The frontend communicates with:

```text
http://127.0.0.1:8000
```

---

# 📦 Frontend Scripts

### Development

```bash
npm run dev
```

Starts the Vite development server.

### Build

```bash
npm run build
```

Creates the frontend production build.

### Preview

```bash
npm run preview
```

Previews the built application.

### Lint

```bash
npm run lint
```

Runs ESLint.

---

# 🔄 Complete Scan Lifecycle

```text
                 User
                  │
                  ▼
            Enter Target
                  │
                  ▼
             ScanForm
                  │
                  ▼
              Axios
                  │
                  ▼
              FastAPI
                  │
                  ▼
          Target Cleaner
                  │
          ┌───────┼────────┐
          │       │        │
          ▼       ▼        ▼
        Nmap     SSL    Headers
          │       │        │
          └───────┼────────┘
                  ▼
             Risk Analyzer
                  │
                  ▼
             Scan Response
                  │
                  ▼
              React UI
                  │
       ┌──────────┼──────────┐
       ▼          ▼          ▼
     Ports       SSL       Headers
                  │
                  ▼
                Risk
```

---

# 🧠 Scanner Modules

The backend keeps scanner functionality separated into independent modules.

```text
server/scanners/
│
├── nmap_scanner.py
├── ssl_scanner.py
├── header_scanner.py
├── risk_analyzer.py
├── nessus_scanner.py
├── openvas_scanner.py
└── qualys_scanner.py
```

This modular structure makes it easier to extend the scanner with additional security engines.

---

# 📈 Current Scanner Capabilities

| Scanner               | Current Status          |
| --------------------- | ----------------------- |
| Nmap                  | Implemented             |
| SSL/TLS               | Implemented             |
| HTTP Security Headers | Implemented             |
| Risk Analyzer         | Implemented             |
| Nessus                | Integration placeholder |
| OpenVAS               | Integration placeholder |
| Qualys                | Integration placeholder |

---

# 🎯 Project Objectives

Nexus was developed to demonstrate practical cybersecurity and full-stack development concepts.

The project combines:

* Vulnerability scanning
* Network reconnaissance
* SSL/TLS analysis
* HTTP security-header analysis
* Risk classification
* Authentication
* REST API development
* FastAPI
* React
* SQLite
* SQLAlchemy
* Nmap integration
* Security reporting

---

# 🔮 Future Improvements

Potential improvements for the scanner include:

* Real Nessus API integration
* Real OpenVAS/Greenbone integration
* Real Qualys API integration
* CVE database integration
* CVSS scoring
* Service-version vulnerability matching
* More comprehensive port scanning
* Vulnerability database correlation
* Persistent scan-history recording
* Real PDF report generation
* Background scan jobs
* Scan progress tracking
* Celery/RQ-based asynchronous scanning
* Redis-backed task queues
* Role-based access control
* Improved target validation
* Centralized environment configuration
* Stronger API authentication and authorization
* Detailed remediation recommendations

---

# ⚠️ Current Implementation Notes

The current source code has several areas that are clearly intended for future expansion:

* Nessus/OpenVAS/Qualys modules are integration-ready placeholders.
* Scan history models exist, but the current scan route does not persist scan results into `ScanHistory`.
* The report backend currently creates `.txt` reports, while the frontend presents the export as a PDF.
* The JWT secret is currently defined directly in `token_handler.py` and should be moved to environment configuration for real-world use.
* The API currently enables permissive CORS.
* The current Nmap scan is limited to ports `1-1000`.

These are useful areas for future production hardening.

---

# 👨‍💻 Author

**Nandha**

GitHub: **Nandhazz28**

---

# 🛡️ Nexus

A security-focused vulnerability assessment platform built with:

**React + Vite + FastAPI + Python + SQLAlchemy + SQLite + Nmap**
