# CodeRabbit Demo - Basic PR Review

## Version 2: Pull Request Change with Intentional Issues

This version simulates a developer change that adds a login endpoint and updates account lookup logic.

The code intentionally includes several reviewable issues so CodeRabbit can provide useful PR feedback.

## Intentionally Introduced Issues

CodeRabbit should be able to comment on some of these:

1. Password is logged in plain text.
2. Hardcoded demo token is returned.
3. Login logic compares plain-text passwords.
4. Full user object is returned in the API response.
5. Missing input validation for login request.
6. Missing tests for the new login endpoint.
7. Account balance endpoint now leaks owner information.
8. Error handling is inconsistent.
9. No rate limiting or brute-force protection for login.
10. Sensitive demo credential is stored directly in source code.

## How to Use This Version

1. Start with Version 1 committed to `main`.
2. Create a new branch.
3. Replace the Version 1 files with this Version 2.
4. Commit and push the branch.
5. Open a pull request.
6. Let CodeRabbit review the PR.
