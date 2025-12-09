import React from 'react';
import { useAuth } from '../context/AuthContext';
import { useNavigate } from 'react-router-dom';

const Dashboard = () => {
    const { user, logout } = useAuth();
    const navigate = useNavigate();

    const handleLogout = () => {
        logout();
        navigate('/login');
    };

    return (
        <div className="min-h-screen bg-gray-50">
            <nav className="bg-white shadow">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="flex justify-between h-16">
                        <div className="flex items-center">
                            <h1 className="text-xl font-bold text-gray-800">Meu App</h1>
                        </div>
                        <div className="flex items-center space-x-4">
                            <div className="flex items-center space-x-2">
                                {user?.picture && (
                                    <img src={user.picture} alt="Profile" className="h-8 w-8 rounded-full" />
                                )}
                                <span className="text-gray-700 font-medium">{user?.name}</span>
                            </div>
                            <button
                                onClick={handleLogout}
                                className="bg-red-500 text-white px-4 py-2 rounded hover:bg-red-600 text-sm transition duration-200"
                            >
                                Sair
                            </button>
                        </div>
                    </div>
                </div>
            </nav>

            <main className="max-w-7xl mx-auto py-10 px-4 sm:px-6 lg:px-8">
                <div className="bg-white overflow-hidden shadow rounded-lg">
                    <div className="px-4 py-5 sm:p-6">
                        <h2 className="text-2xl font-bold text-gray-900 mb-4">Bem-vindo, {user?.name}!</h2>
                        <p className="text-gray-600">
                            Este é o seu dashboard. Você está logado com sucesso.
                        </p>
                        <div className="mt-6 border-t pt-4">
                            <h3 className="text-lg font-medium text-gray-900">Seus dados:</h3>
                            <ul className="mt-2 text-gray-600">
                                <li>Email: {user?.email}</li>
                                <li>Login via: {user?.googleId ? 'Google' : 'Email/Senha'}</li>
                            </ul>
                        </div>
                    </div>
                </div>
            </main>
        </div>
    );
};

export default Dashboard;
