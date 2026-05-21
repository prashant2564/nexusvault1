import React from 'react';
import { Link } from 'react-router-dom';
import { useDispatch } from 'react-redux';
import { addToCart } from '../redux/cartSlice';
import { toast } from 'react-toastify';
import { FaStar, FaStarHalfAlt, FaRegStar } from 'react-icons/fa';

const Rating = ({ value, text }) => {
    return (
        <div className="flex items-center text-amazon-yellow text-sm">
            {[1, 2, 3, 4, 5].map((rate) => (
                <span key={rate}>
                    {value >= rate ? (
                        <FaStar />
                    ) : value >= rate - 0.5 ? (
                        <FaStarHalfAlt />
                    ) : (
                        <FaRegStar />
                    )}
                </span>
            ))}
            {text && <span className="ml-2 text-blue-600 dark:text-blue-400 hover:text-amazon-orange text-xs">{text}</span>}
        </div>
    );
};

const ProductCard = ({ product }) => {
    const dispatch = useDispatch();

    const addToCartHandler = () => {
        dispatch(addToCart({ ...product, product: product._id, quantity: 1 }));
        toast.success(`${product.title} added to cart!`);
    };

    const productPrice = product.price;
    const oldPrice = product.discount > 0 ? (productPrice * (1 + product.discount / 100)).toFixed(2) : null;
    const imageSrc = product.images && product.images.length > 0 ? product.images[0].url : 'https://placehold.co/400x400/png?text=No+Image';

    return (
        <div className="bg-white dark:bg-gray-800 rounded-lg shadow-sm border border-gray-200 dark:border-gray-700 flex flex-col h-full hover:shadow-md transition-shadow">

            {/* Image Container */}
            <div className="w-full h-56 p-4 relative bg-gray-50 dark:bg-gray-900 rounded-t-lg flex items-center justify-center">
                {product.discount > 0 && (
                    <span className="absolute top-2 left-2 bg-red-600 text-white text-xs font-bold px-2 py-1 rounded">
                        {product.discount}% OFF
                    </span>
                )}
                <Link to={`/product/${product._id}`}>
                    <img
                        src={imageSrc}
                        alt={product.title}
                        className="max-h-52 object-contain mix-blend-multiply dark:mix-blend-normal"
                    />
                </Link>
            </div>

            {/* Content */}
            <div className="p-4 flex flex-col flex-grow">
                <Link to={`/product/${product._id}`}>
                    <h2 className="text-sm md:text-md font-medium text-gray-900 dark:text-gray-100 line-clamp-2 hover:text-amazon-orange transition-colors">
                        {product.title}
                    </h2>
                </Link>

                {/* Rating */}
                <div className="my-2">
                    <Rating value={product.rating} text={product.numReviews} />
                </div>

                {/* Price & Add to Cart Container pushes to bottom */}
                <div className="mt-auto pt-3">
                    <div className="flex items-end gap-2 mb-3">
                        <span className="text-xl font-bold flex items-start">
                            <span className="text-sm mt-1 mr-0.5">₹</span>
                            {productPrice.toLocaleString('en-IN')}
                        </span>
                        {oldPrice && (
                            <span className="text-sm text-gray-500 line-through mb-1">
                                ₹{Number(oldPrice).toLocaleString('en-IN')}
                            </span>
                        )}
                    </div>

                    <button
                        onClick={addToCartHandler}
                        disabled={product.stock === 0}
                        className={`w-full py-2 rounded-full text-sm font-semibold transition-colors focus:outline-none focus:ring-2 focus:ring-amazon-yellow ${product.stock === 0
                                ? 'bg-gray-300 text-gray-500 cursor-not-allowed'
                                : 'bg-amazon-yellow hover:bg-amazon-orange text-amazon-light'
                            }`}
                    >
                        {product.stock === 0 ? 'Out of Stock' : 'Add to Cart'}
                    </button>
                </div>
            </div>
        </div>
    );
};

export default ProductCard;
