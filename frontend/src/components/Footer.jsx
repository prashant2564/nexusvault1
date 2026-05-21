import React from 'react';
import { Link } from 'react-router-dom';
import { FaFacebook, FaTwitter, FaInstagram, FaGithub } from 'react-icons/fa';

const Footer = () => {
    return (
        <footer className="bg-amazon-light dark:bg-amazon text-white pt-12 pb-6 mt-12 transition-colors duration-200">
            <div className="container mx-auto px-4">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-8">

                    {/* Brand Col */}
                    <div className="flex flex-col gap-4">
                        <Link to="/" className="flex items-center gap-2">
                            <span className="text-2xl font-bold tracking-tight">
                                Nexus<span className="text-amazon-orange">Vault</span>
                            </span>
                        </Link>
                        <p className="text-gray-300 text-sm">
                            Your ultimate destination for premium electronics. We provide the latest gadgets, fast shipping, and top-notch customer support.
                        </p>
                        <div className="flex gap-4 mt-2">
                            <a href="#" className="hover:text-amazon-orange transition-colors"><FaFacebook size={20} /></a>
                            <a href="#" className="hover:text-amazon-orange transition-colors"><FaTwitter size={20} /></a>
                            <a href="#" className="hover:text-amazon-orange transition-colors"><FaInstagram size={20} /></a>
                            <a href="#" className="hover:text-amazon-orange transition-colors"><FaGithub size={20} /></a>
                        </div>
                    </div>

                    {/* Quick Links Col */}
                    <div className="flex flex-col gap-3">
                        <h3 className="font-bold text-lg mb-2">Get to Know Us</h3>
                        <Link to="/about" className="text-gray-300 hover:text-white transition-colors text-sm">About Us</Link>
                        <Link to="/careers" className="text-gray-300 hover:text-white transition-colors text-sm">Careers</Link>
                        <Link to="/press" className="text-gray-300 hover:text-white transition-colors text-sm">Press Releases</Link>
                        <Link to="/contact" className="text-gray-300 hover:text-white transition-colors text-sm">Contact Us</Link>
                    </div>

                    {/* Let Us Help You Col */}
                    <div className="flex flex-col gap-3">
                        <h3 className="font-bold text-lg mb-2">Let Us Help You</h3>
                        <Link to="/profile" className="text-gray-300 hover:text-white transition-colors text-sm">Your Account</Link>
                        <Link to="/myorders" className="text-gray-300 hover:text-white transition-colors text-sm">Your Orders</Link>
                        <Link to="/shipping" className="text-gray-300 hover:text-white transition-colors text-sm">Shipping Rates & Policies</Link>
                        <Link to="/returns" className="text-gray-300 hover:text-white transition-colors text-sm">Returns & Replacements</Link>
                        <Link to="/help" className="text-gray-300 hover:text-white transition-colors text-sm">Help Center</Link>
                    </div>

                    {/* Make Money with Us Col */}
                    <div className="flex flex-col gap-3">
                        <h3 className="font-bold text-lg mb-2">Make Money with Us</h3>
                        <Link to="/sell" className="text-gray-300 hover:text-white transition-colors text-sm">Sell on NexusVault</Link>
                        <Link to="/affiliate" className="text-gray-300 hover:text-white transition-colors text-sm">Become an Affiliate</Link>
                        <Link to="/advertise" className="text-gray-300 hover:text-white transition-colors text-sm">Advertise Your Products</Link>
                    </div>
                </div>

                <div className="border-t border-gray-700 pt-6 mt-6 flex flex-col md:flex-row items-center justify-between text-xs text-gray-400">
                    <div className="flex gap-4 mb-4 md:mb-0">
                        <Link to="/conditions" className="hover:text-white">Conditions of Use</Link>
                        <Link to="/privacy" className="hover:text-white">Privacy Notice</Link>
                        <Link to="/ads" className="hover:text-white">Interest-Based Ads</Link>
                    </div>
                    <p>&copy; {new Date().getFullYear()} NexusVault. All rights reserved.</p>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
