
# =============================================================================
# Dockerfile — Playwright + TypeScript Automation Framework
# =============================================================================

# Playwright image with Linux, Node.js, browsers and system dependencies
FROM mcr.microsoft.com/playwright:v1.65.1-noble

# Set working directory
WORKDIR /app

# Copy dependency manifests
COPY package*.json ./

# Install dependencies inside Linux container
RUN npm ci

# Copy project source code
COPY . .

# Create directories for reports and test artifacts
RUN mkdir -p \
    /app/reports \
    /app/custom-report \
    /app/allure-results \
    /app/allure-report \
    /app/test-results

# Enable CI mode
ENV CI=true

# Playwright browser location
ENV PLAYWRIGHT_BROWSERS_PATH=/ms-playwright

# Make entrypoint executable
RUN chmod +x /app/docker-entrypoint.sh

# Execute entrypoint
ENTRYPOINT ["/app/docker-entrypoint.sh"]

# Default test suite
CMD ["all"]
