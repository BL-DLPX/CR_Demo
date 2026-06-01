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

app.get("/health", (req, res) => {
  res.status(200).json({ status: "ok" });
});

app.get("/accounts/:accountId/balance", (req, res) => {
  const { accountId } = req.params;
  const account = accounts[accountId];

  if (!account) {
    return res.status(404).json({ error: "Account not found" });
  }

  return res.status(200).json({
    accountId: account.accountId,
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
