import React from 'react';
import { Link } from 'react-router-dom';

const CheckoutSteps = ({ step1, step2, step3, step4 }) => {
    return (
        <div className="flex justify-center mb-8">
            <nav aria-label="Progress">
                <ol className="flex items-center">
                    <li className={`${step1 ? 'text-amazon-orange' : 'text-gray-400'} pr-8 relative`}>
                        {step1 ? (
                            <Link to="/login" className="font-bold hover:underline">Sign In</Link>
                        ) : (
                            <span className="font-medium cursor-not-allowed">Sign In</span>
                        )}
                        <span className="h-0.5 w-6 bg-gray-300 absolute top-1/2 -right-1"></span>
                    </li>
                    <li className={`${step2 ? 'text-amazon-orange' : 'text-gray-400'} px-8 relative`}>
                        {step2 ? (
                            <Link to="/shipping" className="font-bold hover:underline">Shipping</Link>
                        ) : (
                            <span className="font-medium cursor-not-allowed">Shipping</span>
                        )}
                        <span className="h-0.5 w-6 bg-gray-300 absolute top-1/2 -right-1"></span>
                    </li>
                    <li className={`${step3 ? 'text-amazon-orange' : 'text-gray-400'} px-8 relative`}>
                        {step3 ? (
                            <Link to="/payment" className="font-bold hover:underline">Payment</Link>
                        ) : (
                            <span className="font-medium cursor-not-allowed">Payment</span>
                        )}
                        <span className="h-0.5 w-6 bg-gray-300 absolute top-1/2 -right-1"></span>
                    </li>
                    <li className={`${step4 ? 'text-amazon-orange' : 'text-gray-400'} pl-8`}>
                        {step4 ? (
                            <Link to="/placeorder" className="font-bold hover:underline">Place Order</Link>
                        ) : (
                            <span className="font-medium cursor-not-allowed">Place Order</span>
                        )}
                    </li>
                </ol>
            </nav>
        </div>
    );
};

export default CheckoutSteps;
