/**
 * useCurrency Hook
 * Manages currency conversion functionality
 */

import { useState, useEffect, useCallback } from 'react';
import { fetchExchangeRate } from '../api/travelApi';

export const useCurrency = (baseCurrency = 'USD', targetCurrency = 'USD') => {
  const [exchangeRate, setExchangeRate] = useState(1);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const fetchRate = useCallback(async (base, target) => {
    if (base === target) {
      setExchangeRate(1);
      return;
    }

    setLoading(true);
    setError(null);

    try {
      const rateData = await fetchExchangeRate(base, target);
      setExchangeRate(rateData.rate);
    } catch (err) {
      setError(err.message || 'Failed to fetch exchange rate');
      setExchangeRate(1);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchRate(baseCurrency, targetCurrency);
  }, [baseCurrency, targetCurrency, fetchRate]);

  return { exchangeRate, loading, error };
};
