import readline from 'readline';
import chalk from 'chalk';
import WebEngageClient from './webengage-client.js';
import JourneyManager from './journey-manager.js';
import AnalyticsManager from './analytics-manager.js';
import MixpanelIntegration from './mixpanel-integration.js';

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout,
});

const question = (prompt) => new Promise((resolve) => rl.question(prompt, resolve));

class CLI {
  constructor() {
    this.webengage = new WebEngageClient();
    this.journeys = new JourneyManager();
    this.analytics = new AnalyticsManager();
    this.mixpanel = new MixpanelIntegration();
  }

  async run() {
    console.clear();
    console.log(chalk.bold.cyan('\n🚀 ABJJAD WebEngage Integration'));
    console.log(chalk.gray('━'.repeat(50)));

    // Health check
    const health = await this.webengage.healthCheck();
    console.log(
      health.success ? chalk.green('✅ WebEngage connected') : chalk.red(`❌ ${health.message}`)
    );

    if (!health.success) {
      console.log(chalk.red('Cannot proceed without WebEngage connection.'));
      rl.close();
      return;
    }

    await this.showMenu();
  }

  async showMenu() {
    console.log(chalk.bold('\n📋 Main Menu'));
    console.log('1. 📝 Create Journey');
    console.log('2. 🔄 Sync Mixpanel Cohorts');
    console.log('3. 👥 List Journey Templates');
    console.log('4. 📊 View Analytics & ROI');
    console.log('5. 🧪 Test WebEngage User');
    console.log('6. 🎯 Recommended Cohorts & Journeys');
    console.log('7. 📈 Cross-Market Analysis');
    console.log('8. ❌ Exit');

    const choice = await question(chalk.bold('\nSelect option (1-8): '));

    switch (choice.trim()) {
      case '1':
        await this.createJourney();
        break;
      case '2':
        await this.syncCohorts();
        break;
      case '3':
        this.listTemplates();
        break;
      case '4':
        await this.viewAnalytics();
        break;
      case '5':
        await this.testUser();
        break;
      case '6':
        this.showRecommendations();
        break;
      case '7':
        await this.crossMarketAnalysis();
        break;
      case '8':
        console.log(chalk.gray('\n👋 Goodbye!\n'));
        rl.close();
        return;
      default:
        console.log(chalk.red('Invalid option. Try again.'));
    }

    // Loop back to menu
    console.log('\n' + chalk.gray('Press Enter to continue...'));
    await question('');
    await this.showMenu();
  }

  async createJourney() {
    console.log(chalk.bold('\n📝 Create a Journey'));

    const templates = this.journeys.listTemplates();
    console.log('\nAvailable templates:');
    Object.entries(templates).forEach(([key, val], i) => {
      console.log(`${i + 1}. ${key} - ${val.description}`);
    });

    const choice = await question('\nSelect template (1-3): ');
    const templateKeys = Object.keys(templates);
    const selectedTemplate = templateKeys[parseInt(choice) - 1];

    if (!selectedTemplate) {
      console.log(chalk.red('Invalid selection.'));
      return;
    }

    const market = await question(
      'Enter market (KSA, Egypt, UAE, USA, Germany) [default: KSA]: '
    );
    const selectedMarket = market.trim() || 'KSA';

    const method = templates[selectedTemplate].method;
    const result = await this.journeys[method](selectedMarket);

    console.log(chalk.green(`\n✅ ${result.message}`));
    console.log(chalk.gray(JSON.stringify(result.journey, null, 2)));
  }

  async syncCohorts() {
    console.log(chalk.bold('\n🔄 Sync Mixpanel Cohorts'));
    const cohorts = await this.mixpanel.listCohorts();

    if (cohorts.availableCohorts) {
      console.log('\nAvailable cohorts:');
      cohorts.availableCohorts.forEach((c, i) => {
        console.log(`${i + 1}. ${c}`);
      });

      const choice = await question('\nSelect cohort (1-5): ');
      const selectedCohort = cohorts.availableCohorts[parseInt(choice) - 1];

      if (selectedCohort) {
        const result = await this.mixpanel.syncCohortToWebEngage(
          selectedCohort,
          `segment_${selectedCohort.replace(/-/g, '_')}`
        );
        console.log(chalk.green('\n✅ Sync initiated'));
        console.log(chalk.gray(JSON.stringify(result, null, 2)));
      }
    } else {
      console.log(chalk.yellow('Mixpanel not configured. Using mock data.'));
    }
  }

  listTemplates() {
    console.log(chalk.bold('\n📌 Journey Templates'));
    const templates = this.journeys.listTemplates();

    Object.entries(templates).forEach(([key, val]) => {
      console.log(`\n${chalk.cyan(key.toUpperCase())}`);
      console.log(`  ${val.description}`);
    });
  }

  async viewAnalytics() {
    console.log(chalk.bold('\n📊 Journey Analytics'));

    const journeys = [
      { type: 'reengagement', market: 'KSA', targetSize: 2100 },
      { type: 'onboarding', market: 'KSA', targetSize: 450 },
      { type: 'upgrade', market: 'KSA', targetSize: 850 },
    ];

    this.analytics.generatePerformanceReport(journeys);

    console.log('\n' + chalk.bold('Churn Impact Analysis'));
    const churnAnalysis = [
      this.analytics.estimateChurnImpact('reengagement', 'KSA'),
      this.analytics.estimateChurnImpact('reengagement', 'Egypt'),
    ];

    churnAnalysis.forEach((ca) => {
      console.log(`\n${ca.market} - ${ca.journeyType}`);
      console.log(`  Baseline: ${ca.baselineChurnRate}`);
      console.log(`  Projected: ${ca.projectedChurnRate}`);
      console.log(`  Saved: ${ca.retainedUsers} users/month`);
    });
  }

  async testUser() {
    console.log(chalk.bold('\n🧪 Test WebEngage User'));

    const userId = await question('Enter user ID to test: ');

    // Create test user
    const upsertResult = await this.webengage.upsertUser(userId, {
      firstName: 'Claude',
      lastName: 'Test',
      email: `test-${Date.now()}@abjjad.com`,
      country: 'Saudi Arabia',
      subscription_plan: 'monthly',
      lifetime_value: 25.5,
    });

    if (upsertResult.success) {
      console.log(chalk.green('\n✅ User created/updated'));

      // Track event
      const eventResult = await this.webengage.trackEvent(userId, 'test_event', {
        source: 'claude-integration',
        timestamp: new Date().toISOString(),
      });

      console.log(chalk.green(eventResult.success ? '✅ Event tracked' : '❌ Event tracking failed'));
    } else {
      console.log(chalk.red(`❌ ${upsertResult.error}`));
    }
  }

  showRecommendations() {
    console.log(chalk.bold('\n🎯 Recommended Cohorts & Journeys'));
    console.log(
      chalk.gray(
        '(Based on Q1 2026 churn analysis across KSA, Egypt, UAE, USA, Germany)\n'
      )
    );

    const recommendations = this.mixpanel.getRecommendedCohorts();

    recommendations.forEach((rec) => {
      const priorityColor = rec.priority === 'High' ? chalk.red : chalk.yellow;
      console.log(
        `\n${chalk.cyan(rec.cohortName)} ${priorityColor(`[${rec.priority} Priority]`)}`
      );
      console.log(`  ${rec.reason}`);
      console.log(`  📊 Size: ~${rec.estimatedSize} users`);
      console.log(`  🚀 Suggested: ${rec.suggestedJourney} journey`);
    });
  }

  async crossMarketAnalysis() {
    console.log(chalk.bold('\n📈 Cross-Market Analysis'));

    const journeyType = await question(
      'Journey type (reengagement/onboarding/upgrade) [default: reengagement]: '
    );
    const selectedType = journeyType.trim() || 'reengagement';

    this.analytics.compareAcrossMarkets(selectedType, ['KSA', 'Egypt', 'UAE', 'USA', 'Germany']);
  }
}

// Start the CLI
const cli = new CLI();
cli.run().catch(console.error);
