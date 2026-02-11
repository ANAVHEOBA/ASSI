import hre from "hardhat";

async function main() {
  console.log("Deploying Owner contract to Arbitrum Sepolia...");
  
  const { viem } = await hre.network.connect();
  const ownerContract = await viem.deployContract("Owner");
  
  console.log(`Owner contract deployed to: ${ownerContract.address}`);
  console.log("Deployment successful!");
}

main().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});