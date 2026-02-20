const fs = require("fs").promises;
const path = require("path");
const { readUsers } = require("./userController");

const walletsFile = path.join(__dirname, "../data/wallets.json");
const historyFile = path.join(__dirname, "../data/transactions.json");

async function readData(file) {
  try {
    const data = await fs.readFile(file, "utf-8");
    return JSON.parse(data);
  } catch {
    return [];
  }
}

async function writeData(file, data) {
  await fs.writeFile(file, JSON.stringify(data, null, 2));
}

// GET /wallets
async function getWallets(req, res) {
  const wallets = await readData(walletsFile);
  res.writeHead(200, { "Content-Type": "application/json" });
  res.end(JSON.stringify(wallets));
}

// POST /wallets
async function createWallet(req, res, body) {
  const { user_id, name } = JSON.parse(body);
  const users = await readUsers();
  const userExists = users.find((u) => u.id === user_id);

  if (!userExists) {
    res.writeHead(404);
    return res.end(JSON.stringify({ error: "User not found" }));
  }

  const wallets = await readData(walletsFile);
  const newWallet = { id: Date.now(), user_id, name, sold: 0 };
  wallets.push(newWallet);
  await writeData(walletsFile, wallets);

  res.writeHead(201, { "Content-Type": "application/json" });
  res.end(JSON.stringify(newWallet));
}

// POST /transactions
async function handleTransaction(req, res, body) {
  const { wallet_id, amount, type } = JSON.parse(body); 

  if (amount <= 0) {
    res.writeHead(400);
    return res.end(JSON.stringify({ error: "Amount must be positive" }));
  }

  let wallets = await readData(walletsFile);
  let wallet = wallets.find((w) => w.id === wallet_id);

  if (!wallet) {
    res.writeHead(404);
    return res.end(JSON.stringify({ error: "Wallet not found" }));
  }

  if (type === "withdraw" && wallet.sold < amount) {
    res.writeHead(400);
    return res.end(JSON.stringify({ error: "Solde insuffisant" }));
  }


  wallet.sold = type === "deposit" ? wallet.sold + amount : wallet.sold - amount;


  const history = await readData(historyFile);
  history.push({ id: Date.now(), wallet_id, type, amount, date: new Date() });

  await writeData(walletsFile, wallets);
  await writeData(historyFile, history);

  res.writeHead(200, { "Content-Type": "application/json" });
  res.end(JSON.stringify({ message: "Success", new_balance: wallet.sold }));
}

module.exports = { createWallet, handleTransaction, readData, getWallets };
