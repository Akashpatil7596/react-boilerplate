# Complete Setup Guide

## 📁 Project Structure

```
react-auth-project/
├── src/
│   ├── api/
│   │   ├── axios.js              # Axios instance with interceptors
│   │   └── authApi.js            # Authentication API calls
│   ├── components/
│   │   ├── layout/
│   │   │   ├── Navbar.jsx        # Navigation component
│   │   │   └── Layout.jsx        # Main layout wrapper
│   │   └── ProtectedRoute.jsx    # Route protection HOC
│   ├── context/
│   │   └── AuthContext.jsx       # Global auth state
│   ├── pages/
│   │   ├── Home.jsx              # Public home page (/)
│   │   ├── Login.jsx             # Login page (/login)
│   │   ├── Products.jsx          # Protected page (/products)
│   │   └── NotFound.jsx          # 404 page
│   ├── utils/
│   │   └── auth.js               # Auth utility functions
│   ├── styles/
│   │   └── index.css             # Global styles
│   ├── App.jsx                   # Main app with routes
│   └── main.jsx                  # Entry point
├── index.html
├── package.json
├── vite.config.js
├── tailwind.config.js
└── postcss.config.js
```

## 🚀 Installation Steps

### 1. Install Dependencies

```bash
npm install
```

### 2. Create Environment File

```bash
cp .env.example .env
```

### 3. Run Development Server

```bash
npm run dev
```

The app will open at `http://localhost:3000`

## 🔑 Demo Credentials

-   **Email:** demo@example.com
-   **Password:** password123

## 📝 How It Works

### Authentication Flow

1. **Login Process:**

    - User enters credentials in Login page
    - `authApi.login()` sends request to backend (currently mocked)
    - On success: token saved to localStorage, user redirected
    - On failure: error message displayed

2. **Protected Routes:**

    - `/products` route wrapped in `<ProtectedRoute>`
    - Checks if user is authenticated
    - Redirects to `/login` if not authenticated
    - Saves attempted URL to redirect after login

3. **Logout Process:**
    - User clicks logout button
    - `authApi.logout()` called
    - Token and user data cleared from localStorage
    - User redirected to login page

### Key Components

#### AuthContext (`src/context/AuthContext.jsx`)

-   Global authentication state
-   Provides: `user`, `login`, `logout`, `isAuthenticated`, `loading`
-   Automatically checks for saved token on app load

#### ProtectedRoute (`src/components/ProtectedRoute.jsx`)

-   Wraps protected pages
-   Shows loading spinner while checking auth
-   Redirects to login if not authenticated

#### Axios Instance (`src/api/axios.js`)

-   Pre-configured axios instance
-   Automatically adds JWT token to requests
-   Handles 401 errors globally
-   Base URL from environment variable

## 🔧 Connecting to Real Backend

### Step 1: Update API Configuration

In `src/api/authApi.js`, change:

```javascript
const MOCK_MODE = false; // Set to false
```

### Step 2: Set Backend URL

In `.env`:

```
VITE_API_BASE_URL=http://your-backend-url.com/api
```

### Step 3: Backend API Endpoints Required

Your backend should implement these endpoints:

#### POST /api/auth/login

**Request:**

```json
{
    "email": "user@example.com",
    "password": "password123"
}
```

**Response:**

```json
{
    "token": "jwt-token-here",
    "user": {
        "id": 1,
        "email": "user@example.com",
        "name": "User Name"
    }
}
```

#### POST /api/auth/logout

**Headers:**

```
Authorization: Bearer {token}
```

**Response:**

```json
{
    "message": "Logged out successfully"
}
```

#### GET /api/auth/me

**Headers:**

```
Authorization: Bearer {token}
```

**Response:**

```json
{
    "id": 1,
    "email": "user@example.com",
    "name": "User Name"
}
```

## 🎯 Routes

| Route       | Type      | Description                             |
| ----------- | --------- | --------------------------------------- |
| `/`         | Public    | Home page (accessible to all)           |
| `/login`    | Public    | Login page (redirects if authenticated) |
| `/products` | Protected | Products page (requires authentication) |

## 🛠️ Adding New Routes

### Public Route

In `src/App.jsx`:

```jsx
<Route path="about" element={<About />} />
```

### Protected Route

In `src/App.jsx`:

```jsx
<Route
    path="dashboard"
    element={
        <ProtectedRoute>
            <Dashboard />
        </ProtectedRoute>
    }
/>
```

## 📦 Making API Calls

### In Components

```jsx
import axiosInstance from "../api/axios";

const MyComponent = () => {
    const fetchData = async () => {
        try {
            const response = await axiosInstance.get("/endpoint");
            console.log(response.data);
        } catch (error) {
            console.error("Error:", error);
        }
    };

    return <div>...</div>;
};
```

### Token Automatically Included

The axios interceptor automatically adds the token:

```
Authorization: Bearer {token}
```

## 🎨 Customization

### Change Theme Colors

In `tailwind.config.js`:

```javascript
theme: {
  extend: {
    colors: {
      primary: '#your-color',
    }
  }
}
```

### Add New Pages

1. Create page in `src/pages/`
2. Add route in `src/App.jsx`
3. Add navigation link in `src/components/layout/Navbar.jsx`

## 🧪 Testing

### Test Authentication

1. Visit `http://localhost:3000`
2. Click "Get Started" or "Login"
3. Use demo credentials
4. Try accessing `/products` before and after login

### Test Protected Routes

1. Open browser in incognito mode
2. Try to access `/products` directly
3. Should redirect to `/login`
4. After login, should redirect back to `/products`

## 📚 Best Practices Used

✅ Separation of concerns (API, components, pages, context)
✅ Protected routes with authentication check
✅ Token management with localStorage
✅ Axios interceptors for global error handling
✅ Loading states for better UX
✅ Environment variables for configuration
✅ Proper error handling
✅ Clean folder structure
✅ Reusable components

## 🐛 Troubleshooting

### "Module not found" errors

```bash
npm install
```

### Port 3000 already in use

Change port in `vite.config.js`:

```javascript
server: {
    port: 3001;
}
```

### API calls failing

1. Check VITE_API_BASE_URL in `.env`
2. Ensure backend is running
3. Check browser console for errors
4. Verify CORS settings on backend

## 🚀 Build for Production

```bash
npm run build
```

Output in `dist/` folder, ready to deploy!

## 📝 Next Steps

1. Connect to your real backend API
2. Add registration page
3. Implement password reset
4. Add more protected pages
5. Enhance error handling
6. Add form validation
7. Implement refresh token logic
8. Add user profile page

---

Happy coding! 🎉
