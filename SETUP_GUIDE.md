# Voting App - Setup & Run Guide

## Prerequisites

1. **Node.js** (v14 or higher) - [Download](https://nodejs.org/)
2. **MongoDB** - Either:
   - Local MongoDB installation, OR
   - MongoDB Atlas account (free tier works)
3. **Hardhat/Blockchain Node** - Your local blockchain or testnet node
4. **MetaMask** browser extension (for frontend)

---

## Step 1: Backend Setup

### 1.1 Navigate to backend directory
```bash
cd votingapp_node_backend
```

### 1.2 Install dependencies
```bash
npm install
```

### 1.3 Create `.env` file
Create a `.env` file in `votingapp_node_backend` directory with:

```env
# MongoDB Connection
MONGODB_URI=mongodb://localhost:27017/votingapp
# OR use MongoDB Atlas:
# MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/votingapp

# Server Port (optional, defaults to 5000)
PORT=5000

# Blockchain Configuration
RPC_URL=http://127.0.0.1:8545
CONTRACT_ADDRESS=0x9fE46736679d2D9a65F0992F2272dE9f3c7fa6e0
PRIVATE_KEY=your_private_key_here
```

**Important Notes:**
- Replace `MONGODB_URI` with your actual MongoDB connection string
- Replace `RPC_URL` with your blockchain RPC endpoint (Hardhat default: `http://127.0.0.1:8545`)
- Replace `CONTRACT_ADDRESS` with your deployed contract address
- Replace `PRIVATE_KEY` with a wallet private key that has funds for transactions

### 1.4 Start MongoDB (if using local)
```bash
# If MongoDB is installed locally, start it:
# Windows: Check MongoDB service is running
# Mac/Linux: mongod
```

### 1.5 Start your blockchain node
```bash
# In another terminal, navigate to your Hardhat backend:
cd votingapp_backend

# Start Hardhat node:
npx hardhat node
# This will start a local blockchain on http://127.0.0.1:8545
```

### 1.6 Deploy your contract (if not already deployed)
```bash
# In votingapp_backend directory:
npx hardhat run scripts/VoterDeploy.js --network localhost

# Copy the deployed contract address and update CONTRACT_ADDRESS in .env
```

### 1.7 Start the backend server
```bash
# Back in votingapp_node_backend directory:
npm start

# You should see:
# "MongoDb connected"
# "Server is running on port 5000"
```

---

## Step 2: Frontend Setup

### 2.1 Navigate to frontend directory
Open a **new terminal** and:
```bash
cd votingapp_frontend
```

### 2.2 Install dependencies
```bash
npm install
```

### 2.3 Create `.env` file (Optional)
Create a `.env` file in `votingapp_frontend` directory if you want to customize the backend URL:

```env
REACT_APP_API_URL=http://localhost:5000
```

(Defaults to `http://localhost:5000` if not set)

### 2.4 Start the frontend
```bash
npm start
```

The React app will open automatically at `http://localhost:3000`

---

## Step 3: Connect MetaMask

1. Open MetaMask in your browser
2. Connect to your local network:
   - Network Name: `Localhost 8545`
   - RPC URL: `http://127.0.0.1:8545`
   - Chain ID: `31337` (Hardhat default)
   - Currency Symbol: `ETH`
3. Import an account from Hardhat (check the accounts printed when you ran `npx hardhat node`)
4. In the frontend, click "Connect Wallet" in the navbar

---

## Running Order

1. **Start MongoDB** (if local)
2. **Start Hardhat node** (`npx hardhat node`)
3. **Deploy contract** (if needed)
4. **Start backend** (`npm start` in `votingapp_node_backend`)
5. **Start frontend** (`npm start` in `votingapp_frontend`)

---

## Quick Start Commands

### Terminal 1 - Blockchain
```bash
cd votingapp_backend
npx hardhat node
```

### Terminal 2 - Backend
```bash
cd votingapp_node_backend
npm start
```

### Terminal 3 - Frontend
```bash
cd votingapp_frontend
npm start
```

---

## Troubleshooting

### Backend won't start
- Check MongoDB is running and accessible
- Verify `.env` file exists and has correct values
- Check if port 5000 is already in use

### Frontend can't connect to backend
- Verify backend is running on port 5000
- Check browser console for CORS errors
- Verify `REACT_APP_API_URL` in frontend `.env` matches backend URL

### MetaMask connection issues
- Make sure Hardhat node is running
- Verify network settings in MetaMask
- Check that you're using the correct chain ID (31337 for Hardhat)

### Contract not found
- Verify contract is deployed to the address in `CONTRACT_ADDRESS`
- Check that Hardhat node is running and accessible
- Re-deploy contract if needed

---

## Testing the Application

1. **Create a Candidate:**
   - Go to "Candidates" page
   - Enter name and ID
   - Click "Add"

2. **Create a Poll:**
   - Go to "Poll" page
   - Enter poll name and ID
   - Click "Create"

3. **Cast a Vote:**
   - Enter voter/candidate ID
   - Click "Vote" on a poll card

4. **View Results:**
   - Go to "Results" page
   - See vote counts for each poll

---

## Production Deployment

For production, you'll need to:
1. Update `CONTRACT_ADDRESS` to your production contract
2. Update `RPC_URL` to your production RPC endpoint
3. Use a production MongoDB instance
4. Set `REACT_APP_API_URL` to your production backend URL
5. Build the frontend: `npm run build` in `votingapp_frontend`

