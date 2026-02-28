# 🏥 Mera Hospital Backend (ASP.NET Core Web API)

This is the backend API for **Mera Hospital**, built using **.NET 8 Web
API**. It provides RESTful APIs for managing doctors and appointments.

------------------------------------------------------------------------

## 🚀 Setup Instructions

### 1️⃣ Prerequisites

Make sure the following are installed:

-   .NET 8 SDK → https://dotnet.microsoft.com/download
-   Docker Desktop → https://www.docker.com/products/docker-desktop/

Verify installation:

    dotnet --version
    docker --version

------------------------------------------------------------------------

## 📂 Project Structure

📂 Backend ├── 📂 Controllers │ ├── DoctorController.cs │ └──
AppointmentController.cs │ ├── 📂 Models │ ├── Doctor.cs │ └──
Appointment.cs │ ├── 📂 Data │ └── HospitalContext.cs │ ├── Program.cs
├── appsettings.json ├── MeraHospitalBackend.csproj ├── Dockerfile └──
README.md

------------------------------------------------------------------------

## ▶ Run Backend Locally

Navigate to backend folder:

    cd Backend

Restore dependencies:

    dotnet restore

Run the application:

    dotnet run

Backend will run on:

    http://localhost:5000

Swagger UI:

    http://localhost:5000/swagger

------------------------------------------------------------------------

## 🌐 Available API Endpoints

### 👨‍⚕ Doctor APIs

-   GET /api/doctor → Get all doctors
-   POST /api/doctor → Add new doctor

### 📅 Appointment APIs

-   GET /api/appointment → Get all appointments
-   POST /api/appointment → Book appointment

------------------------------------------------------------------------

## 🧠 Database Used

This project uses:

    In-Memory Database (for development purpose)

Configured in Program.cs:

    builder.Services.AddDbContext<HospitalContext>(options =>
        options.UseInMemoryDatabase("HospitalDB"));

Note: Data resets when application restarts.

------------------------------------------------------------------------

## 🔐 CORS Configuration

CORS is enabled to allow frontend communication:

    builder.Services.AddCors(options =>
    {
        options.AddPolicy("AllowAll",
            policy => policy.AllowAnyOrigin()
                            .AllowAnyMethod()
                            .AllowAnyHeader());
    });

    app.UseCors("AllowAll");

------------------------------------------------------------------------

## 🐳 Run Backend with Docker

Build Docker Image:

    docker build -t mera-hospital-backend .

Run Docker Container:

    docker run -d -p 5000:8080 --name hospital-backend mera-hospital-backend

Backend will be accessible at:

    http://localhost:5000

Swagger:

    http://localhost:5000/swagger

------------------------------------------------------------------------

## 🐳 Run with Docker Compose (Fullstack Setup)

Inside root folder:

    docker compose up --build

Stop containers:

    docker compose down

------------------------------------------------------------------------

## 🛠 Useful Docker Commands

Check running containers:

    docker ps

View backend logs:

    docker logs hospital-backend

Enter container:

    docker exec -it hospital-backend sh

------------------------------------------------------------------------

## 🔍 Common Errors & Solutions

ERR_CONNECTION_REFUSED → Backend not running\
CORS error → CORS not enabled\
404 Not Found → Wrong route\
Empty response \[\] → No data in DB

------------------------------------------------------------------------

## 🌟 Features

-   RESTful API design
-   Swagger Documentation
-   In-Memory Database
-   Dockerized
-   CORS enabled
-   Clean architecture
-   Production-ready structure

------------------------------------------------------------------------

## 🔧 Technologies Used

-   .NET 8
-   ASP.NET Core Web API
-   Entity Framework Core
-   Swagger
-   Docker

------------------------------------------------------------------------

## 📌 Future Improvements

-   SQL Server Integration
-   JWT Authentication
-   Role-based authorization
-   Logging (Serilog)
-   Docker volume for persistence
-   Kubernetes deployment
-   CI/CD pipeline

------------------------------------------------------------------------

## 👨‍💻 Author

Developed for learning and real-world fullstack DevOps practice.
