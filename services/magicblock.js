// services/magicblock.js
import { Connection, Keypair, PublicKey } from "@solana/web3.js";
import { getWallet } from "./wallet.js";
import dotenv from "dotenv";

dotenv.config();

const connection = new Connection("https://api.devnet.solana.com", "confirmed");

export async function executeTrade(userId, action, tokenMint, amount) {
  const wallet = getWallet(userId);
  if (!wallet) throw new Error("Wallet not found. Use /wallet to create one.");

  const secretKeyBytes = Buffer.from(wallet.secretKey, "base64");
  const kp = Keypair.fromSecretKey(secretKeyBytes);

  if (!process.env.MAGICBLOCK_API) {
    console.log("Simulating trade...");
    return {
      simulated: true,
      txId: "demo-" + Math.random().toString(36).substring(2, 8),
      executedPrice: "1.23",
      receivedBaseAmount: (amount * 100).toFixed(2),
    };
  }

  const res = await fetch(`${process.env.MAGICBLOCK_API}/trade`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      action,
      tokenMint,
      amount,
      from: kp.publicKey.toBase58(),
    }),
  });

  if (!res.ok) {
    throw new Error(`MagicBlock API error: ${res.statusText}`);
  }

  const data = await res.json();
  return data;
}
