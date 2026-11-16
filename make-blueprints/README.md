# Make.com Blueprints: Agent Swarms for Predictive Asset Testing

This directory contains pre-configured **Make.com Blueprints** (Scenarios) to run autonomous mass ad pre-production and predictive asset testing using Google Gemini AI agents and Google Ads API modules.

---

## Included Blueprints

### `SWA Agent Swarms for Predictive Asset Testing (Asset Creation).blueprint.json`
* **Focus**: Autonomous pre-production of ad alternatives (Search RSAs & Performance Max Asset Groups) and 5-Agent Persona Swarm evaluation.
* **Capabilities**:
  * Automated Angle Discovery and generation of cardinal ad alternatives with story spines and buyer triggers.
  * Direct prompting of multimodal **Gemini AI Agents** to generate and re-vectorize ad text assets.
  * Simulation of the **5-Agent Persona Swarm** (Walter, Christian, Jonas, Sarah, Alexander) for qualitative feedback and quantitative metric forecasting (CTR, CPC, CPM, CPL).
  * Enforces all character limits and compliance guardrails (Headlines max 30 chars, Long Headlines max 90 chars, Descriptions max 90 chars, zero exclamation marks).
  * Direct integration with Google Ads API to pull existing ads and upload the winning ad alternative with status `PAUSED`.

---

## Import Instructions for Make.com

1. **Create a New Scenario**:
   * Open your workspace in [Make.com](https://www.make.com/).
   * Click **Create a new scenario** in the upper right corner.

2. **Import Blueprint**:
   * Click the three dots (`...` / *More options*) in the bottom toolbar.
   * Select **Import Blueprint**.
   * Choose `SWA Agent Swarms for Predictive Asset Testing (Asset Creation).blueprint.json` from this directory.

3. **Configure Connections & Parameters**:
   * **Set Variables Module**: Enter your project parameters in the first module:
     * `email`: Notification email address
     * `customer_id`: Your 10-digit Google Ads Customer ID
     * `Project`: Campaign project name
     * `URL`: Target landing page for context grounding
   * **Google Ads Connection**: Connect and authorize your Google Ads account or Manager Account (MCC).
   * **Google Gemini AI Connection**: Add your Google AI Studio / Gemini API key to the AI agent modules.

4. **Test Run & Activation**:
   * Click **Run once** to perform an initial test run and verify the generated assets, swarm scoring, and ad review.
   * Activate the scenario or set up an automated schedule.
