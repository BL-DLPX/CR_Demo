# Demo Steps - Version 2

## Purpose

This version is designed to be opened as a pull request against Version 1.

## Suggested Git Commands

Run these after Version 1 has already been committed and pushed to `main`.

```bash
git checkout -b demo/basic-pr-review-login-change

# Replace the Version 1 files with Version 2 files, then:
git add .
git commit -m "Add basic login endpoint"
git push -u origin demo/basic-pr-review-login-change
```

Then open a pull request from:

```text
demo/basic-pr-review-login-change -> main
```

## Expected CodeRabbit Review Comments

CodeRabbit may identify issues such as:

1. Sensitive data is logged.
2. Passwords are stored and compared in plain text.
3. Token is hardcoded.
4. Full user object is returned to the client.
5. Login request has no input validation.
6. Login endpoint has no tests.
7. Account endpoint leaks owner information.
8. Missing `return` after 404 response can cause runtime error.
9. Login endpoint lacks brute-force protection.
10. Error response reveals attempted username.

## Demo Talk Track

“This PR looks simple: it adds a login endpoint. But even a small PR can introduce quality and security risk. CodeRabbit helps the reviewer understand the change, highlights risky lines, and gives developers actionable feedback before the code reaches the main branch.”
