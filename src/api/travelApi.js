/**
 * Central Travel API Module
 * Manages all external API calls for flights, hotels, and currency conversion
 */

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || 'https://api.example.com';

/**
 * Helper function to handle API responses
 */
const handleApiResponse = async (response) => {
  if (!response.ok) {
    const error = await response.json().catch(() => ({ message: 'Unknown error' }));
    throw new Error(error.message || `API Error: ${response.status}`);
  }
  return response.json();
};

/**
 * Search for flights based on provided criteria
 * @param {Object} searchData - Flight search parameters
 * @param {string} searchData.departureCity - City code or name for departure
 * @param {string} searchData.arrivalCity - City code or name for destination
 * @param {string} searchData.departureDate - Date in YYYY-MM-DD format
 * @param {string} searchData.returnDate - Date in YYYY-MM-DD format (optional for one-way)
 * @param {number} searchData.passengers - Number of passengers
 * @returns {Promise<Array>} List of available flights
 */
export const searchFlights = async (searchData) => {
  try {
    const queryParams = new URLSearchParams({
      departure: searchData.departureCity,
      arrival: searchData.arrivalCity,
      departureDate: searchData.departureDate,
      passengers: searchData.passengers,
      ...(searchData.returnDate && { returnDate: searchData.returnDate }),
    });

    const response = await fetch(
      `${API_BASE_URL}/flights/search?${queryParams.toString()}`,
      {
        method: 'GET',
        headers: {
          'Content-Type': 'application/json',
          // Add authentication headers if needed
        },
      }
    );

    return await handleApiResponse(response);
  } catch (error) {
    console.error('Error searching flights:', error);
    throw error;
  }
};

/**
 * Search for hotels based on provided criteria
 * @param {Object} hotelData - Hotel search parameters
 * @param {string} hotelData.destination - City code or name
 * @param {string} hotelData.checkInDate - Date in YYYY-MM-DD format
 * @param {string} hotelData.checkOutDate - Date in YYYY-MM-DD format
 * @param {number} hotelData.rooms - Number of rooms
 * @param {number} hotelData.guests - Number of guests
 * @returns {Promise<Array>} List of available hotels
 */
export const searchHotels = async (hotelData) => {
  try {
    const queryParams = new URLSearchParams({
      destination: hotelData.destination,
      checkInDate: hotelData.checkInDate,
      checkOutDate: hotelData.checkOutDate,
      rooms: hotelData.rooms || 1,
      guests: hotelData.guests || 1,
    });

    const response = await fetch(
      `${API_BASE_URL}/hotels/search?${queryParams.toString()}`,
      {
        method: 'GET',
        headers: {
          'Content-Type': 'application/json',
        },
      }
    );

    return await handleApiResponse(response);
  } catch (error) {
    console.error('Error searching hotels:', error);
    throw error;
  }
};

/**
 * Fetch exchange rate for currency conversion
 * @param {string} baseCurrency - Base currency code (e.g., 'USD')
 * @param {string} targetCurrency - Target currency code (e.g., 'EUR')
 * @returns {Promise<Object>} Exchange rate data
 */
export const fetchExchangeRate = async (baseCurrency, targetCurrency) => {
  try {
    // Using a free exchange rate API as fallback
    const response = await fetch(
      `https://api.exchangerate-api.com/v4/latest/${baseCurrency}`,
      {
        method: 'GET',
        headers: {
          'Content-Type': 'application/json',
        },
      }
    );

    const data = await handleApiResponse(response);

    return {
      baseCurrency,
      targetCurrency,
      rate: data.rates[targetCurrency] || 1,
      timestamp: new Date(),
    };
  } catch (error) {
    console.error('Error fetching exchange rate:', error);
    throw error;
  }
};

/**
 * Get flight details by ID
 * @param {string} flightId - Flight identifier
 * @returns {Promise<Object>} Detailed flight information
 */
export const getFlightDetails = async (flightId) => {
  try {
    const response = await fetch(`${API_BASE_URL}/flights/${flightId}`, {
      method: 'GET',
      headers: {
        'Content-Type': 'application/json',
      },
    });

    return await handleApiResponse(response);
  } catch (error) {
    console.error('Error fetching flight details:', error);
    throw error;
  }
};

/**
 * Get hotel details by ID
 * @param {string} hotelId - Hotel identifier
 * @returns {Promise<Object>} Detailed hotel information
 */
export const getHotelDetails = async (hotelId) => {
  try {
    const response = await fetch(`${API_BASE_URL}/hotels/${hotelId}`, {
      method: 'GET',
      headers: {
        'Content-Type': 'application/json',
      },
    });

    return await handleApiResponse(response);
  } catch (error) {
    console.error('Error fetching hotel details:', error);
    throw error;
  }
};

/**
 * Process booking/payment
 * @param {Object} bookingData - Booking information
 * @returns {Promise<Object>} Confirmation data
 */
export const processBooking = async (bookingData) => {
  try {
    const response = await fetch(`${API_BASE_URL}/bookings`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(bookingData),
    });

    return await handleApiResponse(response);
  } catch (error) {
    console.error('Error processing booking:', error);
    throw error;
  }
};
