# Digital Library Management System 📚

A modern **Netflix-inspired** digital library application built with **React + Vite**, featuring a beautiful dark-themed interface for browsing and borrowing books. The project uses **JSON Server** as a mock REST API backend with **Axios** for seamless HTTP communication.

---

## ✨ Features

* ⚡ Fast development using **Vite**
* ⚛️ Built with **React 19**
* 🧭 Client-side routing using **React Router DOM**
* 🎨 Netflix-style dark theme with smooth animations
* 📚 Book browsing with hero carousel and grid layout
* 🔍 Search and filter functionality
* 📖 Borrow system with quantity tracking
* 🌐 **Axios** integration for REST API calls
* 🗄️ **JSON Server** mock backend
* 🎯 Icons powered by **React Icons** (Font Awesome)
* 🧹 Code quality enforced using **ESLint**
* 📱 Fully responsive design

---

## 🛠️ Tech Stack

| Category    | Technology                |
| ----------- | ------------------------- |
| Frontend    | React 19                  |
| Build Tool  | Vite                      |
| Styling     | Custom CSS (Netflix Theme)|
| Routing     | React Router DOM          |
| HTTP Client | **Axios**                 |
| Backend     | **JSON Server**           |
| Icons       | React Icons (FA)          |
| Linting     | ESLint                    |

---

## 📸 Screenshots

### 🏠 Home Page - Hero Section
![Home Page](./src/assets/screenshots/s1.png)

### 📚 New Books Collection
![New Books](./src/assets/screenshots/s2.png)

### 📖 All Books Grid
![All Books](./src/assets/screenshots/s3.png)

---

## 📂 Project Structure
```
digital-library/
│
├── public/
├── src/
│   ├── assets/
│   │   └── images/
│   ├── components/
│   │   ├── Home/
│   │   │   ├── Home.jsx
│   │   │   └── Home.css
│   │   ├── Navbar/
│   │   └── Footer/
│   ├── pages/
│   ├── routes/
│   ├── App.jsx
│   └── main.jsx
│
├── db.json
├── index.html
├── package.json
├── vite.config.js
└── README.md
```

---

## ⚙️ Installation & Setup

### 1️⃣ Clone the Repository
```bash
git clone https://github.com/yourusername/digital-library.git
cd digital-library
```

### 2️⃣ Install Dependencies
```bash
npm install
```

### 3️⃣ Install JSON Server (if not installed globally)
```bash
npm install -g json-server
```

### 4️⃣ Start JSON Server (Backend)

Open a terminal and run:
```bash
json-server --watch db.json --port 3000
```

You should see:
```
JSON Server started on PORT :3000
Press CTRL-C to stop
Watching db.json...

♡( ◡‿◡ )

Index:
http://localhost:3000/

Endpoints:
http://localhost:3000/users
http://localhost:3000/books
http://localhost:3000/borrow
```

### 5️⃣ Start React Development Server (Frontend)

Open a **new terminal** and run:
```bash
npm run dev
```

Application will run at:
```
http://localhost:5173
```

---

## 🌐 API Endpoints

The application uses **Axios** to communicate with these JSON Server endpoints:

| Method | Endpoint            | Description              |
| ------ | ------------------- | ------------------------ |
| GET    | `/books`            | Fetch all books          |
| GET    | `/books/:id`        | Fetch specific book      |
| POST   | `/books`            | Add new book             |
| PUT    | `/books/:id`        | Update book details      |
| DELETE | `/books/:id`        | Delete a book            |
| GET    | `/borrow`           | Fetch borrowed books     |
| POST   | `/borrow`           | Add borrowed book record |
| GET    | `/users`            | Fetch all users          |

---

## 🗄️ Database Structure (db.json)
```json
{
  "users": [],
  "books": [],
  "borrow": []
}
```

---

## 🏗️ Build for Production
```bash
npm run build
```

Preview the build:
```bash
npm run preview
```

---

## 🧪 Available Scripts

| Command              | Description                   |
| -------------------- | ----------------------------- |
| `npm run dev`        | Run React development server  |
| `npm run build`      | Build production app          |
| `npm run preview`    | Preview production build      |
| `npm run lint`       | Run ESLint                    |
| `json-server --watch db.json --port 3000` | Start mock API server |

---

## 🎨 Key Features Implementation

### 📡 Axios Integration
- Centralized API configuration
- Async/await for clean code
- Error handling for failed requests
- Real-time data fetching from JSON Server

### 📚 Book Management
- Hero carousel with featured books
- Horizontal scrollable new arrivals
- Grid layout for all books
- Hover animations on cards

### 🔖 Borrow System
- Track borrowed quantity per book
- Real-time availability status
- Disabled state for out-of-stock books
- "Add More" functionality for existing borrows

### 🎭 Netflix-Style UI
- Dark theme (#0f0f0f background)
- Smooth hover effects and transitions
- Hidden scrollbars for clean look
- Responsive card layouts

---

## 🔒 Environment Variables

No environment variables required for development.
JSON Server runs on `http://localhost:3000` by default.

---

## 🤝 Contributing

Contributions are welcome!

1. Fork the repository
2. Create a new branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

---

## 📝 License

This project is licensed under the MIT License.

---

## 🙏 Acknowledgments

- Design inspired by **Netflix UI**
- Icons from **React Icons** library
- Mock API powered by **JSON Server**
- HTTP requests handled by **Axios**

---
