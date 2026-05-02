import chalk from 'chalk';
import JourneyManager from './journey-manager.js';
import AnalyticsManager from './analytics-manager.js';
import MixpanelIntegration from './mixpanel-integration.js';

class DemoCLI {
  constructor() {
    this.journeys = new JourneyManager();
    this.analytics = new AnalyticsManager();
    this.mixpanel = new MixpanelIntegration();
  }

  async run() {
    console.clear();
    console.log(chalk.bold.cyan('\n🚀 ABJJAD WebEngage Integration (Demo Mode)'));
    console.log(chalk.gray('━'.repeat(50)));
    console.log(chalk.yellow('⚠️  API Key requires "Update Data" permission'));
    console.log(chalk.yellow('    Running in demo mode to test journeys & analytics\n'));

    await this.showMenu();
  }

  async showMenu() {
    console.log(chalk.bold('\n📋 Main Menu'));
    console.log('1. 📝 Create Journey (Demo)');
    console.log('2. 🔄 Sync Mixpanel Cohorts (Mock)');
    console.log('3. 👥 List Journey Templates');
    console.log('4. 📊 View Analytics & ROI');
    console.log('5. 🎯 Recommended Cohorts & Journeys');
    console.log('6. 📈 Cross-Market Analysis');
    console.log('7. 🔧 Fix API Connection Issues');
    console.log('8. ❌ Exit');

    const readline = await import('readline');
    const rl = readline.createInterface({
      input: process.stdin,
      output: process.stdout,
    });

    const question = (prompt) => new Promise((resolve) => rl.question(prompt, resolve));
    const choice = await question(chalk.bold('\nSelect option (1-8): '));
    rl.close();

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
        this.viewAnalytics();
        break;
      case '5':
        this.showRecommendations();
        break;
      case '6':
        await this.crossMarketAnalysis();
        break;
      case '7':
        this.showFixGuide();
        break;
      case '8':
        console.log(chalk.gray('\n👋 Goodbye!\n'));
        return;
      default:
        console.log(chalk.red('Invalid option. Try again.'));
    }

    console.log('\n' + chalk.gray('Press Enter to continue...'));
    const rl2 = readline.createInterface({
      input: process.stdin,
      output: process.stdout,
    });
    await new Promise((resolve) => rl2.question('', resolve));
    rl2.close();
    await this.showMenu();
  }

  async createJourney() {
    const readline = await import('readline');
    const rl = readline.createInterface({
      input: process.stdin,
      output: process.stdout,
    });

    const question = (prompt) => new Promise((resolve) => rl.question(prompt, resolve));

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
      rl.close();
      return;
    }

    const market = await question(
      'Enter market (KSA, Egypt, UAE, USA, Germany) [default: KSA]: '
    );
    const selectedMarket = market.trim() || 'KSA';
    rl.close();

    const method = templates[selectedTemplate].method;
    const result = await this.journeys[method](selectedMarket);

    console.log(chalk.green(`\n✅ ${result.message}`));
    console.log(chalk.gray(JSON.stringify(result.journey, null, 2)));
  }

  async syncCohorts() {
    const readline = await import('readline');
    const rl = readline.createInterface({
      input: process.stdin,
      output: process.stdout,
    });

    const question = (prompt) => new Promise((resolve) => rl.question(prompt, resolve));

    console.log(chalk.bold('\n🔄 Sync Mixpanel Cohorts'));
    const recommendations = this.mixpanel.getRecommendedCohorts();

    console.log('\nRecommended cohorts to sync:');
    recommendations.forEach((c, i) => {
      console.log(`${i + 1}. ${c.cohortName}`);
    });

    const choice = await question('\nSelect cohort (1-5): ');
    const selectedCohort = recommendations[parseInt(choice) - 1];
    rl.close();

    if (selectedCohort) {
      const syncName = `segment_${selectedCohort.cohortName.replace(/-/g, '_')}`;
      const result = await this.mixpanel.syncCohortToWebEngage(
        selectedCohort.cohortName,
        syncName
      );
      console.log(chalk.green('\n✅ Sync initiated'));
      console.log(chalk.gray(JSON.stringify(result, null, 2)));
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

  viewAnalytics() {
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
    const readline = await import('readline');
    const rl = readline.createInterface({
      input: process.stdin,
      output: process.stdout,
    });

    const question = (prompt) => new Promise((resolve) => rl.question(prompt, resolve));

    console.log(chalk.bold('\n📈 Cross-Market Analysis'));

    const journeyType = await question(
      'Journey type (reengagement/onboarding/upgrade) [default: reengagement]: '
    );
    rl.close();

    const selectedType = journeyType.trim() || 'reengagement';

    this.analytics.compareAcrossMarkets(selectedType, [
      'KSA',
      'Egypt',
      'UAE',
      'USA',
      'Germany',
    ]);
  }

  showFixGuide() {
    console.log(chalk.bold('\n🔧 How to Fix API Connection'));
    console.log(chalk.gray('━'.repeat(50)));

    console.log(`
${chalk.cyan('Step 1: Verify Account Admin Permissions')}
  1. Go to WebEngage Dashboard
  2. Navigate to: Profile > Account Admins
  3. Find "Ahmed" in the list
  4. Click Edit and ensure these permissions are CHECKED:
     ✓ Account Management
     ✓ Update Data
  5. Save changes

${chalk.cyan('Step 2: Regenerate API Key (if needed)')}
  1. Go to: Data Platform > Integrations > REST API
  2. Click "Generate New Key" or "Request New Key"
  3. Copy the new API Key
  4. Update .env file with the new key
  5. Restart this script

${chalk.cyan('Step 3: Verify License Code')}
  1. In Dashboard, go to: Data Platform > Integrations > REST API
  2. Copy the License Code (should start with 'ksa~~')
  3. Verify it matches your .env file

${chalk.cyan('Step 4: Test Connection')}
  After making changes, run: ${chalk.yellow('node diagnose.js')}
  Should show: ✅ Success

${chalk.cyan('Step 5: Switch to Live Mode')}
  Once fixed, use: ${chalk.yellow('npm start')}
  (Instead of this demo mode)
    `);
  }
}

// Start demo
const cli = new DemoCLI();
cli.run().catch(console.error);
