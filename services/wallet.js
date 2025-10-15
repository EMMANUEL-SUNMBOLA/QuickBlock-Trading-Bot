// services/wallet.js
import { Keypair } from "@solana/web3.js";
import fs from "fs";
import path from "path";

const dbPath = path.resolve("./user_wallets.json");

// helper to read/write wallet store
function loadDB() {
  if (!fs.existsSync(dbPath)) return {};
  return JSON.parse(fs.readFileSync(dbPath));
}

function saveDB(data) {
  fs.writeFileSync(dbPath, JSON.stringify(data, null, 2));
}

// create a new wallet
export function createWallet(userId) {
  const db = loadDB();
  if (db[userId]) return db[userId]; // return existing

  const kp = Keypair.generate();
  const wallet = {
    publicKey: kp.publicKey.toBase58(),
    secretKey: Buffer.from(kp.secretKey).toString("base64"),
  };

  db[userId] = wallet;
  saveDB(db);

  return wallet;
}

export function getWallet(userId) {
  const db = loadDB();
  return db[userId] || null;
}
