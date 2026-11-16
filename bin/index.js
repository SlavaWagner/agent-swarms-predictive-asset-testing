#!/usr/bin/env node

import { Command } from 'commander';
import { input, select } from '@inquirer/prompts';
import chalk from 'chalk';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

import { getConfig, saveConfig, getAccessToken, refreshAccessToken } from '../src/config.js';
import { listAgents, getAgent, saveAgent, saveRunLog, initStorage } from '../src/storage.js';
import OrchestratorAgent from '../src/agents/OrchestratorAgent.js';
import PreproductionAgent from '../src/agents/PreproductionAgent.js';
import CopywriterAgent from '../src/agents/CopywriterAgent.js';
import ReviewAgent from '../src/agents/ReviewAgent.js';
import UploadAgent from '../src/agents/UploadAgent.js';

// Initialize storage folders and default agent configurations
initStorage();

function getAsciiLogo() {
  const greenCube = chalk.hex('#1dd900');
  const cyanCube = chalk.hex('#06b6d4');
  const blueCube = chalk.hex('#4064d7');
  
  return [
    '',
    greenCube("             +---+ ") + cyanCube("     +---+ ") + blueCube("     +---+ "),
    greenCube("            /   /| ") + cyanCube("    /   /| ") + blueCube("    /   /| "),
    greenCube("           +---+ | ") + cyanCube("  +---+ | ") + blueCube("  +---+ | "),
    greenCube("           |   |/  ") + cyanCube("  |   |/  ") + blueCube("  |   |/  "),
    greenCube("           +---+   ") + cyanCube("  +---+   ") + blueCube("  +---+   "),
    blueCube("     +---+ ") + greenCube("     +---+ ") + blueCube("     +---+ "),
    blueCube("    /   /| ") + greenCube("    /   /| ") + blueCube("    /   /| "),
    blueCube("   +---+ | ") + greenCube("  +---+ | ") + blueCube("  +---+ | "),
    blueCube("   |   |/  ") + cyanCube("  |   |/  ") + blueCube("  |   |/  "),
    blueCube("   +---+   ") + greenCube("  +---+   ") + blueCube("  +---+   "),
    cyanCube("     +---+ ") + blueCube("     +---+ ") + greenCube("     +---+ "),
    cyanCube("    /   /| ") + blueCube("    /   /| ") + greenCube("    /   /| "),
    cyanCube("   +---+ | ") + blueCube("  +---+ | ") + greenCube("  +---+ | "),
    cyanCube("   |   |/  ") + blueCube("  |   |/  ") + greenCube("  |   |/  "),
    cyanCube("   +---+   ") + blueCube("  +---+   ") + blueCube("  +---+   "),
    '',
    chalk.bold.green('=== Agent Swarms for Predictive Asset Testing ==='),
    chalk.cyan('Predictive Creative Optimization Prior to Google Ads Launch'),
    chalk.gray('This AI Agent was created with the help of Google Antigravity CLI'),
    ''
  ].join('\n');
}

// Check if running inside Google Antigravity CLI (agy)
function isRunningInsideAntigravity() {
  if (process.argv.includes('--force') || process.argv.includes('--inside-agy') || process.env.CI) {
    return true;
  }
  return Boolean(
    process.env.ANTIGRAVITY_PROJECT_ID ||
    process.env.ANTIGRAVITY_LS_VERSION ||
    process.env.ANTIGRAVITY_SOURCE_METADATA ||
    process.env.ANTIGRAVITY_TRAJECTORY_ID ||
    process.env.ANTIGRAVITY_AGENT ||
    process.env.JETSKI_APP_DATA_DIR ||
    process.env.AGY_SESSION ||
    process.env.AGY
  );
}

// Interceptor notice: skips static output and instructs user to start Antigravity
function showAgyPrerequisiteWarning(attemptedCmd) {
  const yellowBox = chalk.hex('#eab308');
  const greenText = chalk.bold.hex('#1dd900');
  const cyanText = chalk.bold.hex('#06b6d4');
  const whiteBold = chalk.bold.white;
  
  console.log(getAsciiLogo());
  console.log(yellowBox('================================================================================'));
  console.log(yellowBox('⚠️   PREREQUISITE REQUIRED: GOOGLE ANTIGRAVITY CLI ("agy")'));
  console.log(yellowBox('================================================================================'));
  console.log();
  console.log(whiteBold('  Agent Swarms for Predictive Asset Testing works exclusively'));
  console.log(whiteBold('  INSIDE the Google Antigravity CLI environment!'));
  console.log();
  console.log(chalk.yellow('  Please start Antigravity first using the command "agy".'));
  console.log(chalk.yellow('  After launching agy, you can execute predictive-ads commands,'));
  console.log(chalk.yellow('  chat with dynamic persona swarms, and control testing workflows.'));
  console.log();
  console.log(chalk.gray('  Note: On standard terminal shells, AI model reasoning is not enabled.'));
  console.log(chalk.gray('  Static output generation was skipped.'));
  console.log();
  console.log(cyanText('  👉 STEP 1:'));
  console.log(whiteBold('     Open your terminal and launch Antigravity with the following command:'));
  console.log();
  console.log('        ' + greenText('agy'));
  console.log();
  console.log(cyanText('  👉 STEP 2:'));
  console.log(whiteBold('     Inside Antigravity, control all workflows using the clean CLI commands:'));
  console.log();
  console.log('        ' + greenText('predictive-ads swarm-test'));
  console.log('        ' + greenText('predictive-ads preproduce'));
  console.log('        ' + greenText('predictive-ads agent list'));
  console.log();
  console.log(yellowBox('================================================================================'));
  console.log(chalk.gray('  (Developer Override: execute command with "--force" or "--inside-agy")'));
  console.log();
}

// Intercept execution early if executed outside Antigravity
const rawArgs = process.argv.slice(2);
if (!isRunningInsideAntigravity()) {
  showAgyPrerequisiteWarning(rawArgs.join(' '));
  process.exit(0);
}

// Clean internal override flags before Commander parses options
process.argv = process.argv.filter(arg => arg !== '--inside-agy' && arg !== '--force');

const program = new Command();

program
  .name('predictive-ads')
  .description('Standalone AI Agent Swarms for Predictive Asset Testing & Pre-production (requires Antigravity CLI)')
  .version('1.0.0');

program.addHelpText('before', getAsciiLogo());

// SETUP Command
program
  .command('setup')
  .description('Setup Google Ads OAuth2 Credentials, Gemini API Key and Campaign Settings')
  .action(async () => {
    console.log(chalk.bold.cyan('\n=== Agent Swarms for Predictive Asset Testing Setup ===\n'));
    const current = getConfig();

    try {
      const customerId = await input({
        message: 'Google Ads Customer ID (10 digits, e.g. 123-456-7890):',
        default: current.customerId || ''
      });

      const developerToken = await input({
        message: 'Google Ads Developer Token:',
        default: current.developerToken || ''
      });

      const clientId = await input({
        message: 'Google OAuth2 Client ID:',
        default: current.clientId || ''
      });

      const clientSecret = await input({
        message: 'Google OAuth2 Client Secret:',
        default: current.clientSecret || ''
      });

      const refreshToken = await input({
        message: 'Google OAuth2 Refresh Token:',
        default: current.refreshToken || ''
      });

      const loginCustomerId = await input({
        message: 'Google Ads Login Customer ID (MCC / Manager Account, optional):',
        default: current.loginCustomerId || ''
      });

      const geminiApiKey = await input({
        message: 'Gemini API Key (for Live LLM Swarm Testing):',
        default: current.geminiApiKey || ''
      });

      const defaultTheme = await input({
        message: 'Default Campaign Theme / Industry:',
        default: current.defaultTheme || 'High-Ticket Lead Generation & Asset Testing'
      });

      const defaultUrl = await input({
        message: 'Default Landing Page URL:',
        default: current.defaultUrl || 'https://www.slavawagner.de'
      });

      saveConfig({
        ...current,
        customerId,
        developerToken,
        clientId,
        clientSecret,
        refreshToken,
        loginCustomerId,
        geminiApiKey,
        defaultTheme,
        defaultUrl
      });

      console.log(chalk.bold.green('\n[OK] Setup completed successfully! Configurations saved to config.json.\n'));
    } catch (err) {
      console.error(chalk.red('✖ Setup failed:'), err.message);
    }
  });

// REFRESH-TOKEN Command
program
  .command('refresh-token')
  .description('Manually refresh Google Ads OAuth2 access token')
  .action(async () => {
    try {
      console.log(chalk.yellow('Requesting fresh Google Ads OAuth2 Access Token...'));
      const token = await refreshAccessToken();
      console.log(chalk.green('✔ Access Token successfully refreshed.'));
      console.log(chalk.gray(`Token prefix: ${token.substring(0, 15)}...`));
    } catch (error) {
      console.error(chalk.red('✖ Error refreshing token:'), error.message);
    }
  });

// SWARM-TEST Command (Core Predictive Asset Testing Workflow)
program
  .command('swarm-test')
  .description('Pull active ad, run Pre-production & 5-Agent Swarm review, upload winning alternative as PAUSED')
  .option('-k, --track <type>', 'Campaign track (rsa or pmax)', 'rsa')
  .option('-t, --theme <topic>', 'Campaign focus theme / topic', 'High-Ticket Lead Generation & Asset Testing')
  .option('-u, --url <url>', 'Target landing page URL')
  .option('-c, --count <number>', 'Number of AI ad alternatives to pre-produce', '40')
  .option('--no-upload', 'Skip Google Ads upload (simulation mode)')
  .option('--ad-id <id>', 'Target ad ID or ad group ID')
  .action(async (options) => {
    console.log(chalk.bold.cyan('\n=== 5-Agent Persona Swarm Predictive Testing & Upload Pipeline ===\n'));
    const track = options.track.toUpperCase() === 'PMAX' ? 'PMAX' : 'RSA';
    const config = getConfig();

    let accessToken = null;
    if (config.refreshToken && config.clientId && config.clientSecret) {
      try {
        console.log(chalk.yellow('Authenticating with Google Ads API (OAuth2)...'));
        accessToken = await getAccessToken();
        console.log(chalk.green('✔ Google Ads API Access Token authenticated.'));
      } catch (authErr) {
        console.log(chalk.yellow(`Notice: Google Ads OAuth token not available (${authErr.message}). Running in simulation mode.`));
      }
    } else {
      console.log(chalk.gray('Notice: No Google Ads OAuth credentials configured in config.json. Running in simulation mode.'));
    }

    try {
      const orchestrator = new OrchestratorAgent();
      const count = parseInt(options.count, 10) || 40;

      const pipelineResult = await orchestrator.runSwarmPipeline(config, accessToken, {
        track,
        count,
        theme: options.theme || config.defaultTheme,
        url: options.url || config.defaultUrl,
        upload: options.upload && Boolean(accessToken),
        adId: options.adId
      });

      const { winner, report, uploadResult } = pipelineResult;

      console.log(chalk.bold.green('\n========================================================================================================'));
      console.log(chalk.bold.green(`[WINNER DETERMINED BY 5-AGENT SWARM]: ${winner.candidateId} (Grade: ${winner.matrixGrade}, Score: ${winner.matrixScore}/10)`));
      console.log(chalk.bold.green('========================================================================================================'));
      console.log(`Swarm Approval Rate: ${chalk.bold.cyan(winner.swarmSummary.approvalRatePercent + '%')} (${winner.swarmSummary.approvedAgentsCount}/5 Customer Personas Approved)`);
      console.log(chalk.cyan(`Projected Proportional Benchmarks:`));
      console.log(`  - Projected Ø CTR:  ${winner.swarmSummary.projectedMetrics.ctrPercent}%`);
      console.log(`  - Projected Ø CPC:  €${winner.swarmSummary.projectedMetrics.cpcEuro}`);
      console.log(`  - Projected Ø CPM:  €${winner.swarmSummary.projectedMetrics.cpmEuro}`);
      console.log(`  - Projected Ø CPL:  €${winner.swarmSummary.projectedMetrics.costPerLeadEuro}`);

      console.log(chalk.yellow('\nWinning Ad Copy (Sanitized for Google Ads Compliance):'));
      console.log(chalk.white('Headlines (<= 30 chars):'));
      winner.headlines.slice(0, 5).forEach((h, i) => console.log(chalk.gray(`  ${i + 1}. "${h}"`)));
      if (winner.longHeadlines && winner.longHeadlines.length > 0) {
        console.log(chalk.white('Long Headlines (<= 90 chars):'));
        winner.longHeadlines.forEach((lh, i) => console.log(chalk.gray(`  ${i + 1}. "${lh}"`)));
      }
      console.log(chalk.white('Descriptions (<= 90 chars):'));
      winner.descriptions.slice(0, 4).forEach((d, i) => console.log(chalk.gray(`  ${i + 1}. "${d}"`)));

      console.log(chalk.yellow('\n5 Make.com Persona Findings & Evaluation Quotes:'));
      winner.agentStatements.forEach(stmt => {
        console.log(chalk.bold.white(`  • [${stmt.personaId}] ${stmt.personaName} (${stmt.score}/10):`));
        console.log(chalk.gray(`    ${stmt.statement}`));
      });

      if (uploadResult && !uploadResult.error) {
        console.log(chalk.bold.green('\n✔ UPLOAD STATUS: Successfully uploaded to Google Ads as PAUSED!'));
        if (track === 'PMAX') {
          console.log(chalk.green(`  PMax Campaign: ${pipelineResult.targetCampaignResource}`));
        } else {
          console.log(chalk.green(`  Ad Group ID:   ${pipelineResult.targetAdGroupId}`));
        }
      } else if (uploadResult && uploadResult.error) {
        console.log(chalk.bold.red(`\n✖ UPLOAD NOTICE: ${uploadResult.error}`));
      } else {
        console.log(chalk.yellow('\nℹ UPLOAD STATUS: Simulation mode (--no-upload). Assets ready for manual import or Editor deployment.'));
      }

      // Save report
      const timestampStr = new Date().toISOString().replace(/[:.]/g, '-');
      const logPath = saveRunLog(pipelineResult);
      console.log(chalk.bold.green(`\n✔ Swarm Testing Run Log saved to:\n  ${logPath}\n`));

    } catch (error) {
      console.error(chalk.bold.red('\n[ERROR] Swarm Test failed:'), error.message);
    }
  });

// PREPRODUCE Command (Mass Pre-production of 400 alternatives)
program
  .command('preproduce')
  .alias('run')
  .description('Pre-produce up to 400 AI ad alternatives with Decision Matrix Scoring & 5-Agent Swarm Testing')
  .option('-t, --theme <topic>', 'Campaign focus theme / topic', 'High-Ticket Lead Generation & Asset Testing')
  .option('-k, --track <type>', 'Campaign track (rsa or pmax)', 'rsa')
  .option('-c, --count <number>', 'Number of AI ad alternatives to generate', '400')
  .option('-u, --url <url>', 'Target landing page URL context', 'https://www.slavawagner.de')
  .option('-h, --headlines <items...>', 'Existing ad headlines to test against')
  .option('-l, --long-headlines <items...>', 'Existing long headlines (PMax) to test against')
  .option('-d, --descriptions <items...>', 'Existing ad descriptions to test against')
  .option('--no-swarm', 'Skip 5-Agent Persona Swarm testing')
  .action(async (options) => {
    console.log(chalk.bold.cyan('\n=== Mass AI Ad Pre-production & 5-Agent Swarm Testing ===\n'));

    const count = parseInt(options.count, 10) || 400;
    const track = options.track.toUpperCase() === 'PMAX' ? 'PMAX' : 'RSA';
    const finalUrl = options.url || 'https://www.slavawagner.de';
    const theme = options.theme || 'High-Ticket Lead Generation & Asset Testing';
    const runSwarm = options.swarm !== false;

    console.log(`Campaign Focus Theme:  ${chalk.bold.green(theme)}`);
    console.log(`Track:                 ${chalk.bold.green(track)}`);
    console.log(`Target Quantity:       ${chalk.bold.green(count)} AI Ad Alternatives`);
    console.log(`Landing Page URL:      ${chalk.bold.cyan(finalUrl)}`);
    console.log(`5-Agent Swarm Testing: ${runSwarm ? chalk.green('ENABLED') : chalk.gray('DISABLED')}\n`);

    try {
      const agent = new PreproductionAgent();
      const report = await agent.preproduceAdAlternatives({
        theme,
        targetAd: {
          headlines: options.headlines || [],
          longHeadlines: options.longHeadlines || [],
          descriptions: options.descriptions || []
        },
        finalUrl,
        track,
        count,
        runSwarmTest: runSwarm
      });

      console.log(chalk.bold.green('\n=== AI ASSET DECISION MATRIX SCORING SUMMARY ==='));
      console.log(`Grade A (PMF Candidates / Scale Up):       ${chalk.bold.green(report.gradeCounts.A)}`);
      console.log(`Grade B (Test-Worthy / Variant Expansion): ${chalk.bold.cyan(report.gradeCounts.B)}`);
      console.log(`Grade C (Marginal / Low Budget):           ${chalk.yellow(report.gradeCounts.C)}`);
      console.log(`Grade D (Noise / Kill):                    ${chalk.red(report.gradeCounts.D)}`);
      console.log(`Top Candidate Ad ID:                       ${report.decisionMatrixSummary.topScoringAdId} (Score: ${report.decisionMatrixSummary.highestScore}/10)`);

      if (report.etsForecast) {
        const ets = report.etsForecast;
        const agg = ets.aggregatedForecast;
        console.log(chalk.bold.blue('\n=== HOLT-WINTERS ETS TIME-SERIES 30-DAY FORECAST ==='));
        console.log(`Forecast Model:          ${chalk.bold.cyan(ets.model)}`);
        console.log(`Account Baseline Source: ${chalk.bold.yellow(ets.baselineSource)}`);
        console.log(`Trend Velocity:          ${chalk.bold.green(ets.trendVelocityPercentPerWeek + '% / week')}`);
        console.log(chalk.cyan(`Projected 30-Day Aggregates:`));
        console.log(`  - 30-Day Projected Spend:       €${agg.totalProjectedSpendEuro}`);
        console.log(`  - 30-Day Projected Conversions: ${agg.totalProjectedConversions} Leads`);
        console.log(`  - Projected Ø CTR:              ${agg.avgProjectedCtrPercent}%`);
        console.log(`  - Projected Ø CPC:              €${agg.avgProjectedCpcEuro}`);
        console.log(`  - Projected Ø CPL:              €${agg.avgProjectedCplEuro}`);
      }

      if (report.swarmPredictiveReport) {
        const swarm = report.swarmPredictiveReport;
        console.log(chalk.bold.magenta('\n=== 5-AGENT DYNAMIC PERSONA SWARM (MAKE.COM ARCHITECTURE) ==='));
        console.log(`Derived Industry:       ${chalk.bold.green(swarm.industry || 'N/A')}`);
        console.log(`Derived Offer:          ${chalk.bold.green(swarm.offer || 'N/A')}`);
        console.log(`Target Audience:        ${chalk.bold.cyan(swarm.targetAudience || 'N/A')}`);
        console.log(`Active Personas:        ${chalk.bold.yellow('Walter, Christian, Jonas, Sarah, Alexander')}\n`);

        const winner = swarm.evaluatedCandidates[0];
        if (winner) {
          console.log(chalk.bold.green(`[WINNER] TOP AD ALTERNATIVE TO LAUNCH: ${winner.candidateId}`));
          console.log(`   Matrix Grade & Score: Grade ${winner.matrixGrade} (${winner.matrixScore}/10)`);
          console.log(`   Swarm Approval Rate:  ${winner.swarmSummary.approvalRatePercent}% (${winner.swarmSummary.approvedAgentsCount}/5 Agents Approved)`);
          console.log(chalk.cyan(`   Proportional Metrics Projection:`));
          console.log(`     - Ø CTR:  ${winner.swarmSummary.projectedMetrics.ctrPercent}%`);
          console.log(`     - Ø CPC:  €${winner.swarmSummary.projectedMetrics.cpcEuro}`);
          console.log(`     - Ø CPM:  €${winner.swarmSummary.projectedMetrics.cpmEuro}`);
          console.log(`     - Ø CPL:  €${winner.swarmSummary.projectedMetrics.costPerLeadEuro}`);
        }

        console.log(chalk.bold.yellow('\n========================================================================================================'));
        console.log(chalk.bold.cyan('TABULAR OUTPUT: ALL 40 EVALUATED AD ALTERNATIVES WITH AGENT SWARM FINDINGS'));
        console.log(chalk.bold.yellow('========================================================================================================'));

        swarm.evaluatedCandidates.forEach((cand, idx) => {
          console.log(chalk.bold.white(`\n#${(idx + 1).toString().padStart(2, '0')} [${cand.candidateId}] ${cand.spineTheme}`));
          console.log(chalk.gray(`   Grade: ${cand.matrixGrade} (${cand.matrixScore}/10) | Framework: ${cand.vectorization.d1_framework} | Angle: ${cand.vectorization.d2_angle}`));
          console.log(chalk.cyan(`   Swarm Approval: ${cand.swarmSummary.approvalRatePercent}% | Est. CTR: ${cand.swarmSummary.projectedMetrics.ctrPercent}% | Est. CPC: €${cand.swarmSummary.projectedMetrics.cpcEuro} | Est. CPL: €${cand.swarmSummary.projectedMetrics.costPerLeadEuro}`));
          console.log(chalk.yellow(`   Persona Statements & Feedback:`));
          cand.agentStatements.forEach(stmt => {
            console.log(chalk.gray(`     - [${stmt.personaId}] ${stmt.personaName} (${stmt.score}/10): ${stmt.statement}`));
          });
        });
        console.log(chalk.bold.yellow('\n========================================================================================================\n'));
      }

      const __filename = fileURLToPath(import.meta.url);
      const __dirname = path.dirname(__filename);
      const projectRoot = path.resolve(__dirname, '..');
      const timestampStr = new Date().toISOString().replace(/[:.]/g, '-');
      const reportPath = path.resolve(projectRoot, `storage/runs/preproduction-report-${track.toLowerCase()}-${timestampStr}.json`);
      
      if (!fs.existsSync(path.dirname(reportPath))) {
        fs.mkdirSync(path.dirname(reportPath), { recursive: true });
      }

      fs.writeFileSync(reportPath, JSON.stringify(report, null, 2), 'utf8');
      console.log(chalk.bold.green(`\n[OK] Report & Asset Catalog saved persistently to:\n  ${reportPath}\n`));

    } catch (error) {
      console.error(chalk.bold.red('\n[ERROR] Execution failed:'), error.message);
    }
  });

// RUN WORKFLOW Command (Full 4-Agent Optimization Workflow for RSAs)
program
  .command('run-workflow')
  .description('Run the 4-agent RSA optimization and upload pipeline')
  .option('-f, --framework <name>', 'Specific framework for asset creation (angles, audiences, business, copywritings, sophistication)')
  .action(async (options) => {
    console.log(chalk.bold.cyan('\n=== Google Ads AI Agents Optimization Pipeline (RSA) ===\n'));
    
    const config = getConfig();
    const activeFramework = options.framework || config.framework || '';

    if (!config.refreshToken) {
      console.log(chalk.red('Error: Google Ads Refresh Token is missing. Please run setup first: predictive-ads setup'));
      return;
    }

    try {
      console.log(chalk.yellow('Validating Google Ads OAuth2 Access Token...'));
      const accessToken = await getAccessToken();
      console.log(chalk.green('✔ Access Token ready.'));

      console.log(chalk.yellow('Loading AI Agents...'));
      const orchestrator = new OrchestratorAgent();
      const copywriter = new CopywriterAgent();
      const reviewer = new ReviewAgent();
      const uploader = new UploadAgent();
      console.log(chalk.green('✔ All agents loaded.'));

      const results = await orchestrator.runWorkflow(config, accessToken, copywriter, reviewer, uploader, activeFramework);

      if (results.length > 0) {
        const logPath = saveRunLog(results);
        console.log(chalk.green(`\n✔ Pipeline execution logged to:\n  ${logPath}\n`));
      }

      console.log(chalk.bold.green('=== Pipeline execution finished ===\n'));

    } catch (error) {
      console.error(chalk.bold.red('\n✖ Pipeline aborted:'), error.message);
    }
  });

// RUN PMAX Command (Full 4-Agent Optimization Workflow for PMax)
program
  .command('run-pmax')
  .description('Run the 4-agent PMax Asset Group creation and upload pipeline')
  .option('-f, --framework <name>', 'Specific framework for asset creation (angles, audiences, business, copywritings, sophistication)')
  .action(async (options) => {
    console.log(chalk.bold.cyan('\n=== Google Ads PMax Asset Group Optimization Pipeline ===\n'));
    
    const config = getConfig();
    const activeFramework = options.framework || config.framework || '';

    if (!config.refreshToken) {
      console.log(chalk.red('Error: Google Ads Refresh Token is missing. Please run setup first: predictive-ads setup'));
      return;
    }

    try {
      console.log(chalk.yellow('Validating Google Ads OAuth2 Access Token...'));
      const accessToken = await getAccessToken();
      console.log(chalk.green('✔ Access Token ready.'));

      console.log(chalk.yellow('Loading Orchestrator Agent...'));
      const orchestrator = new OrchestratorAgent();
      console.log(chalk.green('✔ Agent loaded.'));

      const results = await orchestrator.runPMaxPipeline(config, accessToken, activeFramework);

      if (results.length > 0) {
        const logPath = saveRunLog(results);
        console.log(chalk.green(`\n✔ PMax Pipeline execution logged to:\n  ${logPath}\n`));
      }

      console.log(chalk.bold.green('=== PMax Pipeline execution finished ===\n'));

    } catch (error) {
      console.error(chalk.bold.red('\n✖ PMax Pipeline aborted:'), error.message);
    }
  });

// AGENT Command (Agent Management)
const agentCmd = program.command('agent').description('Manage Persistent AI Agents');

agentCmd
  .command('list')
  .description('List all persistent AI agents')
  .action(() => {
    console.log(chalk.bold.cyan('\n=== Persistent AI Agents ===\n'));
    const agents = listAgents();
    agents.forEach(agent => {
      console.log(chalk.bold.green(`Name:   ${agent.name}`));
      console.log(`Role:   ${agent.role}`);
      console.log(`Prompt: ${agent.description}`);
      console.log(chalk.gray('---------------------------------------------'));
    });
  });

agentCmd
  .command('view <name>')
  .description('View detailed agent prompts and settings')
  .action((name) => {
    const agent = getAgent(name);
    if (!agent) {
      console.log(chalk.red(`\nAgent "${name}" does not exist.`));
      return;
    }
    console.log(chalk.bold.cyan(`\n=== Agent Details: ${agent.name} ===\n`));
    console.log(chalk.bold.green(`Role:`));
    console.log(`  ${agent.role}\n`);
    console.log(chalk.bold.green(`Model:`));
    console.log(`  ${agent.model}\n`);
    console.log(chalk.bold.green(`Allowed Skills:`));
    console.log(`  ${agent.skills.join(', ')}\n`);
    console.log(chalk.bold.green(`Description:`));
    console.log(`  ${agent.description}\n`);
    console.log(chalk.bold.green(`System Prompt:`));
    console.log(chalk.gray(agent.systemPrompt));
    console.log();
  });

agentCmd
  .command('set-prompt <name> <prompt>')
  .description('Modify system prompt of a persistent agent')
  .action((name, prompt) => {
    const agent = getAgent(name);
    if (!agent) {
      console.log(chalk.red(`\nAgent "${name}" does not exist.`));
      return;
    }
    agent.systemPrompt = prompt;
    if (saveAgent(name, agent)) {
      console.log(chalk.green(`\n✔ System Prompt for Agent "${name}" successfully updated!`));
    } else {
      console.log(chalk.red(`\n✖ Error saving the System Prompt.`));
    }
  });

program.parse(process.argv);

if (!process.argv.slice(2).length) {
  console.log(getAsciiLogo());
  program.outputHelp();
}
