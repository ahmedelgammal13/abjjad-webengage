#!/bin/bash

# ABJJAD WebEngage Integration - Quick Reference

cat << 'EOF'

╔════════════════════════════════════════════════════════════════════╗
║         ABJJAD WebEngage Integration - Quick Start Guide           ║
╚════════════════════════════════════════════════════════════════════╝

📂 Project Location:
   /home/claude/abjjad-webengage/

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

🚀 QUICK START (Choose One)

Option 1: Try Demo Mode NOW (No API needed)
  $ cd /home/claude/abjjad-webengage
  $ node demo.js

Option 2: Check API Connection Status
  $ node diagnose.js

Option 3: Run Full CLI (once API is fixed)
  $ npm start

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

📋 AVAILABLE SCRIPTS

npm install          Install dependencies (already done)
npm start            Run interactive CLI (when API works)
node demo.js         Try demo mode (works immediately)
node diagnose.js     Test API connection
node index.js        Same as npm start

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

📚 KEY FILES

README.md            Full documentation
SETUP.md             Setup & next steps
diagnose.js          Connection troubleshooting
demo.js              Demo mode (CLI without API)
index.js             Main CLI (requires working API)
webengage-client.js  API wrapper
journey-manager.js   Journey templates
analytics-manager.js ROI & performance metrics
mixpanel-integration.js Cohort syncing

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

🔧 IF API IS NOT WORKING

1. Check permissions:
   → WebEngage Dashboard > Profile > Account Admins
   → Find Ahmed and enable "Account Management" + "Update Data"
   → Save

2. Verify credentials:
   $ cat .env
   (Check WEBENGAGE_LICENSE_CODE and WEBENGAGE_API_KEY)

3. Test again:
   $ node diagnose.js
   (Should show ✅ Success)

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

✨ FEATURES

✓ Create journeys (reengagement, onboarding, upgrade)
✓ Track users and events in WebEngage
✓ Calculate ROI based on real ABJJAD CLV data
✓ Estimate churn reduction by market
✓ Compare journey performance across markets
✓ Sync Mixpanel cohorts to WebEngage (mock for now)
✓ Get smart recommendations based on Q1 2026 churn analysis

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

📊 DATA INCLUDED

ABJJAD CLV (2024-2025):
  • Monthly: $9.17 lifetime, 29% renewal, 1.41 months
  • Semi-Annual: $55.02 lifetime, 29% renewal, 8.45 months
  • Annual: $120.12 lifetime, 35% renewal, 18.46 months

Churn Baselines (Q1 2026):
  • KSA: 42%  |  Egypt: 38%  |  UAE: 35%
  • USA: 45%  |  Germany: 40%

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

🎯 NEXT STEPS

Immediate:
  1. Try demo: node demo.js
  2. Fix API permissions (see "IF API IS NOT WORKING")
  3. Test connection: node diagnose.js
  4. Run full CLI: npm start

This Week:
  1. Create first journey (Reengagement-KSA)
  2. Test user creation with real ABJJAD user
  3. Configure Mixpanel credentials (optional)

Next 2-4 Weeks:
  1. Set up WebEngage webhooks
  2. Build React dashboard
  3. Schedule automated journey creation

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

❓ NEED HELP?

Check documentation in this order:
  1. SETUP.md         - Get started & troubleshoot
  2. README.md        - Full feature documentation
  3. diagnose.js      - Connection issues
  4. Code files       - Implementation details

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Built with ❤️ for ABJJAD Product Growth

EOF
