import WebEngageClient from './webengage-client.js';

class JourneyManager {
  constructor() {
    this.client = new WebEngageClient();
  }

  /**
   * Create a journey for a specific cohort
   * @param {string} journeyName - Name of the journey
   * @param {string} cohortName - ABJJAD cohort identifier (e.g., "Lapsed-KSA-Monthly")
   * @param {object} config - Journey configuration
   */
  async createJourney(journeyName, cohortName, config = {}) {
    const journey = {
      name: journeyName,
      description: config.description || `Journey for ${cohortName}`,
      cohort: cohortName,
      channels: config.channels || ['email', 'push'], // email, push, sms, etc.
      startDate: config.startDate || new Date().toISOString(),
      endDate: config.endDate || null,
      autoTrigger: config.autoTrigger !== false,
      steps: config.steps || [],
      metadata: {
        market: config.market || 'KSA',
        createdBy: 'Claude-WebEngage-Integration',
        createdAt: new Date().toISOString(),
      },
    };

    console.log(`\n📝 Creating Journey: ${journeyName}`);
    console.log(`   Cohort: ${cohortName}`);
    console.log(`   Channels: ${journey.channels.join(', ')}`);

    // TODO: Replace with actual WebEngage journey creation API call
    // For now, we'll log the journey config that would be created
    return {
      success: true,
      journey,
      message: `Journey "${journeyName}" configured (ready for deployment)`,
    };
  }

  /**
   * Define a re-engagement journey for lapsed users
   */
  async createReengagementJourney(market = 'KSA') {
    return this.createJourney(
      `Reengagement-${market}-${Date.now()}`,
      `Lapsed-${market}`,
      {
        description: `Win-back journey for lapsed users in ${market}`,
        market,
        channels: ['email', 'push'],
        steps: [
          {
            step: 1,
            name: 'Initial-Email',
            type: 'email',
            waitTime: '0h',
            template: 'lapsed-comeback-email',
            triggerEvent: 'journey-start',
          },
          {
            step: 2,
            name: 'Push-Reminder',
            type: 'push',
            waitTime: '2d',
            template: 'lapsed-comeback-push',
            condition: 'no-email-open',
          },
          {
            step: 3,
            name: 'Discount-Offer',
            type: 'email',
            waitTime: '5d',
            template: 'limited-discount-offer',
            condition: 'no-conversion-yet',
          },
          {
            step: 4,
            name: 'Exit',
            type: 'noop',
            condition: 'converted-or-7d-passed',
          },
        ],
      }
    );
  }

  /**
   * Define a new user onboarding journey
   */
  async createOnboardingJourney(market = 'KSA') {
    return this.createJourney(
      `Onboarding-${market}-${Date.now()}`,
      `New-Users-${market}`,
      {
        description: `Onboarding journey for new users in ${market}`,
        market,
        channels: ['push', 'email'],
        steps: [
          {
            step: 1,
            name: 'Welcome-Push',
            type: 'push',
            waitTime: '0h',
            template: 'welcome-push',
            triggerEvent: 'first-install',
          },
          {
            step: 2,
            name: 'Tutorial-Email',
            type: 'email',
            waitTime: '6h',
            template: 'getting-started-guide',
          },
          {
            step: 3,
            name: 'Feature-Highlight',
            type: 'push',
            waitTime: '2d',
            template: 'feature-highlight-push',
          },
          {
            step: 4,
            name: 'Trial-Expiry-Reminder',
            type: 'email',
            waitTime: '4d',
            template: 'trial-expiry-email',
            condition: 'has-trial-subscription',
          },
        ],
      }
    );
  }

  /**
   * Define a subscription upgrade journey
   */
  async createUpgradeJourney(market = 'KSA') {
    return this.createJourney(
      `Upgrade-${market}-${Date.now()}`,
      `Monthly-Users-${market}`,
      {
        description: `Convert monthly to semi-annual/annual for ${market}`,
        market,
        channels: ['email', 'push'],
        steps: [
          {
            step: 1,
            name: 'Value-Prop-Email',
            type: 'email',
            waitTime: '3d',
            template: 'annual-value-proposition',
          },
          {
            step: 2,
            name: 'Social-Proof-Push',
            type: 'push',
            waitTime: '1d',
            template: 'user-testimonials',
          },
          {
            step: 3,
            name: 'Limited-Offer',
            type: 'email',
            waitTime: '2d',
            template: 'early-bird-discount',
            condition: 'no-upgrade-yet',
          },
          {
            step: 4,
            name: 'Last-Chance',
            type: 'push',
            waitTime: '5d',
            template: 'offer-expires-soon',
            condition: 'no-upgrade-yet',
          },
        ],
      }
    );
  }

  /**
   * Define audio content consumption journey for new monthly subscribers
   */
  async createAudioConsumptionJourney(market = 'KSA') {
    return this.createJourney(
      `AudioConsumption-${market}-${Date.now()}`,
      `New-Monthly-Subscribers-${market}`,
      {
        description: `Drive audio content & audiobook consumption for new monthly subscribers in ${market}`,
        market,
        channels: ['push', 'email'],
        steps: [
          {
            step: 1,
            name: 'Welcome-Audiobooks-Push',
            type: 'push',
            waitTime: '0h',
            template: 'welcome-audiobooks-push',
            triggerEvent: 'subscription-created',
            content: 'Welcome to ABJJAD! Discover thousands of audiobooks. Start now →',
          },
          {
            step: 2,
            name: 'Curated-Selection-Email',
            type: 'email',
            waitTime: '6h',
            template: 'curated-audiobooks-email',
            content: 'Your personalized audiobook recommendations are ready',
          },
          {
            step: 3,
            name: 'Limited-Time-Audiobook-Offer-Push',
            type: 'push',
            waitTime: '24h',
            template: 'audiobook-collection-discount-push',
            content: '20% off audiobook collections - 24 hours only!',
          },
          {
            step: 4,
            name: 'Trending-Audio-Content-Email',
            type: 'email',
            waitTime: '36h',
            template: 'trending-audio-content-email',
            content: "What's trending now: Top audiobooks this week",
          },
          {
            step: 5,
            name: 'Journey-Complete',
            type: 'noop',
            waitTime: '48h',
            condition: 'journey-end-48h',
          },
        ],
      }
    );
  }

  /**
   * List all available journey templates
   */
  listTemplates() {
    return {
      'reengagement': {
        description: 'Win back lapsed users',
        method: 'createReengagementJourney',
      },
      'onboarding': {
        description: 'Onboard new users',
        method: 'createOnboardingJourney',
      },
      'upgrade': {
        description: 'Convert monthly to annual subscriptions',
        method: 'createUpgradeJourney',
      },
      'audio-consumption': {
        description: 'Drive audio content consumption for new monthly subscribers (48-hour onboarding)',
        method: 'createAudioConsumptionJourney',
      },
    };
  }
}

export default JourneyManager;
