import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { addToCart, removeFromCart } from '../redux/cartSlice';
import { FaTrash } from 'react-icons/fa';

const Cart = () => {
    const navigate = useNavigate();
    const dispatch = useDispatch();

    const { cartItems, totalPrice, itemsPrice, taxPrice } = useSelector((state) => state.cart);

    const addToCartHandler = (item, quantity) => {
        dispatch(addToCart({ ...item, quantity }));
    };

    const removeFromCartHandler = (id) => {
        dispatch(removeFromCart(id));
    };

    const checkoutHandler = () => {
        navigate('/login?redirect=/shipping');
    };

    return (
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row gap-8">
            <div className="md:w-3/4">
                <h1 className="text-3xl font-medium mb-6">Shopping Cart</h1>
                {cartItems.length === 0 ? (
                    <div className="bg-gray-100 dark:bg-gray-800 p-8 rounded-lg text-center">
                        <h2 className="text-2xl font-medium mb-4">Your NexusVault Cart is empty.</h2>
                        <Link to="/" className="text-amazon-orange hover:underline">Continue Shopping</Link>
                    </div>
                ) : (
                    <div className="bg-white dark:bg-gray-800 rounded-lg shadow-sm border border-gray-200 dark:border-gray-700 divide-y divide-gray-200 dark:divide-gray-700">
                        <div className="hidden md:flex justify-end p-4 text-sm text-gray-500">
                            Price
                        </div>
                        {cartItems.map((item) => (
                            <div key={item.product} className="p-6 flex flex-col sm:flex-row gap-6">
                                <div className="sm:w-32 flex-shrink-0 bg-gray-50 dark:bg-gray-900 rounded-md p-2 flex items-center justify-center">
                                    <Link to={`/product/${item.product}`}>
                                        <img src={item.images?.[0]?.url || 'https://placehold.co/200x200/png?text=No+Image'} alt={item.title} className="max-h-24 mix-blend-multiply dark:mix-blend-normal object-contain" />
                                    </Link>
                                </div>
                                <div className="flex-1 flex flex-col justify-between">
                                    <div className="flex justify-between">
                                        <div>
                                            <Link to={`/product/${item.product}`} className="text-lg font-medium hover:text-amazon-orange line-clamp-2">
                                                {item.title}
                                            </Link>
                                            <p className="text-sm text-green-600 dark:text-green-500 mt-1">In Stock</p>
                                            <img src="https://m.media-amazon.com/images/G/31/marketing/fba/fba-badge_18px._CB485936079_.png" alt="fulfilled" className="h-4 mt-1 filter dark:invert" />
                                        </div>
                                        <div className="text-right ml-4">
                                            <p className="text-xl font-bold">₹{item.price.toLocaleString('en-IN')}</p>
                                        </div>
                                    </div>
                                    <div className="flex items-center gap-4 mt-4">
                                        <div className="flex items-center bg-gray-100 dark:bg-gray-700 rounded-md">
                                            <select
                                                value={item.quantity}
                                                onChange={(e) => addToCartHandler(item, Number(e.target.value))}
                                                className="bg-transparent border-none focus:ring-0 py-1 pl-3 pr-8 text-sm"
                                            >
                                                {[...Array((item.stock || 10)).keys()].map(x => (
                                                    <option key={x + 1} value={x + 1}>
                                                        Qty: {x + 1}
                                                    </option>
                                                ))}
                                            </select>
                                        </div>
                                        <button
                                            type="button"
                                            className="text-sm text-cyan-600 dark:text-cyan-400 hover:text-amazon-orange border-l border-gray-300 dark:border-gray-600 pl-4 flex items-center gap-1"
                                            onClick={() => removeFromCartHandler(item.product)}
                                        >
                                            <FaTrash size={12} /> Delete
                                        </button>
                                        <button className="text-sm text-cyan-600 dark:text-cyan-400 hover:text-amazon-orange border-l border-gray-300 dark:border-gray-600 pl-4 hidden sm:block">
                                            Save for later
                                        </button>
                                    </div>
                                </div>
                            </div>
                        ))}
                        <div className="p-4 text-right">
                            <p className="text-lg">
                                Subtotal ({cartItems.reduce((acc, item) => acc + item.quantity, 0)} items): <span className="font-bold">₹{itemsPrice?.toLocaleString('en-IN') || 0}</span>
                            </p>
                        </div>
                    </div>
                )}
            </div>

            <div className="md:w-1/4">
                <div className="bg-white dark:bg-gray-800 p-6 rounded-lg shadow-sm border border-gray-200 dark:border-gray-700 sticky top-24">
                    <div className="flex items-start gap-2 text-green-600 dark:text-green-500 mb-4 text-sm font-medium">
                        <span className="bg-green-100 dark:bg-green-900 rounded-full h-5 w-5 flex items-center justify-center mt-0.5">✓</span>
                        Part of your order qualifies for FREE Delivery.
                    </div>
                    <h2 className="text-xl mb-4">
                        Subtotal ({cartItems.reduce((acc, item) => acc + item.quantity, 0)} items): <br />
                        <span className="font-bold text-2xl">₹{itemsPrice?.toLocaleString('en-IN') || 0}</span>
                    </h2>
                    {taxPrice > 0 && (
                        <p className="text-sm text-gray-500 mb-4">Estimated Tax: ₹{taxPrice?.toLocaleString('en-IN')}</p>
                    )}
                    <button
                        type="button"
                        className={`w-full py-2 rounded-full text-sm font-semibold transition-colors focus:outline-none focus:ring-2 focus:ring-amazon-yellow ${cartItems.length === 0
                                ? 'bg-gray-300 text-gray-500 cursor-not-allowed'
                                : 'bg-amazon-yellow hover:bg-amazon-orange text-amazon-light'
                            }`}
                        disabled={cartItems.length === 0}
                        onClick={checkoutHandler}
                    >
                        Proceed to Buy
                    </button>
                </div>
            </div>
        </div>
    );
};

export default Cart;
