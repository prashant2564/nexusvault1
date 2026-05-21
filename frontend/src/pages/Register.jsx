import React, { useState, useEffect } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { setCredentials } from '../redux/authSlice';
import { toast } from 'react-toastify';
import api from '../services/api';

const Register = () => {
    const [name, setName] = useState('');
    const [email, setEmail] = useState('');
    const [phone, setPhone] = useState('');
    const [password, setPassword] = useState('');
    const [confirmPassword, setConfirmPassword] = useState('');
    const [loading, setLoading] = useState(false);

    const dispatch = useDispatch();
    const navigate = useNavigate();
    const { search } = useLocation();

    const sp = new URLSearchParams(search);
    const redirect = sp.get('redirect') || '/';

    const { userInfo } = useSelector((state) => state.auth);

    useEffect(() => {
        if (userInfo) {
            navigate(redirect);
        }
    }, [navigate, redirect, userInfo]);

    const submitHandler = async (e) => {
        e.preventDefault();
        if (password !== confirmPassword) {
            toast.error('Passwords do not match');
            return;
        }

        setLoading(true);
        try {
            const { data } = await api.post('/users', { name, email, phone, password });
            dispatch(setCredentials(data));
            navigate(redirect);
            toast.success('Registration Successful');
        } catch (err) {
            toast.error(err?.response?.data?.message || err.error);
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="flex flex-col items-center justify-center min-h-[70vh] py-12 px-4 sm:px-6 lg:px-8">
            <Link to="/" className="mb-8">
                <span className="text-3xl font-bold tracking-tight text-gray-900 dark:text-white">
                    Nexus<span className="text-amazon-orange">Vault</span>
                </span>
            </Link>

            <div className="w-full max-w-md bg-white dark:bg-gray-800 rounded-lg shadow-md border border-gray-200 dark:border-gray-700 p-8">
                <h2 className="text-3xl font-medium mb-6">Create account</h2>

                <form onSubmit={submitHandler} className="space-y-4">
                    <div>
                        <label className="block text-sm font-medium mb-1">Your name</label>
                        <input
                            type="text"
                            required
                            placeholder="First and last name"
                            className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-md focus:outline-none focus:ring-1 focus:ring-amazon-orange focus:border-amazon-orange dark:bg-gray-700"
                            value={name}
                            onChange={(e) => setName(e.target.value)}
                        />
                    </div>

                    <div>
                        <label className="block text-sm font-medium mb-1">Email</label>
                        <input
                            type="email"
                            required
                            className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-md focus:outline-none focus:ring-1 focus:ring-amazon-orange focus:border-amazon-orange dark:bg-gray-700"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                        />
                    </div>

                    <div>
                        <label className="block text-sm font-medium mb-1">Mobile number</label>
                        <input
                            type="tel"
                            required
                            placeholder="Mobile number"
                            className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-md focus:outline-none focus:ring-1 focus:ring-amazon-orange focus:border-amazon-orange dark:bg-gray-700"
                            value={phone}
                            onChange={(e) => setPhone(e.target.value)}
                        />
                    </div>

                    <div>
                        <label className="block text-sm font-medium mb-1">Password</label>
                        <input
                            type="password"
                            required
                            placeholder="At least 6 characters"
                            className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-md focus:outline-none focus:ring-1 focus:ring-amazon-orange focus:border-amazon-orange dark:bg-gray-700"
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                        />
                        <p className="text-xs text-gray-500 mt-1 flex items-center gap-1">
                            <span className="text-blue-500">i</span> Passwords must be at least 6 characters.
                        </p>
                    </div>

                    <div>
                        <label className="block text-sm font-medium mb-1">Re-enter password</label>
                        <input
                            type="password"
                            required
                            className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-md focus:outline-none focus:ring-1 focus:ring-amazon-orange focus:border-amazon-orange dark:bg-gray-700"
                            value={confirmPassword}
                            onChange={(e) => setConfirmPassword(e.target.value)}
                        />
                    </div>

                    <button
                        type="submit"
                        disabled={loading}
                        className="w-full bg-amazon-yellow text-amazon-light py-2 rounded-md hover:bg-amazon-orange focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-amazon-orange font-medium mt-4"
                    >
                        {loading ? 'Creating...' : 'Continue'}
                    </button>
                </form>

                <p className="mt-6 text-xs text-gray-600 dark:text-gray-400">
                    By creating an account, you agree to NexusVault's <span className="text-blue-600 hover:underline cursor-pointer">Conditions of Use</span> and <span className="text-blue-600 hover:underline cursor-pointer">Privacy Notice</span>.
                </p>

                <div className="mt-8 pt-6 border-t border-gray-200 dark:border-gray-700">
                    <p className="text-sm">
                        Already have an account? <Link to={redirect ? `/login?redirect=${redirect}` : '/login'} className="text-blue-600 hover:text-amazon-orange hover:underline">Sign in ▾</Link>
                    </p>
                </div>
            </div>
        </div>
    );
};

export default Register;
