import Cart from "./Cart";
import Logo from "./Logo";
import NavList from "./NavList";
import Search from "./Search";


export default function Header() {
    return (
        <nav
            className="sticky top-0 z-50 bg-white/90 backdrop-blur border-b border-slate-200"
        >
            <div
                className="max-w-6xl mx-auto px-4 py-4 flex items-center justify-between"
            >
               <Logo/>
               <NavList/>
                <div className="flex items-center gap-3">
                   <Search/>
                    <Cart/>
                </div>
            </div>
        </nav>
    )
}
