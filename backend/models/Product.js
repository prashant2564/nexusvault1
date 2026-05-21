import mongoose from 'mongoose';

const reviewSchema = new mongoose.Schema({
    user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
    name: { type: String, required: true },
    rating: { type: Number, required: true },
    comment: { type: String, required: true }
}, { timestamps: true });

const productSchema = new mongoose.Schema({
    title: { type: String, required: true },
    description: { type: String, required: true },
    brand: { type: String, required: true },
    category: {
        type: String,
        enum: ['Mobiles', 'Laptops', 'Smartwatches', 'Headphones', 'Gaming Accessories', 'Home Appliances'],
        required: true
    },
    price: { type: Number, required: true },
    discount: { type: Number, default: 0 },
    stock: { type: Number, required: true, default: 0 },
    rating: { type: Number, default: 0 },
    numReviews: { type: Number, default: 0 },
    images: [{ url: String, public_id: String }],
    reviews: [reviewSchema],
}, { timestamps: true });

const Product = mongoose.model('Product', productSchema);
export default Product;
