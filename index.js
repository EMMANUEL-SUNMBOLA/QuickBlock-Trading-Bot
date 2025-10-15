// index.js
import TelegramBot from "node-telegram-bot-api";
import dotenv from "dotenv";
import { createWallet, getWallet } from "./services/wallet.js";
import { executeTrade } from "./services/magicblock.js";
import { PublicKey } from "@solana/web3.js";


dotenv.config();

const bot = new TelegramBot(process.env.BOT_TOKEN, { polling: true });

bot.onText(/\/start/, (msg) => {
  bot.sendMessage(msg.chat.id, `👋 Welcome to QuickBlock, ${msg.from.first_name}!
I can help you make lightning-fast onchain trades using MagicBlock 🚀

Type /trade to begin or /help for options.`);
});

bot.onText(/\/help/, (msg) => {
  bot.sendMessage(msg.chat.id, `📘 Commands:
  /trade - Execute a sample trade
  /wallet - Create or view your wallet
  /stats - View bot stats`);
});

bot.onText(/\/wallet/, (msg) => {
    const chatId = msg.chat.id;
    const userId = msg.from.id;
  
    let wallet = getWallet(userId);
    if (!wallet) {
      wallet = createWallet(userId);
      bot.sendMessage(chatId, `🪪 New wallet created!\n\nPublic Key:\n\`${wallet.publicKey}\``, { parse_mode: "Markdown" });
    } else {
      bot.sendMessage(chatId, `💼 Your existing wallet:\n\nPublic Key:\n\`${wallet.publicKey}\``, { parse_mode: "Markdown" });
    }
  });
  

bot.onText(/\/trade/, (msg) => {
  bot.sendMessage(msg.chat.id, "⚡ Executing a quick demo trade... (soon connected to MagicBlock)");
});

bot.onText(/\/startsession/, async (msg) => {
    const chatId = msg.chat.id;
    try {
      const res = await startSession(msg.from.id);
      bot.sendMessage(chatId, `🌀 Session started!\nSession ID: ${res.sessionId}`);
    } catch (err) {
      bot.sendMessage(chatId, `❌ Failed to start session: ${err.message}`);
    }
  });
  
  bot.onText(/\/trade (.+)/, async (msg, match) => {
    const chatId = msg.chat.id;
    const [action, amount, pair] = match[1].split(" ");
    try {
      const res = await executeTrade(msg.from.id, action, amount, pair);
      bot.sendMessage(chatId, `🚀 Trade executed:\nTx: ${res.txId || "Simulated"}`);
    } catch (err) {
      bot.sendMessage(chatId, `❌ Trade failed: ${err.message}`);
    }
  });
  
  bot.onText(/\/commit/, async (msg) => {
    const chatId = msg.chat.id;
    try {
      const res = await commitSession(msg.from.id);
      bot.sendMessage(chatId, `✅ Rollup committed to Solana.\nSlot: ${res.slot}`);
    } catch (err) {
      bot.sendMessage(chatId, `❌ Commit failed: ${err.message}`);
    }
  });

  bot.onText(/\/buy(?:\s+(.+))?/, async (msg, match) => {
    const chatId = msg.chat.id;
    const userId = msg.from.id;
    const input = match && match[1] ? match[1].trim() : "";
  
    if (!input) {
      bot.sendMessage(chatId, `Usage: /buy <TOKEN_MINT> <AMOUNT_IN_SOL>\nExample: /buy 9n4nbM75f5Ui33ZbPYXn59EwSgE8CGsHtAeTH5YFeJ9E 0.25`);
      return;
    }
  
    const parts = input.split(/\s+/);
    const tokenMint = parts[0];
    const amountStr = parts[1] || "0";
    const amount = parseFloat(amountStr);
  
    // Basic validation
    try {
      new PublicKey(tokenMint); // will throw if invalid
    } catch (e) {
      bot.sendMessage(chatId, "❌ That token mint looks invalid. Make sure you pasted the correct token address.");
      return;
    }
  
    if (!amount || amount <= 0) {
      bot.sendMessage(chatId, "❌ Invalid amount. Specify amount in SOL (e.g. 0.25).");
      return;
    }
  
    // Quick confirmation message
    bot.sendMessage(chatId, `⌛ Placing order: BUY ${amount} SOL -> token ${tokenMint}\nProcessing...`);
  
    try {
      const result = await executeTrade(userId, "BUY", tokenMint, amount);
  
      if (result.simulated) {
        bot.sendMessage(chatId,
          `✅ Simulated BUY complete\nTx: ${result.txId}\nEstimated price: ${result.executedPrice}\nEstimated received: ${result.receivedBaseAmount}\n\n(You are in simulation mode — set MAGICBLOCK_API in .env for real execution)`);
        return;
      }
  
      // Real response format will vary depending on MagicBlock API
      // adapt fields below to actual response fields
      const txId = result.txId || result.signature || result.txHash || "N/A";
      const received = result.receivedAmount || result.receivedBaseAmount || "unknown";
      const price = result.executedPrice || result.price || "unknown";
  
      bot.sendMessage(chatId,
        `🚀 BUY executed!\nTx: ${txId}\nPrice: ${price}\nReceived: ${received}\n(Committed to ER; use /commit when ready to push to Solana)`);
    } catch (err) {
      bot.sendMessage(chatId, `❌ Trade failed: ${err.message || String(err)}`);
    }
  });
  
