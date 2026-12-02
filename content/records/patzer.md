---
name: Patzer
repoUrl: https://github.com/SikamikanikoBG/patzer
category: games
stack: react
summary: A private, self-hosted Chess.com alternative that reviews your Chess.com and Lichess games,
  lets you play Stockfish or a friend, and coaches you with your own local AI model. It runs in one
  Docker container, with multiple users, a kid mode and five languages; the server works out the
  chess facts and the model only explains them, so a small local model is enough.
description: Self-hosted Chess.com alternative with game review, play vs Stockfish and an AI coach on your own model.
platforms:
  - web
licenses:
  - mit
tags:
  - chess
  - self-hosted
  - stockfish
  - ai-coach
bestFor:
  - "A family or homelab that wants a private, ad-free Chess.com: review your games, play a bot or a friend, and get coaching from your own local LLM."
whyListed:
  - "A complete self-hosted Chess.com alternative in one Docker container: game review of Chess.com and Lichess games (or pasted PGN) with bundled Stockfish, play vs bot or a friend in real time, and an AI coach on your own Ollama/vLLM."
  - "The LLM never analyses — the server computes the facts (what a move allows, hangs or wins, your recurring mistakes) and the model only turns them into coaching, so a small local model is enough and a hallucinated piece is impossible."
  - "Family-ready: multi-user with an admin console, per-profile language, kid mode and piece names for the youngest; English-first with Bulgarian, Spanish, German and Russian out of the box."
caveats:
  - Small community (first release May 2026), though developed actively since, with frequent releases.
relations:
  - type: alternative-to
    to: chess-com
    evidence:
      type: self-described
      url: https://github.com/SikamikanikoBG/patzer
      quote: "Self-hosted Chess.com alternative: Game Review for your Chess.com & Lichess games"
      checkedAt: 2026-12-03
seo:
  title: "Patzer: Self-Hosted Chess.com Alternative"
  description: Patzer is a self-hosted Chess.com alternative that reviews your Chess.com and Lichess games, lets you play Stockfish and adds an AI coach on your Ollama.
addedAt: 2026-10-17
updatedAt: 2026-12-03
submittedBy: SikamikanikoBG
---

## Why it's listed

A self-hosted, MIT-licensed alternative to Chess.com that runs in a single Docker container on a Pi, NAS or old laptop. Game review pulls your public Chess.com or Lichess games (or a pasted PGN) and classifies every move with bundled Stockfish — brilliant to blunder — plus accuracy, estimated Elo and an eval graph.

Play against Stockfish at seven named tiers, or play a friend in real time over WebSocket with draw offers, takebacks and one-click rematch. Point the AI coach at your own Ollama or vLLM host: it explains why a move works or fails and connects mistakes to your recent games, without ever contradicting the engine.

Family-ready: multi-user with an admin console, per-profile language, kid mode and piece names for the youngest. English-first, with Bulgarian, Spanish, German and Russian out of the box.
