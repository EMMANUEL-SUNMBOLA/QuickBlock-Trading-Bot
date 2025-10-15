import {
  Keypair,
  Transaction,
  SystemProgram,
  sendAndConfirmTransaction,
} from "@solana/web3.js";
import { ConnectionMagicRouter } from "@magicblock-labs/ephemeral-rollups-sdk";
import { getWallet } from "./wallet.js";
import dotenv from "dotenv";

dotenv.config();

const connection = new ConnectionMagicRouter(
  "https://devnet-router.magicblock.app/",
  { wsEndpoint: "wss://devnet-router.magicblock.app/" }
);

export async function executeTrade(userId, action, tokenMint, amount) {
  const wallet = getWallet(userId);
  if (!wallet) throw new Error("Wallet not found. Use /wallet to create one.");

  const secretKeyBytes = Buffer.from(wallet.secretKey, "base64");
  const kp = Keypair.fromSecretKey(secretKeyBytes);

  // Dummy heartbeat transaction
  const tx = new Transaction().add(
    SystemProgram.transfer({
      fromPubkey: kp.publicKey,
      toPubkey: kp.publicKey,
      lamports: 0,
    })
  );

  try {
    const sig = await sendAndConfirmTransaction(connection, tx, [kp], {
      skipPreflight: true,
      commitment: "confirmed",
    });

    return {
      simulated: false,
      txId: sig,
      executedPrice: "N/A",
      receivedBaseAmount: "N/A",
    };
  } catch (err) {
    throw new Error(`Transaction failed: ${err.message}`);
  }
}
