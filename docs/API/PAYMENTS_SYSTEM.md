# Payment System Documentation

## Overview

The Ayonton Systems payment system has been redesigned to support:

- **Multi-currency support** with real-time conversion rates
- **Comprehensive service packages** with clear pricing in KES (Kenyan Shillings)
- **Multiple payment providers** (Paystack for NGN, Flutterwave for multi-currency)
- **User-specific currency preferences**
- **Detailed payment breakdowns** with pricing transparency

## Currency & Pricing

### Base Currency
All prices are stored in **KES (Kenyan Shillings)** in the database. Prices are automatically converted to the user's preferred currency.

### Supported Currencies
- **KES** - Kenyan Shilling (default)
- **USD** - US Dollar
- **EUR** - Euro
- **GBP** - British Pound
- **ZAR** - South African Rand
- **NGN** - Nigerian Naira
- **TZS** - Tanzanian Shilling
- **UGX** - Ugandan Shilling

### Exchange Rate Updates
- Rates are cached for **24 hours**
- Uses [ExchangeRate-API](https://www.exchangerate-api.com/)
- Fallback rates provided if API unavailable
- Set `EXCHANGE_RATE_API_KEY` in `.env` for real rates

## Service Packages

### Website Development
1. **Starter Website** - KES 30,000
   - 3-7 pages, responsive design, contact form
   - 14-day delivery

2. **Business Website** - KES 85,000
   - 8-15 pages, SEO optimization
   - 21-day delivery

### E-Commerce
1. **E-Commerce Starter** - KES 185,000
   - Product catalog (up to 30), payment integration
   - 35-day delivery

2. **Advanced E-Commerce** - KES 375,000
   - Unlimited products, inventory management
   - 45-day delivery

### Custom Web Applications
- **Custom Web App** - KES 750,000
  - Booking systems, dashboards, portals
  - 60-day delivery

### Hourly Services
- **Junior Developer** - KES 5,000/hour
- **Intermediate Developer** - KES 8,000/hour
- **Senior Developer** - KES 12,000/hour

### Add-on Services
- Domain Registration - KES 2,000/year
- Web Hosting - KES 28,000/year
- SSL Certificate - KES 6,000/year
- Advanced SEO - KES 50,000
- Content Writing - KES 1,000/page
- Booking System - KES 120,000
- Custom Logo - KES 10,000
- And many more...

### Maintenance Plans (Monthly)
- **Basic Care** - KES 6,000/month
- **Business Care** - KES 11,500/month
- **Premium Care** - KES 22,500/month

## Payment Flow

### 1. Initialize Payment
**Endpoint:** `POST /api/v1/payments/initialize`

**Request:**
```json
{
  "packageId": "ecommerce-starter",
  "addonIds": ["ssl-certificate", "business-email"],
  "paymentMethod": "flutterwave",
  "email": "customer@example.com"
}
```

**Response:**
```json
{
  "status": "success",
  "data": {
    "payment": {
      "id": "payment_id_123",
      "amount": 194000,
      "currency": "KES",
      "status": "pending"
    },
    "breakdown": {
      "packageName": "E-Commerce Starter",
      "packagePrice": 185000,
      "addons": [
        { "name": "SSL Certificate", "price": 6000 },
        { "name": "Business Email Setup", "price": 3000 }
      ],
      "subtotal": 194000,
      "total": 194000,
      "currency": "KES",
      "originalCurrency": "KES",
      "exchangeRate": 1.0
    },
    "paymentUrl": "https://checkout.flutterwave.com/...",
    "reference": "AYONTON-1234567890-xyz"
  }
}
```

### 2. Process Payment

User is redirected to payment provider (Paystack/Flutterwave) to complete payment.

### 3. Payment Verification

**Endpoint:** `POST /api/v1/payments/verify`

```json
{
  "paymentId": "payment_id_123",
  "reference": "AYONTON-1234567890-xyz",
  "provider": "flutterwave"
}
```

### 4. Webhook Confirmation

Payment providers send webhook notifications:
- Paystack → `/api/v1/webhooks/paystack`
- Flutterwave → `/api/v1/webhooks/flutterwave`

## API Endpoints

### Public Endpoints (No Auth Required)

#### Get Service Packages
```
GET /api/v1/payments/packages?category=Website%20Development&tier=starter
```

Returns packages with user's preferred currency conversion.

#### Get Add-on Services
```
GET /api/v1/payments/addons?category=Domain%20&%20Hosting
```

### Authenticated Endpoints

#### Calculate Payment Breakdown
```
POST /api/v1/payments/calculate-breakdown
Body: {
  "packageId": "ecommerce-starter",
  "addonIds": ["ssl-certificate"]
}
```

#### Initialize Payment
```
POST /api/v1/payments/initialize
Body: {
  "packageId": "ecommerce-starter",
  "addonIds": [],
  "paymentMethod": "flutterwave",
  "email": "user@example.com"
}
```

#### Verify Payment
```
POST /api/v1/payments/verify
Body: {
  "paymentId": "payment_id_123"
}
```

#### Get Payment History
```
GET /api/v1/payments/history?page=1&limit=10&status=completed
```

#### Get Payment Details
```
GET /api/v1/payments/:paymentId
```

## User Currency Preferences

Users can set their preferred currency in their profile:

```typescript
// User preferences
preferences: {
  currency: 'USD' // Default: 'KES'
}
```

All prices are automatically converted based on user's preference when:
- Fetching service packages
- Calculating payment breakdown
- Initializing payment

## Database Schema

### Payment Document
```typescript
{
  user: ObjectId,
  amount: number, // in user's currency
  currency: string, // user's currency
  paymentMethod: string, // 'paystack' or 'flutterwave'
  status: string, // 'pending', 'completed', 'failed', 'refunded'
  provider: string,
  providerReference: string,
  providerResponse: object,
  invoice: ObjectId,
  metadata: {
    packageId: string,
    addonIds: string[],
    breakdown: {
      packageName: string,
      packagePrice: number,
      addons: Array,
      subtotal: number,
      total: number,
      currency: string,
      exchangeRate: number
    }
  },
  completedAt: Date,
  createdAt: Date,
  updatedAt: Date
}
```

## Environment Variables

```env
# Currency Conversion
EXCHANGE_RATE_API_KEY=your_api_key_here

# Payment Providers
PAYSTACK_SECRET_KEY=your_paystack_key
FLUTTERWAVE_SECRET_KEY=your_flutterwave_secret
FLUTTERWAVE_PUBLIC_KEY=your_flutterwave_public

# URLs
BACKEND_URL=http://localhost:5000
CLIENT_URL=http://localhost:3000
```

## Payment Provider Setup

### Paystack (for NGN payments)
1. Sign up at [Paystack.com](https://paystack.com)
2. Get your secret key from dashboard
3. Set webhook URL to: `{BACKEND_URL}/api/v1/webhooks/paystack`

### Flutterwave (for KES, USD, etc.)
1. Sign up at [Flutterwave.co](https://flutterwave.co)
2. Get your public and secret keys
3. Set webhook URL to: `{BACKEND_URL}/api/v1/webhooks/flutterwave`

## Currency Conversion Service

Located in: `backend/utils/currencyService.ts`

### Key Functions

```typescript
// Convert between currencies
convertCurrency(amount, 'USD', 'KES')

// Convert from KES to user currency
convertFromKES(25000, 'USD')

// Format currency for display
formatCurrencyAmount(25000, 'KES') // → "KES 25,000.00"

// Get supported currencies
getSupportedCurrencies()
```

## Payment Calculation Service

Located in: `backend/utils/paymentCalculationService.ts`

### Key Functions

```typescript
// Calculate full payment with conversions
calculatePayment(packageId, addonIds, userCurrency)

// Validate payment amount matches calculation
validatePaymentAmount(packageId, addonIds, amount, currency)

// Get payment breakdown
getPaymentBreakdown(packageId, addonIds, userCurrency)

// Get service recommendations by budget
getServiceRecommendations(budgetKES)
```

## Pricing Service

Located in: `backend/utils/pricingService.ts`

### Data Structure

All pricing data is centralized and easy to update:

```typescript
// Service packages
SERVICE_PACKAGES: ServicePackage[]

// Add-on services
ADDON_SERVICES: AddonService[]

// Maintenance plans
MAINTENANCE_PLANS: MaintenancePlan[]
```

## Testing

### Test Payment Flow
1. Use Paystack/Flutterwave test accounts
2. Use test card: 4111 1111 1111 1111
3. Monitor webhook logs for confirmations

### Check Currency Conversion
```bash
curl http://localhost:5000/api/v1/payments/packages?currency=USD
```

## Troubleshooting

### Exchange Rate API Issues
- Check `EXCHANGE_RATE_API_KEY` is set
- Fallback rates used if API unavailable
- Cache clears every 24 hours

### Payment Not Confirming
- Check webhook URL is correct in payment provider settings
- Verify webhook signatures in logs
- Check payment status in database

### Currency Conversion Wrong
- Verify user's `preferences.currency` is set
- Check exchange rates are cached correctly
- Use `clearRatesCache()` to force refresh

## Future Enhancements

- [ ] Subscription/recurring payments
- [ ] Payment plan financing
- [ ] Multi-installment payments
- [ ] Coupon/discount codes
- [ ] Invoice PDF generation
- [ ] Payment analytics dashboard
- [ ] Refund management system
- [ ] Payment notifications via SMS

## Support

For issues or questions:
1. Check logs in `backend/logs/`
2. Review payment provider webhooks
3. Test with provider's test mode
4. Contact development team

