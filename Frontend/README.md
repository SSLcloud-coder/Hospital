# 🏥 Mera Hospital Frontend (React)

This is the frontend for **Mera Hospital**, built using **React.js**.\
It provides a clean and responsive UI for hospital information, doctor
details, and appointment booking.

------------------------------------------------------------------------

## 🚀 Setup Instructions

### 1️⃣ Prerequisites

Make sure the following are installed on your system:

-   Node.js (LTS Version) → https://nodejs.org/
-   npm (comes with Node.js)

To verify installation:

    node -v
    npm -v

------------------------------------------------------------------------

### 2️⃣ Clone the Repository

    git clone https://github.com/your-repo/mera-hospital-frontend.git
    cd mera-hospital-frontend

------------------------------------------------------------------------

### 3️⃣ Install Dependencies

    npm install

------------------------------------------------------------------------

### 4️⃣ Start Development Server

    npm start

App will run on:

    http://localhost:3000

------------------------------------------------------------------------

### 5️⃣ Create Production Build

    npm run build

This will generate a build/ folder ready for production deployment.

------------------------------------------------------------------------

## 🐳 Run with Docker

### Build Docker Image

    docker build -t mera-hospital .

### Run Docker Container

    docker run -d -p 8080:80 --name hospital-app mera-hospital

Open in browser:

    http://localhost:8080

------------------------------------------------------------------------

## 📁 Project Structure

📂 mera-hospital-frontend ├── 📂 public │ ├── index.html │ ├── logo.png
│ ├── manifest.json │ ├── robots.txt │ ├── 📂 src │ ├── 📂 components │
│ ├── Header.js │ │ ├── Footer.js │ │ └── DoctorCard.js │ │ │ ├── 📂
pages │ │ ├── Home.js │ │ ├── AboutUs.js │ │ ├── ContactUs.js │ │ ├──
ContactUs.css │ │ └── AddAppointment.js │ │ │ ├── App.js │ ├── App.css │
├── index.js │ └── index.css │ ├── Dockerfile ├── package.json └──
README.md

------------------------------------------------------------------------

## 🌟 Features

-   Multi-page routing (React Router)
-   Appointment booking form
-   Clean UI design
-   Reusable components
-   Dockerized for production
-   Production-ready Nginx build

------------------------------------------------------------------------

## 🔧 Technologies Used

-   React.js
-   React Router DOM
-   HTML5 / CSS3
-   Docker
-   Nginx

------------------------------------------------------------------------

## 📌 Future Improvements

-   Backend Integration (Node.js / Express)
-   Database (MySQL / MongoDB)
-   Authentication (Login/Register)
-   Admin Dashboard
-   SSL / HTTPS Deployment
-   CI/CD Integration

------------------------------------------------------------------------

## 👨‍💻 Author

Developed for learning and real-world project practice.
