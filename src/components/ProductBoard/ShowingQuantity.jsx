import { useContext } from 'react'
import { ProductsContext } from '../../context'

export default function ShowingQuantity() {
    const { loading, sortData } = useContext(ProductsContext);
    return (
        <>
            <p className="text-slate-600">{
                loading.state ? 'loading...' : `Showing ${sortData?.length} products`
            }</p>
        </>
    )
}
