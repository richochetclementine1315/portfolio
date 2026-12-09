---
title: Leo
kicker: Financial transaction risk & limit enforcement engine
year: 2026
order: 1
status: building
summary: A standalone risk gateway in Go that validates every trade order against margin rules, SEBI-style intraday limits and exposure caps. Orders flow through a buffered queue into a goroutine worker pool and a seven-rule validation pipeline, with an async SQLite audit trail and on-demand risk reports from a local Ollama LLM. Targets 1,000+ orders/sec at sub-millisecond decision latency.
stack: [Go, Fiber, SQLite, Ollama, Cobra, Bubbletea, Docker]
repo: https://github.com/richochetclementine1315/Leo
---
