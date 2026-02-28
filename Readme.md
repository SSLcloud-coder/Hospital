# Fullstack Docker Project Notes

## Mera Hospital -- Frontend + Backend + Docker + Docker Compose

------------------------------------------------------------------------

# 1. Project Overview

This project consists of: - React Frontend (Create React App) - .NET 8
Web API Backend - Docker (Containerization) - Docker Compose
(Multi-container orchestration)

Architecture: Browser → Frontend (Port 3000) → Backend API (Port 5000)

------------------------------------------------------------------------

# 2. Tools Required (Install on PC)

## Install Node.js (LTS)

https://nodejs.org/ node -v npm -v

## Install .NET 8 SDK

https://dotnet.microsoft.com/download dotnet --version

## Install Docker Desktop

https://www.docker.com/products/docker-desktop/ docker --version docker
compose version

------------------------------------------------------------------------

# 3. Frontend Setup (React - CRA)

npx create-react-app Frontend npm install react-router-dom npm start
http://localhost:3000

------------------------------------------------------------------------

# 4. Backend Setup (.NET 8 Web API)

dotnet new webapi -n Backend dotnet run http://localhost:5000/swagger

------------------------------------------------------------------------

# 5. Enable CORS (Program.cs)

builder.Services.AddCors(options =\> { options.AddPolicy("AllowAll",
policy =\> policy.AllowAnyOrigin() .AllowAnyMethod() .AllowAnyHeader());
}); app.UseCors("AllowAll");

------------------------------------------------------------------------

# 6. Docker Run Individually

Backend: docker build -t hospital-backend ./Backend docker run -d -p
5000:8080 hospital-backend

Frontend: docker build -t hospital-frontend ./Frontend docker run -d -p
3000:80 hospital-frontend

------------------------------------------------------------------------

# 7. Docker Compose Combined

services: backend: build: ./Backend ports: - "5000:8080" frontend:
build: ./Frontend ports: - "3000:80" depends_on: - backend

Run: docker compose up --build

Stop: docker compose down

------------------------------------------------------------------------

# 8. Port Mapping Concept

5000:8080 Left side = Browser Port Right side = Container Port

------------------------------------------------------------------------

# 9. Debug Commands

docker ps docker logs hospital-backend docker logs hospital-frontend
docker exec -it hospital-frontend sh

------------------------------------------------------------------------

# 10. Common Errors

ERR_NAME_NOT_RESOLVED → Wrong hostname ERR_CONNECTION_REFUSED → Backend
not running CORS error → CORS not enabled

------------------------------------------------------------------------

# Final URLs

Frontend: http://localhost:3000

Backend: http://localhost:5000/swagger

API: http://localhost:5000/api/doctor

------------------------------------------------------------------------

Frontend → Backend → InMemory DB


END OF NOTES

current project is Frontend → Backend → InMemory DB

Now making 3 Tire 

3 Tire

1️⃣ Presentation Layer  → Frontend (React)
2️⃣ Business Logic Layer → Backend (.NET API)
3️⃣ Data Layer           → Database (MongoDB)


Browser
   ↓
React Frontend
   ↓ HTTP API
.NET Backend (Business Logic)
   ↓ Database Driver
MongoDB

Presentation Layer → React (Frontend)
Business Layer     → .NET 8 Web API (Backend)
Data Layer         → MongoDB

frontend
backend
mongodb


STEP 1 — Install MongoDB Driver
cd 
dotnet add package MongoDB.Driver

Backend
 ├── Controllers
 │    └── DoctorController.cs
 │
 ├── Models
 │    └── Doctor.cs
 │
 ├── Services
 │    └── MongoDbService.cs   👈 NEW
 │
 ├── Program.cs
 ├── appsettings.json
 ├── MeraHospitalBackend.csproj
 └── Dockerfile



