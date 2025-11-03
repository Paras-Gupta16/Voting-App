# Quick Start Guide

## 🚀 How to Run Your Voting App

### Prerequisites Check
- ✅ Node.js installed
- ✅ MongoDB running (local or Atlas)
- ✅ Hardhat/Blockchain node ready

---

## 📋 Step-by-Step Instructions

### **Terminal 1: Start Blockchain Node**
```bash
cd C:\Users\paras\OneDrive\Desktop\Voting_App\votingapp_backend
npx hardhat node
```
**Keep this terminal open!** It runs your local blockchain.

---

### **Terminal 2: Start Backend Server**
```bash
cd C:\Users\paras\OneDrive\Desktop\Voting_App\votingapp_node_backend

# First time only - create .env file with:
# MONGODB_URI=mongodb://localhost:27017/votingapp
# RPC_URL=http://127.0.0.1:8545
# CONTRACT_ADDRESS=0x9fE46736679d2D9a65F0992F2272dE9f3c7fa6e0
# PRIVATE_KEY=your_private_key_here

npm install
npm start
```
**Keep this terminal open!** Backend should show: "Server is running on port 5000"

---

### **Terminal 3: Start Frontend**
```bash
cd C:\Users\paras\OneDrive\Desktop\Voting_App\votingapp_frontend

npm install
npm start
```
Browser will open at `http://localhost:3000` automatically!

---

## ⚙️ First Time Setup

### 1. Create Backend `.env` File

Create file: `votingapp_node_backend\.env`

```env
MONGODB_URI=mongodb://localhost:27017/votingapp
PORT=5000
RPC_URL=http://127.0.0.1:8545
CONTRACT_ADDRESS=0x9fE46736679d2D9a65F0992F2272dE9f3c7fa6e0
PRIVATE_KEY=0xe167a3e9fa4b95d71fd17b5e2860bba505eb32c94599011fd7bd552a04869214
```

**Note:** Update `CONTRACT_ADDRESS` with your deployed contract address.

---

## 🔗 Connect MetaMask

1. Open MetaMask
2. Add Network:
   - Network Name: `Localhost 8545`
   - RPC URL: `http://127.0.0.1:8545`
   - Chain ID: `31337`
   - Currency: `ETH`
3. Import account from Hardhat node (check Terminal 1 output)
4. Click "Connect Wallet" in the app

---

## ✅ Verify Everything Works

1. **Backend**: Visit `http://localhost:5000` - Should see "Voting App Backend is running"
2. **Frontend**: Visit `http://localhost:3000` - Should see the voting app
3. **Check Browser Console**: No connection errors

---

## 🐛 Common Issues

**Backend won't start:**
- MongoDB not running → Start MongoDB service
- Port 5000 in use → Change PORT in .env
- Missing .env file → Create it with values above

**Frontend can't connect:**
- Backend not running → Start backend first
- Wrong URL → Check `REACT_APP_API_URL` in frontend .env

**MetaMask issues:**
- Hardhat node not running → Start it first
- Wrong network → Switch to Localhost 8545 in MetaMask

---

## 📱 Using the App

1. **Candidates**: Add voting candidates
2. **Poll**: Create polls and vote
3. **Results**: View voting results

All actions go through your backend API!

