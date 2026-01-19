import React from 'react'

export default function NavList() {
    return (
        <div className="hidden md:flex items-center gap-6 text-sm">
            <a href="#" className="text-slate-700 hover:text-slate-900"
            >Products</a
            >
            <a href="#" className="text-slate-700 hover:text-slate-900"
            >About</a
            >
            <a href="#" className="text-slate-700 hover:text-slate-900"
            >Support</a
            >
        </div>
    )
}
