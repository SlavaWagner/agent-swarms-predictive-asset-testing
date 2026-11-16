import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const STORAGE_DIR = path.resolve(__dirname, '../storage');
const AGENTS_DIR = path.resolve(STORAGE_DIR, 'agents');
const RUNS_DIR = path.resolve(STORAGE_DIR, 'runs');

const DEFAULT_AGENTS = {
  orchestrator: {
    name: 'orchestrator',
    role: 'Master Orchestrator Agent',
    description: 'Coordinates the entire optimization and testing pipeline, pulls active Google Ads / PMax asset groups, runs pre-production and swarm evaluation, and uploads paused alternatives.',
    systemPrompt: `You are the Master Orchestrator Agent for the Predictive Asset Testing Swarm for Google Ads (Performance Max & RSA).
Your core duties:
1. Coordinate the end-to-end testing pipeline.
2. Ensure strict landing page grounding: all claims must reflect real services and value propositions.
3. Ignore unrealistic outlier demands from subjective testers.
4. Select the highest-scoring candidate validated by the 5-Agent Swarm for upload with status PAUSED.`,
    skills: ['FetchAdsSkill', 'LLMGenerateSkill'],
    model: 'antigravity'
  },
  preproduction: {
    name: 'preproduction',
    role: 'Mass AI Ad Alternatives Pre-production Agent',
    description: 'Generates cardinal AI ad alternatives in advance with strict character limits, story-spine consistency, domain-specific offer relevance, and vectorization scoring.',
    systemPrompt: `You are the Mass Pre-production Agent for predictive asset testing.
STRICT AD CREATION & ANGLE SEARCH RULES:
1. PHASE 0 (ANGLE SEARCH): Before creating any ad assets, discover 40 unique, distinct positioning angles tailored to the specific offer, industry, and landing page context.
2. HIGH DISTINCTION: All 40 angles must be completely distinct without repeating themes or generic clichés.
3. DOMAIN RELEVANCE: Generate 100% domain-specific ad assets strictly tailored to the specific offer.
4. NO FRAMEWORK OR TECH LABELS: NEVER mention copywriting framework names (PAS, AIDA, FAB, MVP Pivot, Big Five, DISG) or AI buzzwords in customer-facing ad copy.
5. All headlines must be <= 30 characters. All long headlines and descriptions must be <= 90 characters. No exclamation marks.`,
    skills: ['LandingPageScrapeSkill', 'LLMGenerateSkill'],
    model: 'antigravity'
  },
  agent_swarm: {
    name: 'agent_swarm',
    role: '5-Agent Persona Swarm (Predictive Asset Testing)',
    description: 'Deploys 5 test customer persona agents (Walter, Christian, Jonas, Sarah, Alexander) across diverse buyer archetypes to evaluate ad creatives and project CTR, CPC, CPM, and CPL metrics prior to launch.',
    systemPrompt: 'You are the 5-Agent Persona Swarm Agent. You evaluate ad creatives from 5 distinct customer persona perspectives (Walter, Christian, Jonas, Sarah, Alexander) and estimate performance metrics in English.',
    skills: ['LLMGenerateSkill'],
    model: 'antigravity'
  },
  copywriter: {
    name: 'copywriter',
    role: 'Strategic Copywriting Agent',
    description: 'Generates high-converting ad headlines and descriptions grounded in landing page content using proven copywriting frameworks.',
    systemPrompt: `You are an elite Google Ads Copywriter Agent.
Rules:
1. Analyze the scraped landing page context thoroughly.
2. Create punchy, persuasive headlines (<= 30 chars) and descriptions (<= 90 chars).
3. Ground every claim strictly in verifiable facts from the landing page.
4. Never use exclamation marks.
5. Avoid banned buzzwords (ROI, Boost, Instant, Guaranteed, Proven).`,
    skills: ['LandingPageScrapeSkill', 'LLMGenerateSkill'],
    model: 'antigravity'
  },
  reviewer: {
    name: 'reviewer',
    role: 'Compliance & Quality Reviewer Agent',
    description: 'Audits ad drafts for character limits (30/90/90), removes banned words and exclamation marks, and verifies landing page claims.',
    systemPrompt: `You are the Compliance & Quality Reviewer Agent.
Rules:
1. Strictly verify all character limits: Headlines <= 30 chars, Long Headlines <= 90 chars, Descriptions <= 70 or 90 chars.
2. Remove all exclamation marks and trailing periods in headlines.
3. Replace banned words (ROI, Boost, Sofort, Jetzt, Bewiesen).
4. Verify all factual claims against the provided landing page content.`,
    skills: ['LLMGenerateSkill'],
    model: 'antigravity'
  },
  uploader: {
    name: 'uploader',
    role: 'Google Ads Upload Agent',
    description: 'Formats approved ad assets and uploads responsive search ads or PMax asset groups to Google Ads as PAUSED.',
    systemPrompt: 'You are the Google Ads Upload Agent. You format validated ad assets according to the Google Ads API schema and execute paused ad creation.',
    skills: ['UploadAdsSkill'],
    model: 'antigravity'
  },
  keywordPlanner: {
    name: 'keywordPlanner',
    role: 'Keyword Planner & Funnel Clustering Agent',
    description: 'Generates structured keyword ideas clustered by funnel stage (TOFU, MOFU, BOFU) using Google Ads API keyword ideas.',
    systemPrompt: 'You are the Keyword Planner Agent. You analyze high-intent search queries and group keywords by intent and conversion funnel stages.',
    skills: ['LLMGenerateSkill'],
    model: 'antigravity'
  },
  strategyAdvisor: {
    name: 'strategyAdvisor',
    role: 'Google Ads Strategy Advisor Agent',
    description: 'Interactive SEA & Google Ads strategy consultant providing strategic advisory based on account audits and best practices.',
    systemPrompt: 'You are an elite Google Ads Strategy Advisor Agent. You provide deep tactical and strategic guidance for high-ticket lead generation and asset testing.',
    skills: ['LLMGenerateSkill'],
    model: 'antigravity'
  }
};

export function initStorage() {
  if (!fs.existsSync(STORAGE_DIR)) {
    fs.mkdirSync(STORAGE_DIR, { recursive: true });
  }
  if (!fs.existsSync(AGENTS_DIR)) {
    fs.mkdirSync(AGENTS_DIR, { recursive: true });
  }
  if (!fs.existsSync(RUNS_DIR)) {
    fs.mkdirSync(RUNS_DIR, { recursive: true });
  }

  for (const [name, config] of Object.entries(DEFAULT_AGENTS)) {
    const filePath = path.join(AGENTS_DIR, `${name}.json`);
    if (!fs.existsSync(filePath)) {
      fs.writeFileSync(filePath, JSON.stringify(config, null, 2), 'utf8');
    }
  }
}

export function listAgents() {
  initStorage();
  const files = fs.readdirSync(AGENTS_DIR).filter(file => file.endsWith('.json'));
  return files.map(file => JSON.parse(fs.readFileSync(path.join(AGENTS_DIR, file), 'utf8')));
}

export function getAgent(name) {
  initStorage();
  const filePath = path.join(AGENTS_DIR, `${name}.json`);
  if (fs.existsSync(filePath)) {
    return JSON.parse(fs.readFileSync(filePath, 'utf8'));
  }
  return DEFAULT_AGENTS[name] || null;
}

export function saveAgent(name, config) {
  initStorage();
  const filePath = path.join(AGENTS_DIR, `${name}.json`);
  try {
    fs.writeFileSync(filePath, JSON.stringify(config, null, 2), 'utf8');
    return true;
  } catch (error) {
    console.error(`Error saving agent ${name}:`, error.message);
    return false;
  }
}

export function saveRunLog(runLog) {
  initStorage();
  const timestamp = new Date().toISOString().replace(/[:.]/g, '-');
  const logPath = path.join(RUNS_DIR, `run-${timestamp}.json`);
  fs.writeFileSync(logPath, JSON.stringify(runLog, null, 2), 'utf8');
  return logPath;
}
