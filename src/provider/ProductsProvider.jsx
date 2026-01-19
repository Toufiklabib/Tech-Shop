
import { useMemo, useState } from 'react';
import { ProductsContext } from '../context';
import { useCategory, useProducts } from '../hook';

export default function ProductsProvider({ children }) {



    const { categories, loading: _categoriesLoading } = useCategory(`http://localhost:9000/categories`);

    //server site Filter 
    const [selectedCategory, setSelectedCategory] = useState('');
    const [priceRange, setPriceRange] = useState({ min: '', max: '' });
    const [selectedRating, setSelectedRating] = useState('');
    const [searchQuery, setSearchQuery] = useState('');

    const filterUrl = useMemo(() => {
        const params = new URLSearchParams();

        if (selectedCategory) params.append('category', selectedCategory);
        if (priceRange.min) params.append('minPrice', priceRange.min);
        if (priceRange.max) params.append('maxPrice', priceRange.max);
        if (selectedRating) params.append('minRating', selectedRating);
        if (searchQuery) params.append('q', searchQuery);


        const queryString = params.toString();

        if (searchQuery && !selectedCategory && !priceRange.min && !priceRange.max && !selectedRating) {
            return `http://localhost:9000/products/search?${queryString}`;
        }


        return queryString
            ? `http://localhost:9000/products/filter?${queryString}`
            : `http://localhost:9000/products`;

    }, [selectedCategory, priceRange.min, priceRange.max, selectedRating, searchQuery])

    const { loading, error, productsData } = useProducts(filterUrl);


    // Client Side Sort 
    const [sortBy, setSortBy] = useState('Newest');
    const sortProducts = () => {
        if (!productsData || !productsData.data || productsData.data.length === 0) {
            return [];
        }

        const sortedProducts = [...productsData.data];
        switch (sortBy) {
            case 'Newest':
                return sortedProducts.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
            case 'Oldest':
                return sortedProducts.sort((a, b) => new Date(a.createdAt) - new Date(b.createdAt));
            case 'Low to High':
                return sortedProducts.sort((a, b) => a.price - b.price);
            case 'High to Low':
                return sortedProducts.sort((a, b) => b.price - a.price);
            default:
                return sortedProducts;
        }
    };
    const sortData = sortProducts();





    return (
        <ProductsContext.Provider value={{ loading, error, sortData, setSortBy, categories, setSelectedCategory, selectedCategory, priceRange, setPriceRange, selectedRating, setSelectedRating ,searchQuery, setSearchQuery }}>
            {children}
        </ProductsContext.Provider>
    )
}
