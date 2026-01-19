import { useContext, useEffect, useState } from 'react'
import { ProductsContext } from '../../context';
import { useDebounce } from '../../hook';

export default function Search() {

    const { setSearchQuery } = useContext(ProductsContext);
    const [inputValue, setInputValue] = useState('');
   
    

    const debouncedSearch  = useDebounce(inputValue , 700);

    useEffect(()=>{
        setSearchQuery(debouncedSearch);
    },[debouncedSearch, setSearchQuery])


    return (
        <div className="hidden sm:block">
            <div
                className="flex items-center gap-2 px-3 py-2 rounded-full border border-slate-200 bg-white shadow-sm"
            >
                <svg
                    xmlns="http://www.w3.org/2000/svg"
                    className="h-4 w-4 text-slate-400"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                >
                    <circle cx="11" cy="11" r="7"></circle>
                    <line
                        x1="16.65"
                        y1="16.65"
                        x2="21"
                        y2="21"
                    ></line>
                </svg>
                <input
                    type="text"
                    value={inputValue}
                    onChange={(e) => setInputValue(e.target.value)}
                    placeholder="Search laptops, GPUs, desktops..."
                    className="bg-transparent text-sm placeholder:text-slate-400 focus:outline-none w-64"
                />
            </div>
        </div>
    )
}
