# ✈️ Touriv - Travel Booking Application

A modern, full-featured travel booking platform built with React, offering seamless flight and hotel booking experiences with real-time currency conversion.

![React](https://img.shields.io/badge/React-19.2.0-61DAFB?style=flat&logo=react&logoColor=white)
![Vite](https://img.shields.io/badge/Vite-7.2.2-646CFF?style=flat&logo=vite&logoColor=white)
![TailwindCSS](https://img.shields.io/badge/TailwindCSS-4.1.17-38B2AC?style=flat&logo=tailwind-css&logoColor=white)
![License](https://img.shields.io/badge/License-MIT-green.svg)

## 🌟 Features

### ✨ Core Functionality
- **Sequential Booking Flow**: Intuitive step-by-step process from flight search to checkout
- **Multi-Currency Support**: Real-time exchange rates for USD, EUR, GBP, CAD, JPY, and CHF
- **Smart Search**: Automatic hotel search pre-filled with flight destination
- **Responsive Design**: Mobile-first approach that works seamlessly on all devices

### 🎯 Key Highlights
- ⚡ Lightning-fast performance with Vite
- 🔄 Global state management with React Context
- 📱 Fully responsive UI with Tailwind CSS
- 🎨 Modern, clean interface with smooth animations
- ✅ Comprehensive form validation
- 🛡️ Robust error handling and loading states
- 🔌 Modular API integration ready for production

## 🚀 Quick Start

### Prerequisites
- Node.js (v16 or higher)
- npm or yarn

### Installation

```bash
# Clone the repository
git clone https://github.com/yourusername/touriv.git

# Navigate to project directory
cd touriv

# Install dependencies
npm install

# Start development server
npm run dev
```

Visit `http://localhost:5174` to see the application in action!

## 📦 Tech Stack

| Technology | Purpose |
|-----------|---------|
| **React 19.2.0** | UI Framework with React Compiler |
| **React Router 7.x** | Client-side routing |
| **Vite 7.2.2** | Build tool and dev server |
| **Tailwind CSS 4.x** | Utility-first CSS framework |
| **PostCSS** | CSS processing |

## 🏗️ Project Structure

```
touriv/
├── src/
│   ├── api/              # API integration layer
│   ├── components/       # Reusable components
│   │   ├── UI/          # Generic UI components
│   │   ├── Layout/      # Layout components
│   │   └── Travel/      # Travel-specific components
│   ├── contexts/        # React Context providers
│   ├── hooks/           # Custom React hooks
│   ├── pages/           # Page components
│   └── utils/           # Utility functions
├── public/              # Static assets
└── docs/                # Documentation files
```

## 🎨 Component Library

### UI Components
- **Button**: Multiple variants (primary, secondary, danger)
- **Input**: Form inputs with validation
- **Modal**: Dismissible dialog modals
- **LoadingSpinner**: Animated loading indicators
- **ErrorAlert**: User-friendly error messages

### Travel Components
- **FlightSearch**: Flight search form with validation
- **FlightCard**: Flight information display
- **HotelSearch**: Hotel search with auto-filled destination
- **HotelCard**: Hotel details and amenities

## 🔧 Available Scripts

```bash
# Development
npm run dev          # Start dev server

# Production
npm run build        # Build for production
npm run preview      # Preview production build

# Code Quality
npm run lint         # Run ESLint
```

## 🌐 API Integration

The application uses a centralized API module (`src/api/travelApi.js`) with the following methods:

- `searchFlights()` - Search available flights
- `searchHotels()` - Search hotels by destination
- `fetchExchangeRate()` - Get real-time exchange rates
- `getFlightDetails()` - Retrieve flight information
- `getHotelDetails()` - Retrieve hotel information
- `processBooking()` - Complete booking transaction

> **Note**: Currently uses mock data. See [API_INTEGRATION.md](./API_INTEGRATION.md) for production API integration guide.

## 💱 Currency Support

Real-time currency conversion powered by exchange rate API:
- 🇺🇸 USD (US Dollar)
- 🇪🇺 EUR (Euro)
- 🇬🇧 GBP (British Pound)
- 🇨🇦 CAD (Canadian Dollar)
- 🇯🇵 JPY (Japanese Yen)
- 🇨🇭 CHF (Swiss Franc)

## 📱 User Flow

1. **Home Page**: Browse featured destinations and start your journey
2. **Flight Search**: Enter travel details and search available flights
3. **Flight Selection**: Choose your preferred flight
4. **Hotel Search**: Automatically triggered with destination pre-filled
5. **Hotel Selection**: Pick your accommodation
6. **Checkout**: Review booking details and complete purchase

## 📚 Documentation

- [IMPLEMENTATION.md](./IMPLEMENTATION.md) - Detailed implementation guide
- [API_INTEGRATION.md](./API_INTEGRATION.md) - API integration instructions
- [COMPONENTS.md](./COMPONENTS.md) - Component documentation
- [PROJECT_SUMMARY.md](./PROJECT_SUMMARY.md) - Complete project overview

## 🚀 Deployment

The application is ready for deployment on:
- **Vercel** (Recommended for Vite projects)
- **Netlify**
- **AWS Amplify**
- **GitHub Pages**

```bash
# Build for production
npm run build

# The dist/ folder contains the production-ready files
```

## 🔐 Environment Variables

Create a `.env` file in the root directory:

```env
VITE_API_BASE_URL=your_api_url
VITE_EXCHANGE_RATE_API_KEY=your_api_key
```

See `.env.example` for all available variables.

## 🛠️ Development

### Code Style
- ESLint configured with React best practices
- React Compiler enabled for optimized performance
- Tailwind CSS for consistent styling

### State Management
- **CartContext**: Global state for flight/hotel selections and currency
- **Custom Hooks**: `useFetch` for API calls, `useCurrency` for conversions

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

1. Fork the project
2. Create your feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## 📝 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🙏 Acknowledgments

- React team for the amazing framework
- Vite for blazing-fast build tooling
- Tailwind CSS for the utility-first approach
- Open-source community for inspiration

## 📞 Support

For questions or issues, please open an issue on GitHub or contact the maintainers.

---

**Built with ❤️ using React and Vite**

⭐ Star this repo if you find it helpful!
