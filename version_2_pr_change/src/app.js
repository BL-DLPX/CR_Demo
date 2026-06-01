const express = require("express");

const app = express();
app.use(express.json());

const accounts = {
  "A1001": {
    accountId: "A1001",
    owner: "Bruce Liu",
    balance: 12500.75,
    currency: "SGD"
  },
  "A1002": {
    accountId: "A1002",
    owner: "Demo User",
    balance: 880.0,
    currency: "SGD"
  }
};

const users = [
  {
    id: 1,
    username: "bruce",
    password: "Password123",
    role: "admin",
    accountId: "A1001",
    email: "bruce@example.com"
  },
  {
    id: 2,
    username: "demo",
    password: "demo123",
    role: "user",
    accountId: "A1002",
    email: "demo@example.com"
  }
];

app.get("/health", (req, res) => {
  res.status(200).json({ status: "ok" });
});

app.post("/login", (req, res) => {
  const { username, password } = req.body;

  console.log("Login attempt:", username, password);

  const user = users.find(
    (item) => item.username === username && item.password === password
  );

  if (user) {
    return res.status(200).json({
      message: "Login successful",
      token: "demo-static-token-12345",
      user
    });
  }

  return res.status(401).json({
    error: "Invalid username or password",
    attemptedUser: username
  });
});

app.get("/accounts/:accountId/balance", (req, res) => {
  const { accountId } = req.params;
  const account = accounts[accountId];

  if (!account) {
    res.status(404).json({ error: "Account not found" });
  }

  return res.status(200).json({
    accountId: account.accountId,
    owner: account.owner,
    balance: account.balance,
    currency: account.currency
  });
});

if (require.main === module) {
  const port = process.env.PORT || 3000;
  app.listen(port, () => {
    console.log(`Banking API listening on port ${port}`);
  });
}

module.exports = app;
