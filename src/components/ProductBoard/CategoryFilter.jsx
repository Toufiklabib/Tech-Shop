import React, { useContext } from 'react'
import { ProductsContext } from '../../context'

export default function CategoryFilter() {




    const { categories, setSelectedCategory, selectedCategory } = useContext(ProductsContext);

    return (
        <div className="mb-6">
            <h4 className="font-medium text-sm mb-3 text-slate-700">
                Category
            </h4>
            <div className="space-y-2">
                {
                    categories?.map((item) => (
                        <label key={item.id} className="flex items-center cursor-pointer">
                            <input
                                checked={selectedCategory === item.name}
                                onChange={(e) => setSelectedCategory(e.target.value)}
                                type="checkbox"
                                value={item.name}
                                className="w-4 h-4 text-rose-500 rounded border-slate-300"
                            />
                            <span className="ml-3 text-sm text-slate-700"
                            >{item.name}</span
                            >
                        </label>
                    ))
                }
            </div>
        </div>
    )
}
