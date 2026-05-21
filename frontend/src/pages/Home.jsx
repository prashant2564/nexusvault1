import React, { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { Link } from 'react-router-dom';
import { fetchProducts } from '../redux/productSlice';
import ProductCard from '../components/ProductCard';
import Loader from '../components/Loader';
import { FaLaptop, FaMobileAlt, FaHeadphones, FaGamepad } from 'react-icons/fa';

const Home = () => {
    const dispatch = useDispatch();
    const { products, loading, error } = useSelector((state) => state.products);

    useEffect(() => {
        dispatch(fetchProducts({}));
    }, [dispatch]);

    const categories = [
        { name: 'Laptops', icon: <FaLaptop size={32} />, color: 'from-blue-500 to-cyan-400' },
        { name: 'Mobiles', icon: <FaMobileAlt size={32} />, color: 'from-purple-500 to-pink-500' },
        { name: 'Headphones', icon: <FaHeadphones size={32} />, color: 'from-orange-400 to-red-500' },
        { name: 'Gaming', icon: <FaGamepad size={32} />, color: 'from-green-400 to-emerald-600' }
    ];

    return (
        <div className="flex flex-col gap-12 pb-12">
            {/* Premium Hero Section */}
            <div className="relative w-full h-[80vh] min-h-[500px] rounded-2xl overflow-hidden shadow-2xl group">
                {/* Background Image with Overlay */}
                <div
                    className="absolute inset-0 bg-cover bg-center transition-transform duration-1000 group-hover:scale-105"
                    style={{ backgroundImage: "url('https://images.unsplash.com/photo-1550009158-9effb64fda70?q=80&w=2000&auto=format&fit=crop')" }}
                >
                    <div className="absolute inset-0 bg-gradient-to-r from-gray-900 via-gray-900/80 to-transparent"></div>
                </div>

                {/* Hero Content */}
                <div className="relative h-full flex flex-col justify-center px-8 md:px-16 lg:px-24">
                    <span className="text-amazon-yellow font-bold tracking-wider uppercase text-sm mb-4 animate-fade-in-up">
                        New Arrival Collection
                    </span>
                    <h1 className="text-5xl md:text-7xl font-extrabold text-white mb-6 leading-tight max-w-2xl animate-fade-in-up delay-100">
                        The Future of <br /> <span className="bg-clip-text text-transparent bg-gradient-to-r from-amazon-yellow to-amazon-orange">Electronics</span>
                    </h1>
                    <p className="text-lg md:text-xl text-gray-300 mb-10 max-w-xl leading-relaxed animate-fade-in-up delay-200">
                        Discover cutting-edge technology designed to elevate your lifestyle. Explore our premium selection of laptops, smartphones, and accessories.
                    </p>
                    <div className="flex gap-4 animate-fade-in-up delay-300">
                        <button className="bg-amazon-yellow text-amazon-light px-8 py-4 rounded-full font-bold text-lg hover:bg-amazon-orange transform hover:-translate-y-1 transition-all duration-300 shadow-[0_0_15px_rgba(255,153,0,0.5)]">
                            Shop Now
                        </button>
                        <button className="bg-white/10 backdrop-blur-md border border-white/20 text-white px-8 py-4 rounded-full font-bold text-lg hover:bg-white/20 transform hover:-translate-y-1 transition-all duration-300">
                            View Deals
                        </button>
                    </div>
                </div>
            </div>

            {/* Featured Categories */}
            <section>
                <div className="flex justify-between items-end mb-8">
                    <div>
                        <h2 className="text-3xl font-bold dark:text-white">Shop by Category</h2>
                        <p className="text-gray-500 dark:text-gray-400 mt-2">Find exactly what you are looking for</p>
                    </div>
                </div>

                <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
                    {categories.map((cat, idx) => (
                        <Link
                            key={idx}
                            to={`/category/${cat.name}`}
                            className="bg-white dark:bg-gray-800 rounded-2xl p-6 shadow-lg border border-gray-100 dark:border-gray-700 flex flex-col items-center justify-center gap-4 group hover:-translate-y-2 hover:shadow-xl transition-all duration-300"
                        >
                            <div className={`p-4 rounded-full bg-gradient-to-br ${cat.color} text-white shadow-lg group-hover:scale-110 transition-transform duration-300`}>
                                {cat.icon}
                            </div>
                            <h3 className="text-lg font-bold text-gray-800 dark:text-gray-100">{cat.name}</h3>
                        </Link>
                    ))}
                </div>
            </section>

            {/* Promotional Banner */}
            <div className="w-full bg-gradient-to-r from-gray-900 to-blue-900 rounded-2xl overflow-hidden shadow-xl my-8 relative">
                <div className="absolute top-0 right-0 w-64 h-64 bg-white opacity-5 rounded-full blur-3xl -mr-20 -mt-20"></div>
                <div className="absolute bottom-0 left-0 w-64 h-64 bg-amazon-orange opacity-10 rounded-full blur-3xl -ml-20 -mb-20"></div>

                <div className="flex flex-col md:flex-row items-center justify-between p-8 md:p-12 relative z-10">
                    <div className="text-white max-w-xl text-center md:text-left mb-6 md:mb-0">
                        <h3 className="text-3xl font-bold mb-2">Upgrade Your Setup</h3>
                        <p className="text-gray-300 text-lg">Get up to 30% off on all premium gaming accessories this week.</p>
                    </div>
                    <button className="bg-white text-gray-900 px-8 py-3 rounded-full font-bold hover:bg-gray-100 transition-colors shadow-lg">
                        Explore Offer
                    </button>
                </div>
            </div>

            {/* Latest Products Section */}
            <section>
                <div className="flex justify-between items-end mb-8 border-b pb-4 dark:border-gray-700">
                    <div>
                        <h2 className="text-3xl font-bold dark:text-white">Latest Arrivals</h2>
                        <p className="text-gray-500 dark:text-gray-400 mt-2">Check out our newest premium hardware additions</p>
                    </div>
                    <button className="text-amazon-orange font-bold hover:underline hidden sm:block">
                        View All Products →
                    </button>
                </div>

                {loading ? (
                    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-6">
                        {[...Array(10)].map((_, i) => (
                            <Loader key={i} skeleton />
                        ))}
                    </div>
                ) : error ? (
                    <div className="bg-red-100 text-red-700 p-4 rounded-lg shadow text-center my-8">{error}</div>
                ) : (
                    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-6">
                        {products.map((product) => (
                            <ProductCard key={product._id} product={product} />
                        ))}
                    </div>
                )}
            </section>
        </div>
    );
};

export default Home;
