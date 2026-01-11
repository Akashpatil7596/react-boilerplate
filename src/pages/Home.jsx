import { Link } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

const Home = () => {
    const { isAuthenticated } = useAuth();

    return (
        <div className="text-center">
            <div className="max-w-4xl mx-auto">
                <h1 className="text-5xl font-bold text-gray-900 mb-6">Welcome to MyApp</h1>

                <p className="text-xl text-gray-600 mb-8">A modern React application with authentication and protected routes</p>

                <div className="grid md:grid-cols-3 gap-6 mb-12">
                    <div className="bg-white p-6 rounded-lg shadow-md">
                        <div className="text-4xl mb-4">🔐</div>
                        <h3 className="text-lg font-semibold mb-2">Secure Auth</h3>
                        <p className="text-gray-600 text-sm">JWT-based authentication with protected routes</p>
                    </div>

                    <div className="bg-white p-6 rounded-lg shadow-md">
                        <div className="text-4xl mb-4">⚡</div>
                        <h3 className="text-lg font-semibold mb-2">Fast & Modern</h3>
                        <p className="text-gray-600 text-sm">Built with React, Vite, and best practices</p>
                    </div>

                    <div className="bg-white p-6 rounded-lg shadow-md">
                        <div className="text-4xl mb-4">🎨</div>
                        <h3 className="text-lg font-semibold mb-2">Clean Design</h3>
                        <p className="text-gray-600 text-sm">Beautiful UI with Tailwind CSS</p>
                    </div>
                </div>

                {!isAuthenticated ? (
                    <div className="space-x-4">
                        <Link to="/login" className="inline-block bg-blue-600 hover:bg-blue-700 text-white px-8 py-3 rounded-lg font-semibold transition">
                            Get Started
                        </Link>
                    </div>
                ) : (
                    <div>
                        <Link to="/products" className="inline-block bg-blue-600 hover:bg-blue-700 text-white px-8 py-3 rounded-lg font-semibold transition">
                            View Products
                        </Link>
                    </div>
                )}

                <div className="mt-12 p-6 bg-blue-50 rounded-lg">
                    <h3 className="text-lg font-semibold mb-2">Demo Credentials</h3>
                    <p className="text-gray-700">
                        <strong>Email:</strong> demo@example.com
                        <br />
                        <strong>Password:</strong> password123
                    </p>
                </div>
            </div>
        </div>
    );
};

export default Home;
