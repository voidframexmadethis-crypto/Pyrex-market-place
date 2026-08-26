import React, { createContext, useContext, useState } from 'react';
import { Track, Pack } from '../types';

type CheckoutItem = {
  id: string;
  name: string;
  price: number;
  description: string;
};

interface CartContextType {
  isOpen: boolean;
  activeItem: CheckoutItem | null;
  openCheckout: (item: CheckoutItem) => void;
  closeCheckout: () => void;
}

const CartContext = createContext<CartContextType | undefined>(undefined);

export const CartProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [activeItem, setActiveItem] = useState<CheckoutItem | null>(null);

  const openCheckout = (item: CheckoutItem) => {
    setActiveItem(item);
    setIsOpen(true);
  };

  const closeCheckout = () => {
    setIsOpen(false);
    setActiveItem(null);
  };

  return (
    <CartContext.Provider value={{ isOpen, activeItem, openCheckout, closeCheckout }}>
      {children}
    </CartContext.Provider>
  );
};

export const useCart = () => {
  const context = useContext(CartContext);
  if (context === undefined) {
    throw new Error('useCart must be used within a CartProvider');
  }
  return context;
};
