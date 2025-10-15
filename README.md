### Let's get started baby


# 🧙‍♂️ CaveSwap — MagicBlock Devnet Trading Bot

CaveSwap is a **Solana Devnet trading assistant** built with **MagicBlock SDK**, allowing users to perform simulated or real token trades directly through a Telegram-style interface.  
It connects to the Solana **Devnet**, uses per-user wallets, and can execute buy/sell commands on supported tokens.

---

## 🚀 Features

- 🪙 **Buy & Sell Tokens** on Solana Devnet  
- 🔐 **User Wallet Management** (`/wallet` to create or fetch wallet)  
- ⚙️ **MagicBlock Integration** for executing or simulating trades  
- 💬 **Telegram-style Commands** (`/buy`, `/sell`, `/commit`, etc.)  
- 🧩 **Environment-based configuration** for API keys and network  


## I hosted the bot locally, and connected it to my tg bot `@caveswap_bot`

- To get started, send `/start`
!["/start"](/images/start.jpg "Starting the bot")

- To create a new solana wallet `/wallet`, returns your address, 
!["/wallet"](/images/wallet.jpg "creating a wallet with the bot")

- To buy a solana token send `/buy CA`
!["/buy"](/images/buy.jpg "buyingn with the bot")


- To host the bot yourself, you need your tg bot key from `bot-father`
- create a `.env` file

    ```.env
        BOT_TOKEN=YOUR_TG_API_KEY
        MAGICBLOCK_API=https://devnet-router.magicblock.app/
    ```

- A Demo
!["DEMO"](/images/caveswapdemo.webm "buyingn with the bot")
