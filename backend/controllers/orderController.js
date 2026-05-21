import Order from '../models/Order.js';
import Razorpay from 'razorpay';
import crypto from 'crypto';

// Setup Razorpay
// Instantiate within function to avoid dotenv import timing issues

// @desc    Create new order
// @route   POST /api/orders
// @access  Private
const addOrderItems = async (req, res, next) => {
    try {
        const { orderItems, shippingAddress, paymentMethod, totalPrice } = req.body;

        if (orderItems && orderItems.length === 0) {
            res.status(400);
            throw new Error('No order items');
        } else {
            const items = orderItems.map(item => ({
                ...item,
                title: item.title || 'Product',
                price: item.price || 0,
                quantity: item.quantity || 1,
                image: item.image || (item.images && item.images.length > 0 ? item.images[0].url : undefined)
            }));

            const order = new Order({
                orderItems: items,
                user: req.user._id,
                shippingAddress,
                paymentMethod,
                totalPrice,
            });

            const createdOrder = await order.save();
            res.status(201).json(createdOrder);
        }
    } catch (error) {
        console.error('Order Creation Error:', error);
        next(error);
    }
};

// @desc    Create Razorpay Order
// @route   POST /api/orders/:id/pay
// @access  Private
const createRazorpayOrder = async (req, res, next) => {
    try {
        const order = await Order.findById(req.params.id);

        if (order) {
            const razorpay = new Razorpay({
                key_id: process.env.RAZORPAY_KEY_ID || 'rzp_test_dummy_key',
                key_secret: process.env.RAZORPAY_KEY_SECRET || 'rzp_test_dummy_secret',
            });
            const options = {
                amount: Math.round(order.totalPrice * 100), // amount in the smallest currency unit (paise)
                currency: 'INR',
                receipt: `receipt_order_${order._id}`,
            };

            const razorpayOrder = await razorpay.orders.create(options);
            res.status(200).json(razorpayOrder);
        } else {
            res.status(404);
            throw new Error('Order not found');
        }
    } catch (error) {
        next(error);
    }
};

// @desc    Verify Razorpay Payment
// @route   POST /api/orders/:id/verify
// @access  Private
const verifyRazorpayPayment = async (req, res, next) => {
    try {
        const { razorpay_order_id, razorpay_payment_id, razorpay_signature } = req.body;
        const order = await Order.findById(req.params.id);

        if (order) {
            const body = razorpay_order_id + '|' + razorpay_payment_id;
            const expectedSignature = crypto
                .createHmac('sha256', process.env.RAZORPAY_KEY_SECRET || 'rzp_test_dummy_secret')
                .update(body.toString())
                .digest('hex');

            const isAuthentic = expectedSignature === razorpay_signature;

            if (isAuthentic) {
                order.paymentStatus = 'Paid';
                order.paymentResult = {
                    id: razorpay_payment_id,
                    status: 'Successful',
                    update_time: new Date().toISOString(),
                    email_address: req.user.email,
                };

                const updatedOrder = await order.save();
                res.status(200).json(updatedOrder);
            } else {
                res.status(400);
                throw new Error('Payment verification failed');
            }
        } else {
            res.status(404);
            throw new Error('Order not found');
        }
    } catch (error) {
        next(error);
    }
};

// @desc    Get logged in user orders
// @route   GET /api/orders/myorders
// @access  Private
const getMyOrders = async (req, res, next) => {
    try {
        const orders = await Order.find({ user: req.user._id });
        res.status(200).json(orders);
    } catch (error) {
        next(error);
    }
};

// @desc    Get order by ID
// @route   GET /api/orders/:id
// @access  Private
const getOrderById = async (req, res, next) => {
    try {
        const order = await Order.findById(req.params.id).populate('user', 'name email');

        if (order) {
            res.status(200).json(order);
        } else {
            res.status(404);
            throw new Error('Order not found');
        }
    } catch (error) {
        next(error);
    }
};

// @desc    Get all orders
// @route   GET /api/orders
// @access  Private/Admin
const getOrders = async (req, res, next) => {
    try {
        const orders = await Order.find({}).populate('user', 'id name');
        res.status(200).json(orders);
    } catch (error) {
        next(error);
    }
};

export {
    addOrderItems,
    createRazorpayOrder,
    verifyRazorpayPayment,
    getMyOrders,
    getOrderById,
    getOrders
};
