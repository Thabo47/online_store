# Mabenkeleng

Premium grocery delivery app for Lesotho and Southern Africa, built with Expo Router and Firebase Firestore.

## Stack

- Expo SDK 54
- React Native + JavaScript
- Expo Router
- TanStack Query
- Zustand
- NativeWind
- Reanimated + Gesture Handler
- React Native Maps
- Firebase Firestore data layer

## Run the mobile app

```bash
npm install
npm run start
```

## Firebase structure

- `backend/firebase/config.js` initializes Firebase and Firestore.
- `backend/firebase/firestore.js` contains the Firestore API functions for users, stores, products, and orders.
- `backend/auth/authService.js` handles demo and Firebase authentication.
- `backend/products` contains product-specific service calls.

The app falls back to local catalogue data when Firestore collections are empty.

Required Firestore collections:

- `products`: product records used by store pages, cart, and checkout.
- `stores`: store records for shop discovery.
- `orders`: customer orders and driver delivery jobs.
- `payments`: payment session/status records.

Optional payment environment:

- `EXPO_PUBLIC_PAYMENT_API_URL`: POST `/payments/initialize` to create M-Pesa, EcoCash, or card payment sessions.
- `EXPO_PUBLIC_PAYMENT_CHECKOUT_URL`: fallback hosted checkout URL when no payment API endpoint is configured.

## Included flows

- Discovery home screen with Lesotho-themed promotions
- Store browsing and product detail views
- Cart with smart fee calculations
- Checkout with Firestore payment sessions and cash collection tracking
- Live order tracking map
- Customer and driver mode switching
- Sesotho / English toggle, low-data mode, and winter mode
