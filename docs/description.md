# Blockchain-Based Invoice Financing System

## Architecture Overview

This system implements an invoice financing platform using Algorand blockchain technology. The architecture consists of a web interface, a blockchain orchestration API, and integration with Algorand network services.

## System Architecture

### Components

#### Frontend Layer
- **wallet-webui**: Web interface that allows users to interact with the system. Communicates directly with both the public indexer (for read operations) and the keo-blockchain-api (for write operations and business logic).

#### API Layer
- **keo-blockchain-api**: Core application that orchestrates blockchain operations and manages business logic. Acts as the bridge between external events and blockchain transactions.

#### External Services
- **public-indexer-api**: Public Algorand indexer service for querying blockchain state without authentication requirements.
- **algorand-network**: Algorand blockchain network where assets are minted, transferred, and burned.

#### Data Layer
- **blockchain-db**: Stores accounts and transactions data for quick access and auditing purposes.
- **gcp-wallet-keys-db**: Google Cloud KMS component that securely manages cryptographic keys for wallet operations.

### Component Interactions

1. The web UI queries blockchain state directly from the public indexer for read operations.
2. User actions that require blockchain transactions flow through keo-blockchain-api.
3. keo-blockchain-api interacts with algorand-network to execute on-chain operations.
4. The API maintains local state in blockchain-db for accounts and transactions.
5. Cryptographic operations are delegated to gcp-wallet-keys-db (KMS).

## Invoice Financing Flow

The system implements a four-phase workflow for invoice financing using tokenized assets on Algorand blockchain.

### Phase 1: Asset Creation (MINT)

**Trigger**: Invoice created notification

**Process**:
1. External system notifies keo-blockchain-api of a new invoice (1a)
2. API creates a new Algorand Standard Asset (ASA) representing the invoice (1b)
3. Asset is minted to Lender Account

**Result**: Tokenized invoice asset exists on blockchain

### Phase 2: Disbursement (TRANSFER)

**Trigger**: Invoice approval from dApp

**Process**:
1. Supplier approves invoice through dApp (2a)
2. API initiates opt-in transaction for Supplier Account to receive the asset (2b)
3. Asset is transferred from Lender Account to Supplier Account (2c)
4. API receives notification of successful transfer (2d)
5. Disbursement confirmation is stored in blockchain-db (3b)

**Result**: Supplier receives tokenized invoice and can access funds

### Phase 3: Withdrawal (WITHDRAW)

**Process**:
1. Asset is reserved/locked in Reserve Account representing supplier withdrawal (3c)

**Result**: Funds are withdrawn by supplier, asset remains as collateral

### Phase 4: Repayment (BURN)

**Trigger**: Repayment confirmation

**Process**:
1. External system confirms repayment received (4a)
2. API initiates opt-in for Lender Account to receive asset back (4b)
3. Asset is transferred from Reserve Account to Lender Account (4c)
4. Asset is destroyed/burned from circulation (4d)

**Result**: Invoice lifecycle complete, asset removed from blockchain

## Data Models

### Accounts
The system manages three types of blockchain accounts:
- **Lender Account**: Issues and burns invoice assets
- **Supplier Account**: Receives disbursement assets
- **Reserve Account**: Holds assets during withdrawal period

### Transactions
Records all blockchain operations:
- Asset creation (mint)
- Asset transfers (disbursement, repayment)
- Asset opt-ins
- Asset destruction (burn)

## Design Considerations

### Blockchain Choice
Algorand was selected for:
- Low transaction costs
- Fast finality
- Native asset support (ASA)
- Atomic transfers capability

### Security
- Private keys managed through Google Cloud KMS
- Opt-in mechanism prevents unsolicited asset transfers
- All blockchain operations auditable and immutable

### Scalability Concerns
- Sequential four-phase process may create bottlenecks for high-volume scenarios
- Each phase requires blockchain confirmation before proceeding
- Reserve account model may require liquidity management

### Operational Risks
1. **State synchronization**: blockchain-db must remain consistent with on-chain state
2. **Failed transactions**: No explicit error handling shown in flow
3. **Asset lifecycle**: Destroy operation (4d) occurs after transfer (4c), which seems inverted
4. **Opt-in timing**: Multiple opt-in operations suggest potential race conditions

## Integration Points

### External Event Sources
- Invoice creation system
- Invoice approval dApp
- Repayment confirmation system

### Blockchain Integration
- Read operations: Through public-indexer-api
- Write operations: Direct to algorand-network via SDK
- Event tracking: Notifications stored in blockchain-db

## Questions for Clarification

1. What happens if a blockchain transaction fails mid-flow?
2. How is the exchange rate between fiat and tokenized assets determined?
3. Is there a time limit for each phase?
4. Can suppliers withdraw partially or must it be full amount?
5. What prevents double-spending if Reserve Account is compromised?
6. How are transaction fees handled?
7. Is there a dispute resolution mechanism?