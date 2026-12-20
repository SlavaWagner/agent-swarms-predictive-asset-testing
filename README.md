# Agent Swarms for Predictive Asset Testing

[![License: MIT](https://img.shields.io/badge/License-MIT-green.svg)](LICENSE)
[![AI Framework: Antigravity](https://img.shields.io/badge/AI_Framework-Antigravity_CLI-blue.svg)](https://github.com/SlavaWagner)
[![Google Ads API: v26](https://img.shields.io/badge/Google_Ads_API-v26-orange.svg)](https://developers.google.com/google-ads/api)
[![Node.js Version](https://img.shields.io/badge/Node.js-%3E%3D18.0.0-brightgreen.svg)](https://nodejs.org)

> **Predictive Creative Optimization Prior to Google Ads Launch**  
> Pull active ads from Google Ads, pre-produce 400 AI ad alternatives across 40 distinct offer angles, test them with a 5-Agent Persona Swarm, and automatically upload the winning ad alternative with status `PAUSED` into the exact same Campaign & Ad Group.

> [!IMPORTANT]
> **Prerequisite for AI Processing:**
> Please start Google Antigravity beforehand using the command **`agy`** in your console!
> Interactive chat sessions, asset generation workflows, and AI processing run exclusively **INSIDE the Antigravity CLI**. In a standard terminal shell outside Antigravity, static execution outputs are intercepted with a guidance notice.

---

## Overview & Purpose

In traditional Search Engine Advertising (SEA) and Performance Marketing, discovering winning ad creatives requires launching unvalidated variants live on Google Ads and burning thousands of dollars in media spend to reach statistical significance.

**Agent Swarms for Predictive Asset Testing** mirrors the end-to-end Make.com automation architecture inside a high-performance CLI:
1. **Pull Active Baseline Ads**: Queries the Google Ads API (`searchStream`) to pull existing active Responsive Search Ads (RSAs) or Performance Max Asset Groups with their live headlines, descriptions, final URLs, and performance history.
2. **Phase 0 Angle Discovery & Mass Pre-production**: Automatically derives 40 distinct, offer-grounded positioning angles and pre-produces up to 400 cardinal AI ad alternatives.
3. **AI Asset Decision Matrix Scoring**: Applies a 6-dimensional asset vectorization (D1–D6) and scores every creative across 5 orthogonal axes (Conversion, Audience Fit, Sentiment, Hook Interrupt, Tension Curve) to classify them into **Grades A, B, C, and D**.
4. **5-Agent Persona Swarm Testing**: Evaluates top candidate creatives against 5 specialized customer persona agents matching the Make.com scenario architecture: **Walter**, **Christian**, **Jonas**, **Sarah**, and **Alexander**.
5. **Predictive Performance Projections**: Generates qualitative evaluation quotes and proportional performance forecasts for **CTR (%)**, **CPC (€)**, **CPM (€)**, and **Cost per Lead (CPL €)** using historical account baselines and Holt-Winters Exponential Triple Smoothing (ETS).
6. **Automated Paused Upload**: Formats the winning ad alternative according to strict Google Ads compliance rules (character limits, zero exclamation marks, verified claims) and uploads it with status **`PAUSED`** directly into the **same Ad Group** (for Search RSAs) or the **same PMax Campaign** (for PMax Asset Groups).

---

## System Architecture

<p align="center">
  <img src="docs/images/system-circuit.png" alt="Agent Swarms for Predictive Asset Testing Architecture" width="850">
  <br>
  <em>System Circuit Architecture — <a href="docs/system-circuit.html">View interactive standalone widget</a></em>
</p>

```
  ┌────────────────────────────────────────────────────────────────────────┐
  │ 1. PULL BASELINE AD                                                    │
  │    Queries active RSA (Search) or PMax Asset Group from Google Ads API │
  └───────────────────────────────────┬────────────────────────────────────┘
                                      │
                                      ▼
  ┌────────────────────────────────────────────────────────────────────────┐
  │ 2. MASS PRE-PRODUCTION (PreproductionAgent)                            │
  │    Discovers 40 distinct offer angles & builds up to 400 alternatives   │
  └───────────────────────────────────┬────────────────────────────────────┘
                                      │
                                      ▼
  ┌────────────────────────────────────────────────────────────────────────┐
  │ 3. DECISION MATRIX SCORING (DecisionMatrix)                            │
  │    6-D Vectorization (D1-D6) & 5 Score Axes (Grades A, B, C, D)        │
  └───────────────────────────────────┬────────────────────────────────────┘
                                      │
                                      ▼
  ┌────────────────────────────────────────────────────────────────────────┐
  │ 4. 5-AGENT PERSONA SWARM (AgentSwarm)                                  │
  │    Walter (Skeptic) • Christian (Finance) • Jonas (Tech)               │
  │    Sarah (Trust)    • Alexander (Premium)                              │
  └───────────────────────────────────┬────────────────────────────────────┘
                                      │
                                      ▼
  ┌────────────────────────────────────────────────────────────────────────┐
  │ 5. ETS TIME-SERIES FORECAST & COMPLIANCE REVIEW                        │
  │    Holt-Winters 30-day projection + 30/90 character limit sanitation   │
  └───────────────────────────────────┬────────────────────────────────────┘
                                      │
                                      ▼
  ┌────────────────────────────────────────────────────────────────────────┐
  │ 6. AUTOMATED UPLOAD AS PAUSED (UploadAgent)                            │
  │    Uploaded to same Ad Group / Campaign as PAUSED in Google Ads        │
  └────────────────────────────────────────────────────────────────────────┘
```

---

## The 5 Core Persona Agents (Make.com Architecture)

Matching the Make.com Agent Swarms scenario, every ad candidate is scrutinized by 5 distinct buyer archetypes:

| Persona ID | Name & Profile | Focus & Evaluation Stance |
| :--- | :--- | :--- |
| **`SWARM-01`** | **Walter (54)**<br>*Skeptical Quality Auditor & Engineer* | **Risk-Averse Quality Control & Proof**<br>Allergic to generic buzzwords (*"simple"*, *"instant"*, *"best"*). Demands hard figures, transparent methodologies, and verifiable facts. Rejects claims that lack substantiation. |
| **`SWARM-02`** | **Christian (48)**<br>*Investor & Commercial Decision-Maker* | **Cashflow, Net Margins & Measurable ROI**<br>No patience for lifestyle fluff. Pure bottom-line focus: What is the net financial return? Evaluates whether unit economics, cost savings, and asset appreciation are communicated clearly. |
| **`SWARM-03`** | **Jonas (33)**<br>*Tech Founder & Systems Architect* | **Asymmetric Leverage & Modern Automation**<br>Rejects sluggish, conventional positioning. Strongly triggered by concepts like *"Asymmetric Leverage"*, *"Autonomous Pipelines"*, and scalable system efficiency. Demands forward-thinking execution. |
| **`SWARM-04`** | **Sarah (32)**<br>*Family Decision-Maker & Trust Advocate* | **Security, Fixed Pricing & Reliability**<br>Fears hidden fees, unfair contract terms, and aggressive sales tactics. Responds positively to keywords like *"Guaranteed"*, *"Security"*, *"Fixed Price"*, and transparent terms. |
| **`SWARM-05`** | **Alexander (46)**<br>*High-Net-Worth Demanding Client* | **Exclusivity, Distinction & Premium Tone**<br>Repelled by bargain-basement claims and loud marketing shouting. Demands bespoke execution, subtle sophistication, and elite brand prestige. |

---

## Authentication & Configuration

The agent connects directly to the Google Ads API (`v26`) and Google Gemini API.

> [!NOTE]
> **No Developer Token Required:** Google officially retired Google Ads API Developer Tokens on **September 9, 2026**. Neither a Developer Token nor a Google Ads Manager Account (MCC) is required to authenticate.

### 1. Google Cloud Console & OAuth Consent Screen Setup
1. **Create or select a Google Cloud Project** at [Google Cloud Console](https://console.cloud.google.com/).
2. **Enable the Google Ads API**: Go to **APIs & Services > Library**, search for **Google Ads API**, and click **Enable**.
3. **Select an API Access Tier** in **Google Cloud Console > Google Ads API > Overview**:
   * **Test Access** *(automatic)*: 15,000 operations/day on test accounts.
   * **Explorer Access**: 2,880 operations/day on live accounts *(usually auto-approved)*.
   * **Basic Access**: 15,000 operations/day on live accounts *(requires Google Cloud brand verification)*.
   * **Standard Access**: Unlimited operations/day.
4. **Configure the OAuth Consent Screen** under **Google Auth Platform** (**Branding / Audience / Data Access**):
   * Choose **External** or **Internal**, set your App Name and contact emails.
   * Under **Data Access**, add the scope `https://www.googleapis.com/auth/adwords`.
   * If set to **External** in **Testing** mode, add your Google Ads email as a **Test User** under **Audience**.
5. **Create an OAuth 2.0 Client ID** under **Google Auth Platform > Clients** (or **APIs & Services > Credentials**):
   * Select **Desktop app**, or **Web application** with Authorized redirect URI `http://localhost:8085`.
   * Copy your **Client ID** (`clientId`) and **Client Secret** (`clientSecret`).
6. **Configure the CLI** with your `customerId` (and optional `loginCustomerId` only when using an MCC) — no Developer Token needed.

### 2. Interactive CLI Setup
Run the setup command inside Antigravity:
```bash
predictive-ads setup
```
You will be prompted for:
* **Google Ads Customer ID**: 10-digit customer account ID (e.g. `123-456-7890`)
* **Login Customer ID**: Optional Manager Account (MCC) ID
* **Google Cloud OAuth2 Client ID & Client Secret**: From Google Cloud Console credentials
* **OAuth2 Refresh Token**: Authorized refresh token for your Google Ads account
* **Gemini API Key**: For live LLM reasoning and persona calibration
* **Default Campaign Theme & Landing Page URL**: Fallback grounding context

### 3. Manual Configuration (`config.json`)
Alternatively, configure `config.json` in the project root:
```json
{
  "customerId": "123-456-7890",
  "clientId": "YOUR_OAUTH2_CLIENT_ID.apps.googleusercontent.com",
  "clientSecret": "YOUR_OAUTH2_CLIENT_SECRET",
  "refreshToken": "YOUR_OAUTH2_REFRESH_TOKEN",
  "googleAdsVersion": "v26",
  "loginCustomerId": "",
  "geminiApiKey": "YOUR_GEMINI_API_KEY",
  "defaultTheme": "High-Ticket Lead Generation & Asset Testing",
  "defaultUrl": "https://www.slavawagner.de",
  "defaultTrack": "RSA"
}
```

### 4. Token Refresh
To test or refresh your OAuth2 access token:
```bash
predictive-ads refresh-token
```

---

## Installation & Getting Started

### 1. Clone & Install Dependencies
```bash
git clone https://github.com/SlavaWagner/agent-swarms-predictive-asset-testing.git
cd agent-swarms-predictive-asset-testing
npm install
```

### 2. Run Verification Test Suite
Ensure all agent loaders, compliance sanitizers, and ETS forecasting tests pass:
```bash
npm test
```

---

## CLI Command Reference

All commands run inside Google Antigravity CLI (`agy`):

```bash
# Launch Google Antigravity first
agy
```

| Command | Description |
| :--- | :--- |
| `predictive-ads swarm-test` | **Core Workflow**: Pulls active ad from Google Ads, executes Pre-production and 5-Agent Swarm review, and uploads winning alternative as `PAUSED` into the same Ad Group (Search) or PMax Campaign. |
| `predictive-ads preproduce`<br>*(Alias: `run`)* | Generates up to 400 cardinal AI ad alternatives, applies 6-D vectorization and Decision Matrix grading (Grades A–D), simulates the 5-Agent Swarm, and computes the 30-day Holt-Winters ETS forecast. |
| `predictive-ads run-workflow` | Runs the 4-agent RSA optimization and upload pipeline. |
| `predictive-ads run-pmax` | Runs the 4-agent Performance Max asset group optimization and upload pipeline. |
| `predictive-ads refresh-token` | Manually refreshes the Google Ads OAuth2 access token. |
| `predictive-ads setup` | Interactive configuration setup for Google Ads OAuth2 credentials and Gemini API key. |
| `predictive-ads agent list` | Lists all registered persistent agents with roles and skills. |

### CLI Options for `swarm-test`:
* `-k, --track <rsa|pmax>`: Select campaign track (`rsa` for Search or `pmax` for Performance Max, default: `rsa`).
* `-t, --theme <topic>`: Focus topic or target industry.
* `-u, --url <url>`: Target landing page URL for context scraping.
* `-c, --count <number>`: Number of alternatives to generate and score (default: `40`).
* `--no-upload`: **Simulation Mode** — Runs full pre-production and 5-agent swarm testing without uploading to Google Ads.
* `--ad-id <id>`: Target specific active ad ID or ad group.

---

## Command Examples

### 1. Full RSA Workflow: Pull Active Search Ad & Upload Paused Winner
```bash
predictive-ads swarm-test --track rsa
```
Pulls the current active Responsive Search Ad, generates 40 candidate alternatives, evaluates them with the 5 Make.com personas, and uploads the top-performing alternative as `PAUSED` into the **exact same Ad Group**.

### 2. Full Performance Max Workflow: Pull Active Asset Group & Upload Paused Winner
```bash
predictive-ads swarm-test --track pmax
```
Pulls the active PMax Asset Group, pre-produces 15 headlines (≤30 chars), 4 long headlines (≤90 chars), and 4 descriptions (≤90 chars), maps existing image assets, evaluates them with the 5-Agent Swarm, and creates a new Asset Group in the **same PMax Campaign** with status `PAUSED`.

### 3. Dry-Run / Simulation Mode (No Upload)
```bash
predictive-ads swarm-test --track rsa --no-upload --count 40
```
Runs the full evaluation and outputs the complete scoring matrix and persona statements without modifying your Google Ads account.

### 4. Mass Pre-production of 400 Ad Alternatives
```bash
predictive-ads preproduce -t "Enterprise SaaS Lead Generation" -k rsa -c 400 -u "https://www.slavawagner.de"
```

---

## Example CLI Output

```text
=== 5-Agent Persona Swarm Predictive Testing & Upload Pipeline ===

✔ Google Ads API Access Token authenticated.
[Master Orchestrator Agent]: [START] 5-AGENT SWARM PREDICTIVE TESTING PIPELINE (RSA)
[Master Orchestrator Agent]: Mode: Pull Baseline Ad -> Pre-production -> 5-Agent Swarm Review -> Upload PAUSED
[Master Orchestrator Agent]: Pulling active Responsive Search Ads from Google Ads account...
[Master Orchestrator Agent]: Found 1 active Responsive Search Ad(s).
✔ Baseline RSA Ad pulled: ID 6849201948 (Ad Group ID: 15482910492)
  Current Headlines: Scalable B2B Acquisition | Predictable Pipeline | Request Demo

[PreproductionAgent]: [PHASE 0: ANGLE DISCOVERY] Searching for 40 distinct, offer-tailored positioning angles...
[PreproductionAgent]: [OK] Angle Search completed: Found 40 unique offer-tailored angles.
[PreproductionAgent]: Generating 40 cardinal AI ad alternatives using 40 distinct offer-specific angles...
[PreproductionAgent]: [OK] Generated & Vectorized 40 AI Ad Alternatives!

AI ASSET DECISION MATRIX SCORING BREAKDOWN:
  Grade A (PMF Candidates / Scale Up):       28 Ads
  Grade B (Test-Worthy / Variant Expansion): 12 Ads
  Grade C (Marginal / Low Budget):           0 Ads
  Grade D (Noise / Kill):                    0 Ads

[AgentSwarm]: Calibrating 5 Core Swarm Agents (Make.com Architecture)...
[AgentSwarm]: Active Personas: Walter (Skeptic), Christian (Finance), Jonas (Tech), Sarah (Trust), Alexander (Premium)

========================================================================================================
[WINNER DETERMINED BY 5-AGENT SWARM]: PREPROD-RSA-0014 (Grade: A, Score: 8.42/10)
========================================================================================================
Swarm Approval Rate: 100% (5/5 Customer Personas Approved)
Projected Proportional Benchmarks:
  - Projected Ø CTR:  7.84%
  - Projected Ø CPC:  €2.62
  - Projected Ø CPM:  €31.40
  - Projected Ø CPL:  €46.50

Winning Ad Copy (Sanitized for Google Ads Compliance):
Headlines (<= 30 chars):
  1. "Accurate Valuation Metrics"
  2. "Transparent Growth Audit"
  3. "Stop Costly Budget Waste"
  4. "Leverage High-Yield Moats"
  5. "Unassailable Core 2026"
Descriptions (<= 90 chars):
  1. "Discover high-performance strategies backed by verified data and institutional substance."
  2. "Rely on proven, data-driven intelligence for sustainable pipeline growth and capital yield."
  3. "Request your customized strategic dossier and secure your decisive competitive advantage."
  4. "Conflict-free audit methodologies ensuring audit-ready lead attribution and revenue scale."

5 Make.com Persona Findings & Evaluation Quotes:
  • [SWARM-01] Walter (54, Skeptical Quality Auditor & Engineer) (8.5/10):
    "The concrete numbers and structured claims hold up to technical scrutiny. No obvious marketing fluff."
  • [SWARM-02] Christian (48, Yield & ROI Investor) (8.8/10):
    "The bottom-line value proposition is clear. Direct ROI focus without unnecessary lifestyle distractions."
  • [SWARM-03] Jonas (33, Tech Founder & Automation Lead) (8.2/10):
    "Strong modern framing. The automated pipeline angle and systemized leverage stand out immediately."
  • [SWARM-04] Sarah (32, Trust & Family Customer) (8.0/10):
    "The clear fixed guarantees and transparent conditions give me a strong feeling of trust and security."
  • [SWARM-05] Alexander (46, Premium & High-End Buyer) (8.6/10):
    "Sophisticated tone and high-end positioning. Reflects premium quality without loud bargain shouting."

✔ UPLOAD STATUS: Successfully uploaded to Google Ads as PAUSED!
  Ad Group ID: 15482910492

✔ Swarm Testing Run Log saved to:
  storage/runs/run-2026-11-01T21-59-02.json
```

---

## Make.com Blueprints

Pre-configured Make.com blueprints matching this exact architecture are available in the [`make-blueprints/`](make-blueprints/) directory:
* [`SWA Agent Swarms for Predictive Asset Testing (Asset Creation).blueprint.json`](make-blueprints/SWA%20Agent%20Swarms%20for%20Predictive%20Asset%20Testing%20%28Asset%20Creation%29.blueprint.json): Complete Make scenario for Google Ads pulling, Gemini asset pre-production, 5-agent swarm scoring, and paused ad upload.
* For setup instructions, see [Make Blueprints Guide](make-blueprints/README.md).

---

## License

Distributed under the MIT License. See [`LICENSE`](LICENSE) for details.

---

*Created with the help of Google Antigravity CLI*
