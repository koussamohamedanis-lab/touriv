# Quick Reference Guide

## 🚀 Getting Started

### Install & Run
```bash
cd touriv
npm install
npm run dev
# Open http://localhost:5174
```

---

## 📁 Key Files to Modify

| File | Purpose | When to Modify |
|------|---------|---|
| `src/api/travelApi.js` | API calls | When integrating real APIs |
| `src/contexts/CartContext.jsx` | Global state | Adding more global state |
| `.env.local` | Configuration | Setting API keys/URLs |
| `tailwind.config.js` | Styling | Customizing colors/theme |

---

## 🎯 Common Tasks

### Add a New Page
1. Create file in `src/pages/NewPage.jsx`
2. Add route in `src/App.jsx`:
```jsx
<Route path="/new-page" element={<NewPage />} />
```
3. Add navigation link in `src/components/Layout/Header.jsx`

### Add a New UI Component
1. Create file in `src/components/UI/NewComponent.jsx`
2. Export as named export
3. Import and use in other components

### Connect Real API
1. Edit `src/api/travelApi.js`
2. Replace mock data with fetch calls
3. Update `.env.local` with API endpoint
4. Test in browser DevTools Network tab

### Add Currency Support
1. Edit `src/utils/formatters.js` - add to `currencySymbols`
2. Update `useCurrency.js` if needed
3. Add to currency selector in Checkout page

---

## 🔍 Debugging Tips

### Check Component Props
```javascript
console.log('Component Props:', props);
```

### Debug API Calls
Open Browser DevTools → Network tab → Filter by XHR/Fetch

### Check Global State
```javascript
import { CartContext } from '@/contexts/CartContext';
const cart = useContext(CartContext);
console.log('Cart:', cart);
```

### Verify Tailwind Styles
Inspect element → Check generated classes

---

## 📦 Package Commands

```bash
npm run dev          # Start development server
npm run build        # Build for production
npm run preview      # Preview production build
npm run lint         # Run ESLint
npm install <pkg>   # Install new package
npm uninstall <pkg> # Uninstall package
```

---

## 🎨 Color Reference

### Tailwind Colors Used
- `blue-600` - Primary button
- `blue-50` - Light backgrounds
- `gray-300` - Borders
- `gray-600` - Secondary text
- `gray-800` - Dark backgrounds
- `red-500` - Errors
- `red-700` - Error hover
- `green-600` - Success states
- `yellow-500` - Ratings

### Change Primary Color
Edit `tailwind.config.js` theme.colors or use inline classes:
```jsx
// Change blue-600 to your color throughout components
className="bg-blue-600 hover:bg-blue-700"
```

---

## 📱 Responsive Classes

```css
/* Tailwind Breakpoints */
sm: @media (min-width: 640px)
md: @media (min-width: 768px)
lg: @media (min-width: 1024px)
xl: @media (min-width: 1280px)
```

### Example
```jsx
<div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3">
  {/* 1 col on mobile, 2 on tablet, 3 on desktop */}
</div>
```

---

## 🔐 Environment Variables

### Setup
1. Copy `.env.example` to `.env.local`
2. Fill in your values
3. Restart dev server

### Accessing in Code
```javascript
import.meta.env.VITE_API_BASE_URL
import.meta.env.VITE_API_KEY
```

### Example `.env.local`
```
VITE_API_BASE_URL=https://api.yourdomain.com
VITE_API_KEY=your_api_key_here
VITE_API_SECRET=your_secret_here
```

---

## 🎯 Import Paths

```javascript
// UI Components
import { Button } from '@/components/UI/Button';
import { Input } from '@/components/UI/Input';

// Travel Components
import { FlightSearch } from '@/components/Travel/FlightSearch';
import { FlightCard } from '@/components/Travel/FlightCard';

// Layout
import { Header } from '@/components/Layout/Header';
import { Footer } from '@/components/Layout/Footer';

// Hooks
import { useFetch } from '@/hooks/useFetch';
import { useCurrency } from '@/hooks/useCurrency';

// Context
import { CartContext } from '@/contexts/CartContext';

// API
import { searchFlights } from '@/api/travelApi';

// Utils
import { formatPrice, formatDate } from '@/utils/formatters';
```

---

## 💡 Code Snippets

### Using CartContext
```jsx
import { useContext } from 'react';
import { CartContext } from '@/contexts/CartContext';

function MyComponent() {
  const { selectedFlight, updateSelectedFlight } = useContext(CartContext);

  return (
    <button onClick={() => updateSelectedFlight(flight)}>
      Select Flight
    </button>
  );
}
```

### Using useFetch
```jsx
import { useFetch } from '@/hooks/useFetch';
import { searchFlights } from '@/api/travelApi';

function FlightList() {
  const { data: flights, loading, error } = useFetch(
    () => searchFlights(searchData),
    !!searchData
  );

  if (loading) return <LoadingSpinner />;
  if (error) return <ErrorAlert message={error} />;

  return flights.map(flight => <FlightCard key={flight.id} flight={flight} />);
}
```

### Using useCurrency
```jsx
import { useCurrency } from '@/hooks/useCurrency';
import { formatPrice } from '@/utils/formatters';

function PriceDisplay({ price }) {
  const { exchangeRate } = useCurrency('USD', 'EUR');
  
  return (
    <div>
      {formatPrice(price * exchangeRate, 'EUR')}
    </div>
  );
}
```

### Form Validation
```jsx
const [errors, setErrors] = useState({});

const validateForm = () => {
  const newErrors = {};
  
  if (!formData.email) {
    newErrors.email = 'Email is required';
  }
  
  setErrors(newErrors);
  return Object.keys(newErrors).length === 0;
};

const handleSubmit = (e) => {
  e.preventDefault();
  if (validateForm()) {
    // Submit form
  }
};
```

---

## 🐛 Common Issues & Solutions

### Tailwind Styles Not Applying
- Restart dev server: `npm run dev`
- Check class names are in `tailwind.config.js` content
- Verify file paths: `./src/**/*.{js,jsx}`

### API Calls Failing
- Check API endpoint in `.env.local`
- Verify API key is correct
- Check CORS settings
- Look at Network tab in DevTools

### State Not Updating
- Ensure using CartProvider wrapper
- Use `useContext` hook correctly
- Check state setter functions are called

### Routing Not Working
- Verify routes in App.jsx
- Check component imports
- Ensure BrowserRouter wraps Routes

---

## 📊 Performance Tips

### Reduce Bundle Size
- Use React.lazy() for code splitting
- Remove unused dependencies
- Optimize images

### Improve Loading Performance
- Implement virtual scrolling for large lists
- Use memoization (React.memo)
- Lazy load images

### API Optimization
- Cache API responses
- Implement request debouncing
- Use pagination for large results

---

## 🔒 Security Checklist

- [ ] Never hardcode API keys
- [ ] Use HTTPS for API calls
- [ ] Validate all inputs
- [ ] Sanitize user data
- [ ] Use environment variables for secrets
- [ ] Implement CORS properly
- [ ] Add authentication tokens
- [ ] Implement rate limiting

---

## 📚 File Templates

### New Component Template
```jsx
import { Button } from '@/components/UI/Button';

export const MyComponent = ({ prop1, prop2 }) => {
  return (
    <div>
      {/* Component JSX */}
    </div>
  );
};
```

### New Hook Template
```javascript
import { useState, useEffect } from 'react';

export const useMyHook = (param1) => {
  const [state, setState] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  useEffect(() => {
    // Hook logic
  }, [param1]);

  return { state, loading, error };
};
```

### New API Function Template
```javascript
export const myApiFunction = async (params) => {
  try {
    const response = await fetch(
      `${API_BASE_URL}/endpoint`,
      {
        method: 'GET',
        headers: {
          'Content-Type': 'application/json',
        },
      }
    );

    return await handleApiResponse(response);
  } catch (error) {
    console.error('Error:', error);
    throw error;
  }
};
```

---

## 🎯 Quick Checklist

Before deployment:
- [ ] All mock data replaced with API calls
- [ ] API keys in environment variables
- [ ] Error handling tested
- [ ] Responsive design verified
- [ ] Forms validated
- [ ] Loading states working
- [ ] Navigation complete
- [ ] No console errors
- [ ] Performance optimized
- [ ] Documentation updated

---

## 📞 Need Help?

1. Check `IMPLEMENTATION.md` for setup
2. Check `API_INTEGRATION.md` for API questions
3. Check `COMPONENTS.md` for component usage
4. Review code comments for details
5. Check browser DevTools Console for errors

---

**Last Updated**: November 2025  
**Version**: 1.0.0  
**Status**: Production Ready ✅
