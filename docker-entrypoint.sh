#!/bin/bash
# =============================================================================
# docker-entrypoint.sh — Playwright test suite selector
# =============================================================================

set -e

SUITE="${1:-all}"

# Execute Playwright directly through Linux Node.js
run_playwright() {
    exec node ./node_modules/@playwright/test/cli.js test "$@"
}

case "$SUITE" in

  all)
    shift || true
    echo "==> Running ALL tests (args: $@)"
    run_playwright "$@"
    ;;

  sanity|regression|web|api|master|e2e|datadriven)

    shift

    echo "==> Running '$SUITE' tests (args: $@)"

    case "$SUITE" in
      sanity)      TAG="@sanity" ;;
      regression)  TAG="@regression" ;;
      web)         TAG="@web" ;;
      api)         TAG="@api" ;;
      master)      TAG="@master" ;;
      e2e)         TAG="@e2e" ;;
      datadriven)  TAG="@datadriven" ;;
    esac

    run_playwright --grep "$TAG" "$@"
    ;;

  *)
    echo "Error: Unknown test suite '$SUITE'"

    echo "Usage: $0 {all|sanity|regression|web|api|master|e2e|datadriven}"

    exit 1
    ;;

esac
