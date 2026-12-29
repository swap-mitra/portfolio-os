/* The portfolio's project list (architecture.md §4). Sourced from the resume
   in cvpilot's db.json: same four projects, one line each, since the row
   layout is a summary and the repo is where the detail lives.

   Adding a project means adding an object here and nothing else. */

import type { Project } from '../types/content'

export const projects: Project[] = [
  {
    id: 'heptapod-gym',
    title: 'HEPTAPOD_GYM',
    description:
      'A reinforcement learning environment where LLM agents complete multi-turn tasks across REST, SQL, and SOAP systems. Scoring reads the final state of the backends rather than the transcript, so claiming success without doing the work earns nothing. Training Qwen3-4B in it with GRPO and SFT raised its pass rate from 46% to 80% on 1,000 test tasks.',
    stack: 'Python, TRL, OpenEnv, Docker',
    link: 'https://github.com/swap-mitra/heptapod-gym',
  },
  {
    id: 'flight-recorder',
    title: 'FLIGHT_RECORDER',
    description:
      'A flight recorder for AI agents, published on PyPI. Every model and tool call lands in a plain JSONL cassette with tokens, cost, and latency, and the same cassette replays the run as a pytest regression test in CI with one verdict: same, changed, or failed. Budget caps and model routing run before each call, and approval gates hold irreversible tool calls and fail closed. Recording adds under 2 ms per call.',
    stack: 'Python, OpenAI + Anthropic SDKs, LangChain/LangGraph, OpenTelemetry, pytest',
    link: 'https://github.com/swap-mitra/ai-flight-recorder',
  },
  {
    id: 'heptapod',
    title: 'HEPTAPOD',
    description:
      'One tool interface that lets an LLM agent operate enterprise systems speaking REST, SOAP, and SQL. An auth layer turns the declared scheme of each backend (API key, OAuth2 client credentials, HTTP basic) into request credentials, so a new system is one adapter class and one config entry, and the agent never changes.',
    stack: 'Python, Claude API, OpenRouter, LLM tool calling, FastAPI, OAuth2, SOAP',
    link: 'https://github.com/swap-mitra/heptapod',
  },
  {
    id: 'memvault',
    title: 'MEMVAULT',
    description:
      'Local-first memory engine for AI agents. Every fact and retrieval lands in an append-only hash-chained ledger, so cryptographic erase destroys the content key while the chain still verifies end to end: deletion you can prove rather than trust. Hybrid ANN + BM25 retrieval fused by reciprocal rank, shipped as a CLI, an MCP server, and Python bindings.',
    stack: 'Rust, usearch, BM25, MCP, gRPC, PyO3',
    link: 'https://github.com/swap-mitra/memvault',
  },
  {
    id: 'groundwork',
    title: 'GROUNDWORK',
    description:
      'Multi-tenant outreach workspace that ingests a job URL behind an SSRF guard and drafts evidence-cited email through hybrid retrieval over a halfvec HNSW index. Human-in-the-loop by construction: append-only draft versions, reviewer-attributed approvals, a full audit trail, and Gmail export that only ever writes drafts.',
    stack: 'Next.js, Drizzle, Postgres + pgvector, Inngest, OpenRouter',
    link: 'https://github.com/swap-mitra/groundwork',
  },
  {
    id: 'agrisetu',
    title: 'AGRISETU',
    description:
      'Voice-first agricultural marketplace. PCM audio goes through AWS Transcribe in eleven languages, an LLM on Bedrock, and Polly TTS on the way back out. A RAG pipeline over a Bedrock Knowledge Base grounds the answers, which is what stopped it inventing things when asked in a regional dialect.',
    stack: 'Flutter, Next.js, Express, Turborepo, AWS Bedrock/Transcribe/Polly',
    link: 'https://github.com/hackerslash/agrisetu',
  },
  {
    id: 'live-ddos-map',
    title: 'LIVE_DDOS_MAP',
    description:
      'Real-time DDoS visualisation: high-risk attack signals stream out of a Python backend and land as animated arcs and markers on a 3D WebGL globe, so a feed of IPs and ASNs reads as geography instead of a log tail.',
    stack: 'Python, WebGL, three.js, threat-intel feeds',
    link: 'https://github.com/swap-mitra/live-ddos-map',
  },
  {
    id: 'ragequit-escrow',
    title: 'RAGEQUIT_ESCROW',
    description:
      'A payment safety layer for autonomous agents. The agent prepares and queues a payment; settlement is held behind an onchain veto window the human operator controls, so an agent can act at machine speed without any single decision being irreversible.',
    stack: 'Solidity, JavaScript, EVM, onchain escrow',
    link: 'https://github.com/swap-mitra/ragequit-escrow',
  },
  {
    id: 'bharatiya-watch-party',
    title: 'BHARATIYA_WATCH_PARTY',
    description:
      'Cross-platform desktop watch party for macOS and Windows. A Rust core keeps playback in sync over WebSocket signaling, wrapped in a Tauri shell so the UI ships as React while the timing-critical part stays native.',
    stack: 'Rust, Tauri, WebSocket, React, TypeScript',
    link: 'https://github.com/swap-mitra/bharatiya-watch-party',
  },
  {
    id: 'github-finder',
    title: 'GITHUB_FINDER',
    description:
      'Search GitHub users and read their profile, repos, and stats without leaving one page. A small app against a rate-limited public API, which is where the caching and empty-state handling actually mattered.',
    stack: 'React, GitHub REST API, Context API',
    link: 'https://github.com/swap-mitra/github-finder',
  },
]
