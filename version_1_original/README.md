# CodeRabbit Demo - Basic PR Review

## Version 1: Original Clean Version

This is the baseline version of a simple Express.js banking API.

The purpose of this version is to provide a clean starting point before opening a pull request.

## Demo Story

A developer is maintaining a small banking API. The original version has basic user lookup and account balance functionality.

In the next version, the developer will add a login endpoint and make a small change to account lookup. The PR will intentionally introduce several issues so CodeRabbit can review them.

## How to Run

```bash
npm install
npm test
npm start
```

## API Endpoints

```text
GET /health
GET /accounts/:accountId/balance
```

## Demo Instruction

1. Commit this version to the `main` branch.
2. Create a new branch for Version 2.
3. Replace the files with the Version 2 files.
4. Open a pull request.
5. Let CodeRabbit review the PR.
