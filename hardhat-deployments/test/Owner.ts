import assert from "node:assert/strict";
import { describe, it } from "node:test";

import { network } from "hardhat";

describe("Owner", async function () {
  const { viem } = await network.connect();
  const publicClient = await viem.getPublicClient();

  it("Should set the owner correctly on deployment", async function () {
    const ownerContract = await viem.deployContract("Owner");
    
    const deployerAddress = await viem.getNamedAccounts();
    const contractOwner = await ownerContract.read.getOwner();
    
    assert.equal(contractOwner, deployerAddress.deployer);
  });

  it("Should allow the owner to transfer ownership", async function () {
    const ownerContract = await viem.deployContract("Owner");
    
    // Get a new address to transfer ownership to
    const accounts = await viem.getWalletClients();
    const newOwner = accounts[1].account.address;
    
    // Transfer ownership
    await ownerContract.write.transferOwnership([newOwner]);
    
    // Check that ownership was transferred
    const currentOwner = await ownerContract.read.getOwner();
    assert.equal(currentOwner, newOwner);
  });

  it("Should emit OwnershipTransferred event when transferring ownership", async function () {
    const ownerContract = await viem.deployContract("Owner");
    
    // Get a new address to transfer ownership to
    const accounts = await viem.getWalletClients();
    const newOwner = accounts[1].account.address;
    
    // Check that the event is emitted
    await viem.assertions.emitWithArgs(
      ownerContract.write.transferOwnership([newOwner]),
      ownerContract,
      "OwnershipTransferred",
      [await ownerContract.read.getOwner(), newOwner],
    );
  });
});