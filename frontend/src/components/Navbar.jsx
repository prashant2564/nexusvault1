import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useSelector, useDispatch } from 'react-redux';
import { FaShoppingCart, FaSearch, FaMoon, FaSun, FaUser, FaBars } from 'react-icons/fa';
import { toggleTheme } from '../redux/themeSlice';
import { logout } from '../redux/authSlice';
import api from '../services/api';

const Navbar = () => {
    const [keyword, setKeyword] = useState('');
    const [menuOpen, setMenuOpen] = useState(false);

    const dispatch = useDispatch();
    const navigate = useNavigate();

    const { theme } = useSelector((state) => state.theme);
    const { cartItems } = useSelector((state) => state.cart);
    const { userInfo } = useSelector((state) => state.auth);

    const cartCount = cartItems.reduce((acc, item) => acc + item.quantity, 0);

    const submitHandler = (e) => {
        e.preventDefault();
        if (keyword.trim()) {
            navigate(`/search/${keyword}`);
        } else {
            navigate('/');
        }
    };

    const logoutHandler = async () => {
        try {
            await api.post('/users/logout');
            dispatch(logout());
            navigate('/login');
        } catch (err) {
            console.error(err);
        }
    };

    return (
        <nav className="bg-amazon-light dark:bg-amazon text-white sticky top-0 z-50 transition-colors duration-200">
            <div className="container mx-auto px-4">
                {/* Top Navbar */}
                <div className="flex items-center justify-between py-3">

                    {/* Logo */}
                    <Link to="/" className="flex items-center gap-2">
                        <span className="text-2xl font-bold tracking-tight">
                            Nexus<span className="text-amazon-orange">Vault</span>
                        </span>
                    </Link>

                    {/* Search Bar - Hidden on mobile, shown on md */}
                    <div className="hidden md:flex flex-grow max-w-2xl mx-6">
                        <form onSubmit={submitHandler} className="flex w-full">
                            <input
                                type="text"
                                placeholder="Search electronics..."
                                value={keyword}
                                onChange={(e) => setKeyword(e.target.value)}
                                className="w-full px-4 py-2 rounded-l-md text-gray-900 border-none focus:outline-none focus:ring-2 focus:ring-amazon-orange"
                            />
                            <button
                                type="submit"
                                className="bg-amazon-yellow hover:bg-amazon-orange text-amazon-light px-5 py-2 rounded-r-md transition-colors"
                                aria-label="Search"
                            >
                                <FaSearch />
                            </button>
                        </form>
                    </div>

                    {/* Right Side Icons */}
                    <div className="flex items-center gap-5">

                        {/* Theme Toggle */}
                        <button
                            onClick={() => dispatch(toggleTheme())}
                            className="p-2 hover:bg-gray-700 rounded-full transition-colors flex items-center justify-center"
                            aria-label="Toggle Theme"
                        >
                            {theme === 'light' ? <FaMoon size={18} /> : <FaSun size={18} className="text-amazon-yellow" />}
                        </button>

                        {/* Auth/Profile */}
                        {userInfo ? (
                            <div className="relative group cursor-pointer hidden md:block">
                                <div className="flex items-center gap-1 hover:text-amazon-yellow transition-colors">
                                    <FaUser className="text-lg" />
                                    <div className="text-sm">
                                        <p className="text-gray-300 text-xs">Hello, {userInfo.name.split(' ')[0]}</p>
                                        <p className="font-bold -mt-1">Account & Lists</p>
                                    </div>
                                </div>
                                {/* Dropdown menu */}
                                <div className="absolute right-0 top-full mt-2 w-48 bg-white dark:bg-gray-800 rounded-md shadow-lg opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200 z-50">
                                    <div className="p-2 flex flex-col gap-1 text-gray-800 dark:text-gray-200 text-sm">
                                        <Link to="/profile" className="px-4 py-2 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-md">Profile</Link>
                                        <Link to="/myorders" className="px-4 py-2 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-md">Orders</Link>
                                        {userInfo.role === 'admin' && (
                                            <>
                                                <div className="my-1 border-t border-gray-200 dark:border-gray-600"></div>
                                                <p className="px-4 py-1 text-xs text-gray-500 font-bold uppercase">Admin</p>
                                                <Link to="/admin/dashboard" className="px-4 py-2 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-md">Dashboard</Link>
                                            </>
                                        )}
                                        <div className="my-1 border-t border-gray-200 dark:border-gray-600"></div>
                                        <button onClick={logoutHandler} className="text-left px-4 py-2 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-md text-red-500">
                                            Sign Out
                                        </button>
                                    </div>
                                </div>
                            </div>
                        ) : (
                            <Link to="/login" className="hidden md:flex items-center gap-1 hover:text-amazon-yellow transition-colors">
                                <div className="text-sm">
                                    <p className="text-gray-300 text-xs">Hello, sign in</p>
                                    <p className="font-bold -mt-1">Account & Lists</p>
                                </div>
                            </Link>
                        )}

                        {/* Cart */}
                        <Link to="/cart" className="flex items-center gap-1 hover:text-amazon-yellow transition-colors relative">
                            <div className="relative">
                                <FaShoppingCart size={24} />
                                {cartCount > 0 && (
                                    <span className="absolute -top-2 -right-2 bg-amazon-orange text-amazon-light text-xs font-bold rounded-full h-5 w-5 flex items-center justify-center">
                                        {cartCount}
                                    </span>
                                )}
                            </div>
                            <span className="font-bold text-sm hidden sm:block mt-2">Cart</span>
                        </Link>

                        {/* Mobile Menu Button */}
                        <button
                            className="md:hidden p-2 hover:bg-gray-700 rounded-md transition-colors"
                            onClick={() => setMenuOpen(!menuOpen)}
                        >
                            <FaBars size={20} />
                        </button>
                    </div>
                </div>

                {/* Mobile Search Bar & Menu */}
                {menuOpen && (
                    <div className="md:hidden py-3 border-t border-gray-700">
                        <form onSubmit={submitHandler} className="flex w-full mb-3">
                            <input
                                type="text"
                                placeholder="Search..."
                                value={keyword}
                                onChange={(e) => setKeyword(e.target.value)}
                                className="w-full px-4 py-2 rounded-l-md text-gray-900 focus:outline-none"
                            />
                            <button type="submit" className="bg-amazon-yellow text-amazon-light px-4 py-2 rounded-r-md">
                                <FaSearch />
                            </button>
                        </form>

                        <div className="flex flex-col gap-2">
                            {userInfo ? (
                                <>
                                    <Link to="/profile" className="hover:text-amazon-yellow p-1">Profile</Link>
                                    <Link to="/myorders" className="hover:text-amazon-yellow p-1">Orders</Link>
                                    {userInfo.role === 'admin' && (
                                        <Link to="/admin/dashboard" className="text-amazon-orange p-1 font-bold">Admin Dashboard</Link>
                                    )}
                                    <button onClick={logoutHandler} className="text-left text-red-400 p-1">Sign Out</button>
                                </>
                            ) : (
                                <Link to="/login" className="hover:text-amazon-yellow p-1">Sign In</Link>
                            )}
                        </div>
                    </div>
                )}
            </div>

            {/* Category Strip */}
            <div className="bg-[#232f3e] text-sm py-1 border-t border-gray-700">
                <div className="container mx-auto px-4 flex gap-6 overflow-x-auto whitespace-nowrap scrollbar-hide py-1">
                    <Link to="/category/Mobiles" className="hover:border-white border border-transparent px-2 py-1 rounded transition-colors">Mobiles</Link>
                    <Link to="/category/Laptops" className="hover:border-white border border-transparent px-2 py-1 rounded transition-colors">Laptops</Link>
                    <Link to="/category/Smartwatches" className="hover:border-white border border-transparent px-2 py-1 rounded transition-colors">Smartwatches</Link>
                    <Link to="/category/Headphones" className="hover:border-white border border-transparent px-2 py-1 rounded transition-colors">Headphones</Link>
                    <Link to="/category/Gaming Accessories" className="hover:border-white border border-transparent px-2 py-1 rounded transition-colors">Gaming</Link>
                    <Link to="/category/Home Appliances" className="hover:border-white border border-transparent px-2 py-1 rounded transition-colors">Appliances</Link>
                </div>
            </div>
        </nav>
    );
};

export default Navbar;
