import { useContext } from "react";
import { AddToCartContext } from "../../context";
import { getFormateDate } from "../../utils/getFormateDate";
import { getImagePath } from "../../utils/getImagePath";


export default function ProductCart({ product }) {



    const {
        id,
        title,
        image,
        price,
        rating_rate,
        rating_count,
        description,
        stock,
        createdAt
    } = product;

    const { addToCart, removeFromCart, isInCart } = useContext(AddToCartContext);

    const inCart = isInCart(id);

    const handleCartAction = async () => {
        if (inCart) {
            await removeFromCart(id);
        } else {
            await addToCart(id, 1);
        }
    };

    return (
        <div
            className="soft-card overflow-hidden hover:-translate-y-1 transition-all"
        >
            <div
                className="aspect-square bg-linear-to-br from-slate-100 via-white to-rose-50 flex items-center justify-center"
            >
                <img
                    src={getImagePath(image)}
                    alt={title}
                    className="w-full h-full object-cover"
                />
            </div>
            <div className="p-5 space-y-3">
                <div className="flex items-center justify-between">
                    <h3
                        className="font-semibold text-lg text-slate-900 line-clamp-2"
                    >
                        {title}
                    </h3>
                </div>
                <div className="flex items-center gap-2 text-sm">
                    <span className="text-amber-500">⭐ {rating_rate || 'N/A'}</span>
                    <span className="text-slate-500">
                        ({rating_count || 0} reviews)
                    </span>
                </div>
                {/* Upload date */}
                <p className="text-slate-500 text-sm">
                    Upload on: <span className="font-semibold">{getFormateDate(createdAt)}</span>
                </p>

                <p className="text-slate-600 text-sm line-clamp-2">
                    {description}
                </p>
                <div className="flex items-center justify-between">
                    <span
                        className="text-2xl font-bold text-slate-900"
                    >${price}</span>
                    <span
                        className={`text-sm font-medium ${stock > 0 ? 'text-emerald-600' : 'text-red-600'
                            }`}
                    >
                        {stock > 0 ? `In Stock (${stock})` : 'Out of Stock'}
                    </span>
                </div>
                <button
                    onClick={handleCartAction}
                    className={`w-full py-2.5 rounded-lg font-semibold ${inCart
                            ? 'bg-red-500 hover:bg-red-600 text-white'
                            : 'button-primary'
                        }`}
                    disabled={stock === 0}
                >
                    {stock === 0
                        ? 'Out of Stock'
                        : inCart
                            ? 'Remove from Cart'
                            : 'Add to Cart'
                    }
                </button>
            </div>
        </div>
    )
}
