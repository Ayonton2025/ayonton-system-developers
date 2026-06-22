/**
 * Payment System Test Script
 * Tests the payment system without making actual payments
 */

import axios from 'axios';

const API_URL = process.env.API_URL || 'http://localhost:5000/api/v1';
const TEST_TOKEN = process.env.TEST_TOKEN || 'your_test_jwt_token';

interface TestResult {
  name: string;
  status: 'pass' | 'fail';
  message?: string;
  data?: any;
}

const results: TestResult[] = [];

// Helper function to make API calls
async function apiCall(
  method: 'GET' | 'POST',
  endpoint: string,
  data?: any,
  auth: boolean = true
) {
  try {
    const config: any = {
      method,
      url: `${API_URL}${endpoint}`,
      headers: auth ? { Authorization: `Bearer ${TEST_TOKEN}` } : {},
    };

    if (data) {
      config.data = data;
    }

    const response = await axios(config);
    return response.data;
  } catch (error) {
    if (axios.isAxiosError(error)) {
      throw new Error(`${error.response?.status}: ${error.response?.data?.message || error.message}`);
    }
    throw error;
  }
}

// Test functions
async function testGetPackages() {
  try {
    const response = await apiCall('GET', '/payments/packages', undefined, false);
    if (response.data.packages && response.data.packages.length > 0) {
      results.push({
        name: 'Get Service Packages',
        status: 'pass',
        message: `Retrieved ${response.data.packages.length} packages`,
        data: response.data.packages[0],
      });
    } else {
      results.push({
        name: 'Get Service Packages',
        status: 'fail',
        message: 'No packages returned',
      });
    }
  } catch (error) {
    results.push({
      name: 'Get Service Packages',
      status: 'fail',
      message: error instanceof Error ? error.message : 'Unknown error',
    });
  }
}

async function testGetAddons() {
  try {
    const response = await apiCall('GET', '/payments/addons', undefined, false);
    if (response.data.addons && response.data.addons.length > 0) {
      results.push({
        name: 'Get Add-on Services',
        status: 'pass',
        message: `Retrieved ${response.data.addons.length} add-ons`,
        data: response.data.addons[0],
      });
    } else {
      results.push({
        name: 'Get Add-on Services',
        status: 'fail',
        message: 'No add-ons returned',
      });
    }
  } catch (error) {
    results.push({
      name: 'Get Add-on Services',
      status: 'fail',
      message: error instanceof Error ? error.message : 'Unknown error',
    });
  }
}

async function testCalculateBreakdown() {
  try {
    const response = await apiCall('POST', '/payments/calculate-breakdown', {
      packageId: 'business-site',
      addonIds: ['ssl-certificate'],
    });

    if (response.data.breakdown) {
      results.push({
        name: 'Calculate Payment Breakdown',
        status: 'pass',
        message: `Calculated breakdown for business-site package`,
        data: response.data.breakdown,
      });
    } else {
      results.push({
        name: 'Calculate Payment Breakdown',
        status: 'fail',
        message: 'No breakdown returned',
      });
    }
  } catch (error) {
    results.push({
      name: 'Calculate Payment Breakdown',
      status: 'fail',
      message: error instanceof Error ? error.message : 'Unknown error',
    });
  }
}

async function testCurrencyConversion() {
  try {
    // Get packages in different currencies
    const kesResponse = await apiCall('GET', '/payments/packages?currency=KES', undefined, false);
    const usdResponse = await apiCall('GET', '/payments/packages?currency=USD', undefined, false);

    if (kesResponse.data.packages && usdResponse.data.packages) {
      const kesPrice = kesResponse.data.packages[0]?.price;
      const usdPrice = usdResponse.data.packages[0]?.price;

      if (kesPrice && usdPrice) {
        results.push({
          name: 'Currency Conversion',
          status: 'pass',
          message: `KES ${kesPrice} ≈ USD ${usdPrice}`,
          data: { kesPrice, usdPrice },
        });
      } else {
        results.push({
          name: 'Currency Conversion',
          status: 'fail',
          message: 'Could not get prices',
        });
      }
    } else {
      results.push({
        name: 'Currency Conversion',
        status: 'fail',
        message: 'No packages returned',
      });
    }
  } catch (error) {
    results.push({
      name: 'Currency Conversion',
      status: 'fail',
      message: error instanceof Error ? error.message : 'Unknown error',
    });
  }
}

async function testPaymentHistory() {
  try {
    const response = await apiCall('GET', '/payments/history?page=1&limit=5');

    if (response.data.payments !== undefined) {
      results.push({
        name: 'Get Payment History',
        status: 'pass',
        message: `Retrieved ${response.data.payments.length} payments`,
        data: { total: response.data.pagination?.total || 0 },
      });
    } else {
      results.push({
        name: 'Get Payment History',
        status: 'fail',
        message: 'Invalid response',
      });
    }
  } catch (error) {
    results.push({
      name: 'Get Payment History',
      status: 'fail',
      message: error instanceof Error ? error.message : 'Unknown error',
    });
  }
}

// Run all tests
async function runTests() {
  console.log('🧪 Payment System Tests');
  console.log('======================\n');

  console.log('Testing endpoints...\n');

  // Run tests in sequence
  await testGetPackages();
  await testGetAddons();
  await testCalculateBreakdown();
  await testCurrencyConversion();
  await testPaymentHistory();

  // Print results
  console.log('\n📊 Test Results');
  console.log('===============\n');

  let passed = 0;
  let failed = 0;

  results.forEach((result) => {
    const icon = result.status === 'pass' ? '✅' : '❌';
    console.log(`${icon} ${result.name}`);

    if (result.message) {
      console.log(`   └─ ${result.message}`);
    }

    if (result.data) {
      console.log(`   └─ Data: ${JSON.stringify(result.data, null, 2).split('\n').join('\n      ')}`);
    }

    console.log();

    if (result.status === 'pass') {
      passed++;
    } else {
      failed++;
    }
  });

  // Summary
  console.log('📈 Summary');
  console.log('==========');
  console.log(`Passed: ${passed}/${results.length}`);
  console.log(`Failed: ${failed}/${results.length}`);

  if (failed === 0) {
    console.log('\n✨ All tests passed!');
    process.exit(0);
  } else {
    console.log(`\n⚠️  ${failed} test(s) failed`);
    process.exit(1);
  }
}

// Run tests
runTests().catch((error) => {
  console.error('Test execution error:', error);
  process.exit(1);
});
