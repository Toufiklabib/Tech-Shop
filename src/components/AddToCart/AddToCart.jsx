import { useContext } from 'react';
import { AddToCartContext } from '../../context';
import { getImagePath } from '../../utils/getImagePath';

export default function AddToCart() {


    const { removeFromCart, cartData, incrementQuantity, decrementQuantity } = useContext(AddToCartContext);



    const subTotal = cartData?.data?.reduce((total, item) => total + item.quantity * item.product.price, 0) || 0;




    return (
        <main className="max-w-6xl mx-auto px-4 py-10 space-y-8">
            <div className="flex items-center justify-between">
                <div>
                    <p
                        className="text-sm text-slate-500 font-semibold uppercase tracking-wide"
                    >
                        Your bag
                    </p>
                    <h1 className="text-3xl font-semibold text-slate-900">
                        Shopping Cart
                    </h1>
                </div>
                <a
                    href="index.html"
                    className="text-sm font-semibold text-rose-500 hover:text-rose-600 flex items-center gap-2"
                >
                    <span>Continue shopping</span>
                    <svg
                        xmlns="http://www.w3.org/2000/svg"
                        className="h-4 w-4"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                    >
                        <path d="M9 18l6-6-6-6" />
                    </svg>
                </a>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                {/* <!-- Cart Items --> */}
                <div className="lg:col-span-2">
                    <div className="space-y-4">
                        {/* Cart Items */}
                        {cartData?.data && cartData.data.length > 0 ? (
                            cartData.data.map((item) => (
                                <div key={item.id} className="soft-card p-4 flex gap-4">
                                    <img
                                        src={getImagePath(item.product?.image) || "./assets/mac-pro-tower.webp"}
                                        alt={item.product?.title || "Product"}
                                        className="w-24 h-24 object-cover rounded-lg bg-slate-100"
                                    />
                                    <div className="flex-1 space-y-2">
                                        <div className="flex items-start justify-between gap-2">
                                            <div>
                                                <h3 className="font-semibold text-lg text-slate-900">
                                                    {item.product?.title || "Product Name"}
                                                </h3>
                                                <p className="text-slate-500 text-sm">
                                                    Quantity: {item.quantity}
                                                </p>
                                            </div>
                                            <button
                                                onClick={() => removeFromCart(item.productId)}
                                                className="text-slate-400 hover:text-rose-500"
                                                aria-label="Remove"
                                            >
                                                <svg
                                                    className="w-5 h-5"
                                                    fill="none"
                                                    viewBox="0 0 24 24"
                                                    stroke="currentColor"
                                                    strokeWidth="2"
                                                >
                                                    <path
                                                        strokeLinecap="round"
                                                        strokeLinejoin="round"
                                                        d="M6 18L18 6M6 6l12 12"
                                                    />
                                                </svg>
                                            </button>
                                        </div>
                                        <div className="flex items-center justify-between">
                                            <div className="flex items-center gap-3">
                                                <button
                                                    onClick={() => decrementQuantity(item.id, item.productId, item.quantity)}
                                                    className="h-8 w-8 rounded-full border border-slate-200 flex items-center justify-center hover:border-rose-300"
                                                >
                                                    −
                                                </button>
                                                <span className="text-sm font-semibold">
                                                    {item.quantity}
                                                </span>
                                                <button
                                                    onClick={() => incrementQuantity(item.id, item.productId, item.quantity)}
                                                    className="h-8 w-8 rounded-full border border-slate-200 flex items-center justify-center hover:border-rose-300"
                                                >
                                                    +
                                                </button>
                                            </div>
                                            <span className="text-2xl font-bold text-slate-900">
                                                ${item.product?.price || 0}
                                            </span>
                                        </div>
                                    </div>
                                </div>
                            ))
                        ) : (
                            <div className="soft-card p-8 text-center">
                                <p className="text-slate-500">Your cart is empty</p>
                            </div>
                        )}
                    </div>
                </div>

                {/* <!-- Checkout Form --> */}
                <div className="lg:col-span-1">
                    <div className="soft-card p-6 sticky top-24 space-y-6">
                        <h2 className="text-xl font-semibold mb-6">
                            Order Summary
                        </h2>
                        {/* <!-- Summary --> */}
                        <div className="space-y-3 border-slate-200">
                            <div className="flex justify-between text-slate-600">
                                <span>Subtotal</span>
                                <span>${subTotal}</span>
                            </div>
                            <div className="flex justify-between text-slate-600">
                                <span>Shipping</span>
                                <span className="text-emerald-600 font-semibold"
                                >Free</span
                                >
                            </div>
                            <div className="flex justify-between text-slate-600">
                                <span>Tax</span>
                                <span>$0</span>
                            </div>
                            <div
                                className="flex justify-between text-xl font-bold pt-3 text-slate-900"
                            >
                                <span>Total</span>
                                <span>$15,396</span>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </main>
    )
}
