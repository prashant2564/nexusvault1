import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { useSelector } from 'react-redux';
import { toast } from 'react-toastify';
import api from '../services/api';
import Loader from '../components/Loader';

const OrderDetails = () => {
    const { id: orderId } = useParams();
    const [order, setOrder] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');
    const [sdkReady, setSdkReady] = useState(false);
    const { userInfo } = useSelector((state) => state.auth);

    useEffect(() => {
        const fetchOrder = async () => {
            try {
                const { data } = await api.get(`/orders/${orderId}`);
                setOrder(data);
                setLoading(false);
            } catch (err) {
                setError(err?.response?.data?.message || err.message);
                setLoading(false);
            }
        };

        if (!order || order._id !== orderId) {
            fetchOrder();
        } else if (!order.isPaid) {
            if (!window.Razorpay) {
                const script = document.createElement('script');
                script.src = 'https://checkout.razorpay.com/v1/checkout.js';
                script.async = true;
                script.onload = () => setSdkReady(true);
                document.body.appendChild(script);
            } else {
                setSdkReady(true);
            }
        }
    }, [order, orderId]);

    const handlePayment = async () => {
        try {
            const { data: orderResponse } = await api.post(`/orders/${orderId}/pay`);

            const options = {
                key: import.meta.env.VITE_RAZORPAY_KEY_ID || 'rzp_test_dummy_key',
                amount: orderResponse.amount,
                currency: 'INR',
                name: 'NexusVault',
                description: 'Order Payment',
                order_id: orderResponse.id,
                handler: async function (response) {
                    try {
                        await api.post(`/orders/${orderId}/verify`, {
                            razorpay_order_id: response.razorpay_order_id,
                            razorpay_payment_id: response.razorpay_payment_id,
                            razorpay_signature: response.razorpay_signature
                        });
                        toast.success('Payment Successful');
                        window.location.reload();
                    } catch (err) {
                        toast.error('Payment Verification Failed');
                    }
                },
                prefill: {
                    name: userInfo.name,
                    email: userInfo.email,
                },
                theme: {
                    color: '#ff9900'
                }
            };

            const rzp1 = new window.Razorpay(options);
            rzp1.on('payment.failed', function (response) {
                toast.error(response.error.description);
            });
            rzp1.open();
        } catch (error) {
            toast.error(error?.response?.data?.message || error.message);
        }
    };

    if (loading) return <Loader />;
    if (error) return <div className="text-red-500">{error}</div>;

    return (
        <div className="max-w-7xl mx-auto py-8">
            <h1 className="text-3xl font-bold mb-8">Order {order._id}</h1>

            <div className="flex flex-col md:flex-row gap-8">
                <div className="md:w-2/3 space-y-6">
                    <div className="bg-white dark:bg-gray-800 p-6 rounded-lg shadow">
                        <h2 className="text-xl font-bold mb-4">Shipping</h2>
                        <p><strong>Name:</strong> {order.user.name}</p>
                        <p><strong>Email:</strong> <a href={`mailto:${order.user.email}`} className="text-blue-500">{order.user.email}</a></p>
                        <p>
                            <strong>Address:</strong> {order.shippingAddress.address}, {order.shippingAddress.city},{' '}
                            {order.shippingAddress.postalCode}, {order.shippingAddress.country}
                        </p>
                        {order.isDelivered ? (
                            <div className="mt-4 p-4 bg-green-100 text-green-800 rounded">Delivered on {order.deliveredAt}</div>
                        ) : (
                            <div className="mt-4 p-4 bg-yellow-100 text-yellow-800 rounded">Not Delivered</div>
                        )}
                    </div>

                    <div className="bg-white dark:bg-gray-800 p-6 rounded-lg shadow">
                        <h2 className="text-xl font-bold mb-4">Payment Method</h2>
                        <p><strong>Method:</strong> {order.paymentMethod}</p>
                        {order.paymentStatus === 'Paid' ? (
                            <div className="mt-4 p-4 bg-green-100 text-green-800 rounded">Paid on {order.paymentResult?.update_time.substring(0, 10)}</div>
                        ) : (
                            <div className="mt-4 p-4 bg-yellow-100 text-yellow-800 rounded">Not Paid</div>
                        )}
                    </div>

                    <div className="bg-white dark:bg-gray-800 p-6 rounded-lg shadow">
                        <h2 className="text-xl font-bold mb-4">Order Items</h2>
                        <div className="divide-y divide-gray-200 dark:divide-gray-700">
                            {order.orderItems.map((item, index) => (
                                <div key={index} className="py-4 flex items-center gap-4">
                                    <div className="w-16 h-16 bg-gray-50 flex-shrink-0 rounded flex items-center justify-center p-1">
                                        <img src={item.image || item.images?.[0]?.url || 'https://placehold.co/100x100/png?text=No+Image'} alt={item.title} className="max-h-full mix-blend-multiply" />
                                    </div>
                                    <div className="flex-1">
                                        <Link to={`/product/${item.product}`} className="hover:text-amazon-orange font-medium">
                                            {item.title}
                                        </Link>
                                    </div>
                                    <div className="font-medium">
                                        {item.quantity} x ₹{item.price.toLocaleString('en-IN')} = ₹{(item.quantity * item.price).toLocaleString('en-IN')}
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>

                <div className="md:w-1/3">
                    <div className="bg-white dark:bg-gray-800 p-6 rounded-lg shadow sticky top-24">
                        <h2 className="text-xl font-bold mb-4 border-b pb-4">Order Summary</h2>
                        <div className="space-y-4">
                            <div className="flex justify-between">
                                <span>Total</span>
                                <span className="font-bold">₹{order.totalPrice.toLocaleString('en-IN')}</span>
                            </div>

                            {order.paymentStatus !== 'Paid' && order.paymentMethod === 'Razorpay' && (
                                <div className="pt-4 border-t dark:border-gray-700">
                                    <button
                                        className="w-full bg-amazon-yellow text-amazon-light py-2 rounded font-bold hover:bg-amazon-orange transition"
                                        onClick={handlePayment}
                                        disabled={!sdkReady}
                                    >
                                        Pay Now
                                    </button>
                                </div>
                            )}
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default OrderDetails;
