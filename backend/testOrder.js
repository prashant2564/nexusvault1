import mongoose from 'mongoose';
import Order from './models/Order.js';

const run = async () => {
    try {
        await mongoose.connect('mongodb://127.0.0.1/nexusvault');

        const payload = {
            orderItems: [{
                title: 'Dummy Product',
                quantity: 1,
                price: 500,
                product: new mongoose.mongo.ObjectId(),
                images: [{ url: 'test', public_id: 'test' }],
                // Note: The frontend sends the entire product object, let's simulate that
                description: 'test',
                brand: 'test',
                category: 'Laptops',
                discount: 0,
                stock: 10,
                rating: 0,
                numReviews: 0,
                reviews: []
            }],
            user: new mongoose.mongo.ObjectId(),
            shippingAddress: {
                address: '123 Main St',
                city: 'Testville',
                postalCode: '12345',
                country: 'Testland'
            },
            paymentMethod: 'Razorpay',
            totalPrice: 500
        };

        const order = new Order(payload);
        await order.validate();
        console.log('Validation successful!');
    } catch (err) {
        console.error('Validation failed:', err.message);
    } finally {
        await mongoose.disconnect();
    }
};

run();
