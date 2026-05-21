import React, { useState, useEffect } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import { toast } from 'react-toastify';
import api from '../services/api';
import { setCredentials } from '../redux/authSlice';
import { FaUser, FaBox, FaCog } from 'react-icons/fa';

const Profile = () => {
    const [name, setName] = useState('');
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [confirmPassword, setConfirmPassword] = useState('');
    const [orders, setOrders] = useState([]);
    const [loadingOrders, setLoadingOrders] = useState(true);

    const { userInfo } = useSelector((state) => state.auth);
    const dispatch = useDispatch();
    const navigate = useNavigate();

    useEffect(() => {
        if (!userInfo) {
            navigate('/login');
        } else {
            setName(userInfo.name);
            setEmail(userInfo.email);
            fetchMyOrders();
        }
    }, [userInfo, navigate]);

    const fetchMyOrders = async () => {
        try {
            const { data } = await api.get('/orders/myorders');
            setOrders(data);
        } catch (err) {
            console.error(err);
        } finally {
            setLoadingOrders(false);
        }
    };

    const submitHandler = async (e) => {
        e.preventDefault();
        if (password !== confirmPassword) {
            toast.error('Passwords do not match');
            return;
        }
        try {
            const { data } = await api.put('/users/profile', { name, email, password });
            dispatch(setCredentials(data));
            toast.success('Profile Updated Successfully');
            setPassword('');
            setConfirmPassword('');
        } catch (err) {
            toast.error(err?.response?.data?.message || err.message);
        }
    };

    return (
        <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-8">
            {/* Sidebar */}
            <div className="md:col-span-1">
                <div className="bg-white dark:bg-gray-800 rounded-lg shadow-sm border border-gray-200 dark:border-gray-700 p-6 sticky top-24">
                    <div className="flex items-center gap-4 mb-6 pb-6 border-b border-gray-200 dark:border-gray-700">
                        <div className="h-16 w-16 bg-amazon-orange text-white rounded-full flex items-center justify-center text-2xl font-bold">
                            {userInfo?.name?.charAt(0)}
                        </div>
                        <div>
                            <p className="text-gray-500 text-sm">Hello,</p>
                            <h2 className="text-xl font-bold">{userInfo?.name}</h2>
                        </div>
                    </div>
                    <ul className="space-y-4">
                        <li>
                            <button className="flex items-center gap-3 text-amazon-orange font-medium w-full text-left">
                                <FaUser /> Account Settings
                            </button>
                        </li>
                        <li>
                            <button className="flex items-center gap-3 text-gray-600 dark:text-gray-400 hover:text-amazon-orange w-full text-left transition-colors">
                                <FaBox /> Your Orders
                            </button>
                        </li>
                        {userInfo?.role === 'admin' && (
                            <li>
                                <button onClick={() => navigate('/admin/dashboard')} className="flex items-center gap-3 text-gray-600 dark:text-gray-400 hover:text-amazon-orange w-full text-left transition-colors">
                                    <FaCog /> Admin Dashboard
                                </button>
                            </li>
                        )}
                    </ul>
                </div>
            </div>

            {/* Main Content */}
            <div className="md:col-span-3 space-y-8">
                {/* Profile Update Form */}
                <div className="bg-white dark:bg-gray-800 rounded-lg shadow-sm border border-gray-200 dark:border-gray-700 p-6 md:p-8">
                    <h2 className="text-2xl font-bold mb-6 border-b border-gray-200 dark:border-gray-700 pb-2">Update Profile</h2>
                    <form onSubmit={submitHandler} className="max-w-md space-y-4">
                        <div>
                            <label className="block text-sm font-medium mb-1">Name</label>
                            <input
                                type="text"
                                className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-md focus:ring-amazon-orange focus:border-amazon-orange bg-transparent"
                                value={name}
                                onChange={(e) => setName(e.target.value)}
                            />
                        </div>
                        <div>
                            <label className="block text-sm font-medium mb-1">Email Address</label>
                            <input
                                type="email"
                                className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-md focus:ring-amazon-orange focus:border-amazon-orange bg-transparent"
                                value={email}
                                onChange={(e) => setEmail(e.target.value)}
                            />
                        </div>
                        <div>
                            <label className="block text-sm font-medium mb-1">New Password</label>
                            <input
                                type="password"
                                placeholder="Leave blank to keep current"
                                className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-md focus:ring-amazon-orange focus:border-amazon-orange bg-transparent"
                                value={password}
                                onChange={(e) => setPassword(e.target.value)}
                            />
                        </div>
                        <div>
                            <label className="block text-sm font-medium mb-1">Confirm Password</label>
                            <input
                                type="password"
                                placeholder="Leave blank to keep current"
                                className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-md focus:ring-amazon-orange focus:border-amazon-orange bg-transparent"
                                value={confirmPassword}
                                onChange={(e) => setConfirmPassword(e.target.value)}
                            />
                        </div>
                        <button type="submit" className="bg-amazon-yellow text-amazon-light py-2 px-6 rounded-md hover:bg-amazon-orange font-medium transition-colors">
                            Update Details
                        </button>
                    </form>
                </div>

                {/* Order History */}
                <div className="bg-white dark:bg-gray-800 rounded-lg shadow-sm border border-gray-200 dark:border-gray-700 p-6 md:p-8">
                    <h2 className="text-2xl font-bold mb-6 border-b border-gray-200 dark:border-gray-700 pb-2">Order History</h2>

                    {loadingOrders ? (
                        <p className="text-gray-500">Loading orders...</p>
                    ) : orders.length === 0 ? (
                        <div className="text-center py-8">
                            <FaBox className="mx-auto text-4xl text-gray-300 mb-4" />
                            <p className="text-lg text-gray-500">You haven't placed any orders yet.</p>
                        </div>
                    ) : (
                        <div className="overflow-x-auto">
                            <table className="w-full text-left border-collapse">
                                <thead>
                                    <tr className="border-b border-gray-200 dark:border-gray-700 text-sm uppercase text-gray-500">
                                        <th className="py-3 font-medium">Order ID</th>
                                        <th className="py-3 font-medium">Date</th>
                                        <th className="py-3 font-medium">Total</th>
                                        <th className="py-3 font-medium">Paid</th>
                                        <th className="py-3 font-medium">Delivered</th>
                                    </tr>
                                </thead>
                                <tbody className="divide-y divide-gray-200 dark:divide-gray-700 text-sm">
                                    {orders.map((order) => (
                                        <tr key={order._id} className="hover:bg-gray-50 dark:hover:bg-gray-750 transition-colors">
                                            <td className="py-4 font-mono">{order._id.substring(0, 10)}...</td>
                                            <td className="py-4">{order.createdAt.substring(0, 10)}</td>
                                            <td className="py-4">₹{order.totalPrice.toLocaleString('en-IN')}</td>
                                            <td className="py-4">
                                                {order.paymentStatus === 'Paid' ? (
                                                    <span className="text-green-600 bg-green-100 dark:bg-green-900/30 px-2 py-1 rounded text-xs font-bold">Paid</span>
                                                ) : (
                                                    <span className="text-red-600 bg-red-100 dark:bg-red-900/30 px-2 py-1 rounded text-xs font-bold">Pending</span>
                                                )}
                                            </td>
                                            <td className="py-4">
                                                {order.orderStatus === 'Delivered' ? (
                                                    <span className="text-green-600 bg-green-100 dark:bg-green-900/30 px-2 py-1 rounded text-xs font-bold">Delivered</span>
                                                ) : (
                                                    <span className="text-yellow-600 bg-yellow-100 dark:bg-yellow-900/30 px-2 py-1 rounded text-xs font-bold">{order.orderStatus}</span>
                                                )}
                                            </td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
};

export default Profile;
