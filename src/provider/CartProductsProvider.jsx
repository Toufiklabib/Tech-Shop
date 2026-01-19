
import { useEffect, useState } from 'react';
import { AddToCartContext } from '../context';

export default function CartProductsProvider({ children }) {

  const [isOpen, setIsOpen] = useState(false);
  const [cartData, setCartData] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const handelToggleFunction = () => {
    setIsOpen(!isOpen)
  }


  const fetchCartData = async () => {
    try {
      setLoading(true);
      const response = await fetch(`http://localhost:9000/cart`);
      if (!response.ok) {
        throw new Error('Failed to fetch cart');
      }
      const data = await response.json();
      setCartData(data);
      setError(null);
    } catch (err) {
      setError(err);
      console.error('Error fetching cart:', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchCartData();
  }, []);


  const addToCart = async (productId, quantity = 1) => {
    try {
      const response = await fetch(`http://localhost:9000/cart`, {
        method: "POST",
        body: JSON.stringify({ productId, quantity }),
        headers: {
          'Content-type': 'application/json; charset=UTF-8',
        },
      });

      if (!response.ok) {
        throw new Error('Failed to add to cart');
      }

      const data = await response.json();
      console.log('Added to cart:', data);


      await fetchCartData();

      return data;
    } catch (err) {
      console.error('Error adding to cart:', err);
      throw err;
    }
  };


  const removeFromCart = async (productId) => {
    try {
      // প্রথমে cart থেকে item খুঁজে বের করি
      if (!cartData || !cartData.data) {
        throw new Error('Cart is empty');
      }

      const cartItem = cartData.data.find(item => item.productId === productId);

      if (!cartItem) {
        throw new Error('Product not found in cart');
      }

      // Cart item এর ID দিয়ে delete করি (API expects cart_id, not productId)
      const response = await fetch(`http://localhost:9000/cart/${cartItem.id}`, {
        method: "DELETE",
      });

      if (!response.ok) {
        throw new Error('Failed to remove from cart');
      }

      const data = await response.json();
      console.log('Removed from cart:', data);

      await fetchCartData();

      return data;
    } catch (err) {
      console.error('Error removing from cart:', err);
      throw err;
    }
  };

  const updateCartItem = async (cartItemId, productId, newQuantity) => {
    try {
      if (newQuantity < 1) {
        throw new Error('Quantity must be at least 1');
      }
      const response = await fetch(`http://localhost:9000/cart/${cartItemId}`, {
        method: "PUT",
        body: JSON.stringify({
          productId: productId,
          quantity: newQuantity
        }),
        headers: {
          'Content-type': 'application/json; charset=UTF-8',
        },
      });
      if (!response.ok) {
        throw new Error('Failed to update cart item');
      }
      const data = await response.json();
      console.log('Cart item updated:', data);
      await fetchCartData();
      return data;
    } catch (err) {
      console.error('Error updating cart item:', err);
      throw err;
    }
  };

  // Helper functions for increment/decrement
  const incrementQuantity = async (cartItemId, productId, currentQuantity) => {
    return await updateCartItem(cartItemId, productId, currentQuantity + 1);
  };
  const decrementQuantity = async (cartItemId, productId, currentQuantity) => {
    if (currentQuantity > 1) {
      return await updateCartItem(cartItemId, productId, currentQuantity - 1);
    }
    return await removeFromCart(productId);
  };


  const isInCart = (productId) => {
    if (!cartData || !cartData.data) return false;
    return cartData.data.some(item => item.productId === productId);
  };



  return (
    <AddToCartContext.Provider value={{
      handelToggleFunction,
      isOpen,
      addToCart,
      removeFromCart,
      isInCart,
      loading,
      error,
      cartData,
      updateCartItem,
      incrementQuantity,
      decrementQuantity,
    }}>
      {children}
    </AddToCartContext.Provider>
  )
}
