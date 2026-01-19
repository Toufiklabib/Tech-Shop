
import './App.css'
import Footer from './components/Footer/Footer'
import Header from './components/Header/Header'
import ProductBoard from './components/ProductBoard/ProductBoard'
import CartProductsProvider from './provider/CartProductsProvider'
import ProductsProvider from './provider/ProductsProvider'

function App() {
  return (
    <>
      <CartProductsProvider>
        <ProductsProvider>
          <Header />
          <ProductBoard />
          <Footer />
        </ProductsProvider>
      </CartProductsProvider>
    </>
  )
}

export default App
