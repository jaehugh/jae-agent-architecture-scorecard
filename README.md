# Agent Architecture Scorecard

Assess an AI agent against twelve production-oriented architecture practices, record evidence, and export a prioritized implementation plan.

- Production: https://scorecard.johnhughesai.com
- Health: https://scorecard.johnhughesai.com/health
- Capabilities: https://scorecard.johnhughesai.com/api/capabilities
- API: `POST /api/score` with `{ "answers": { "factor-01": "yes" } }`

Answers use `yes`, `partial`, `no`, or `unknown`. The assessment runs locally in the browser; the API is stateless and bounded.

## Attribution

Independent adaptation of [humanlayer/12-factor-agents](https://github.com/humanlayer/12-factor-agents). See [NOTICE.md](NOTICE.md).
