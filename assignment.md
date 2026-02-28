### =========================================================================
🏥 Assignment: Fullstack Hospital Application with Docker
🎯 Objective

Students must:

Run a fullstack application (Frontend + Backend + MongoDB)

Write their own Dockerfiles

Write their own docker-compose.yml

Add test data (5 doctors, 5 appointments)

Push final working project to GitHub

##### ============================================================================
📦 Provided Project Structure

Medical-Project-Assignment
│
├── Backend
│   ├── Controllers
│   ├── Models
│   ├── Services
│   ├── Program.cs
│   ├── appsettings.json
│   └── MeraHospitalBackend.csproj
│
├── Frontend
│   ├── public
│   ├── src
│   ├── package.json
│   └── .env
│
└── README.md (this file)


## =========================================================================

🧰 Prerequisites (Install on PC)

Students must install:

Node.js (LTS)

.NET SDK 8

MongoDB Compass

Docker Desktop

Git

Verify installation:

node -v
dotnet --version
docker --version
git --version


# ===========================================================

🧪 Part 1 – Run Project Without Docker (Local Testing)

🖥 Backend

Go to backend folder:

cd Backend
dotnet restore
dotnet run


Open:

http://localhost:5000/swagger


Test APIs.

# ==================================================================

⚛ Frontend

Open new terminal:

cd Frontend
npm install
npm start


Open:

http://localhost:3000


Confirm:

Doctor list loads

Appointment page works


# ==============================================================

🗄 MongoDB Setup

Start MongoDB locally or via Compass.

Connection string:

mongodb://localhost:27017


Database name must be:

HospitalDB


👨‍⚕️ Add 5 Doctors (Swagger)

POST /api/Doctor

Students must add 5 doctors with full details:

Example format:

{
  "name": "Dr. Name",
  "specialization": "Cardiologist",
  "phone": "9999999999",
  "email": "doctor@hospital.com",
  "department": "Heart Care",
  "qualification": "MBBS, MD",
  "experience": 10,
  "fees": 800,
  "availableDays": "Mon-Sat"
}

📅 Add 5 Appointments

POST /api/Appointment

Example:

{
  "patientName": "Patient 1",
  "doctorName": "Dr. Amit",
  "date": "2026-02-10"
}


Students must:

Add 5 appointments

Verify in MongoDB Compass

Verify on frontend page


# ===================================================================

🐳 Part 2 – Dockerization Assignment

Students must now:

✅ Create Backend Dockerfile

Requirements:

Use official .NET SDK image

Use multi-stage build

Publish app

Use ASP.NET runtime image

Expose port 8080

✅ Create Frontend Dockerfile

Requirements:

Use Node image

Build React app

Use Nginx to serve build

Expose port 80

✅ Create docker-compose.yml

Requirements:

Must include:

MongoDB service

Backend service

Frontend service

Proper port mappings

Proper service dependency

Volume for MongoDB data

Environment variables

🧪 Part 3 – Docker Testing

Students must:

docker compose build
docker compose up -d


Verify:

http://localhost:3000


Check:

Doctor list visible

Appointment list visible

🧭 MongoDB Compass Testing (Docker Mode)

Connect using:

mongodb://localhost:27017


Verify:

HospitalDB
  → Doctors (5 records)
  → Appointments (5 records)

🧪 Final Verification Checklist

Students must confirm:

 Backend works locally

 Frontend works locally

 MongoDB data visible

 Docker build successful

 5 Doctors added

 5 Appointments added

 Data visible in Compass

 Data visible on frontend

 No container crashes

📤 GitHub Submission

Students must:

git init
git add .
git commit -m "Final Hospital Docker Assignment"
git remote add origin <repo-url>
git push -u origin main

📎 Required GitHub Structure

Repository must include:

Backend folder

Frontend folder

Dockerfile (Backend)

Dockerfile (Frontend)

docker-compose.yml

README.md (student written explanation)

📝 Students Must Write Their Own README Including:

How to run locally

How to build Docker

How to run Docker

How to test APIs

Screenshots of:

Swagger

Frontend

MongoDB Compass

docker ps output

#####  ============================================== ################

🐳 Docker Implementation Guide (Developer-Level Instructions)

⚠ Students must write Dockerfiles and docker-compose.yml themselves.
Follow these guided steps carefully.

📦 Part 1 – Backend Dockerfile Instructions

📂 Location:
Create this file inside:

Backend/Dockerfile

🎯 Objective

Containerize ASP.NET Core backend using multi-stage build.

🪜 Step-by-Step Backend Dockerfile Design
🔹 Step 1 – Choose Base Image

Use official .NET SDK image for build stage.

Hint:

Use mcr.microsoft.com/dotnet/sdk:8.0

Why?

Needed to build and publish the app.

🔹 Step 2 – Set Working Directory

Inside container:

/app


Use WORKDIR instruction.

🔹 Step 3 – Copy Project File First

Copy only:

*.csproj


Why?

Docker layer caching optimization.

🔹 Step 4 – Restore Dependencies

Run:

dotnet restore

🔹 Step 5 – Copy Remaining Source Code

Copy entire backend source.

🔹 Step 6 – Publish Application

Run:

dotnet publish -c Release -o /app/publish

🔹 Step 7 – Runtime Stage

Use lightweight runtime image:

Hint:

mcr.microsoft.com/dotnet/aspnet:8.0

🔹 Step 8 – Copy Published Output

Copy from build stage → runtime stage.

🔹 Step 9 – Expose Port

Backend runs internally on:

8080


Use EXPOSE 8080

🔹 Step 10 – Define Startup Command

Use:

dotnet MeraHospitalBackend.dll

📦 Part 2 – Frontend Dockerfile Instructions

📂 Location:

Frontend/Dockerfile

🎯 Objective

Build React app and serve it using Nginx.

🪜 Step-by-Step Frontend Dockerfile Design
🔹 Step 1 – Use Node Image

Use official Node image for build stage.

Hint:

node:18

🔹 Step 2 – Set Working Directory
/app

🔹 Step 3 – Copy package.json First

Why?

Layer caching optimization.

🔹 Step 4 – Install Dependencies

Run:

npm install

🔹 Step 5 – Copy Source Code

Copy entire frontend folder.

🔹 Step 6 – Build React App

Run:

npm run build


This creates:

/app/build

🔹 Step 7 – Use Nginx Image (Runtime Stage)

Hint:

nginx:latest

🔹 Step 8 – Copy Build Output to Nginx

Copy build folder → /usr/share/nginx/html

🔹 Step 9 – Expose Port 80

Use EXPOSE 80

🔹 Step 10 – Default CMD

Nginx runs automatically.

No need to override unless required.

🐳 Part 3 – docker-compose.yml Instructions

📂 Location:

Medical-Project-Assignment/docker-compose.yml

🎯 Objective

Orchestrate 3 containers:

MongoDB

Backend

Frontend

🪜 Step-by-Step docker-compose Design
🔹 Step 1 – Define MongoDB Service

Service name: hospital-mongodb

Must include:

image: mongo

container_name

ports: 27017

volume for data persistence

🔹 Step 2 – Define Backend Service

Service name: hospital-backend

Must include:

build: ./Backend

container_name

ports: map host 5000 → container 8080

depends_on: mongodb

environment variable:

MongoDB__ConnectionString=mongodb://hospital-mongodb:27017

🔹 Step 3 – Define Frontend Service

Service name: hospital-frontend

Must include:

build: ./Frontend

container_name

ports: 3000:80

depends_on: backend

🔹 Step 4 – Define Volume Section

Create named volume:

mongo-data


Attach to MongoDB service.

🌐 Networking Concept (Important)

Inside Docker network:

Backend connects to MongoDB using:

mongodb://hospital-mongodb:27017


Frontend browser connects to backend using:

http://localhost:5000/api

🧪 Final Docker Testing Steps

After writing Dockerfiles and docker-compose.yml:

🪜 Step 1 – Build
docker compose build

🪜 Step 2 – Run
docker compose up -d

🪜 Step 3 – Verify Running Containers
docker ps


You must see:

hospital-mongodb

hospital-backend

hospital-frontend

🪜 Step 4 – Test Backend

Open:

http://localhost:5000/swagger

🪜 Step 5 – Test Frontend

Open:

http://localhost:3000

🪜 Step 6 – MongoDB Compass

Connect:

mongodb://localhost:27017


Verify:

HospitalDB
  → Doctors (5)
  → Appointments (5)


###### ===================================================

🌍 ✅ FINAL TESTING URLS
🖥 Frontend
http://localhost:3000

⚙ Backend Swagger
http://localhost:5000/swagger

👨‍⚕️ Get Doctors API
http://localhost:5000/api/doctor

📅 Get Appointments API
http://localhost:5000/api/appointment

🗄 MongoDB Compass Connection String
mongodb://localhost:27017


Database name:

HospitalDB


Collections:

Doctors
Appointments

🐳 🚀 FINAL DOCKER COMMANDS (FRESH START)
🔴 STEP 1 — STOP EVERYTHING
docker compose down -v


Remove old images (optional clean reset):

docker system prune -a

🟢 STEP 2 — BUILD PROJECT
docker compose build

🟢 STEP 3 — START CONTAINERS
docker compose up -d

🟢 STEP 4 — CHECK RUNNING CONTAINERS
docker ps


You must see:

hospital-mongodb

hospital-backend

hospital-frontend

🟢 STEP 5 — CHECK LOGS (If Needed)

Backend logs:

docker logs hospital-backend


Frontend logs:

docker logs hospital-frontend


Mongo logs:

docker logs hospital-mongodb

🟢 STEP 6 — ADD 5 DOCTORS (Testing API)

Use Swagger OR use curl:

curl -X POST http://localhost:5000/api/doctor \
-H "Content-Type: application/json" \
-d '{"name":"Dr. Amit","specialization":"Cardiologist","phone":"9876543210"}'


Add 4 more doctors similarly.

🟢 STEP 7 — ADD 5 APPOINTMENTS
curl -X POST http://localhost:5000/api/appointment \
-H "Content-Type: application/json" \
-d '{"patientName":"Rahul","doctorName":"Dr. Amit","date":"2026-02-10"}'


Add 4 more appointments.

🟢 STEP 8 — VERIFY DATA

Doctors:

http://localhost:5000/api/doctor


Appointments:

http://localhost:5000/api/appointment


Frontend:

http://localhost:3000


Appointment page:

http://localhost:3000/appointment

🧠 INTERNAL DOCKER NETWORK INFO (Important)

Inside Docker:

Backend connects Mongo using:

mongodb://hospital-mongodb:27017


Frontend talks to backend using:

http://localhost:5000/api

🏁 FINAL SUCCESS CHECKLIST

✅ Swagger opens
✅ Doctors API returns JSON
✅ Appointment API returns JSON
✅ Frontend loads doctors
✅ Appointment form stores data
✅ Compass shows 5 Doctors + 5 Appointments



#### ===========================================================


Here are 5 complete doctor JSON records (same format as yours).
You can paste them one by one in Swagger → POST /api/doctor.

👨‍⚕️ Doctor 1
{
  "name": "Dr. Rahul",
  "specialization": "Pediatrician",
  "phone": "9876543212",
  "email": "rahul@hospital.com",
  "department": "Child Care",
  "qualification": "MBBS, MD",
  "experience": 5,
  "fees": 500,
  "availableDays": "Mon-Sat"
}

👩‍⚕️ Doctor 2
{
  "name": "Dr. Priya Sharma",
  "specialization": "Neurologist",
  "phone": "9876543213",
  "email": "priya@hospital.com",
  "department": "Neuro Sciences",
  "qualification": "MBBS, DM Neurology",
  "experience": 8,
  "fees": 900,
  "availableDays": "Mon-Fri"
}

👨‍⚕️ Doctor 3
{
  "name": "Dr. Amit Verma",
  "specialization": "Cardiologist",
  "phone": "9876543214",
  "email": "amit@hospital.com",
  "department": "Cardiology",
  "qualification": "MBBS, DM Cardiology",
  "experience": 10,
  "fees": 1200,
  "availableDays": "Mon-Sat"
}

👩‍⚕️ Doctor 4
{
  "name": "Dr. Neha Kapoor",
  "specialization": "Dermatologist",
  "phone": "9876543215",
  "email": "neha@hospital.com",
  "department": "Skin Care",
  "qualification": "MBBS, MD Dermatology",
  "experience": 6,
  "fees": 700,
  "availableDays": "Tue-Sat"
}

👨‍⚕️ Doctor 5
{
  "name": "Dr. Raj Malhotra",
  "specialization": "Orthopedic",
  "phone": "9876543216",
  "email": "raj@hospital.com",
  "department": "Orthopedics",
  "qualification": "MBBS, MS Orthopedics",
  "experience": 12,
  "fees": 1100,
  "availableDays": "Mon-Fri"
}

✅ After Adding

Check:

http://localhost:5000/api/doctor


Then refresh:

http://localhost:3000


Doctors should appear on frontend.
