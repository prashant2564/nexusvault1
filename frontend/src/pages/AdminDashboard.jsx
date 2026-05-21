import React, { useEffect, useState } from 'react';
import { useSelector } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import { FaUsers, FaBoxOpen, FaMoneyBillWave, FaChartLine } from 'react-icons/fa';
import api from '../services/api';

const AdminDashboard = () => {
    const { userInfo } = useSelector((state) => state.auth);
    const navigate = useNavigate();

    const [stats, setStats] = useState({
        users: 0,
        products: 0,
        orders: 0,
        revenue: 0,
    });

    useEffect(() => {
        if (!userInfo || userInfo.role !== 'admin') {
            navigate('/');
            return;
        }

        const fetchStats = async () => {
            try {
                const [usersRes, productsRes, ordersRes] = await Promise.all([
                    api.get('/users'),
                    api.get('/products'),
                    api.get('/orders')
                ]);

                const users = usersRes.data.length;
                const products = productsRes.data.products?.length || 0;
                const orders = ordersRes.data;

                const revenue = orders.reduce((acc, order) => acc + order.totalPrice, 0);

                setStats({
                    users,
                    products,
                    orders: orders.length,
                    revenue,
                });

            } catch (error) {
                console.error('Failed to fetch stats', error);
            }
        };

        fetchStats();
    }, [userInfo, navigate]);

    const cards = [
        { title: 'Total Revenue', value: `₹${stats.revenue.toLocaleString('en-IN')}`, icon: <FaMoneyBillWave className="text-4xl text-green-500" />, bg: 'bg-green-50 dark:bg-green-900/20' },
        { title: 'Total Orders', value: stats.orders, icon: <FaChartLine className="text-4xl text-blue-500" />, bg: 'bg-blue-50 dark:bg-blue-900/20' },
        { title: 'Total Products', value: stats.products, icon: <FaBoxOpen className="text-4xl text-amazon-orange" />, bg: 'bg-orange-50 dark:bg-orange-900/20' },
        { title: 'Total Users', value: stats.users, icon: <FaUsers className="text-4xl text-purple-500" />, bg: 'bg-purple-50 dark:bg-purple-900/20' },
    ];

    return (
        <div className="max-w-7xl mx-auto">
            <h1 className="text-3xl font-bold mb-8">Admin Dashboard</h1>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
                {cards.map((card, index) => (
                    <div key={index} className={`rounded-xl shadow-sm border border-gray-200 dark:border-gray-700 p-6 flex items-center justify-between ${card.bg}`}>
                        <div>
                            <p className="text-sm font-medium text-gray-500 dark:text-gray-400 mb-1">{card.title}</p>
                            <h3 className="text-2xl font-bold text-gray-900 dark:text-white">{card.value}</h3>
                        </div>
                        {card.icon}
                    </div>
                ))}
            </div>

            <div className="bg-white dark:bg-gray-800 rounded-xl shadow-sm border border-gray-200 dark:border-gray-700 p-6">
                <div className="flex justify-between items-center mb-6">
                    <h2 className="text-xl font-bold">Quick Actions</h2>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    <button className="bg-gray-100 dark:bg-gray-700 hover:bg-gray-200 dark:hover:bg-gray-600 transition-colors p-4 rounded-lg flex flex-col items-center justify-center gap-2 border border-gray-200 dark:border-gray-600">
                        <FaBoxOpen className="text-2xl text-amazon-orange" />
                        <span className="font-medium">Manage Products</span>
                    </button>
                    <button className="bg-gray-100 dark:bg-gray-700 hover:bg-gray-200 dark:hover:bg-gray-600 transition-colors p-4 rounded-lg flex flex-col items-center justify-center gap-2 border border-gray-200 dark:border-gray-600">
                        <FaChartLine className="text-2xl text-blue-500" />
                        <span className="font-medium">Manage Orders</span>
                    </button>
                    <button className="bg-gray-100 dark:bg-gray-700 hover:bg-gray-200 dark:hover:bg-gray-600 transition-colors p-4 rounded-lg flex flex-col items-center justify-center gap-2 border border-gray-200 dark:border-gray-600">
                        <FaUsers className="text-2xl text-purple-500" />
                        <span className="font-medium">Manage Users</span>
                    </button>
                </div>
            </div>
        </div>
    );
};

export default AdminDashboard;
