import { parseEther, createPublicClient, http, Hex } from "viem";
import { privateKeyToAccount } from "viem/accounts";
import hre from "hardhat";
import * as dotenv from 'dotenv';
dotenv.config();

async function main() {
  // Get the private key from environment and derive the address
  const privateKey = process.env.SEPOLIA_PRIVATE_KEY as Hex;
  if (!privateKey) {
    console.error("Missing SEPOLIA_PRIVATE_KEY in environment variables");
    return;
  }
  
  const account = privateKeyToAccount(privateKey);
  const address = account.address;

  console.log(`Checking balance for address: ${address}\n`);

  // Check balance on Lisk Sepolia
  try {
    const liskClient = createPublicClient({
      transport: http(process.env.LISK_SEPOLIA_RPC_URL!),
      chain: {
        id: 4202,
        name: 'Lisk Sepolia',
        nativeCurrency: { name: 'LSK', symbol: 'LSK', decimals: 18 },
        rpcUrls: {
          default: { http: [process.env.LISK_SEPOLIA_RPC_URL!] },
        },
      }
    });
    const liskBalance = await liskClient.getBalance({ address });
    const liskEth = Number(liskBalance) / 1e18;
    console.log(`Lisk Sepolia balance: ${liskBalance} wei (${liskEth.toFixed(6)} ETH)`);
  } catch (error) {
    console.error("Error checking Lisk Sepolia balance:", error);
  }

  // Check balance on Arbitrum Sepolia
  try {
    const arbitrumClient = createPublicClient({
      transport: http(process.env.ARBITRUM_SEPOLIA_RPC_URL!)
    });
    const arbitrumBalance = await arbitrumClient.getBalance({ address });
    const arbitrumEth = Number(arbitrumBalance) / 1e18;
    console.log(`Arbitrum Sepolia balance: ${arbitrumBalance} wei (${arbitrumEth.toFixed(6)} ETH)`);
  } catch (error) {
    console.error("Error checking Arbitrum Sepolia balance:", error);
  }

  // Check balance on Ethereum Sepolia
  try {
    const sepoliaClient = createPublicClient({
      transport: http(process.env.SEPOLIA_RPC_URL!)
    });
    const sepoliaBalance = await sepoliaClient.getBalance({ address });
    const sepoliaEth = Number(sepoliaBalance) / 1e18;
    console.log(`Ethereum Sepolia balance: ${sepoliaBalance} wei (${sepoliaEth.toFixed(6)} ETH)`);
  } catch (error) {
    console.error("Error checking Ethereum Sepolia balance:", error);
  }
}

main().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});