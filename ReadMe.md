# 🚀 MiniCompete Monorepo

This is a **monorepo** containing the complete source code for the **MiniCompete Platform**, including both the **Frontend (React + Tailwind)** and **Backend (NestJS + Prisma + PostgreSQL)**.

The project allows users to browse competitions, register, access dashboards, and more — all built with a clean, modern architecture and scalable folder structure.

---

## 📂 **Project Structure**
```
/mini-compete/
│
├── frontend/              # React + Vite + Tailwind + Shadcn UI
│   ├── src/
│   ├── public/
│   ├── package.json
│   └── vite.config.js
│
├── nest-prisma/           # Backend (NestJS + Prisma + PostgreSQL)
│   ├── src/
│   ├── prisma/
│   ├── package.json
│   └── .env
│
├── README.md              # You are here
└── .gitignore             # node_modules ignored globally
```

---

## 🛠 **Tech Stack**

### **Frontend**
- React + Vite  
- Tailwind CSS  
- Shadcn UI  
- Axios  
- Zustand (optional state management)

### **Backend**
- NestJS  
- Prisma ORM  
- PostgreSQL  
- Passport JWT Auth  
- Class Validator + DTOs  

---

## ⚙️ **Prerequisites**

Make sure you have installed:

- **Node.js** (v18+ recommended)  
- **npm**  
- **PostgreSQL**  
- **Git**

---

## 📦 **Installation**

Since `node_modules` is ignored in the repo, the first step is:

### **Step 1: Install dependencies**

Open terminal in the project root and run:
```bash
cd frontend
npm i

cd ../nest-prisma
npm i
```

---

## 🗄 **Backend Setup (Nest + Prisma)**

### **Step 2: Configure PostgreSQL**

Create a database manually:
```sql
CREATE DATABASE mini_compete;
```

### **Step 3: Set up environment variables**

Inside `nest-prisma/`, create a `.env` file:
```env
DATABASE_URL="postgresql://postgres:YOUR_PASSWORD@localhost:5432/mini_compete?schema=public"
JWT_SECRET="your_jwt_secret"
```

### **Step 4: Run Prisma commands**
```bash
cd nest-prisma
npx prisma generate
npx prisma migrate dev --name init
```

---

## ▶️ **Running the Project**

### **Backend (NestJS)**

Open a terminal:
```bash
cd nest-prisma
npm run start:dev
```

Backend will start at:
```
http://localhost:8000
```

### **Frontend (React + Vite)**

Open another terminal:
```bash
cd frontend
npm run dev
```

Frontend will be available at:
```
http://localhost:3000
```

---

## 🎉 **You're Ready to Go!**

The project is now fully running with both frontend + backend linked properly. You can start building features, exploring APIs, or customizing the UI freely.

---

## 📝 **Additional Notes**

- Always keep backend and frontend running in **separate terminals**.
- Any new package should be installed inside the correct folder (`frontend` or `nest-prisma`).
- For schema changes → run `npx prisma migrate dev` again.
- Make sure PostgreSQL is running before starting the backend.

---

## 🤝 **Contributing**

Feel free to improve the code structure, add features, or enhance UI/UX.

---

## 📄 **License**

MIT License - Feel free to use this project for learning or commercial purposes.

---

**Built with ❤️ by the MiniCompete Team**