import { useContext } from 'react'
import { AddToCartContext, ProductsContext } from '../../context'
import CategoryFilter from './CategoryFilter'
import Hero from './Hero'
import PriceFilter from './PriceFilter'
import ProductCart from './ProductCart'
import ProductSkeleton from './ProductSkeleton'
import RatingFilter from './RatingFilter'
import ShowingQuantity from './ShowingQuantity'
import SortProducts from './SortProducts'
import AddToCart from '../AddToCart/AddToCart'
export default function ProductBoard() {


    const { loading, sortData } = useContext(ProductsContext);
    const { isOpen } = useContext(AddToCartContext);

    return (
        <>
            {
                isOpen ? (<>
                    <AddToCart />
                </>) : (<main className="max-w-6xl mx-auto px-4 py-12 space-y-10">
                    {/* <!-- Hero --> */}
                    <Hero />
                    {/* 
                <!-- Filters & Sorting Section --> */}
                    <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
                        {/* <!-- Sidebar Filters --> */}
                        <div className="md:col-span-1 space-y-4">
                            <div className="soft-card p-6">
                                <div className="flex items-center justify-between mb-4">
                                    <h3 className="text-lg font-semibold text-slate-900">
                                        Filters
                                    </h3>
                                    <button className="text-xs text-rose-500 font-semibold">
                                        Clear
                                    </button>
                                </div>

                                {/* <!-- Category Filter --> */}
                                <CategoryFilter />

                                {/* <!-- Price Filter --> */}
                                <PriceFilter />

                                {/* <!-- Rating Filter --> */}
                                <RatingFilter />

                            </div>
                        </div>
                        {/* Products Grid */}
                        <div className="md:col-span-3">
                            {/* <!-- Sorting Options --> */}
                            <div className="flex items-center justify-between mb-6">
                                <ShowingQuantity />
                                <SortProducts />
                            </div>

                            {/* Products Grid */}
                            <div
                                className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
                            >
                                {/* Loading State - Show Skeletons */}
                                {loading?.state ? (
                                    <>
                                        <ProductSkeleton />
                                        <ProductSkeleton />
                                        <ProductSkeleton />
                                        <ProductSkeleton />
                                        <ProductSkeleton />
                                        <ProductSkeleton />
                                    </>
                                ) : (
                                    <>
                                        {/* Products - Show when data is available */}
                                        {sortData?.length > 0 ? (
                                            sortData.map((product) => (
                                                <ProductCart key={product.id} product={product} />
                                            ))
                                        ) : (
                                            // No products found
                                            <div className="col-span-full text-center py-12">
                                                <p className="text-slate-500 text-lg">
                                                    No products found
                                                </p>
                                            </div>
                                        )}
                                    </>
                                )}
                            </div>
                        </div>
                    </div>
                </main>)
            }
        </>
    )
}
