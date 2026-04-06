# 🛡️ Tourist Safety System

An intelligent, real-time safety platform designed to enhance **tourist security** using live tracking, emergency response, and smart monitoring.

---

## 🚨 Problem Statement

Tourists often face safety challenges in unfamiliar locations such as:

* Lack of real-time assistance during emergencies
* No centralized monitoring system
* Delayed response from authorities
* Difficulty in tracking missing or distressed tourists

---

## 💡 Solution

The Tourist Safety System provides a **real-time, scalable solution** that enables:

* Continuous location tracking
* Instant SOS alert system
* Live monitoring by authorities
* Digital identification of tourists

---

## 🎯 Objectives

* Improve tourist safety using technology
* Enable quick emergency response
* Provide real-time visibility to authorities
* Build a smart and scalable system

---

## 🧠 System Architecture

The system follows a **multi-layer architecture**:

1. 🌐 Frontend → collects user data and triggers actions
2. 🌐 Backend (Node.js) → processes requests
3. 🗄️ Database (MongoDB) → stores data
4. ⚡ Socket.IO → real-time communication
5. 💻 Admin Dashboard → monitors alerts

### 🔄 Flow

User → Frontend → Backend API → Database → WebSocket → Admin Dashboard

---

## 🔄 How It Works

1. User registers and gets a Digital Tourist ID
2. System handles location and activity tracking
3. In case of emergency, user presses **SOS button**
4. Alert is sent to backend server
5. Backend broadcasts alert using Socket.IO
6. Admin dashboard receives alert instantly
7. Authorities can respond immediately

---

## 🚀 Features

### 👤 User Side

* Secure Authentication (JWT)
* Real-time location handling
* Panic SOS Button
* Digital Tourist ID

### 🧑‍💼 Admin Side

* Live dashboard monitoring
* Emergency alert system
* Tourist tracking system
* Incident management

### ⚡ Core System

* Real-time updates using Socket.IO
* Scalable backend architecture
* Cross-platform support

---

## 🛠️ Tech Stack

**Frontend:** React.js / Next.js
**Backend:** Node.js, Express.js
**Database:** MongoDB
**Real-time:** Socket.IO
**Security:** JWT, Bcrypt

---

## ⚙️ Setup Instructions

### 1️⃣ Clone Repo

```bash
git clone https://github.com/mamidiakshith/Tourist_Safety.git
cd Tourist_Safety
```

### 2️⃣ Backend

```bash
cd backend
npm install
npm start
```

### 3️⃣ Frontend

```bash
cd frontend
npm install
npm start
```

---

## 🔌 API Endpoints

| Method | Endpoint           | Description   |
| ------ | ------------------ | ------------- |
| POST   | /api/auth/register | Register      |
| POST   | /api/auth/login    | Login         |
| GET    | /api/users         | Users         |
| GET    | /api/health        | Server status |

---

## 🎥 Demo Flow

* Start backend server
* Launch admin dashboard
* Trigger SOS alert
* Observe real-time update on dashboard

---

## 🌍 Real-World Impact

* Enhances safety in unknown regions
* Reduces emergency response time
* Helps authorities monitor tourists
* Supports smart city initiatives

---

## 🌟 Innovation Highlights

* Real-time SOS system using WebSockets
* Digital identity for tourists
* Multi-platform integration (Web)
* Scalable safety infrastructure

---

## 📈 Future Enhancements

* AI-based risk prediction
* Crime hotspot detection
* Voice-based emergency trigger
* Integration with police systems
* Offline emergency support

---
