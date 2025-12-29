/**
 * Cart Context
 * Manages the global state for selected flight and hotel
 */

import { createContext, useState, useCallback } from 'react';

export const CartContext = createContext();

export const CartProvider = ({ children }) => {
  const [selectedFlight, setSelectedFlight] = useState(null);
  const [selectedHotel, setSelectedHotel] = useState(null);
  const [selectedCurrency, setSelectedCurrency] = useState('USD');

  const updateSelectedFlight = useCallback((flight) => {
    setSelectedFlight(flight);
  }, []);

  const updateSelectedHotel = useCallback((hotel) => {
    setSelectedHotel(hotel);
  }, []);

  const updateSelectedCurrency = useCallback((currency) => {
    setSelectedCurrency(currency);
  }, []);

  const clearCart = useCallback(() => {
    setSelectedFlight(null);
    setSelectedHotel(null);
  }, []);

  const value = {
    selectedFlight,
    selectedHotel,
    selectedCurrency,
    updateSelectedFlight,
    updateSelectedHotel,
    updateSelectedCurrency,
    clearCart,
  };

  return (
    <CartContext.Provider value={value}>
      {children}
    </CartContext.Provider>
  );
};
