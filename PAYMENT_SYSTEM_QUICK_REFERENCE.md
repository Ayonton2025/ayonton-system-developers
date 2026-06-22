# Payment System Quick Reference

## 🚀 Quick Start

### 1. Environment Setup
```bash
# Add to .env
EXCHANGE_RATE_API_KEY=free  # Or get from https://www.exchangerate-api.com
PAYSTACK_SECRET_KEY=sk_test_xxxxx
FLUTTERWAVE_SECRET_KEY=FLWSECK_TEST-xxxxx
FLUTTERWAVE_PUBLIC_KEY=FLWPUBK_TEST-xxxxx
```

### 2. Install & Run
```bash
cd backend
npm install axios
npm run dev
```

### 3. Test API
```bash
# Get pricing in KES
curl http://localhost:5000/api/v1/payments/packages

# Get pricing in USD
curl "http://localhost:5000/api/v1/payments/packages?category=Website%20Development"
```

---

## 💰 Service Pricing Reference

| Service | Price (KES) | Days |
|---------|------------|------|
| Starter Website | 30,000 | 14 |
| Business Website | 85,000 | 21 |
| E-Commerce Starter | 185,000 | 35 |
| E-Commerce Advanced | 375,000 | 45 |
| Custom Web App | 750,000 | 60 |
| Junior Dev (hr) | 5,000 | - |
| Intermediate Dev (hr) | 8,000 | - |
| Senior Dev (hr) | 12,000 | - |

**Add-ons:** Domain (2K), Hosting (28K), SSL (6K), Logo (10K), SEO (50K), etc.

---

## 🔌 API Endpoints

### Get Packages (Public)
```
GET /payments/packages
GET /payments/packages?category=E-Commerce
GET /payments/packages?tier=starter
```

Response:
```json
{
  "packages": [
    {
      "id": "business-site",
      "name": "Business Website",
      "price": 85000,
      "currency": "KES",
      "features": ["8-15 pages", "SEO", "3 months support"]
    }
  ]
}
```

### Get Add-ons (Public)
```
GET /payments/addons
GET /payments/addons?category=Domain%20&%20Hosting
```

### Calculate Breakdown (Auth Required)
```
POST /payments/calculate-breakdown
Content-Type: application/json
Authorization: Bearer {token}

{
  "packageId": "business-site",
  "addonIds": ["ssl-certificate", "custom-logo"]
}
```

Response:
```json
{
  "breakdown": {
    "packageName": "Business Website",
    "packagePrice": 85000,
    "addons": [
      {"name": "SSL Certificate", "price": 6000},
      {"name": "Custom Logo", "price": 10000}
    ],
    "subtotal": 101000,
    "total": 101000,
    "currency": "KES"
  }
}
```

### Initialize Payment (Auth Required)
```
POST /payments/initialize
Content-Type: application/json
Authorization: Bearer {token}

{
  "packageId": "ecommerce-starter",
  "addonIds": [],
  "paymentMethod": "flutterwave",
  "email": "customer@example.com"
}
```

Response:
```json
{
  "payment": {
    "id": "pay_123",
    "amount": 185000,
    "currency": "KES",
    "status": "pending"
  },
  "paymentUrl": "https://checkout.flutterwave.com/...",
  "reference": "AYONTON-xxxxx"
}
```

### Verify Payment (Auth Required)
```
POST /payments/verify
Content-Type: application/json
Authorization: Bearer {token}

{
  "paymentId": "pay_123"
}
```

### Payment History (Auth Required)
```
GET /payments/history?page=1&limit=10&status=completed
Authorization: Bearer {token}
```

---

## 💵 Currency Support

| Code | Name | Symbol |
|------|------|--------|
| KES | Kenyan Shilling | KES |
| USD | US Dollar | $ |
| EUR | Euro | € |
| GBP | British Pound | £ |
| ZAR | South African Rand | R |
| NGN | Nigerian Naira | ₦ |
| TZS | Tanzanian Shilling | TZS |
| UGX | Ugandan Shilling | UGX |

Conversions are automatic based on user's `preferences.currency`.

---

## 🔄 Payment Flow Example

### User Journey:
1. **Browse:** GET /payments/packages → See all services
2. **Select:** Choose "E-Commerce Starter" + "SSL Certificate"
3. **Calculate:** POST /calculate-breakdown → See exact price
4. **Confirm:** POST /initialize → Get payment link
5. **Pay:** Redirected to Paystack/Flutterwave
6. **Webhook:** Provider confirms payment
7. **Complete:** Invoice generated, emails sent

### Pricing Example:
```
E-Commerce Starter: KES 185,000
SSL Certificate:     KES 6,000
────────────────────────────
Total:              KES 191,000

If user's currency = USD:
(with 1 USD = 130 KES rate)
Total ≈ USD 1,469
```

---

## 🧪 Test Payments

### Paystack Test Card:
```
Card: 4111 1111 1111 1111
Exp: 12/99
CVV: 123
OTP: 123456
```

### Flutterwave Test Card:
```
Card: 5531 8866 5515 2950
Exp: 09/32
CVV: 564
PIN: 1234
OTP: 12345
```

---

## 📊 Supported Payment Methods

| Provider | Currency | Region | Status |
|----------|----------|--------|--------|
| Paystack | NGN | West Africa | ✅ Active |
| Flutterwave | KES, USD, NGN, etc. | Pan-Africa | ✅ Active |

---

## 🛡️ Security Features

✅ Webhook signature verification (Paystack)
✅ Transaction reference verification (Flutterwave)
✅ Payment amount validation
✅ User ownership validation
✅ Automatic duplicate prevention
✅ Comprehensive logging

---

## 📝 Common Requests

### Get All Business Services:
```bash
curl "http://localhost:5000/api/v1/payments/packages?tier=business"
```

### Calculate Price in USD:
```bash
# User sets preference.currency = "USD"
# Then all endpoints return USD prices
```

### List E-Commerce Add-ons:
```bash
curl "http://localhost:5000/api/v1/payments/addons?category=E-Commerce%20Features"
```

### Get Payment Details:
```bash
curl http://localhost:5000/api/v1/payments/{paymentId} \
  -H "Authorization: Bearer {token}"
```

---

## 🔍 Debugging

### Check Exchange Rates:
```bash
# Logs show exchange rate updates
# Check backend/logs/ for currency service logs
```

### Webhook Issues:
```bash
# Verify webhook URLs in provider dashboards
# Check payment status: GET /payments/{paymentId}
# Monitor webhook signatures in logs
```

### Currency Conversion Wrong:
```bash
# Verify user.preferences.currency is set
# Check EXCHANGE_RATE_API_KEY in .env
# Test with known rates
```

---

## 📚 Documentation

- **Full Documentation:** `docs/API/PAYMENTS_SYSTEM.md`
- **Implementation Details:** `PAYMENT_SYSTEM_IMPLEMENTATION.md`
- **Setup Guide:** `setup-payments.sh`
- **Test Script:** `npm run test:payments`

---

## ⚡ Performance Tips

1. **Cache Exchange Rates:** Cached for 24 hours
2. **Batch Operations:** Get multiple packages in one call
3. **Limit Results:** Use pagination for history
4. **Monitor Webhooks:** Async webhook processing

---

## 🎯 Key Files

| File | Purpose |
|------|---------|
| `backend/utils/currencyService.ts` | Currency conversion |
| `backend/utils/pricingService.ts` | Pricing data & logic |
| `backend/utils/paymentCalculationService.ts` | Payment calculations |
| `backend/controllers/paymentController.ts` | Payment endpoints |
| `backend/controllers/webhookController.ts` | Webhook handlers |
| `backend/models/Payment.ts` | Payment database schema |
| `docs/API/PAYMENTS_SYSTEM.md` | Full API documentation |

---

## 🆘 Quick Troubleshooting

| Issue | Solution |
|-------|----------|
| 404 on /payments/packages | Check route is registered in routes/index.ts |
| Empty packages list | Run seed script or create via API |
| Wrong currency | Verify user.preferences.currency is set |
| Webhook not received | Check webhook URL in provider dashboard |
| Signature verification fails | Verify API keys in .env |

---

**Last Updated:** January 23, 2026
**Status:** Ready for Use ✅
