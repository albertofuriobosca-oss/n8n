---
name: openjarvis
description: Reference for OpenJarvis, a local-first personal AI agent framework (https://github.com/open-jarvis/OpenJarvis). Use when the user asks about installing, configuring, running, or writing skills for OpenJarvis / the `jarvis` CLI.
---

# OpenJarvis

OpenJarvis ("Personal AI, On Personal Devices") is an open-source framework
for building personal AI agents that run locally, minimizing cloud
dependency. Source: https://github.com/open-jarvis/OpenJarvis (Apache 2.0,
developed at Stanford's Hazy Research and Scaling Intelligence Lab).

## Core Concepts

- **Agents** run in three modes: on-demand, scheduled, or continuous.
- **Skills** are tools agents can discover and invoke, following the open
  [agentskills.io](https://agentskills.io) standard — installable from any
  source via `jarvis skill install <source>`.
- **Energy-conscious evaluation** treats energy, FLOPs, latency, and cost as
  first-class constraints alongside accuracy.
- **Local trace-based learning** improves models using on-device data,
  instead of relying on cloud fine-tuning.
- **Presets** bundle common configurations (morning digest, deep research,
  code assistance, monitoring).

## Installation

One-command installers are available for macOS, Linux, WSL2, and Windows,
plus a desktop GUI for all platforms. See the repo's README for the current
installer command, since it may change between releases.

## CLI Usage

```bash
jarvis                          # Start chatting with the default agent
jarvis init --preset <name>     # Switch to a pre-configured preset
jarvis skill install <source>   # Install a new skill from a source
```

## Built-in Agents

OpenJarvis ships eight built-in agents, including:
- Morning briefing (with text-to-speech)
- Deep research
- Continuous monitoring
- Code generation (CodeAct)
- ReAct-style reasoning
- Simple chat variants

## When Helping With OpenJarvis

- Point the user to the upstream repo/README for exact install steps and
  version-specific flags, since the CLI surface evolves with releases.
- When asked to write an OpenJarvis skill, follow the agentskills.io
  standard rather than the Claude Code `SKILL.md` format used in this
  repository — the two are different specs that happen to share the word
  "skill".
- This file is a reference summary only; it is not affiliated with or
  maintained by the OpenJarvis project.
