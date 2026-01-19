import React, { useContext } from 'react'
import { ProductsContext } from '../../context'

export default function SortProducts() {


    const { setSortBy } = useContext(ProductsContext);

    return (
        <div className="flex items-center gap-2">
            <label
    
                className="text-sm font-medium text-slate-700"
            >Sort by:</label
            >
            <select
                onChange={(e) => setSortBy(e.target.value)}

                id="sort"
                className="px-3 py-2 border border-slate-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-rose-300 bg-white"
            >
                <option value='Newest'>Newest</option>
                <option value='Oldest'>Oldest</option>
                <option value='Low to High'>Price: Low to High</option>
                <option value='High to Low'>Price: High to Low</option>
            </select>
        </div>
    )
}
