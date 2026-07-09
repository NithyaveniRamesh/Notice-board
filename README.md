# 📌 Notice Board Application

A full-stack Notice Board application built using **Next.js**, **Prisma ORM**, and **TiDB Cloud** that allows users to create, view, edit, and delete notices through a clean and responsive interface.

## 🚀 Live Demo

**Live Application:**  
https://notice-board-gamma-opal.vercel.app/

**GitHub Repository:**  
https://github.com/NithyaveniRamesh/Notice-board

---

# 📖 Project Overview

This application provides a simple notice management system where users can publish announcements with categories, priorities, publication dates, and optional images.

The project demonstrates:

- Full-stack web development
- REST API development
- Database integration using Prisma ORM
- Cloud-hosted MySQL database with TiDB Cloud
- Responsive UI using Tailwind CSS
- CRUD operations

---

# ✨ Features

- ✅ Create new notices
- ✅ View all notices
- ✅ Edit existing notices
- ✅ Delete notices
- ✅ Category selection
- ✅ Priority selection (Normal / Urgent)
- ✅ Publish date selection
- ✅ Optional image URL support
- ✅ Responsive design
- ✅ Server-side validation
- ✅ Persistent cloud database

---

# 🛠 Tech Stack

### Frontend

- Next.js
- React
- Tailwind CSS

### Backend

- Next.js API Routes
- Prisma ORM

### Database

- TiDB Cloud (MySQL Compatible)

### Deployment

- Vercel

---

# 📂 Project Structure

```
notice-board/
│
├── components/
│   ├── NoticeForm.js
│   └── NoticeList.js
│
├── lib/
│   └── prisma.js
│
├── pages/
│   ├── api/
│   │   └── notices/
│   │       ├── index.js
│   │       └── [id].js
│   │
│   └── index.js
│
├── prisma/
│   └── schema.prisma
│
└── README.md
```

---

# ⚙ Installation

Clone the repository

```bash
git clone https://github.com/NithyaveniRamesh/Notice-board.git
```

Move into the project

```bash
cd Notice-board
```

Install dependencies

```bash
npm install
```

Create a `.env` file

```env
DATABASE_URL="your_tidb_connection_string"
```

Generate Prisma Client

```bash
npx prisma generate
```

Push schema to database

```bash
npx prisma db push
```

Start the development server

```bash
npm run dev
```

Open

```
http://localhost:3000
```

---

# 🗄 Database Schema

```prisma
model Notice {
  id          Int      @id @default(autoincrement())
  title       String
  body        String
  category    String
  priority    String
  publishDate DateTime
  image       String?
  createdAt   DateTime @default(now())
}
```

---

# 📡 API Endpoints

## Get all notices

```
GET /api/notices
```

---

## Create notice

```
POST /api/notices
```

---

## Get single notice

```
GET /api/notices/:id
```

---

## Update notice

```
PUT /api/notices/:id
```

---

## Delete notice

```
DELETE /api/notices/:id
```

---

# 📷 Application Features

- Create notices with title, body, category, priority, publish date, and image.
- Edit existing notices.
- Delete notices.
- Responsive interface.
- Validation for required fields.
- Cloud-hosted persistent database.

---

# 🌐 Deployment

The application is deployed on **Vercel**.

Live URL:

https://notice-board-gamma-opal.vercel.app/

---

# 🔒 Environment Variables

Create a `.env` file with:

```env
DATABASE_URL="your_tidb_connection_string"
```

---

# 🧪 Testing

The application has been tested for:

- Create Notice
- Read Notices
- Update Notice
- Delete Notice
- Form Validation
- Responsive Layout
- Database Persistence
- Image URL Rendering

---

## AI Usage

AI tools (ChatGPT and Claude) were used to assist with:

- Planning the project structure
- Understanding Prisma and TiDB configuration
- Improving the user interface
- Debugging errors during development
- Refining the project documentation

All application logic, testing, integration, debugging, and final verification were reviewed and completed by me.

---

# 🚀 Future Improvements

Given additional development time, the following enhancements could be implemented:

- Search and filtering functionality
- Pagination for large datasets
- Authentication and user roles
- Rich text editor for notice content
- Image upload instead of image URLs
- Email notifications
- Toast notifications
- Notice expiration scheduling

---

# 👩‍💻 Author

**Nithyaveni Ramesh**

---

## 📄 License

This project was developed as part of a personal project.
