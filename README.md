# 🎮 gamify-everything

A lightweight desktop application that transforms everyday goals into visual, trackable progress.

Built with a modern stack and designed for simplicity, **gamify-everything** helps you stay consistent by turning tasks into measurable progress bars.

---

## 🧠 Overview

**gamify-everything** is a flexible goal-tracking tool centered around a single concept:

> Anything measurable can be gamified.

Users create custom activities, define optional goals, and increment progress over time. Each activity is represented as a progress bar, providing immediate visual feedback and reinforcing consistency.

---

## ✨ Key Features

### 📊 Activity-Based Tracking
- Create and manage multiple activities
- Each activity tracks independent progress
- Fully customizable naming and structure

### 🎯 Flexible Goal System

Supports two tracking modes:

**Defined Goals**
- Set a maximum target (e.g. 100 AWS questions)

**Open-Ended Tracking**
- Track progress without a fixed limit (e.g. ongoing habits)

### ⚡ Quick Progress Updates
- Increment progress with minimal friction
- Designed for fast, repeatable interactions
- Encourages consistency through ease of use

### 🖥️ Desktop-First Experience
- Native Windows desktop application
- Offline-first design
- Fast and responsive UI

---

## 🏗️ Tech Stack

### Frontend
- React (Vite)
- TypeScript (optional but recommended)

### Desktop Framework
- Tauri  
  Lightweight native wrapper using the system webview

### Backend (Optional / Future)
- Python (for sync, APIs, or extended functionality)

---

## 🧱 Architecture


[ React Frontend ]
↓
[ Tauri Bridge API ]
↓
[ Rust Core (Tauri) ]
↓
[ Native OS (Windows) ]


- The application is primarily a React-based UI
- Tauri provides native system integration via a minimal Rust layer
- Rust is only used when necessary for system-level features

---

## 📦 Data Model

```json
{
  "id": "uuid",
  "name": "AWS Practice",
  "current": 45,
  "max": 100,
  "isOpenEnded": false,
  "createdAt": "timestamp"
}
🚀 Getting Started
Prerequisites
Node.js (v18+)
npm or yarn
Rust (required by Tauri)

Install Rust:
https://www.rust-lang.org/tools/install

Installation
git clone https://github.com/your-username/gamify-everything.git
cd gamify-everything
npm install
Development

Run the React app:

npm run dev

Run the desktop app:

npm run tauri dev
Build
npm run tauri build
🧪 MVP Scope
Create activities
Increment progress
Display progress bars
Persist data locally
🔮 Future Enhancements
🔔 Notifications and reminders
🧩 System tray integration
📈 Progress analytics and history
🏆 Achievements and milestones
☁️ Cloud synchronization
📱 Mobile companion app
💡 Design Philosophy

gamify-everything is intentionally minimal.

It avoids:

Overly complex productivity systems
Rigid habit structures

Instead, it focuses on:

Low friction interactions
Clear visual feedback
Flexible usage across any domain
📄 License

MIT License