import React, { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import CheckoutSteps from '../components/CheckoutSteps';
import { toast } from 'react-toastify';
import api from '../services/api';
import { clearCartItems } from '../redux/cartSlice';

const PlaceOrder = () => {
    const navigate = useNavigate();
    const dispatch = useDispatch();
    const cart = useSelector((state) => state.cart);
    const [loading, setLoading] = useState(false);

    useEffect(() => {
        if (!cart.shippingAddress.address) {
            navigate('/shipping');
        } else if (!cart.paymentMethod) {
            navigate('/payment');
        }
    }, [cart.paymentMethod, cart.shippingAddress.address, navigate]);

    const placeOrderHandler = async () => {
        try {
            setLoading(true);
            const { data } = await api.post('/orders', {
                orderItems: cart.cartItems,
                shippingAddress: cart.shippingAddress,
                paymentMethod: cart.paymentMethod,
                itemsPrice: cart.itemsPrice,
                taxPrice: cart.taxPrice,
                totalPrice: cart.totalPrice,
            });
            dispatch(clearCartItems());
            navigate(`/order/${data._id}`);
        } catch (error) {
            toast.error(error?.response?.data?.message || error.message);
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="max-w-7xl mx-auto py-8">
            <CheckoutSteps step1 step2 step3 step4 />

            <div className="flex flex-col lg:flex-row gap-8 mt-8">
                <div className="lg:w-2/3 space-y-6">
                    {/* Shipping Address Summary */}
                    <div className="bg-white dark:bg-gray-800 rounded-lg shadow-sm border border-gray-200 dark:border-gray-700 p-6">
                        <h2 className="text-2xl font-medium mb-4">Shipping</h2>
                        <div className="text-gray-700 dark:text-gray-300">
                            <p className="mb-2"><strong>Address:</strong></p>
                            <p>
                                {cart.shippingAddress.address}, {cart.shippingAddress.city},{' '}
                                {cart.shippingAddress.postalCode}, {cart.shippingAddress.country}
                            </p>
                        </div>
                    </div>

                    {/* Payment Method Summary */}
                    <div className="bg-white dark:bg-gray-800 rounded-lg shadow-sm border border-gray-200 dark:border-gray-700 p-6">
                        <h2 className="text-2xl font-medium mb-4">Payment Method</h2>
                        <div className="text-gray-700 dark:text-gray-300">
                            <p className="mb-2"><strong>Method:</strong> {cart.paymentMethod}</p>
                        </div>
                    </div>

                    {/* Order Items Summary */}
                    <div className="bg-white dark:bg-gray-800 rounded-lg shadow-sm border border-gray-200 dark:border-gray-700 p-6">
                        <h2 className="text-2xl font-medium mb-4">Order Items</h2>
                        {cart.cartItems.length === 0 ? (
                            <div className="text-center p-4">Your cart is empty</div>
                        ) : (
                            <div className="divide-y divide-gray-200 dark:divide-gray-700">
                                {cart.cartItems.map((item, index) => (
                                    <div key={index} className="py-4 flex items-center gap-4">
                                        <div className="w-16 h-16 bg-gray-50 flex-shrink-0 rounded flex items-center justify-center p-1">
                                            <img src={item.images?.[0]?.url || 'https://placehold.co/100x100/png?text=No+Image'} alt={item.title} className="max-h-full mix-blend-multiply" />
                                        </div>
                                        <div className="flex-1">
                                            <Link to={`/product/${item.product}`} className="hover:text-amazon-orange text-lg font-medium line-clamp-1">
                                                {item.title}
                                            </Link>
                                        </div>
                                        <div className="text-right font-medium text-gray-700 dark:text-gray-300">
                                            {item.quantity} x ₹{item.price.toLocaleString('en-IN')} = <span className="font-bold">₹{(item.quantity * item.price).toLocaleString('en-IN')}</span>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        )}
                    </div>
                </div>

                {/* Order Summary Sidebar */}
                <div className="lg:w-1/3">
                    <div className="bg-white dark:bg-gray-800 rounded-lg shadow-sm border border-gray-200 dark:border-gray-700 p-6 sticky top-24">
                        <h2 className="text-2xl font-medium mb-6 pb-4 border-b dark:border-gray-700">Order Summary</h2>

                        <div className="space-y-4 text-gray-700 dark:text-gray-300">
                            <div className="flex justify-between">
                                <span>Items</span>
                                <span>₹{cart.itemsPrice.toLocaleString('en-IN')}</span>
                            </div>
                            <div className="flex justify-between">
                                <span>Shipping</span>
                                <span>Free</span>
                            </div>
                            <div className="flex justify-between">
                                <span>Tax (15%)</span>
                                <span>₹{cart.taxPrice.toLocaleString('en-IN')}</span>
                            </div>
                            <div className="flex justify-between font-bold text-xl pt-4 border-t dark:border-gray-700 text-gray-900 dark:text-white">
                                <span>Total</span>
                                <span>₹{cart.totalPrice.toLocaleString('en-IN')}</span>
                            </div>
                        </div>

                        <button
                            type="button"
                            className="w-full bg-amazon-yellow text-amazon-light py-3 rounded-md hover:bg-amazon-orange font-bold transition-colors mt-8 focus:outline-none focus:ring-2 focus:ring-amazon-orange focus:ring-offset-2 disabled:opacity-50"
                            disabled={cart.cartItems.length === 0 || loading}
                            onClick={placeOrderHandler}
                        >
                            {loading ? 'Processing...' : 'Place Order'}
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default PlaceOrder;
