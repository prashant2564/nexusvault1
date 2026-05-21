import React, { useState, useEffect } from 'react';
import { Link, useParams, useNavigate } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { fetchProductDetails, clearProductDetails } from '../redux/productSlice';
import { addToCart } from '../redux/cartSlice';
import { toast } from 'react-toastify';
import Loader from '../components/Loader';
import { FaStar, FaStarHalfAlt, FaRegStar, FaArrowLeft, FaCheck } from 'react-icons/fa';

const Rating = ({ value, text }) => {
    return (
        <div className="flex items-center text-amazon-yellow text-sm">
            {[1, 2, 3, 4, 5].map((rate) => (
                <span key={rate}>
                    {value >= rate ? <FaStar /> : value >= rate - 0.5 ? <FaStarHalfAlt /> : <FaRegStar />}
                </span>
            ))}
            {text && <span className="ml-2 text-blue-600 dark:text-blue-400 text-sm hover:underline cursor-pointer">{text} ratings</span>}
        </div>
    );
};

const ProductDetail = () => {
    const { id } = useParams();
    const navigate = useNavigate();
    const dispatch = useDispatch();

    const [qty, setQty] = useState(1);
    const [activeImage, setActiveImage] = useState(0);

    const { product, productLoading, productError } = useSelector((state) => state.products);

    useEffect(() => {
        dispatch(fetchProductDetails(id));

        return () => {
            dispatch(clearProductDetails());
        };
    }, [dispatch, id]);

    const addToCartHandler = () => {
        dispatch(addToCart({ ...product, product: product._id, quantity: qty }));
        toast.success('Added to Cart!');
        navigate('/cart');
    };

    if (productLoading || !product) {
        return (
            <div className="max-w-6xl mx-auto flex gap-8">
                <Loader skeleton />
                <Loader skeleton />
            </div>
        );
    }

    if (productError) {
        return <div className="bg-red-100 text-red-700 p-4 rounded text-center my-8">{productError}</div>;
    }

    const oldPrice = product.discount > 0 ? (product.price * (1 + product.discount / 100)).toFixed(2) : null;
    const images = product.images?.length > 0 ? product.images : [{ url: 'https://placehold.co/600x600/png?text=No+Image' }];

    return (
        <div className="max-w-7xl mx-auto">
            <Link to="/" className="inline-flex items-center gap-2 text-sm text-blue-600 dark:text-blue-400 hover:text-amazon-orange mb-6 mt-2">
                <FaArrowLeft /> Back to results
            </Link>

            <div className="flex flex-col md:flex-row gap-8 lg:gap-12">
                {/* Left Col: Images */}
                <div className="md:w-5/12 flex gap-4">
                    <div className="flex flex-col gap-2 w-16">
                        {images.map((img, index) => (
                            <img
                                key={index}
                                src={img.url}
                                alt={product.title}
                                className={`w-14 h-14 object-contain rounded border-2 cursor-pointer transition-colors p-1 ${activeImage === index ? 'border-amazon-orange ring-1 ring-amazon-orange' : 'border-gray-200 dark:border-gray-700 hover:border-amazon-orange'
                                    }`}
                                onMouseEnter={() => setActiveImage(index)}
                            />
                        ))}
                    </div>
                    <div className="flex-1 border border-gray-200 dark:border-gray-700 rounded-lg p-4 flex items-center justify-center bg-white dark:bg-gray-800">
                        <img
                            src={images[activeImage].url}
                            alt={product.title}
                            className="max-h-[500px] w-full object-contain mix-blend-multiply dark:mix-blend-normal"
                        />
                    </div>
                </div>

                {/* Center/Right Col: Info & Action Box */}
                <div className="md:w-7/12 flex flex-col lg:flex-row gap-8">

                    {/* Middle Col: Description */}
                    <div className="flex-1">
                        <h1 className="text-2xl sm:text-3xl font-medium leading-tight mb-2">{product.title}</h1>
                        <div className="mb-4">
                            <span className="text-sm text-blue-600 dark:text-blue-400 hover:underline cursor-pointer">Visit the {product.brand} Store</span>
                        </div>

                        <div className="mb-4 border-b border-gray-200 dark:border-gray-700 pb-4">
                            <Rating value={product.rating} text={product.numReviews} />
                        </div>

                        <div className="mb-4">
                            {product.discount > 0 && (
                                <div className="flex items-center gap-2 text-red-600 text-xl font-medium">
                                    <span>-{product.discount}%</span>
                                </div>
                            )}
                            <div className="flex items-start">
                                <span className="text-sm mt-1.5 font-medium">₹</span>
                                <span className="text-3xl font-medium">{product.price.toLocaleString('en-IN')}</span>
                            </div>
                            {oldPrice && (
                                <p className="text-sm text-gray-500 mt-1">
                                    M.R.P.: <span className="line-through">₹{Number(oldPrice).toLocaleString('en-IN')}</span>
                                </p>
                            )}
                            <p className="text-sm mt-1">Inclusive of all taxes</p>
                        </div>

                        <div className="border-t border-gray-200 dark:border-gray-700 pt-5">
                            <h3 className="font-bold text-lg mb-2">About this item</h3>
                            <ul className="list-disc pl-5 space-y-1 text-sm text-gray-800 dark:text-gray-200">
                                {product.description.split('. ').map((point, index) => point.trim() && (
                                    <li key={index}>{point.trim()}{point.endsWith('.') ? '' : '.'}</li>
                                ))}
                            </ul>
                        </div>
                    </div>

                    {/* Right Col: Add to cart box */}
                    <div className="lg:w-64 flex-shrink-0">
                        <div className="border border-gray-300 dark:border-gray-700 rounded-lg p-5 bg-white dark:bg-gray-800 shadow-sm sticky top-24">
                            <div className="text-2xl font-bold mb-3">
                                <span className="text-sm mt-1 font-medium">₹</span>
                                {product.price.toLocaleString('en-IN')}
                            </div>

                            <div className="text-sm mb-4">
                                <span className="text-cyan-600 dark:text-cyan-400 font-medium">FREE Delivery</span>
                                <p className="text-xs text-gray-500 mt-1">Details</p>
                            </div>

                            <div className="mb-4">
                                {product.stock > 0 ? (
                                    <span className="text-green-600 dark:text-green-500 font-medium text-lg flex items-center gap-1">
                                        <FaCheck className="text-sm" /> In Stock
                                    </span>
                                ) : (
                                    <span className="text-red-600 dark:text-red-500 font-medium text-lg">Out of Stock</span>
                                )}
                            </div>

                            {product.stock > 0 && (
                                <div className="mb-5">
                                    <label htmlFor="qty" className="sr-only">Quantity</label>
                                    <select
                                        id="qty"
                                        value={qty}
                                        onChange={(e) => setQty(Number(e.target.value))}
                                        className="w-full sm:w-auto mt-1 block pl-3 pr-10 py-2 text-base border-gray-300 dark:border-gray-600 bg-gray-50 dark:bg-gray-700 focus:outline-none focus:ring-amazon-orange focus:border-amazon-orange sm:text-sm rounded-md shadow-sm"
                                    >
                                        {[...Array(product.stock).keys()].map(x => (
                                            <option key={x + 1} value={x + 1}>
                                                Qty: {x + 1}
                                            </option>
                                        ))}
                                    </select>
                                </div>
                            )}

                            <button
                                onClick={addToCartHandler}
                                disabled={product.stock === 0}
                                className={`w-full py-2.5 px-4 border border-transparent rounded-full shadow-sm text-sm font-medium text-amazon-light transition-colors ${product.stock === 0 ? 'bg-gray-300 cursor-not-allowed' : 'bg-amazon-yellow hover:bg-amazon-orange'
                                    }`}
                            >
                                Add to Cart
                            </button>

                            <div className="mt-4 pt-4 border-t border-gray-200 dark:border-gray-700 text-xs text-gray-500 gap-y-2 flex flex-col">
                                <div className="flex justify-between">
                                    <span>Ships from</span>
                                    <span className="text-gray-900 dark:text-gray-300">NexusVault</span>
                                </div>
                                <div className="flex justify-between">
                                    <span>Sold by</span>
                                    <span className="text-gray-900 dark:text-gray-300">NexusVault Retail</span>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default ProductDetail;
