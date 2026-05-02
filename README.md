# ABJJAD WebEngage Integration

Claude-powered journey automation, analytics, and cohort syncing for ABJJAD's customer engagement on WebEngage.

## Features

✅ **Journey Management**
- Create reengagement, onboarding, and upgrade journeys
- Pre-configured journey templates
- Multi-market support (KSA, Egypt, UAE, USA, Germany)

✅ **User & Event Tracking**
- Upsert users with custom attributes
- Track user events in real-time
- Bulk user operations

✅ **Analytics & ROI**
- Calculate journey ROI based on actual ABJJAD CLV data (2024-2025)
- Estimate churn reduction impact
- Cross-market performance comparison

✅ **Mixpanel Integration**
- Sync Mixpanel cohorts to WebEngage
- Recommended cohorts based on Q1 2026 churn analysis
- Cohort-to-journey mapping

## Setup

### 1. Install Dependencies

```bash
npm install
```

### 2. Configure Credentials

Edit `.env` with your WebEngage credentials:

```
WEBENGAGE_LICENSE_CODE=ksa~~716809d4
WEBENGAGE_API_KEY=a85f9710-d0ed-4a10-b1a4-09e3e240e8ad
WEBENGAGE_API_HOST=https://api.ksa.webengage.com
```

(Optional) Add Mixpanel credentials for cohort syncing:

```
MIXPANEL_PROJECT_ID=your_project_id
MIXPANEL_API_KEY=your_api_key
MIXPANEL_API_SECRET=your_api_secret
```

### 3. Run the CLI

```bash
npm start
```

## Usage

### Interactive Menu

```
1. 📝 Create Journey
   - Select from 3 templates: reengagement, onboarding, upgrade
   - Choose market (KSA, Egypt, UAE, USA, Germany)
   - Journey config is generated

2. 🔄 Sync Mixpanel Cohorts
   - Select recommended cohort
   - Auto-sync to WebEngage segment
   - Track sync status

3. 👥 List Journey Templates
   - View available journey types
   - See use cases and configurations

4. 📊 View Analytics & ROI
   - Performance report for all journeys
   - Churn impact estimates
   - Revenue projections

5. 🧪 Test WebEngage User
   - Create test user
   - Track sample event
   - Verify API connection

6. 🎯 Recommended Cohorts & Journeys
   - View Q1 2026 churn analysis insights
   - Prioritized cohort recommendations
   - Suggested journey mappings

7. 📈 Cross-Market Analysis
   - Compare journey performance across markets
   - ROI by region
   - Market-specific metrics
```

## Project Structure

```
abjjad-webengage/
├── index.js                 # CLI interface
├── webengage-client.js     # WebEngage API client
├── journey-manager.js      # Journey creation & templates
├── analytics-manager.js    # ROI, churn, performance metrics
├── mixpanel-integration.js # Mixpanel cohort syncing
├── .env                    # Credentials (gitignored)
├── package.json            # Dependencies
└── README.md              # This file
```

## API Endpoints Used

- `POST /v1/accounts/{LICENSE_CODE}/users` - Create/update users
- `POST /v1/accounts/{LICENSE_CODE}/events` - Track events
- `POST /v1/accounts/{LICENSE_CODE}/transaction` - Send transactional campaigns
- `GET /v1/accounts/{LICENSE_CODE}/users/{userId}` - Get user details

## Data Sources

### ABJJAD CLV Data (2024-2025)
```
Monthly:     $9.17 lifetime value, 29% renewal, 1.41 months
Semi-Annual: $55.02 lifetime value, 29% renewal, 8.45 months
Annual:      $120.12 lifetime value, 35% renewal, 18.46 months
```

### Churn Baseline (Q1 2026)
```
KSA:     42% monthly churn
Egypt:   38% monthly churn
UAE:     35% monthly churn
USA:     45% monthly churn
Germany: 40% monthly churn
```

### Journey ROI Assumptions
```
Reengagement: 15% conversion, $500 channel cost
Onboarding:   35% conversion, $1,000 channel cost
Upgrade:      12% conversion, $800 channel cost
```

## Example Workflows

### Create a Reengagement Journey for KSA

```
Menu > 1 > reengagement > KSA
→ Journey configured for Lapsed-KSA-Monthly cohort
→ 4-step email + push sequence
```

### View ROI Across All Markets

```
Menu > 4 > View Analytics
→ Shows performance report for reengagement, onboarding, upgrade
→ Displays churn impact by market
```

### Sync Mixpanel Cohort

```
Menu > 2 > Select "Lapsed-KSA-Monthly"
→ Fetches cohort from Mixpanel
→ Syncs to WebEngage as segment_lapsed_ksa_monthly
→ Ready for journey enrollment
```

## Extending the System

### Add New Journey Template

Edit `journey-manager.js`:

```javascript
async createCustomJourney(market = 'KSA') {
  return this.createJourney(
    `Custom-${market}`,
    `Custom-Segment-${market}`,
    {
      description: 'Your journey description',
      market,
      channels: ['email', 'push'],
      steps: [
        // Define steps here
      ],
    }
  );
}
```

### Connect Real Mixpanel Data

Update `mixpanel-integration.js` to call Mixpanel's /data/people endpoint for real cohort data.

### Integrate WebEngage Webhooks

Extend `analytics-manager.js` to listen for WebEngage webhooks and track real journey performance.

## Next Steps

1. ✅ Deploy Node.js backend
2. ⏳ Integrate with Mixpanel for live cohort data
3. ⏳ Connect WebEngage webhooks for performance tracking
4. ⏳ Build React dashboard for visual journey management
5. ⏳ Add scheduled journey creation (e.g., weekly new user cohorts)

## Support

For issues with:
- **WebEngage API**: Check credentials in `.env` and ensure Account Admin has "Update Data" permissions
- **Mixpanel sync**: Verify `MIXPANEL_*` env vars are set
- **Journey creation**: Review WebEngage's journey docs for valid channel/step configurations

---

Built with ❤️ for ABJJAD product growth.
