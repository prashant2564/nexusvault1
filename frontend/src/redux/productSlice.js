import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import api from '../services/api';

export const fetchProducts = createAsyncThunk(
    'products/fetchProducts',
    async ({ keyword = '', pageNumber = '', category = '', brand = '', sort = '' }, { rejectWithValue }) => {
        try {
            const { data } = await api.get(
                `/products?keyword=${keyword}&pageNumber=${pageNumber}&category=${category}&brand=${brand}&sort=${sort}`
            );
            return data;
        } catch (error) {
            return rejectWithValue(error.response.data.message || error.message);
        }
    }
);

export const fetchProductDetails = createAsyncThunk(
    'products/fetchProductDetails',
    async (id, { rejectWithValue }) => {
        try {
            const { data } = await api.get(`/products/${id}`);
            return data;
        } catch (error) {
            return rejectWithValue(error.response.data.message || error.message);
        }
    }
);

const initialState = {
    products: [],
    product: null,
    pages: 1,
    page: 1,
    loading: false,
    error: null,
    productLoading: false,
    productError: null,
};

const productSlice = createSlice({
    name: 'products',
    initialState,
    reducers: {
        clearProductDetails: (state) => {
            state.product = null;
        }
    },
    extraReducers: (builder) => {
        builder
            // Fetch Products
            .addCase(fetchProducts.pending, (state) => {
                state.loading = true;
            })
            .addCase(fetchProducts.fulfilled, (state, action) => {
                state.loading = false;
                state.products = action.payload.products;
                state.pages = action.payload.pages;
                state.page = action.payload.page;
            })
            .addCase(fetchProducts.rejected, (state, action) => {
                state.loading = false;
                state.error = action.payload;
            })
            // Fetch Product Details
            .addCase(fetchProductDetails.pending, (state) => {
                state.productLoading = true;
            })
            .addCase(fetchProductDetails.fulfilled, (state, action) => {
                state.productLoading = false;
                state.product = action.payload;
            })
            .addCase(fetchProductDetails.rejected, (state, action) => {
                state.productLoading = false;
                state.productError = action.payload;
            });
    },
});

export const { clearProductDetails } = productSlice.actions;
export default productSlice.reducer;
