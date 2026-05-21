import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { savePaymentMethod } from '../redux/cartSlice';
import CheckoutSteps from '../components/CheckoutSteps';

const Payment = () => {
    const navigate = useNavigate();
    const cart = useSelector((state) => state.cart);
    const { shippingAddress } = cart;

    useEffect(() => {
        if (!shippingAddress?.address) {
            navigate('/shipping');
        }
    }, [navigate, shippingAddress]);

    const [paymentMethod, setPaymentMethod] = useState('Razorpay');

    const dispatch = useDispatch();

    const submitHandler = (e) => {
        e.preventDefault();
        dispatch(savePaymentMethod(paymentMethod));
        navigate('/placeorder');
    };

    return (
        <div className="max-w-2xl mx-auto py-8">
            <CheckoutSteps step1 step2 step3 />

            <div className="bg-white dark:bg-gray-800 rounded-lg shadow-sm border border-gray-200 dark:border-gray-700 p-8">
                <h1 className="text-3xl font-medium mb-6">Payment Method</h1>

                <form onSubmit={submitHandler} className="space-y-6">
                    <div>
                        <legend className="block text-sm font-medium mb-4">Select Method</legend>
                        <div className="space-y-3">
                            <div className="flex items-center">
                                <input
                                    type="radio"
                                    id="Razorpay"
                                    name="paymentMethod"
                                    value="Razorpay"
                                    checked={paymentMethod === 'Razorpay'}
                                    onChange={(e) => setPaymentMethod(e.target.value)}
                                    className="h-4 w-4 text-amazon-orange focus:ring-amazon-orange border-gray-300 dark:border-gray-600 dark:bg-gray-700"
                                />
                                <label htmlFor="Razorpay" className="ml-3 block text-sm font-medium">
                                    Razorpay (Credit Card / UPI / NetBanking)
                                </label>
                            </div>

                            <div className="flex items-center">
                                <input
                                    type="radio"
                                    id="COD"
                                    name="paymentMethod"
                                    value="COD"
                                    checked={paymentMethod === 'COD'}
                                    onChange={(e) => setPaymentMethod(e.target.value)}
                                    className="h-4 w-4 text-amazon-orange focus:ring-amazon-orange border-gray-300 dark:border-gray-600 dark:bg-gray-700"
                                />
                                <label htmlFor="COD" className="ml-3 block text-sm font-medium">
                                    Cash on Delivery (COD)
                                </label>
                            </div>
                        </div>
                    </div>

                    <button
                        type="submit"
                        className="w-full bg-amazon-yellow text-amazon-light py-2 rounded-md hover:bg-amazon-orange font-medium transition-colors mt-8"
                    >
                        Continue
                    </button>
                </form>
            </div>
        </div>
    );
};

export default Payment;
