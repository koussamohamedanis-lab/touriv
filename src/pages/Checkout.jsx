/**
 * Checkout Page
 * Final booking review and payment
 */

import { useContext, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { CartContext } from '../contexts/CartContext';
import { Button } from '../components/UI/Button';
import { ErrorAlert } from '../components/UI/ErrorAlert';
import { formatPrice, calculateDaysDifference } from '../utils/formatters';
import { useCurrency } from '../hooks/useCurrency';

export const Checkout = () => {
  const navigate = useNavigate();
  const { selectedFlight, selectedHotel, selectedCurrency, clearCart, updateSelectedCurrency } = useContext(CartContext);
  const [processing, setProcessing] = useState(false);
  const [error, setError] = useState('');
  const [currencies] = useState(['USD', 'EUR', 'GBP', 'CAD', 'JPY', 'CHF']);

  const { exchangeRate, loading: rateLoading } = useCurrency('USD', selectedCurrency);

  if (!selectedFlight || !selectedHotel) {
    return (
      <div className="max-w-7xl mx-auto px-4 py-12">
        <div className="text-center">
          <h1 className="text-3xl font-bold mb-4">Oops!</h1>
          <p className="text-gray-600 mb-8">
            No flight and hotel selected. Please complete the booking process.
          </p>
          <Button onClick={() => navigate('/flights')}>
            Back to Flights
          </Button>
        </div>
      </div>
    );
  }

  // Calculate totals
  const nights = calculateDaysDifference('2024-01-01', '2024-01-04'); // Mock dates
  const passengers = 1; // 1 passenger for now
  const flightTotal = selectedFlight.price * passengers * exchangeRate;
  const hotelTotal = selectedHotel.pricePerNight * nights * exchangeRate;
  const subtotal = flightTotal + hotelTotal;
  const taxes = subtotal * 0.1;
  const total = subtotal + taxes;

  const handleCheckout = async () => {
    setProcessing(true);
    setError('');

    try {
      // Simulate payment processing
      await new Promise(resolve => setTimeout(resolve, 2000));

      // In production, call: await processBooking(bookingData);
      alert('Booking successful! Confirmation sent to your email.');
      clearCart();
      navigate('/');
    } catch (err) {
      setError(err.message || 'Payment processing failed');
    } finally {
      setProcessing(false);
    }
  };

  return (
    <div className="max-w-4xl mx-auto px-4 py-12">
      <h1 className="text-3xl font-bold mb-8">Checkout</h1>

      {error && (
        <ErrorAlert
          message={error}
          onDismiss={() => setError('')}
        />
      )}

      <div className="grid md:grid-cols-3 gap-8">
        {/* Booking Details */}
        <div className="md:col-span-2 space-y-6">
          {/* Flight Details */}
          <div className="bg-white border rounded-lg p-6">
            <h2 className="text-xl font-bold mb-4">Flight Details</h2>
            <div className="space-y-2 text-gray-700">
              <div className="flex justify-between">
                <span>Airline:</span>
                <strong>{selectedFlight.airline}</strong>
              </div>
              <div className="flex justify-between">
                <span>Flight Number:</span>
                <strong>{selectedFlight.flightNumber}</strong>
              </div>
              <div className="flex justify-between">
                <span>Departure:</span>
                <strong>{selectedFlight.departure?.time} - {selectedFlight.departure?.city}</strong>
              </div>
              <div className="flex justify-between">
                <span>Arrival:</span>
                <strong>{selectedFlight.arrival?.time} - {selectedFlight.arrival?.city}</strong>
              </div>
              <div className="flex justify-between">
                <span>Duration:</span>
                <strong>{selectedFlight.duration}</strong>
              </div>
              {selectedFlight.stops !== undefined && (
                <div className="flex justify-between">
                  <span>Stops:</span>
                  <strong>{selectedFlight.stops === 0 ? 'Direct' : `${selectedFlight.stops} stop(s)`}</strong>
                </div>
              )}
            </div>
          </div>

          {/* Hotel Details */}
          <div className="bg-white border rounded-lg p-6">
            <h2 className="text-xl font-bold mb-4">Hotel Details</h2>
            <div className="space-y-2 text-gray-700">
              <div className="flex justify-between">
                <span>Hotel Name:</span>
                <strong>{selectedHotel.name}</strong>
              </div>
              <div className="flex justify-between">
                <span>Address:</span>
                <strong>{selectedHotel.address}</strong>
              </div>
              <div className="flex justify-between">
                <span>Rating:</span>
                <strong>{'★'.repeat(selectedHotel.rating || 3)}</strong>
              </div>
              <div className="flex justify-between">
                <span>Check-in / Check-out:</span>
                <strong>3 nights</strong>
              </div>
              <div className="flex justify-between">
                <span>Price per Night:</span>
                <strong>{formatPrice(selectedHotel.pricePerNight, selectedCurrency)}</strong>
              </div>
            </div>
          </div>

          {/* Traveler Information (Mock) */}
          <div className="bg-white border rounded-lg p-6">
            <h2 className="text-xl font-bold mb-4">Traveler Information</h2>
            <div className="space-y-2 text-gray-700">
              <div className="flex justify-between">
                <span>Name:</span>
                <strong>John Doe</strong>
              </div>
              <div className="flex justify-between">
                <span>Email:</span>
                <strong>john.doe@example.com</strong>
              </div>
              <div className="flex justify-between">
                <span>Phone:</span>
                <strong>+1-234-567-8900</strong>
              </div>
            </div>
          </div>
        </div>

        {/* Order Summary */}
        <div>
          <div className="bg-gradient-to-b from-blue-50 to-white border border-blue-200 rounded-lg p-6 sticky top-4">
            <h2 className="text-xl font-bold mb-6">Order Summary</h2>

            {/* Currency Selector */}
            <div className="mb-6">
              <label className="block text-sm font-semibold mb-2">Currency</label>
              <select
                value={selectedCurrency}
                onChange={(e) => updateSelectedCurrency(e.target.value)}
                disabled={rateLoading}
                className="w-full px-3 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
              >
                {currencies.map(curr => (
                  <option key={curr} value={curr}>{curr}</option>
                ))}
              </select>
              {rateLoading && <p className="text-xs text-gray-500 mt-1">Updating rates...</p>}
            </div>

            <div className="space-y-3 mb-6 pb-6 border-b">
              <div className="flex justify-between">
                <span>Flight</span>
                <span>{formatPrice(flightTotal, selectedCurrency)}</span>
              </div>
              <div className="flex justify-between">
                <span>Hotel (3 nights)</span>
                <span>{formatPrice(hotelTotal, selectedCurrency)}</span>
              </div>
              <div className="flex justify-between">
                <span>Subtotal</span>
                <span>{formatPrice(subtotal, selectedCurrency)}</span>
              </div>
              <div className="flex justify-between text-sm text-gray-600">
                <span>Taxes & Fees (10%)</span>
                <span>{formatPrice(taxes, selectedCurrency)}</span>
              </div>
            </div>

            <div className="flex justify-between text-lg font-bold mb-6">
              <span>Total</span>
              <span className="text-blue-600">{formatPrice(total, selectedCurrency)}</span>
            </div>

            <Button
              onClick={handleCheckout}
              disabled={processing}
              size="lg"
              className="w-full"
            >
              {processing ? 'Processing...' : 'Complete Booking'}
            </Button>

            <Button
              variant="secondary"
              onClick={() => navigate('/flights')}
              disabled={processing}
              size="md"
              className="w-full mt-2"
            >
              Back
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
};
