import React, { useState } from 'react';
import { GoogleLogin } from '@react-oauth/google';
import { useAuth } from '../context/AuthContext';
import { useNavigate, Link } from 'react-router-dom';

const Login = () => {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [error, setError] = useState('');
    const { login, googleLogin } = useAuth();
    const navigate = useNavigate();

    const handleLogin = (e) => {
        e.preventDefault();
        const result = login(email, password);
        if (result.success) {
            navigate('/dashboard');
        } else {
            setError(result.error);
        }
    };

    return (
        <div className="min-h-screen flex items-center justify-center bg-gray-100">
            <div className="bg-white p-8 rounded-lg shadow-md w-full max-w-md">
                <h2 className="text-2xl font-bold mb-6 text-center text-gray-800">Login</h2>
                {error && <div className="bg-red-100 text-red-700 p-3 rounded mb-4 text-sm">{error}</div>}

                <form onSubmit={handleLogin} className="space-y-4">
                    <div>
                        <label className="block text-gray-700 text-sm font-bold mb-2">Email</label>
                        <input
                            type="email"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            className="w-full px-3 py-2 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-blue-500"
                            required
                        />
                    </div>
                    <div>
                        <label className="block text-gray-700 text-sm font-bold mb-2">Senha</label>
                        <input
                            type="password"
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            className="w-full px-3 py-2 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-blue-500"
                            required
                        />
                    </div>
                    <button
                        type="submit"
                        className="w-full bg-blue-600 text-white py-2 rounded hover:bg-blue-700 transition duration-200"
                    >
                        Entrar
                    </button>
                </form>

                <div className="mt-6 flex flex-col items-center">
                    <div className="w-full border-t border-gray-300 mb-4 relative">
                        <span className="bg-white px-2 absolute left-1/2 transform -translate-x-1/2 -top-3 text-gray-500 text-sm">
                            ou
                        </span>
                    </div>

                    <GoogleLogin
                        onSuccess={credentialResponse => {
                            const result = googleLogin(credentialResponse);
                            if (result.success) navigate('/dashboard');
                            else setError(result.error);
                        }}
                        onError={() => setError('Login Failed')}
                        useOneTap
                    />
                </div>

                <div className="mt-6 text-center text-sm">
                    <p className="text-gray-600">
                        Não tem uma conta?{' '}
                        <Link to="/signup" className="text-blue-600 hover:underline">
                            Criar conta
                        </Link>
                    </p>
                </div>
            </div>
        </div>
    );
};

export default Login;
