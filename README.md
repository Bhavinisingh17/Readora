# Readora 📚

**Readora** is a MERN-stack book rental platform where users can explore books, browse different genres, view book details, and rent books.

The project aims to make book discovery and renting simple through a clean, user-friendly interface.

## 🚀 Features

### Currently Implemented
- Browse available books.
- View books by category and genre.
- Search and filter books.
- View individual book details.
- Display book information such as title, author, description, genre, language, and price.
- Upload and store book cover images.
- MongoDB database integration.
- REST API using Node.js and Express.js.
- Responsive frontend interface.

### Authentication (In Progress)
- User registration.
- User login.
- Password hashing using bcrypt.
- JWT-based authentication.
- HTTP-only cookies for authentication.
- React Context API for managing authentication state.
- Session restoration using a user profile endpoint.

## 🛠️ Tech Stack

| Technology | Purpose |
|---|---|
| React.js | Frontend |
| Vite | Frontend development server |
| Tailwind CSS | Styling |
| Node.js | Backend runtime |
| Express.js | REST API |
| MongoDB | Database |
| Mongoose | Database modelling |
| JWT | Authentication |
| bcryptjs | Password hashing |
| React Router | Navigation |

## 📁 Project Structure

```text
Readora/
│
├── client/
│   ├── public/
│   └── src/
│       ├── components/
│       ├── context/
│       │   └── authContext.jsx
│       ├── pages/
│       ├── services/
│       │   ├── authService.js
│       │   └── bookService.js
│       ├── App.jsx
│       └── main.jsx
│
└── server/
    ├── controller/
    │   └── authController.js
    ├── middleware/
    │   └── middleware.js
    ├── model/
    │   └── User.js
    ├── routes/
    │   └── authRoutes.js
    ├── uploads/
    ├── server.js
    └── .env
```

## ⚙️ Installation and Setup

### 1. Clone the repository

```bash
git clone YOUR_GITHUB_REPOSITORY_URL
cd Readora
```

### 2. Setup Backend

```bash
cd server
npm install
```

Create a `.env` file inside the server folder:

```env
PORT=5000
MONGO_URI=mongodb://127.0.0.1:27017/readora
JWT_SECRET=your_secret_key
```

Start the backend:

```bash
node server.js
```

Backend runs at:

`http://localhost:5000`

### 3. Setup Frontend

Open another terminal:

```bash
cd client
npm install
npm run dev
```

Frontend runs at:

`http://localhost:5173`

## 🔐 Authentication Flow

Readora uses cookie-based authentication.

1. A user registers or logs in.
2. The backend verifies the credentials.
3. Passwords are securely hashed using bcrypt.
4. A JWT is generated and stored in an HTTP-only cookie.
5. React Context API manages the authenticated user's state.
6. The `/api/auth/me` endpoint checks the existing session.

## 📚 Book Management

Books are stored in MongoDB and retrieved through REST API endpoints.

Users can browse books based on categories such as:

- Fiction
- Romance
- Mystery
- Self-Help
- Fantasy
- Biography

Book cover images are stored in the backend's uploads directory.

## 🔮 Future Improvements

- Complete authentication and session management.
- Book rental and return functionality.
- User profile and rental history.
- AI-based book recommendations using user interests.
- Personalized book discovery.
- Book reviews and ratings.
- Wishlist functionality.

## 👩‍💻 Developer

**Bhavini Singh**

MCA Student | Full-Stack Developer

- GitHub: [Bhavinisingh17](https://github.com/Bhavinisingh17)

---

*Readora – Discover stories. Explore books. Read more.*
