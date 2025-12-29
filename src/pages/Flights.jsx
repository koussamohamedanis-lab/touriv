/**
 * Flights Page
 * Handles flight search and hotel search flow
 */

import { useState, useContext } from 'react';
import { useNavigate } from 'react-router-dom';
import { CartContext } from '../contexts/CartContext';
import { FlightSearch } from '../components/Travel/FlightSearch';
import { FlightCard } from '../components/Travel/FlightCard';
import { HotelSearch } from '../components/Travel/HotelSearch';
import { HotelCard } from '../components/Travel/HotelCard';
import { Button } from '../components/UI/Button';
import { LoadingSpinner } from '../components/UI/LoadingSpinner';
import { ErrorAlert } from '../components/UI/ErrorAlert';
import { formatDateForApi, addDays } from '../utils/formatters';

export const Flights = () => {
  const navigate = useNavigate();
  const { selectedFlight, selectedHotel, updateSelectedFlight, updateSelectedHotel, selectedCurrency } = useContext(CartContext);

  // Flight search state
  const [flightResults, setFlightResults] = useState([]);
  const [flightLoading, setFlightLoading] = useState(false);
  const [flightError, setFlightError] = useState('');

  // Hotel search state
  const [hotelResults, setHotelResults] = useState([]);
  const [hotelLoading, setHotelLoading] = useState(false);
  const [hotelError, setHotelError] = useState('');
  const [flightSearchData, setFlightSearchData] = useState(null);

  // Step tracking
  const [step, setStep] = useState('flight'); // 'flight' or 'hotel'

  const handleFlightSearch = async (searchData) => {
    setFlightLoading(true);
    setFlightError('');
    setFlightResults([]);

    try {
      // Mock data for demonstration
      const mockFlights = [
        {
          id: '1',
          airline: 'Airline A',
          flightNumber: 'AA100',
          departure: { city: searchData.departureCity, time: '08:00' },
          arrival: { city: searchData.arrivalCity, time: '16:30' },
          price: 450,
          duration: '8h 30m',
          stops: 0,
        },
        {
          id: '2',
          airline: 'Airline B',
          flightNumber: 'BB200',
          departure: { city: searchData.departureCity, time: '10:15' },
          arrival: { city: searchData.arrivalCity, time: '18:45' },
          price: 380,
          duration: '8h 30m',
          stops: 1,
        },
        {
          id: '3',
          airline: 'Airline C',
          flightNumber: 'CC300',
          departure: { city: searchData.departureCity, time: '14:00' },
          arrival: { city: searchData.arrivalCity, time: '22:15' },
          price: 320,
          duration: '8h 15m',
          stops: 1,
        },
      ];

      // In production, replace with: await searchFlights(searchData);
      setFlightResults(mockFlights);
      setFlightSearchData(searchData);
    } catch (error) {
      setFlightError(error.message || 'Failed to search flights');
    } finally {
      setFlightLoading(false);
    }
  };

  const handleFlightSelect = async (flight) => {
    updateSelectedFlight(flight);

    setHotelLoading(true);
    setHotelError('');
    setHotelResults([]);

    try {
      // Mock data for demonstration
      const mockHotels = [
        {
          id: '1',
          name: 'Luxury Hotel',
          address: '123 Main St',
          rating: 5,
          pricePerNight: 250,
          amenities: ['WiFi', 'Gym', 'Pool', 'Restaurant'],
        },
        {
          id: '2',
          name: 'Comfort Hotel',
          address: '456 Oak Ave',
          rating: 4,
          pricePerNight: 150,
          amenities: ['WiFi', 'Breakfast', 'Parking'],
        },
        {
          id: '3',
          name: 'Budget Hotel',
          address: '789 Elm St',
          rating: 3,
          pricePerNight: 80,
          amenities: ['WiFi', 'Basic Amenities'],
        },
      ];

      // In production, replace with: await searchHotels(hotelData);
      setHotelResults(mockHotels);
      setStep('hotel');
    } catch (error) {
      setHotelError(error.message || 'Failed to search hotels');
    } finally {
      setHotelLoading(false);
    }
  };

  const handleHotelSelect = (hotel) => {
    updateSelectedHotel(hotel);
  };

  const handleContinueToCheckout = () => {
    if (selectedFlight && selectedHotel) {
      navigate('/checkout');
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 py-12">
      <h1 className="text-3xl font-bold mb-8">Book Your Trip</h1>

      {/* Step Indicator */}
      <div className="flex items-center gap-4 mb-8">
        <div className={`flex items-center justify-center w-10 h-10 rounded-full font-bold ${step === 'flight' ? 'bg-blue-600 text-white' : 'bg-green-600 text-white'}`}>
          1
        </div>
        <span className="text-gray-600">Select Flight</span>
        <div className="flex-1 h-1 bg-gray-300" />
        <div className={`flex items-center justify-center w-10 h-10 rounded-full font-bold ${step === 'hotel' ? 'bg-blue-600 text-white' : selectedHotel ? 'bg-green-600 text-white' : 'bg-gray-400 text-white'}`}>
          2
        </div>
        <span className="text-gray-600">Select Hotel</span>
      </div>

      {/* Flight Search Section */}
      {step === 'flight' && (
        <div className="mb-12">
          <FlightSearch onSearch={handleFlightSearch} loading={flightLoading} />

          {flightError && (
            <ErrorAlert
              message={flightError}
              onDismiss={() => setFlightError('')}
            />
          )}

          {flightLoading && (
            <div className="py-12">
              <LoadingSpinner size="lg" />
            </div>
          )}

          {flightResults.length > 0 && !flightLoading && (
            <div className="mt-8">
              <h2 className="text-2xl font-bold mb-4">Available Flights</h2>
              <div className="grid gap-4">
                {flightResults.map(flight => (
                  <FlightCard
                    key={flight.id}
                    flight={flight}
                    onSelect={handleFlightSelect}
                    isSelected={selectedFlight?.id === flight.id}
                    currency={selectedCurrency}
                  />
                ))}
              </div>
            </div>
          )}
        </div>
      )}

      {/* Hotel Search Section */}
      {step === 'hotel' && selectedFlight && flightSearchData && (
        <div className="mb-12">
          <HotelSearch
            onSearch={() => {}} // Auto-triggered after flight selection
            loading={hotelLoading}
            prefilledData={{
              destination: selectedFlight.arrival?.city,
              arrivalDate: formatDateForApi(new Date(flightSearchData.departureDate)),
              stayDuration: 3,
              passengers: flightSearchData.passengers,
            }}
          />

          {hotelError && (
            <ErrorAlert
              message={hotelError}
              onDismiss={() => setHotelError('')}
            />
          )}

          {hotelLoading && (
            <div className="py-12">
              <LoadingSpinner size="lg" />
            </div>
          )}

          {hotelResults.length > 0 && !hotelLoading && (
            <div className="mt-8">
              <h2 className="text-2xl font-bold mb-4">Available Hotels</h2>
              <div className="grid gap-4">
                {hotelResults.map(hotel => (
                  <HotelCard
                    key={hotel.id}
                    hotel={hotel}
                    onSelect={handleHotelSelect}
                    isSelected={selectedHotel?.id === hotel.id}
                    currency={selectedCurrency}
                    checkInDate={formatDateForApi(new Date(flightSearchData.departureDate))}
                    checkOutDate={formatDateForApi(addDays(formatDateForApi(new Date(flightSearchData.departureDate)), 3))}
                  />
                ))}
              </div>

              {selectedHotel && (
                <div className="mt-8 flex gap-4">
                  <Button
                    variant="secondary"
                    onClick={() => {
                      setStep('flight');
                      updateSelectedFlight(null);
                    }}
                  >
                    Back to Flights
                  </Button>
                  <Button
                    onClick={handleContinueToCheckout}
                    size="lg"
                  >
                    Continue to Checkout
                  </Button>
                </div>
              )}
            </div>
          )}
        </div>
      )}

      {/* Selected Summary */}
      {selectedFlight && (
        <div className="bg-blue-50 border border-blue-200 p-6 rounded-lg mt-8">
          <h3 className="text-lg font-bold mb-4">Your Selection Summary</h3>
          <div className="grid md:grid-cols-2 gap-8">
            <div>
              <h4 className="font-semibold mb-2">Flight</h4>
              <p>{selectedFlight.airline} - {selectedFlight.flightNumber}</p>
              <p className="text-sm text-gray-600">
                {selectedFlight.departure?.time} - {selectedFlight.arrival?.time}
              </p>
            </div>
            {selectedHotel && (
              <div>
                <h4 className="font-semibold mb-2">Hotel</h4>
                <p>{selectedHotel.name}</p>
                <p className="text-sm text-gray-600">
                  {selectedHotel.pricePerNight > 0 ? `$${selectedHotel.pricePerNight}/night` : 'Price not available'}
                </p>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
};
