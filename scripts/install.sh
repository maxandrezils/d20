#!/usr/bin/env bash
set -euo pipefail

cd "$(dirname "$0")/.."

if ! command -v mise >/dev/null 2>&1; then
	echo "mise is not installed. See https://mise.jdx.dev/getting-started.html" >&2
	exit 1
fi

mise trust --yes
mise install
mise exec -- pnpm install --frozen-lockfile
mise exec -- pnpm exec playwright install
