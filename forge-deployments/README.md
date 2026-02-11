## Foundry

**Foundry is a blazing fast, portable and modular toolkit for Ethereum application development written in Rust.**

Foundry consists of:

- **Forge**: Ethereum testing framework (like Truffle, Hardhat and DappTools).
- **Cast**: Swiss army knife for interacting with EVM smart contracts, sending transactions and getting chain data.
- **Anvil**: Local Ethereum node, akin to Ganache, Hardhat Network.
- **Chisel**: Fast, utilitarian, and verbose solidity REPL.

## Security

⚠️ **IMPORTANT**: Never commit your `.env` file to version control. It contains sensitive private keys.

- The `.env` file is already listed in `.gitignore`
- Use `.env.example` as a template for required environment variables
- Keep your private keys secure and never share them

## Documentation

https://book.getfoundry.sh/

## Usage

### Build

```shell
$ forge build
```

### Test

```shell
$ forge test
```

### Format

```shell
$ forge fmt
```

### Gas Snapshots

```shell
$ forge snapshot
```

### Anvil

```shell
$ anvil
```

### Deploy

```shell
$ forge script script/Counter.s.sol:CounterScript --rpc-url <your_rpc_url> --private-key <your_private_key>
```

## Deployed Contracts

### Lisk Sepolia Testnet

**Owner Contract**
- Contract Address: `0x5759c71e0F48FCBC5a1f971e874a7f93eA85C9a1`
- Block Explorer: [View on Lisk Sepolia Blockscout](https://sepolia-blockscout.lisk.com/address/0x5759c71e0F48FCBC5a1f971e874a7f93eA85C9a1)
- Network: Lisk Sepolia Testnet
- Chain ID: 4202

Deploy to Lisk Sepolia:

```shell
source .env && forge script script/Owner.s.sol:OwnerScript --rpc-url $LISK_SEPOLIA_RPC_URL --private-key $SEPOLIA_PRIVATE_KEY --broadcast
```

Verify on Lisk Sepolia (manual verification required):
1. Visit the contract on [Blockscout](https://sepolia-blockscout.lisk.com/address/0x5759c71e0F48FCBC5a1f971e874a7f93eA85C9a1)
2. Click "Verify & Publish"
3. Select compiler version and paste source code

### Arbitrum Sepolia Testnet

**Owner Contract**
- Contract Address: `0x5759c71e0F48FCBC5a1f971e874a7f93eA85C9a1`
- Block Explorer: [View on Arbitrum Sepolia](https://sepolia.arbiscan.io/address/0x5759c71e0F48FCBC5a1f971e874a7f93eA85C9a1)
- Verified: ✅ [View Source Code](https://sepolia.arbiscan.io/address/0x5759c71e0f48fcbc5a1f971e874a7f93ea85c9a1#code)
- Network: Arbitrum Sepolia Testnet
- Chain ID: 421614
- Verification Status: ✅ Verified on Arbiscan

Deploy to Arbitrum Sepolia:

```shell
source .env && forge script script/Owner.s.sol:OwnerScript --rpc-url $ARBITRUM_SEPOLIA_RPC_URL --private-key $SEPOLIA_PRIVATE_KEY --broadcast
```

Verify on Arbitrum Sepolia:

```shell
source .env && forge verify-contract 0x5759c71e0F48FCBC5a1f971e874a7f93eA85C9a1 src/Owner.sol:Owner --chain arbitrum-sepolia --etherscan-api-key $ETHERSCAN_API_KEY
```

### Cast

```shell
$ cast <subcommand>
```

### Help

```shell
$ forge --help
$ anvil --help
$ cast --help
```
