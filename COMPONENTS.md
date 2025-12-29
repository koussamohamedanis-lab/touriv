# Component Documentation

Detailed documentation for all React components used in the application.

## UI Components

### Button Component
**File**: `src/components/UI/Button.jsx`

A versatile button component with multiple variants and sizes.

**Props**:
```javascript
{
  children: ReactNode,           // Button text/content
  onClick: Function,             // Click handler
  disabled?: boolean,            // Disable state (default: false)
  variant?: string,              // 'primary' | 'secondary' | 'danger' | 'outline' (default: 'primary')
  size?: string,                 // 'sm' | 'md' | 'lg' (default: 'md')
  className?: string,            // Additional CSS classes
  ...props                       // Standard HTML button attributes
}
```

**Usage**:
```jsx
import { Button } from '@/components/UI/Button';

<Button onClick={() => alert('Clicked')}>
  Click Me
</Button>

<Button variant="danger" size="lg" disabled>
  Delete
</Button>

<Button variant="outline">
  Cancel
</Button>
```

---

### Input Component
**File**: `src/components/UI/Input.jsx`

A form input component with validation error display.

**Props**:
```javascript
{
  type?: string,              // HTML input type (default: 'text')
  placeholder?: string,       // Placeholder text
  value: string | number,     // Input value
  onChange: Function,         // Change handler
  disabled?: boolean,         // Disable state
  label?: string,            // Input label
  error?: string,            // Error message to display
  className?: string,        // Additional CSS classes
  ...props                   // Standard HTML input attributes
}
```

**Usage**:
```jsx
import { Input } from '@/components/UI/Input';

<Input
  label="Email"
  type="email"
  placeholder="user@example.com"
  value={email}
  onChange={(e) => setEmail(e.target.value)}
  error={emailError}
/>

<Input
  label="Date"
  type="date"
  value={date}
  onChange={(e) => setDate(e.target.value)}
/>
```

---

### LoadingSpinner Component
**File**: `src/components/UI/LoadingSpinner.jsx`

Animated loading indicator.

**Props**:
```javascript
{
  size?: string  // 'sm' | 'md' | 'lg' (default: 'md')
}
```

**Usage**:
```jsx
import { LoadingSpinner } from '@/components/UI/LoadingSpinner';

{loading && <LoadingSpinner size="lg" />}
```

---

### ErrorAlert Component
**File**: `src/components/UI/ErrorAlert.jsx`

Dismissible error message display.

**Props**:
```javascript
{
  message: string,           // Error message
  onDismiss?: Function       // Dismiss handler
}
```

**Usage**:
```jsx
import { ErrorAlert } from '@/components/UI/ErrorAlert';

{error && (
  <ErrorAlert
    message={error}
    onDismiss={() => setError('')}
  />
)}
```

---

### Modal Component
**File**: `src/components/UI/Modal.jsx`

Centered modal dialog.

**Props**:
```javascript
{
  isOpen: boolean,           // Show/hide modal
  onClose: Function,         // Close handler
  title: string,            // Modal title
  children: ReactNode,      // Modal content
  size?: string            // 'sm' | 'md' | 'lg' | 'xl' (default: 'md')
}
```

**Usage**:
```jsx
import { Modal } from '@/components/UI/Modal';

<Modal
  isOpen={showModal}
  onClose={() => setShowModal(false)}
  title="Confirm Booking"
>
  <p>Are you sure you want to proceed?</p>
</Modal>
```

---

## Layout Components

### Header Component
**File**: `src/components/Layout/Header.jsx`

Navigation header with logo and links.

**Features**:
- Branding/logo
- Navigation menu
- Active route highlighting
- Responsive design

**Usage**:
```jsx
import { Header } from '@/components/Layout/Header';

<Header />
```

---

### Footer Component
**File**: `src/components/Layout/Footer.jsx`

Footer with links and copyright.

**Features**:
- Company info
- Quick links
- Support links
- Copyright notice

**Usage**:
```jsx
import { Footer } from '@/components/Layout/Footer';

<Footer />
```

---

## Travel Components

### FlightSearch Component
**File**: `src/components/Travel/FlightSearch.jsx`

Form for searching flights.

**Props**:
```javascript
{
  onSearch: Function,        // Search handler
  loading?: boolean         // Loading state
}
```

**Form Fields**:
- Departure City (required)
- Arrival City (required)
- Departure Date (required)
- Return Date (optional)
- Number of Passengers (required)

**Usage**:
```jsx
import { FlightSearch } from '@/components/Travel/FlightSearch';

const handleSearch = (searchData) => {
  console.log('Searching flights:', searchData);
  // Perform search
};

<FlightSearch onSearch={handleSearch} loading={isLoading} />
```

---

### FlightCard Component
**File**: `src/components/Travel/FlightCard.jsx`

Displays individual flight information.

**Props**:
```javascript
{
  flight: {
    id: string,
    airline: string,
    flightNumber: string,
    departure: { city: string, time: string },
    arrival: { city: string, time: string },
    price: number,
    duration: string,
    stops: number
  },
  onSelect: Function,        // Selection handler
  isSelected?: boolean,      // Current selection state
  currency?: string         // Currency for price display
}
```

**Usage**:
```jsx
import { FlightCard } from '@/components/Travel/FlightCard';

{flights.map(flight => (
  <FlightCard
    key={flight.id}
    flight={flight}
    onSelect={handleSelectFlight}
    isSelected={selectedFlight?.id === flight.id}
    currency="USD"
  />
))}
```

---

### HotelSearch Component
**File**: `src/components/Travel/HotelSearch.jsx`

Form for searching hotels.

**Props**:
```javascript
{
  onSearch: Function,        // Search handler
  loading?: boolean,        // Loading state
  prefilledData?: {
    destination: string,
    arrivalDate: string,
    stayDuration: number,
    passengers: number
  }
}
```

**Form Fields**:
- Destination (required)
- Check-in Date (required)
- Check-out Date (required)
- Number of Rooms (required)
- Number of Guests (required)

**Usage**:
```jsx
import { HotelSearch } from '@/components/Travel/HotelSearch';

<HotelSearch
  onSearch={handleSearch}
  loading={isLoading}
  prefilledData={{
    destination: 'Paris',
    arrivalDate: '2024-01-15',
    stayDuration: 3,
    passengers: 2
  }}
/>
```

---

### HotelCard Component
**File**: `src/components/Travel/HotelCard.jsx`

Displays individual hotel information.

**Props**:
```javascript
{
  hotel: {
    id: string,
    name: string,
    address: string,
    rating: number,
    pricePerNight: number,
    amenities: string[]
  },
  onSelect: Function,        // Selection handler
  isSelected?: boolean,      // Current selection state
  currency?: string,        // Currency for price display
  checkInDate: string,      // Check-in date (YYYY-MM-DD)
  checkOutDate: string      // Check-out date (YYYY-MM-DD)
}
```

**Usage**:
```jsx
import { HotelCard } from '@/components/Travel/HotelCard';

{hotels.map(hotel => (
  <HotelCard
    key={hotel.id}
    hotel={hotel}
    onSelect={handleSelectHotel}
    isSelected={selectedHotel?.id === hotel.id}
    currency="USD"
    checkInDate="2024-01-15"
    checkOutDate="2024-01-18"
  />
))}
```

---

## Page Components

### Home Page
**File**: `src/pages/Home.jsx`

Landing page with hero section and feature showcase.

**Features**:
- Welcome message
- Feature highlights
- Call-to-action buttons

---

### Flights Page
**File**: `src/pages/Flights.jsx`

Main booking flow combining flight and hotel search.

**Features**:
- Step-by-step workflow
- Automatic hotel search trigger
- Flight & hotel selection
- Summary display
- Checkout navigation

**State Management**:
- Uses CartContext for selections
- Manages flight and hotel search states
- Handles step progression

---

### Checkout Page
**File**: `src/pages/Checkout.jsx`

Final booking review and confirmation.

**Features**:
- Flight details review
- Hotel details review
- Pricing breakdown
- Currency selection
- Order summary
- Booking confirmation

---

## Custom Hooks

### useFetch Hook
**File**: `src/hooks/useFetch.js`

Generic hook for data fetching with loading/error states.

**Signature**:
```javascript
const { data, loading, error } = useFetch(
  fetchFunction,
  shouldFetch
);
```

**Returns**:
```javascript
{
  data: any,              // Fetched data
  loading: boolean,       // Loading state
  error: string | null    // Error message
}
```

**Usage**:
```jsx
import { useFetch } from '@/hooks/useFetch';

const { data, loading, error } = useFetch(
  () => fetchFlights(searchData),
  true
);
```

---

### useCurrency Hook
**File**: `src/hooks/useCurrency.js`

Handles currency conversion with exchange rates.

**Signature**:
```javascript
const { exchangeRate, loading, error } = useCurrency(
  baseCurrency,
  targetCurrency
);
```

**Returns**:
```javascript
{
  exchangeRate: number,   // Conversion rate
  loading: boolean,       // Loading state
  error: string | null    // Error message
}
```

**Usage**:
```jsx
import { useCurrency } from '@/hooks/useCurrency';

const { exchangeRate } = useCurrency('USD', 'EUR');
const convertedPrice = price * exchangeRate;
```

---

## Context API

### CartContext
**File**: `src/contexts/CartContext.jsx`

Global state management for cart/booking.

**Provider**: `CartProvider` component

**Hook Usage**:
```jsx
import { useContext } from 'react';
import { CartContext } from '@/contexts/CartContext';

const {
  selectedFlight,
  selectedHotel,
  selectedCurrency,
  updateSelectedFlight,
  updateSelectedHotel,
  updateSelectedCurrency,
  clearCart
} = useContext(CartContext);
```

**Context Value**:
```javascript
{
  selectedFlight: Object | null,      // Selected flight
  selectedHotel: Object | null,       // Selected hotel
  selectedCurrency: string,           // Current currency
  updateSelectedFlight: Function,     // Update flight
  updateSelectedHotel: Function,      // Update hotel
  updateSelectedCurrency: Function,   // Update currency
  clearCart: Function                 // Clear selections
}
```

---

## Utility Functions

### Formatters
**File**: `src/utils/formatters.js`

- `formatPrice(price, currency)` - Format price with currency symbol
- `convertPrice(price, exchangeRate)` - Convert price using rate
- `formatDate(date, locale)` - Format date to readable string
- `formatDateTime(date, locale)` - Format date and time
- `calculateDaysDifference(start, end)` - Calculate days between dates
- `addDays(date, days)` - Add days to date
- `formatDateForApi(date)` - Format date for API (YYYY-MM-DD)

---

## Component Tree

```
App (with BrowserRouter & CartProvider)
├── Header
├── Main Routes
│   ├── Home
│   ├── Flights
│   │   ├── FlightSearch
│   │   ├── FlightCard (multiple)
│   │   ├── HotelSearch
│   │   ├── HotelCard (multiple)
│   │   └── Selection Summary
│   └── Checkout
│       ├── Flight Details
│       ├── Hotel Details
│       ├── Traveler Info
│       └── Order Summary
└── Footer
```

---

## Best Practices

1. **Props Validation**: Pass all required props
2. **Error Handling**: Handle errors gracefully with UI feedback
3. **Loading States**: Show loading indicators during async operations
4. **Accessibility**: Use semantic HTML and ARIA labels
5. **Responsive Design**: Test on mobile, tablet, and desktop
6. **Performance**: Use React.memo for heavy components
7. **State Management**: Use CartContext for shared state
8. **API Integration**: Keep API calls in travelApi.js only
