# 🧪 Complete Testing Guide - ABJJAD WebEngage Integration

## Overview

This guide walks you through testing the WebEngage integration **step by step**, with exact commands and expected outputs.

---

## ✅ Step 1: Run the Diagnostic

### Command
```bash
cd /home/claude/abjjad-webengage
node diagnose.js
```

### What It Does
Tests whether your WebEngage credentials are configured correctly and checks API connectivity.

### Expected Output (If Not Working - Status 403)

```
🔍 WebEngage Connection Diagnostics

Configuration Check:
  License Code: ✅ Set
  API Key: ✅ Set
  Host: https://api.ksa.webengage.com

📡 Testing connections to: https://api.ksa.webengage.com

Testing: https://api.ksa.webengage.com/v1/accounts/ksa~~716809d4/users
  Status: 403
  ❌ Forbidden (403) - Account admin may lack "Update Data" permission
     Or: Wrong License Code for this data center

💡 Troubleshooting Tips:
1. Verify License Code from: Data Platform > Integrations > REST API
2. Verify API Key is for an Account Admin with "Update Data" permission
3. Confirm data center (Saudi: api.ksa.webengage.com)
4. Contact WebEngage support if credentials are correct but still failing
```

### What This Means

- ✅ **Configuration Check: PASS** — Your credentials are in the `.env` file
- ❌ **API Test: FAIL** — The API rejected your request with a 403 error

**Reason:** Ahmed's account is missing the `"Update Data"` permission required for API access.

---

## 🔧 Step 2: Fix the API Key Permissions

### Action Required (In WebEngage Dashboard)

**Go to:** `https://dashboard.ksa.webengage.com`

1. **Click your name/avatar** (top right)
2. **Select "Profile"** or **"Account Settings"**
3. **Find "Account Admins"** or **"Team Members"**
4. **Locate "Ahmed"** in the list
5. **Click "Edit"** next to Ahmed's name

### Permissions Checklist

You should see a form with checkboxes. Make sure these are **CHECKED**:

- ✅ **Account Management** (required)
- ✅ **Update Data** (required for API)

Other common permissions (can be checked or unchecked based on your needs):
- Role-Based Access Control
- Billing & Subscription
- etc.

### Save Changes

1. Click **"Save"** or **"Update"**
2. Wait for confirmation message
3. **Wait 30 seconds** for changes to propagate

---

## ✅ Step 3: Verify the Fix

### Command
```bash
node diagnose.js
```

### Expected Output (If Fixed - Status 200)

```
🔍 WebEngage Connection Diagnostics

Configuration Check:
  License Code: ✅ Set
  API Key: ✅ Set
  Host: https://api.ksa.webengage.com

📡 Testing connections to: https://api.ksa.webengage.com

Testing: https://api.ksa.webengage.com/v1/accounts/ksa~~716809d4/users
  Status: 200
  ✅ Success

```

### What This Means

✅ **API Connection: SUCCESS** — Your credentials are working and the API is accessible!

### If Still Getting 403

Try these additional steps:

1. **Log out** of WebEngage dashboard
2. **Wait 1-2 minutes**
3. **Log back in**
4. **Run diagnose.js again**

If it still doesn't work:
- Contact WebEngage support
- Verify the License Code and API Key are correct
- Ensure you're using the Saudi data center (`api.ksa.webengage.com`)

---

## 🚀 Step 4: Run the Full Interactive CLI

### Command (Once diagnose.js shows ✅ Success)

```bash
npm start
```

### What Appears

An interactive menu with these options:

```
📋 Main Menu
1. 📝 Create Journey
2. 🔄 Sync Mixpanel Cohorts
3. 👥 List Journey Templates
4. 📊 View Analytics & ROI
5. 🧪 Test WebEngage User
6. 🎯 Recommended Cohorts & Journeys
7. 📈 Cross-Market Analysis
8. ❌ Exit

Select option (1-8): 
```

---

## 🧪 Step 5: Test Each Feature

### Option 1: Create Journey

```
Select option (1-8): 1

📝 Create a Journey

Available templates:
1. reengagement - Win back lapsed users
2. onboarding - Onboard new users
3. upgrade - Convert monthly to annual subscriptions

Select template (1-3): 1

Enter market (KSA, Egypt, UAE, USA, Germany) [default: KSA]: KSA
```

**Expected Output:**
```
✅ Journey configured for Lapsed-KSA-Monthly

{
  "name": "Reengagement-KSA-...",
  "description": "Win-back journey for lapsed users in KSA",
  "cohort": "Lapsed-KSA",
  "channels": ["email", "push"],
  "steps": [
    {
      "step": 1,
      "name": "Initial-Email",
      "type": "email",
      "waitTime": "0h",
      "template": "lapsed-comeback-email"
    },
    ...
  ]
}
```

### Option 4: View Analytics

```
Select option (1-8): 4

📊 Journey Analytics

(Displays ROI table)
(Displays churn impact by market)
```

**Expected Output:**
```
Journey Type    Market  Target Size  Converters  ROI %   Profitable?
reengagement    KSA     2100         315         77      ✅ Yes
onboarding      KSA     450          158         32      ✅ Yes
upgrade         KSA     850          102         -69     ❌ No

Churn Impact Analysis

KSA - reengagement
  Baseline: 42%
  Projected: 32%
  Saved: 1050 users/month
```

### Option 5: Test WebEngage User

```
Select option (1-8): 5

🧪 Test WebEngage User

Enter user ID to test: test-user-001

✅ User created/updated
✅ Event tracked
```

This creates a test user in your WebEngage account and verifies the API is working.

---

## 🎮 Step 6: Try Demo Mode (No API Needed)

You can also try demo mode without needing the API to be fixed:

```bash
node demo.js
```

This lets you:
- Create journeys locally
- View ROI calculations
- Explore recommendations
- Test the UI without hitting the API

---

## 📋 Complete Testing Checklist

- [ ] Run `node diagnose.js` (check for 403 or 200)
- [ ] If 403: Fix Ahmed's permissions in WebEngage
- [ ] Wait 30 seconds
- [ ] Run `node diagnose.js` again (should show 200)
- [ ] Run `npm start` (launch interactive CLI)
- [ ] Test Option 1: Create Journey
- [ ] Test Option 4: View Analytics
- [ ] Test Option 5: Test User Creation
- [ ] Verify user appears in WebEngage dashboard

---

## 🔍 Troubleshooting Reference

### Problem: Still Getting 403 After Fixing Permissions

**Solutions (in order):**
1. Log out and back into WebEngage
2. Clear browser cache
3. Try from an incognito/private window
4. Wait another minute and retry
5. Contact WebEngage support

### Problem: npm start Fails

**Solutions:**
1. Make sure you're in the correct directory: `cd /home/claude/abjjad-webengage`
2. Verify dependencies: `npm install` (run again if needed)
3. Check Node.js version: `node --version` (should be 14+)

### Problem: Test User Option Doesn't Create User

**Possible Issues:**
1. API key still doesn't have permissions
2. User with same ID already exists (try different ID)
3. Invalid user data format

**Debug:**
1. Run `node diagnose.js` again to confirm API works
2. Check WebEngage dashboard to see if user was created anyway

---

## ✅ Success Indicators

You'll know everything is working when:

1. ✅ `node diagnose.js` shows **Status: 200**
2. ✅ `npm start` launches the interactive menu without errors
3. ✅ Creating a journey shows the journey config in JSON
4. ✅ Viewing analytics shows ROI tables and churn estimates
5. ✅ Test user appears in your WebEngage dashboard
6. ✅ All 8 menu options respond without errors

---

## 📖 What Each Output Means

### Diagnostic Output Codes

| Status | Meaning | Action |
|--------|---------|--------|
| **200** | Success | API is working, proceed to Step 4 |
| **401** | Unauthorized | Wrong API key, check `.env` |
| **403** | Forbidden | Missing permissions, fix with Step 2 |
| **404** | Not Found | Wrong License Code, verify in WebEngage |
| **Network error** | Can't reach API | Check internet, try again |

### Menu Navigation

| Option | What It Does | Prerequisites |
|--------|--------|---|
| 1 | Create journey from template | API working |
| 2 | Sync Mixpanel cohorts | API working (Mixpanel optional) |
| 3 | List journey templates | None |
| 4 | View ROI analytics | None |
| 5 | Test user creation | API working |
| 6 | See recommendations | None |
| 7 | Cross-market analysis | None |
| 8 | Exit | N/A |

---

## 🎯 Next Steps After Testing

Once all tests pass:

1. **Create your first real journey** for KSA Reengagement
2. **Configure Mixpanel** (optional, for cohort syncing)
3. **Set up WebEngage webhooks** for performance tracking
4. **Build a React dashboard** for stakeholder visibility

---

## 📞 Getting Help

If tests fail, check:
1. **SETUP.md** — Detailed setup instructions
2. **README.md** — Full feature documentation
3. **diagnose.js output** — Connection-specific error messages

---

**Ready to test? Start with:**
```bash
cd /home/claude/abjjad-webengage
node diagnose.js
```
