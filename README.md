# 🏥 Health Monitoring System (IoT + MERN Dashboard)

> 🚀 A **Real-Time IoT-Based Health Monitoring System** that tracks vital health parameters and visualizes them on a live web dashboard.

---

## 🔥 Overview

This project combines **IoT + Web Development** to monitor real-time health data such as:

- ❤️ Heart Rate (BPM)
- 🩸 Blood Oxygen Level (SpO2)
- 🌡️ Temperature
- 💧 Humidity

Data is collected using **ESP32 sensors**, processed through a **Node.js backend**, stored in **MongoDB**, and displayed on a **live dashboard**.

---

## ✨ Key Features

- 📡 Real-time data using ESP32  
- 📊 Live charts using Chart.js  
- ⚡ Fast backend using Node.js + Express  
- 💾 Data storage in MongoDB  
- 🌐 Responsive web dashboard  
- 🔄 Auto-updating real-time data  
- 🧪 Demo mode (works without hardware)  

---

## 🧠 System Architecture
ESP32 → WebSocket / HTTP → Node.js Backend → MongoDB → Frontend Dashboard

---

## 🖥️ Screenshots

### 🔹 Dashboard UI
### 🔹 Live Charts
### 🔹 Sensor Data Table
### 🔹 MongoDB Data
### 🔹 ESP32 Hardware Setup
### 🔹 Mobile View
<img width="1536" height="1024" alt="allscreenshot" src="https://github.com/user-attachments/assets/04cebbc0-54db-4c3a-a06f-0f6cb994bbf3" />
<img width="1536" height="1024" alt="2nd" src="https://github.com/user-attachments/assets/2bd0041c-37fd-4a21-a078-5425283a00b8" />



---

## 🛠️ Tech Stack

### 🔹 Hardware
- ESP32  
- DHT22 Sensor  
- Pulse Sensor  
- LCD 16x2 (I2C)  

### 🔹 Software
- Frontend: HTML, CSS, JavaScript, Chart.js  
- Backend: Node.js, Express.js  
- Database: MongoDB  
- Communication: WebSocket + REST API  

---

## 📁 Project Structure
health-monitoring-system/
│
├── backend/
├── frontend/
├── esp32/
├── assets/
├── README.md

---

## ⚙️ Setup Instructions

### 1️⃣ Clone Repository
git clone https://github.com/Rishikespandey/health-monitoring-system.git

cd health-monitoring-system

---

### 2️⃣ Backend Setup
cd backend
npm install
npm start

---

### 3️⃣ Frontend Setup
cd frontend
npm install
npm run dev

---

### 4️⃣ MongoDB Setup
- Create cluster in MongoDB Atlas  
- Add connection string in `.env`
MONGO_URI=your_mongodb_connection_string

---

### 5️⃣ ESP32 Setup (Optional)
- Upload code from `/esp32` folder  
- Update WiFi credentials  
- Connect sensors  

---

## 🧪 Demo Mode

✔️ Works without ESP32  
✔️ Generates dummy data  
✔️ Useful for testing  

---

## 🚀 Future Improvements

- 📱 Mobile App  
- 🔔 Alerts (SMS/Email)  
- ☁️ Cloud Deployment  
- 🤖 AI Health Prediction  

---

## 👨‍💻 Author

**Rishikesh Pandey**

---

## ⭐ Support

If you like this project:

⭐ Star the repo  
🔁 Fork it  
📢 Share it  

---
git add README.md
git commit -m "Updated README"
git push


