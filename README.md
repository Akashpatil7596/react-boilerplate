# React Auth Project Structure

## Folder Structure
```
src/
├── api/
│   ├── axios.js          # Axios instance configuration
│   └── authApi.js        # Authentication API calls
├── components/
│   ├── layout/
│   │   ├── Navbar.jsx    # Navigation bar
│   │   └── Layout.jsx    # Main layout wrapper
│   └── ProtectedRoute.jsx # Route protection component
├── context/
│   └── AuthContext.jsx   # Authentication context
├── pages/
│   ├── Home.jsx          # Public home page
│   ├── Login.jsx         # Login page
│   ├── Products.jsx      # Protected products page
│   └── NotFound.jsx      # 404 page
├── styles/
│   └── index.css         # Global styles
├── utils/
│   └── auth.js           # Auth utility functions
├── App.jsx               # Main app component with routes
└── main.jsx              # Entry point
```

## Installation Steps

1. Install dependencies:
```bash
npm install react-router-dom axios
```

2. Copy all files to your src/ folder

3. Update API_BASE_URL in `src/api/axios.js` with your backend URL

4. Run the app:
```bash
npm run dev
```

## Demo Credentials
- Email: demo@example.com
- Password: password123

## API Endpoints (Update these in authApi.js)
- POST /api/auth/login
- POST /api/auth/logout
- GET /api/auth/me
