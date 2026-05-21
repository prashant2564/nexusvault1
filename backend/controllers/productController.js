import Product from '../models/Product.js';

// @desc    Fetch all products with pagination, search & filter
// @route   GET /api/products
// @access  Public
const getProducts = async (req, res, next) => {
    try {
        const pageSize = 10;
        const page = Number(req.query.pageNumber) || 1;

        const keyword = req.query.keyword
            ? { title: { $regex: req.query.keyword, $options: 'i' } }
            : {};

        const category = req.query.category ? { category: req.query.category } : {};
        const brand = req.query.brand ? { brand: req.query.brand } : {};

        // Price range
        const maxPrice = req.query.maxPrice ? { price: { $lte: Number(req.query.maxPrice) } } : {};
        const minPrice = req.query.minPrice ? { price: { $gte: Number(req.query.minPrice) } } : {};

        const priceFilter = { ...minPrice, ...maxPrice };

        const queryInfo = { ...keyword, ...category, ...brand, ...priceFilter };

        const count = await Product.countDocuments(queryInfo);

        // Sort logic
        let sort = {};
        if (req.query.sort === 'priceLowToHigh') sort = { price: 1 };
        else if (req.query.sort === 'priceHighToLow') sort = { price: -1 };
        else sort = { createdAt: -1 }; // Latest

        const products = await Product.find(queryInfo)
            .sort(sort)
            .limit(pageSize)
            .skip(pageSize * (page - 1));

        res.status(200).json({ products, page, pages: Math.ceil(count / pageSize) });
    } catch (error) {
        next(error);
    }
};

// @desc    Fetch single product
// @route   GET /api/products/:id
// @access  Public
const getProductById = async (req, res, next) => {
    try {
        const product = await Product.findById(req.params.id);

        if (product) {
            res.status(200).json(product);
        } else {
            res.status(404);
            throw new Error('Product not found');
        }
    } catch (error) {
        next(error);
    }
};

// @desc    Create a product
// @route   POST /api/products
// @access  Private/Admin
const createProduct = async (req, res, next) => {
    try {
        const { title, description, brand, category, price, stock, discount, images } = req.body;

        const product = new Product({
            title,
            description,
            brand,
            category,
            price,
            stock,
            discount: discount || 0,
            images: images || [],
        });

        const createdProduct = await product.save();
        res.status(201).json(createdProduct);
    } catch (error) {
        next(error);
    }
};

// @desc    Update a product
// @route   PUT /api/products/:id
// @access  Private/Admin
const updateProduct = async (req, res, next) => {
    try {
        const product = await Product.findById(req.params.id);

        if (product) {
            product.title = req.body.title || product.title;
            product.description = req.body.description || product.description;
            product.brand = req.body.brand || product.brand;
            product.category = req.body.category || product.category;
            product.price = req.body.price || product.price;
            product.stock = req.body.stock || product.stock;
            product.discount = req.body.discount !== undefined ? req.body.discount : product.discount;
            product.images = req.body.images || product.images;

            const updatedProduct = await product.save();
            res.status(200).json(updatedProduct);
        } else {
            res.status(404);
            throw new Error('Product not found');
        }
    } catch (error) {
        next(error);
    }
};

// @desc    Delete a product
// @route   DELETE /api/products/:id
// @access  Private/Admin
const deleteProduct = async (req, res, next) => {
    try {
        const product = await Product.findById(req.params.id);

        if (product) {
            await Product.deleteOne({ _id: product._id });
            res.status(200).json({ message: 'Product removed' });
        } else {
            res.status(404);
            throw new Error('Product not found');
        }
    } catch (error) {
        next(error);
    }
};

export { getProducts, getProductById, createProduct, updateProduct, deleteProduct };
