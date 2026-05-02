import axios from 'axios';
import dotenv from 'dotenv';

dotenv.config();

async function diagnose() {
  console.log('🔍 WebEngage Connection Diagnostics\n');

  const licenseCode = process.env.WEBENGAGE_LICENSE_CODE;
  const apiKey = process.env.WEBENGAGE_API_KEY;
  const host = process.env.WEBENGAGE_API_HOST;

  console.log('Configuration Check:');
  console.log(`  License Code: ${licenseCode ? '✅ Set' : '❌ Missing'}`);
  console.log(`  API Key: ${apiKey ? '✅ Set' : '❌ Missing'}`);
  console.log(`  Host: ${host || '❌ Missing'}`);

  if (!licenseCode || !apiKey || !host) {
    console.log('\n❌ Missing credentials. Check .env file.\n');
    return;
  }

  console.log(`\n📡 Testing connections to: ${host}\n`);

  // Test different endpoints
  const endpoints = [
    `/v1/accounts/${licenseCode}/users`,
  ];

  for (const endpoint of endpoints) {
    try {
      console.log(`Testing: ${host}${endpoint}`);
      const response = await axios.get(`${host}${endpoint}`, {
        headers: {
          'Authorization': `Bearer ${apiKey}`,
          'Content-Type': 'application/json',
        },
        validateStatus: () => true, // Don't throw on any status
      });

      console.log(`  Status: ${response.status}`);

      if (response.status === 200) {
        console.log(`  ✅ Success\n`);
      } else if (response.status === 401) {
        console.log(
          `  ❌ Unauthorized (401) - Check API key or admin permissions`
        );
        console.log(`     Response: ${JSON.stringify(response.data)}\n`);
      } else if (response.status === 403) {
        console.log(
          `  ❌ Forbidden (403) - Account admin may lack "Update Data" permission`
        );
        console.log(
          `     Or: Wrong License Code for this data center\n`
        );
      } else if (response.status === 404) {
        console.log(
          `  ❌ Not Found (404) - Wrong license code or endpoint`
        );
        console.log(`     Response: ${JSON.stringify(response.data)}\n`);
      } else {
        console.log(`  ⚠️  Status ${response.status}`);
        console.log(
          `     Response: ${JSON.stringify(response.data)}\n`
        );
      }
    } catch (error) {
      console.log(`  ❌ Network error: ${error.message}\n`);
    }
  }

  console.log('💡 Troubleshooting Tips:');
  console.log('1. Verify License Code from: Data Platform > Integrations > REST API');
  console.log('2. Verify API Key is for an Account Admin with "Update Data" permission');
  console.log('3. Confirm data center (Saudi: api.ksa.webengage.com)');
  console.log('4. Contact WebEngage support if credentials are correct but still failing\n');
}

diagnose();
