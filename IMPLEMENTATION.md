# Travel Booking Application - Complete Project Structure

This is a fully functional React SPA for booking flights and hotels with multi-currency support.

## 📋 Project Structure

```
src/
├── components/
│   ├── UI/                 # Reusable UI components
│   │   ├── Button.jsx      # Button with multiple variants
│   │   ├── Input.jsx       # Form input component
│   │   ├── Modal.jsx       # Modal dialog
│   │   ├── LoadingSpinner.jsx  # Loading indicator
│   │   └── ErrorAlert.jsx  # Error notification
│   ├── Layout/            # Layout components
│   │   ├── Header.jsx      # Navigation header
│   │   └── Footer.jsx      # Footer
│   └── Travel/            # Travel-specific components
│       ├── FlightSearch.jsx    # Flight search form
│       ├── FlightCard.jsx      # Individual flight display
│       ├── HotelSearch.jsx     # Hotel search form
│       └── HotelCard.jsx       # Individual hotel display
├── pages/                 # Page components for routing
│   ├── Home.jsx          # Landing page
│   ├── Flights.jsx       # Flight search & hotel selection
│   └── Checkout.jsx      # Final booking review
├── api/
│   └── travelApi.js      # All API calls (centralized)
├── hooks/
│   ├── useFetch.js       # Generic data fetching hook
│   └── useCurrency.js    # Currency conversion hook
├── contexts/
│   └── CartContext.jsx   # Global state management
├── utils/
│   └── formatters.js     # Utility functions for formatting
├── App.jsx               # Main app with routing
├── main.jsx              # React entry point
└── index.css             # Tailwind CSS imports
```

## 🚀 Features

### 1. **Sequential Flight & Hotel Booking**
- Step 1: Search and select a flight
- Step 2: Automatically search hotels based on flight destination
- Step 3: Proceed to checkout

### 2. **Flight Search & Selection**
- Search flights by departure/arrival cities and dates
- Filter by number of passengers
- Display flight options with times, duration, and price
- Select a flight to proceed to hotel search

### 3. **Hotel Search & Selection**
- Automatically prefilled with flight destination
- Auto-suggested check-in/check-out dates
- Display hotel options with pricing and amenities
- Select a hotel to proceed to checkout

### 4. **Multi-Currency Support**
- Real-time exchange rate conversion
- Support for USD, EUR, GBP, CAD, JPY, CHF
- All prices automatically converted on selection
- Uses free exchange rate API

### 5. **Checkout & Booking**
- Review selected flight and hotel details
- Display itemized pricing (flight, hotel, taxes)
- Calculate total cost with taxes
- Mock booking confirmation

### 6. **State Management**
- CartContext for global state
- Persistent flight and hotel selections
- Currency preference saved

## 🛠️ Technology Stack

- **Framework**: React 19 with Hooks
- **Routing**: React Router DOM v7
- **Styling**: Tailwind CSS
- **Build Tool**: Vite
- **API**: Fetch API (native)
- **State Management**: React Context API

## 📦 Installation & Setup

### Prerequisites
- Node.js 16+
- npm or yarn

### Steps

1. **Install dependencies**
   ```bash
   npm install
   ```

2. **Install Tailwind CSS** (already configured)
   ```bash
   npm install -D tailwindcss postcss autoprefixer
   ```

3. **Configure environment**
   - Copy `.env.example` to `.env.local`
   - Update API endpoint if needed

4. **Run development server**
   ```bash
   npm run dev
   ```

5. **Build for production**
   ```bash
   npm run build
   ```

## 📝 API Integration

The application uses mock data by default. To integrate with real APIs:

### Edit `src/api/travelApi.js`:

1. **Replace mock flight data** in `searchFlights()`:
   ```javascript
   // Instead of mock data:
   const response = await fetch(`${API_BASE_URL}/flights/search?${queryParams}`);
   return await handleApiResponse(response);
   ```

2. **Replace mock hotel data** in `searchHotels()`:
   ```javascript
   const response = await fetch(`${API_BASE_URL}/hotels/search?${queryParams}`);
   return await handleApiResponse(response);
   ```

3. **Update API base URL** in `.env.local`:
   ```
   VITE_API_BASE_URL=https://your-api.example.com
   ```

## 🎨 Customization

### Color Scheme
- Edit `tailwind.config.js` to customize colors
- Component classes use Tailwind's color palette

### Forms & Validation
- `FlightSearch.jsx` - Modify search criteria
- `HotelSearch.jsx` - Adjust hotel search fields
- Add custom validation in `validateForm()` methods

### Price Formatting
- Edit `utils/formatters.js` for currency symbols
- Add new currency support in `useCurrency` hook

## 🔄 Component Flow

```
App (BrowserRouter + CartProvider)
├── Header (Navigation)
├── Routes
│   ├── Home (Landing page)
│   ├── Flights (Main booking flow)
│   │   ├── FlightSearch
│   │   ├── FlightCard (list)
│   │   ├── HotelSearch (auto-triggered)
│   │   └── HotelCard (list)
│   └── Checkout (Review & book)
└── Footer
```

## 🔌 Hooks Usage

### useFetch Hook
Generic hook for API calls with loading/error states:
```javascript
const { data, loading, error } = useFetch(
  () => fetchSomeData(),
  shouldFetch
);
```

### useCurrency Hook
Handle currency conversion:
```javascript
const { exchangeRate, loading, error } = useCurrency(
  baseCurrency,
  targetCurrency
);
```

## 📊 State Management (CartContext)

Available in all components via `useContext(CartContext)`:
```javascript
{
  selectedFlight,           // Current flight selection
  selectedHotel,           // Current hotel selection
  selectedCurrency,        // User's selected currency
  updateSelectedFlight,    // Function to update flight
  updateSelectedHotel,     // Function to update hotel
  updateSelectedCurrency,  // Function to update currency
  clearCart,              // Function to clear selections
}
```

## 🚨 Error Handling

- API errors are caught and displayed via `ErrorAlert` component
- Form validation errors are shown inline
- Network errors are user-friendly

## 📱 Responsive Design

- Mobile-first approach using Tailwind CSS
- Grid layouts adapt to all screen sizes
- Touch-friendly buttons and inputs

## 🔒 Security Considerations

- All inputs are validated
- API calls use HTTPS (in production)
- No sensitive data stored in localStorage (modify as needed)

## 🧪 Testing

To test the application:
1. Start the dev server: `npm run dev`
2. Visit `http://localhost:5173`
3. Fill in flight search form
4. Select a flight
5. Select a hotel
6. Proceed to checkout
7. Complete booking

## 📞 Support

For API integration questions, refer to `src/api/travelApi.js` comments.

## 📄 License

MIT License
