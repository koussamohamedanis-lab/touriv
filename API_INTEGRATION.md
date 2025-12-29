# API Integration Guide

This guide explains how to integrate the application with real travel APIs.

## Overview

The application uses mock data by default. The API calls are centralized in `src/api/travelApi.js` for easy maintenance and integration.

## Current Mock Implementation

### Flight Search
- **Location**: `src/api/travelApi.js` - `searchFlights()` function
- **Current Behavior**: Returns 3 mock flights
- **Mock Data Structure**:
  ```javascript
  {
    id: string,
    airline: string,
    flightNumber: string,
    departure: { city: string, time: string },
    arrival: { city: string, time: string },
    price: number,
    duration: string,
    stops: number
  }
  ```

### Hotel Search
- **Location**: `src/api/travelApi.js` - `searchHotels()` function
- **Current Behavior**: Returns 3 mock hotels
- **Mock Data Structure**:
  ```javascript
  {
    id: string,
    name: string,
    address: string,
    rating: number,
    pricePerNight: number,
    amenities: string[]
  }
  ```

## Integration Steps

### 1. Choose a Travel API Provider

Popular options:
- **Amadeus** - Enterprise-grade, comprehensive
- **Sabre** - Global distribution system
- **SkyScanner** - Flight search
- **Booking.com** - Hotels
- **Expedia** - Flights & Hotels combined

### 2. Update Environment Variables

Edit `.env.local`:
```env
VITE_API_BASE_URL=https://api.provider.com
VITE_API_KEY=your_api_key_here
VITE_API_SECRET=your_api_secret_here
```

### 3. Modify searchFlights() Function

**Before (Mock)**:
```javascript
export const searchFlights = async (searchData) => {
  // Returns mock data
  const mockFlights = [
    // ...mock data...
  ];
  return mockFlights;
};
```

**After (Real API)**:
```javascript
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
          'Authorization': `Bearer ${import.meta.env.VITE_API_KEY}`,
        },
      }
    );

    const data = await handleApiResponse(response);
    
    // Transform API response to match app expectations
    return data.flights.map(flight => ({
      id: flight.id,
      airline: flight.airlineName,
      flightNumber: flight.number,
      departure: {
        city: flight.departureCity,
        time: flight.departureTime,
      },
      arrival: {
        city: flight.arrivalCity,
        time: flight.arrivalTime,
      },
      price: flight.price,
      duration: flight.duration,
      stops: flight.stops,
    }));
  } catch (error) {
    console.error('Error searching flights:', error);
    throw error;
  }
};
```

### 4. Modify searchHotels() Function

**Before (Mock)**:
```javascript
export const searchHotels = async (hotelData) => {
  // Returns mock data
  const mockHotels = [
    // ...mock data...
  ];
  return mockHotels;
};
```

**After (Real API)**:
```javascript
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
          'Authorization': `Bearer ${import.meta.env.VITE_API_KEY}`,
        },
      }
    );

    const data = await handleApiResponse(response);
    
    // Transform API response to match app expectations
    return data.hotels.map(hotel => ({
      id: hotel.id,
      name: hotel.name,
      address: hotel.address,
      rating: hotel.rating,
      pricePerNight: hotel.pricePerNight,
      amenities: hotel.amenities || [],
    }));
  } catch (error) {
    console.error('Error searching hotels:', error);
    throw error;
  }
};
```

### 5. Update Exchange Rate Function

The current `fetchExchangeRate()` uses a free API. For production:

```javascript
export const fetchExchangeRate = async (baseCurrency, targetCurrency) => {
  try {
    const response = await fetch(
      `${API_BASE_URL}/exchange-rates?base=${baseCurrency}&target=${targetCurrency}`,
      {
        method: 'GET',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${import.meta.env.VITE_API_KEY}`,
        },
      }
    );

    const data = await handleApiResponse(response);

    return {
      baseCurrency,
      targetCurrency,
      rate: data.rate,
      timestamp: new Date(),
    };
  } catch (error) {
    console.error('Error fetching exchange rate:', error);
    // Fallback to 1:1 if rate fetch fails
    return {
      baseCurrency,
      targetCurrency,
      rate: 1,
      timestamp: new Date(),
    };
  }
};
```

### 6. Add Booking Processing

Update `processBooking()` function:

```javascript
export const processBooking = async (bookingData) => {
  try {
    const response = await fetch(`${API_BASE_URL}/bookings`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${import.meta.env.VITE_API_KEY}`,
      },
      body: JSON.stringify({
        flightId: bookingData.flightId,
        hotelId: bookingData.hotelId,
        travelerInfo: bookingData.travelerInfo,
        paymentMethod: bookingData.paymentMethod,
      }),
    });

    const data = await handleApiResponse(response);
    
    // Return confirmation details
    return {
      confirmationNumber: data.confirmationNumber,
      bookingReference: data.reference,
      email: data.confirmationEmail,
    };
  } catch (error) {
    console.error('Error processing booking:', error);
    throw error;
  }
};
```

## API Response Data Transformation

The app expects specific data structures. If your API returns different formats, add transformation layers:

```javascript
// Example transformer
const transformFlightResponse = (apiResponse) => {
  return {
    id: apiResponse.flight_id,
    airline: apiResponse.airline_name,
    flightNumber: apiResponse.flight_num,
    departure: {
      city: apiResponse.dept_city_code,
      time: apiResponse.dept_time,
    },
    arrival: {
      city: apiResponse.arr_city_code,
      time: apiResponse.arr_time,
    },
    price: parseFloat(apiResponse.total_price),
    duration: apiResponse.flight_duration,
    stops: apiResponse.num_stops,
  };
};
```

## Error Handling

The `handleApiResponse()` function manages errors:

```javascript
const handleApiResponse = async (response) => {
  if (!response.ok) {
    const error = await response.json().catch(() => ({ message: 'Unknown error' }));
    throw new Error(error.message || `API Error: ${response.status}`);
  }
  return response.json();
};
```

To add custom error handling:

```javascript
export const searchFlights = async (searchData) => {
  try {
    // API call...
  } catch (error) {
    if (error.message.includes('401')) {
      throw new Error('Authentication failed. Please check your API key.');
    } else if (error.message.includes('429')) {
      throw new Error('Too many requests. Please try again later.');
    } else if (error.message.includes('500')) {
      throw new Error('Server error. Please try again later.');
    }
    throw error;
  }
};
```

## Testing API Integration

1. **Test with Sample Data**
   ```javascript
   // Add test function in travelApi.js
   export const testApiConnection = async () => {
     try {
       const response = await fetch(`${API_BASE_URL}/health`);
       return await handleApiResponse(response);
     } catch (error) {
       console.error('API connection test failed:', error);
       return false;
     }
   };
   ```

2. **Use Browser DevTools**
   - Network tab to monitor API calls
   - Console to check for errors
   - Application tab to view stored data

3. **Add Logging**
   ```javascript
   console.log('Request:', searchData);
   const data = await searchFlights(searchData);
   console.log('Response:', data);
   ```

## Production Checklist

- [ ] API endpoints are properly configured
- [ ] Authentication tokens are secure (never hardcode)
- [ ] Error handling is comprehensive
- [ ] Timeout handling is implemented
- [ ] Rate limiting is handled
- [ ] CORS issues are resolved
- [ ] SSL/TLS certificates are valid
- [ ] API keys are stored in environment variables
- [ ] Data transformation is tested
- [ ] Fallback mock data is removed (optional)

## Useful Links

- [Fetch API Documentation](https://developer.mozilla.org/en-US/docs/Web/API/Fetch_API)
- [Environment Variables in Vite](https://vitejs.dev/guide/env-and-modes.html)
- [React Error Boundaries](https://react.dev/reference/react/Component#catching-rendering-errors-with-an-error-boundary)
