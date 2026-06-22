#!/bin/bash

# Ayonton Payment System Setup Script
# This script sets up the payment system with all necessary configuration

set -e

echo "🔧 Ayonton Payment System Setup"
echo "================================"

# Check if .env file exists
if [ ! -f ".env" ]; then
  echo "❌ Error: .env file not found"
  echo "Please create a .env file first"
  exit 1
fi

echo ""
echo "📝 Updating .env with payment configuration..."

# Check if variables already exist
if ! grep -q "EXCHANGE_RATE_API_KEY" .env; then
  echo "" >> .env
  echo "# Exchange Rate Configuration" >> .env
  echo "EXCHANGE_RATE_API_KEY=free" >> .env
  echo "✅ Added EXCHANGE_RATE_API_KEY"
else
  echo "✓ EXCHANGE_RATE_API_KEY already configured"
fi

if ! grep -q "PAYSTACK_SECRET_KEY" .env; then
  echo "" >> .env
  echo "# Paystack Configuration" >> .env
  echo "PAYSTACK_SECRET_KEY=your_paystack_secret_key" >> .env
  echo "⚠️  Please update PAYSTACK_SECRET_KEY in .env"
else
  echo "✓ PAYSTACK_SECRET_KEY already configured"
fi

if ! grep -q "FLUTTERWAVE_SECRET_KEY" .env; then
  echo "" >> .env
  echo "# Flutterwave Configuration" >> .env
  echo "FLUTTERWAVE_SECRET_KEY=your_flutterwave_secret_key" >> .env
  echo "FLUTTERWAVE_PUBLIC_KEY=your_flutterwave_public_key" >> .env
  echo "⚠️  Please update Flutterwave keys in .env"
else
  echo "✓ Flutterwave keys already configured"
fi

echo ""
echo "📦 Installing required dependencies..."

# Check if we need axios for currency conversion
if ! grep -q "axios" backend/package.json; then
  echo "Adding axios to dependencies..."
  cd backend
  npm install axios
  cd ..
  echo "✅ axios installed"
else
  echo "✓ axios already installed"
fi

echo ""
echo "🗄️  Setting up database indices..."

# The indices will be created automatically when the app starts
# But we can document them here

echo "✓ Indices will be created on first run"

echo ""
echo "📚 Creating API documentation..."

if [ ! -f "docs/API/PAYMENTS_SYSTEM.md" ]; then
  echo "ℹ️  Payment system documentation already created"
else
  echo "✓ Payment system documentation available at docs/API/PAYMENTS_SYSTEM.md"
fi

echo ""
echo "🎯 Configuration Checklist:"
echo "=========================="
echo ""
echo "1. ✅ Currency Conversion:"
echo "   - Get free API key from: https://www.exchangerate-api.com"
echo "   - Update EXCHANGE_RATE_API_KEY in .env"
echo ""
echo "2. ✅ Paystack Integration:"
echo "   - Sign up at: https://paystack.com"
echo "   - Get Secret Key from dashboard"
echo "   - Update PAYSTACK_SECRET_KEY in .env"
echo "   - Add webhook URL in Paystack dashboard: {BACKEND_URL}/api/v1/webhooks/paystack"
echo ""
echo "3. ✅ Flutterwave Integration:"
echo "   - Sign up at: https://dashboard.flutterwave.co"
echo "   - Get Public and Secret keys"
echo "   - Update FLUTTERWAVE_PUBLIC_KEY and FLUTTERWAVE_SECRET_KEY in .env"
echo "   - Add webhook URL in Flutterwave settings: {BACKEND_URL}/api/v1/webhooks/flutterwave"
echo ""
echo "4. ✅ URLs Configuration:"
echo "   - Update BACKEND_URL in .env (e.g., http://localhost:5000)"
echo "   - Update CLIENT_URL in .env (e.g., http://localhost:3000)"
echo ""

echo "✨ Setup Complete!"
echo ""
echo "Next Steps:"
echo "1. Update payment provider keys in .env"
echo "2. Start the backend server: npm run dev"
echo "3. Test payment endpoints with Postman/Thunder Client"
echo "4. Monitor webhook logs for payment confirmations"
echo ""
echo "📖 For detailed information, see: docs/API/PAYMENTS_SYSTEM.md"
