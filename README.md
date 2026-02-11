# ASSI - Multi-Chain Smart Contract Deployments

This repository contains smart contract deployments using both Hardhat and Foundry (Forge) frameworks, deployed across multiple testnets.

## 🚀 Project Structure

```
ASSI/
├── hardhat-deployments/    # Hardhat 3 Beta project with Viem
├── forge-deployments/       # Foundry/Forge project
└── README.md               # This file
```

## 📦 Frameworks

### Hardhat Deployments
- **Framework**: Hardhat 3 Beta
- **Library**: Viem for Ethereum interactions
- **Testing**: Node.js native test runner (`node:test`)
- **Location**: `./hardhat-deployments/`
- [View Hardhat README](./hardhat-deployments/README.md)

### Forge Deployments
- **Framework**: Foundry (Forge)
- **Testing**: Forge test framework
- **Location**: `./forge-deployments/`
- [View Forge README](./forge-deployments/README.md)

## 🌐 Deployed Contracts

### Owner Contract

A simple ownership management contract deployed across multiple testnets.

#### Hardhat Deployments

| Network | Contract Address | Explorer | Verified |
|---------|-----------------|----------|----------|
| Lisk Sepolia | `0x114a0b9898a719a114f7ba1068de863b551d9d41` | [View](https://sepolia-blockscout.lisk.com/address/0x114a0b9898a719a114f7ba1068de863b551d9d41) | ⏳ Manual |
| Arbitrum Sepolia | `0x114a0b9898a719a114f7ba1068de863b551d9d41` | [View](https://sepolia.arbiscan.io/address/0x114a0b9898a719a114f7ba1068de863b551d9d41) | ✅ Yes |

#### Forge Deployments

| Network | Contract Address | Explorer | Verified |
|---------|-----------------|----------|----------|
| Lisk Sepolia | `0x5759c71e0F48FCBC5a1f971e874a7f93eA85C9a1` | [View](https://sepolia-blockscout.lisk.com/address/0x5759c71e0F48FCBC5a1f971e874a7f93eA85C9a1) | ⏳ Manual |
| Arbitrum Sepolia | `0x5759c71e0F48FCBC5a1f971e874a7f93eA85C9a1` | [View](https://sepolia.arbiscan.io/address/0x5759c71e0F48FCBC5a1f971e874a7f93eA85C9a1) | ✅ Yes |

## 🔧 Quick Start

### Prerequisites

- Node.js (v18+)
- npm or yarn
- Foundry (for Forge deployments)

### Setup

1. Clone the repository:
```bash
git clone https://github.com/ANAVHEOBA/ASSI.git
cd ASSI
```

2. Set up Hardhat project:
```bash
cd hardhat-deployments
npm install
cp .env.example .env
# Edit .env with your keys
```

3. Set up Forge project:
```bash
cd ../forge-deployments
cp .env.example .env
# Edit .env with your keys
```

## 🔐 Security

⚠️ **IMPORTANT**: Never commit your `.env` files to version control. They contain sensitive private keys.

- `.env` files are already listed in `.gitignore`
- Use `.env.example` as templates for required environment variables
- Keep your private keys secure and never share them

## 📝 Environment Variables

Both projects require the following environment variables:

```env
SEPOLIA_RPC_URL=<your-ethereum-sepolia-rpc-url>
LISK_SEPOLIA_RPC_URL=https://rpc.sepolia-api.lisk.com
ARBITRUM_SEPOLIA_RPC_URL=https://sepolia-rollup.arbitrum.io/rpc
SEPOLIA_PRIVATE_KEY=<your-private-key>
ETHERSCAN_API_KEY=<your-etherscan-api-key>
```

## 🧪 Testing

### Hardhat Tests
```bash
cd hardhat-deployments
npx hardhat test
```

### Forge Tests
```bash
cd forge-deployments
forge test
```

## 🚀 Deployment

### Deploy with Hardhat

**Lisk Sepolia:**
```bash
cd hardhat-deployments
npx hardhat run scripts/deploy-owner-lisk.ts --network liskSepolia
```

**Arbitrum Sepolia:**
```bash
npx hardhat run scripts/deploy-owner-arbitrum.ts --network arbitrumSepolia
```

### Deploy with Forge

**Lisk Sepolia:**
```bash
cd forge-deployments
source .env && forge script script/Owner.s.sol:OwnerScript --rpc-url $LISK_SEPOLIA_RPC_URL --private-key $SEPOLIA_PRIVATE_KEY --broadcast
```

**Arbitrum Sepolia:**
```bash
source .env && forge script script/Owner.s.sol:OwnerScript --rpc-url $ARBITRUM_SEPOLIA_RPC_URL --private-key $SEPOLIA_PRIVATE_KEY --broadcast
```

## 🔍 Verification

### Hardhat Verification

**Arbitrum Sepolia:**
```bash
cd hardhat-deployments
npx hardhat verify --network arbitrumSepolia <CONTRACT_ADDRESS>
```

### Forge Verification

**Arbitrum Sepolia:**
```bash
cd forge-deployments
source .env && forge verify-contract <CONTRACT_ADDRESS> src/Owner.sol:Owner --chain arbitrum-sepolia --etherscan-api-key $ETHERSCAN_API_KEY
```

## 🌐 Supported Networks

- **Ethereum Sepolia** (Chain ID: 11155111)
- **Lisk Sepolia** (Chain ID: 4202)
- **Arbitrum Sepolia** (Chain ID: 421614)

## 📚 Documentation

- [Hardhat Documentation](https://hardhat.org/docs)
- [Foundry Book](https://book.getfoundry.sh/)
- [Viem Documentation](https://viem.sh/)

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

## 📄 License

This project is licensed under the MIT License.

## 🔗 Links

- Repository: https://github.com/ANAVHEOBA/ASSI
- Hardhat Project: [./hardhat-deployments](./hardhat-deployments)
- Forge Project: [./forge-deployments](./forge-deployments)
