import React, { useContext } from 'react'
import { ProductsContext } from '../../context';

export default function RatingFilter() {
    const { selectedRating, setSelectedRating } = useContext(ProductsContext);

    const ratings = [
        { value: '4.5', label: '4.5 & up' },
        { value: '4.0', label: '4.0 & up' },
        { value: '3.5', label: '3.5 & up' },
        { value: '3.0', label: '3.0 & up' },
    ];

    return (
        <div>
            <h4 className="font-medium text-sm mb-3 text-slate-700">
                Rating
            </h4>
            <div className="space-y-2">
                {
                    ratings.map((rate) => (
                        <label key={rate.value} className="flex items-center cursor-pointer">
                            <input
                                type="checkbox"
                                checked ={selectedRating === rate.value}
                                value={rate.value}
                                onChange={(e)=> setSelectedRating(e.target.value)}
                                className="w-4 h-4 text-rose-500 rounded border-slate-300"
                            />
                            <span className="ml-3 text-sm text-slate-700"
                            >{rate.label} {rate.value && '⭐'}</span
                            >
                        </label>
                    ))
                }

            </div>
        </div>
    )
}
