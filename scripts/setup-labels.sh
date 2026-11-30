#!/usr/bin/env bash
# Run this script in Git Bash (with GitHub CLI `gh` authenticated) to create standard labels.
set -e

gh label create "epic" --color "5319E7" --description "Parent tracking issue" --force
gh label create "sub-issue" --color "0E8A16" --description "Independently testable modular task" --force
gh label create "mcp" --color "1D76DB" --description "Model Context Protocol" --force
gh label create "typescript" --color "3178C6" --description "TypeScript implementation" --force
gh label create "security" --color "D93F0B" --description "Security, Rate Limit, and Guardrails" --force
gh label create "auth" --color "FBCA04" --description "Time Tunnel SSO authentication" --force
gh label create "tools" --color "006B75" --description "MCP Tools implementation" --force
gh label create "resources" --color "C2E0C6" --description "MCP Resources" --force
gh label create "prompts" --color "BFD4F2" --description "MCP Prebuilt Prompts" --force
gh label create "qa" --color "E99695" --description "Testing and MCP Inspector QA" --force
gh label create "ci-cd" --color "5319E7" --description "GitHub Actions & Deployment" --force

echo "✅ All standard labels synced successfully."
