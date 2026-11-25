# Lovepreet Singh — Portfolio Website (Coding Assignment 14)

## Build and Run on `localhost:5575`

1. Build the Docker image:
   ```bash
   docker build -t singh_lovepreet_coding_assignment14 .
docker run -d -p 5575:5575 --name singh_lovepreet_coding_assignment14 singh_lovepreet_coding_assignment14
docker stop singh_lovepreet_coding_assignment14 && docker rm singh_lovepreet_coding_assignment14
npm test -- --watchAll=false
---

### 3. Create `.github/workflows/ci.yml`
Paste this block into your terminal and press **Enter**:

```bash
cd ~/singh-lovepreet-assignment14
mkdir -p .github/workflows
cat << 'EOF' > .github/workflows/ci.yml
name: CI Pipeline

on:
  push:
    branches: ["**"]
  pull_request:
    branches: ["**"]

jobs:
  ci:
    runs-on: ubuntu-latest

    steps:
      - name: Checkout repository
        uses: actions/checkout@v4

      - name: Set up Node.js
        uses: actions/setup-node@v4
        with:
          node-version: "20"
          cache: "npm"

      - name: Install dependencies
        run: npm ci

      - name: Check Prettier formatting
        run: npx prettier --check "src/**/*.{js,jsx,ts,tsx,css,json,md}"

      - name: Run ESLint
        run: npm run lint

      - name: Run unit tests
        run: npm test -- --watchAll=false

      - name: Build production bundle
        run: npm run build
