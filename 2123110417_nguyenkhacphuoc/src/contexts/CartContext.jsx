import React, { createContext, useState, useEffect } from 'react';

export const CartContext = createContext();

export const CartProvider = ({ children }) => {
    const [cartItems, setCartItems] = useState(() => {
        const savedCart = localStorage.getItem('cartItems');
        return savedCart ? JSON.parse(savedCart) : [];
    });

    useEffect(() => {
        localStorage.setItem('cartItems', JSON.stringify(cartItems));
    }, [cartItems]);

    // Thêm sản phẩm vào giỏ
    const addToCart = (product, quantity = 1) => {
        setCartItems(prevItems => {
            const existingItem = prevItems.find(item => item.id === product.id);
            if (existingItem) {
                // Nếu đã có, tăng số lượng
                return prevItems.map(item =>
                    item.id === product.id
                        ? { ...item, quantity: item.quantity + quantity }
                        : item
                );
            }
            // Nếu chưa có, thêm mới
            return [...prevItems, { ...product, quantity }];
        });
    };

    // Xóa khỏi giỏ
    const removeFromCart = (productId) => {
        setCartItems(prevItems => prevItems.filter(item => item.id !== productId));
    };

    // Cập nhật số lượng
    const updateQuantity = (productId, quantity) => {
        if (quantity < 1) return;
        setCartItems(prevItems =>
            prevItems.map(item =>
                item.id === productId ? { ...item, quantity } : item
            )
        );
    };

    // Xóa sạch giỏ
    const clearCart = () => {
        setCartItems([]);
    };

    // Tổng số mặt hàng trong giỏ
    const cartCount = cartItems.reduce((total, item) => total + item.quantity, 0);

    // Tính tổng tiền
    const cartTotal = cartItems.reduce((total, item) => {
        const price = item.price_sale && Number(item.price_sale) > 0 ? Number(item.price_sale) : Number(item.price_buy);
        return total + price * item.quantity;
    }, 0);

    return (
        <CartContext.Provider value={{ cartItems, addToCart, removeFromCart, updateQuantity, clearCart, cartCount, cartTotal }}>
            {children}
        </CartContext.Provider>
    );
};
