import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Eye, EyeOff, LogIn } from 'lucide-react';
import { useAuth } from '../hooks/useAuth';
import { useActivity } from '../context/ActivityContext';
import Input from '../components/Input';
import Button from '../components/Button';

const Login = () => {
    const [credentials, setCredentials] = useState({ username: '', password: '' });
    const [showPassword, setShowPassword] = useState(false);
    const [error, setError] = useState('');
    const [isLoading, setIsLoading] = useState(false);
    const navigate = useNavigate();
    const { login } = useAuth();
    const { logActivity } = useActivity();

    const handleChange = (e) => {
        const { name, value } = e.target;
        setCredentials(prev => ({ ...prev, [name]: value }));
        setError('');
    };

    const handleKeyDown = (e) => {
        if (e.key === 'Enter') {
            handleSubmit(e);
        }
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        if (!credentials.username || !credentials.password) {
            setError('Please enter both username and password.');
            return;
        }

        setIsLoading(true);
        setError('');

        try {
            await login(credentials.username, credentials.password);
            logActivity('Login', `User ${credentials.username} logged into the system.`);
            navigate('/list');
        } catch (err) {
            setError('Invalid username or password.');
            setIsLoading(false);
        }
    };

    return (
        <div className="min-h-screen flex items-center justify-center bg-gray-50 dark:bg-gray-900 p-4 transition-colors duration-200">
            <div className="max-w-md w-full bg-white dark:bg-gray-800 rounded-2xl shadow-xl overflow-hidden border border-gray-100 dark:border-gray-700">
                <div className="px-8 pt-8 pb-6 bg-blue-600 dark:bg-blue-700 text-white text-center transition-colors">
                    <div className="mx-auto w-12 h-12 bg-white/20 rounded-full flex items-center justify-center mb-4">
                        <LogIn size={24} className="text-white" />
                    </div>
                    <h2 className="text-2xl font-bold">Welcome Back</h2>
                    <p className="text-blue-100 mt-1 text-sm flex gap-1 justify-center">
                        Try <code className="bg-black/20 px-1 rounded">testuser</code> / <code className="bg-black/20 px-1 rounded">Test123</code>
                    </p>
                </div>

                <form onSubmit={handleSubmit} onKeyDown={handleKeyDown} className="p-8 space-y-6">
                    {error && (
                        <div className="bg-red-50 dark:bg-red-900/30 border-l-4 border-red-500 p-4 rounded-md">
                            <p className="text-sm text-red-700 dark:text-red-400">{error}</p>
                        </div>
                    )}

                    <div className="space-y-4">
                        <Input
                            label="Username"
                            name="username"
                            value={credentials.username}
                            onChange={handleChange}
                            placeholder="Enter testuser"
                            required
                        />

                        <div className="relative">
                            <Input
                                label="Password"
                                type={showPassword ? "text" : "password"}
                                name="password"
                                value={credentials.password}
                                onChange={handleChange}
                                placeholder="Enter Test123"
                                required
                            />
                            <button
                                type="button"
                                className="absolute right-3 top-[34px] text-gray-400 hover:text-gray-600 dark:hover:text-gray-200"
                                onClick={() => setShowPassword(!showPassword)}
                                tabIndex="-1" // Exclude from tab order for accessibility
                            >
                                {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                            </button>
                        </div>
                    </div>

                    <Button
                        type="submit"
                        className="w-full flex justify-center items-center gap-2 py-3 shadow-md"
                        disabled={isLoading || !credentials.username || !credentials.password}
                    >
                        {isLoading ? (
                            <>
                                <div className="animate-spin rounded-full h-5 w-5 border-2 border-white border-t-transparent"></div>
                                authenticating...
                            </>
                        ) : (
                            'Sign In'
                        )}
                    </Button>
                </form>
            </div>
        </div>
    );
};

export default Login;
