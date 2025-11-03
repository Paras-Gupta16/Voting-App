import { ethers } from 'ethers';
import dotenv from 'dotenv';
import fs from 'fs';
import path from 'path';
import dataUser from '../entity/savedHash.js';
import pollData from '../entity/pollRegistration.js';
dotenv.config();

// Environment variables
const RPC_URL = process.env.RPC_URL;
const CONTRACT_ADDRESS = process.env.CONTRACT_ADDRESS;
const PRIVATE_KEY = process.env.PRIVATE_KEY;

if (!RPC_URL || !CONTRACT_ADDRESS || !PRIVATE_KEY) {
    throw new Error("Please set RPC_URL, CONTRACT_ADDRESS, and PRIVATE_KEY in your .env file");
}


const abiPath = path.join('../votingapp_backend/artifacts/contracts/Voter.sol/voter.json');
if (!fs.existsSync(abiPath)) {
    throw new Error(`ABI file not found at ${abiPath}`);
}
const contractJSON = JSON.parse(fs.readFileSync(abiPath, 'utf8'));
const contractABI = contractJSON.abi;

const provider = new ethers.JsonRpcProvider(RPC_URL, { chainId: 31337, name: "localhost" });
const wallet = new ethers.Wallet(PRIVATE_KEY, provider);
const contract = new ethers.Contract(CONTRACT_ADDRESS, contractABI, wallet);



export const newRegistration = async (req, res) => {
    const { name, id } = req.body;
    try {
        const existingUser = await dataUser.findOne({ name: { $eq: name }, id: { $eq: id } });
        if (existingUser) {
            return res.status(409).send({ message: "Candidate already registered", existingUser });
        }
        const tx = await contract.addCandidate(name, id);
        await tx.wait();
        const newUser = new dataUser({ name, hash: tx.hash ,creationId:id});
        await newUser.save();

        res.status(200).send({
            message: "Candidate added successfully",
            User: name,
            txHash: tx.hash
        });

    } catch (err) {
        console.error("Error in newRegistration:", err);
        res.status(500).send({ error: err.message || "Internal Server Error" });
    }
};

export const pollRegistration = async(req,res)=>{
    const {pollName,pollId} = req.body;
    try{
        const tx = await contract.createPollBooth(pollName,pollId);
        await tx.wait();
        const newPoll = new pollData({pollName,pollId,hash:tx.hash});
        await newPoll.save();
        res.status(200).send({message:"Poll Booth Created Successfully",pollName,pollId,txHash:tx.hash});
    }catch(err){
        res.status(500).send({error:err.message||"Internal Server Error"});
    }
}



export const getAllVoters = async (req, res) => {
  try {
    const voterList = await contract.showCandidateList();
    const names = voterList[0];
    const ids = voterList[1];

    const formatted = names.map((name, index) => ({
      name,
      id: ids[index].toString(), // BigInt → string
    }));

    res.status(200).json({ candidates: formatted });
  } catch (err) {
    console.error("Error fetching voters:", err);
    res.status(500).json({ error: err.message || "Internal Server Error" });
  }
}

export const getPollBooths = async (req, res) => {
  try {
    const pollBoothList = await contract.showPollBooths();
    const names = pollBoothList[0];
    const ids = pollBoothList[1];

    const formatted = names.map((name, index) => ({
      pollName: name,
      pollId: ids[index].toString(),
    }));

    res.status(200).json({ pollBooths: formatted });
  } catch (err) {
    console.error("Error fetching poll booths:", err);
    res.status(500).json({ error: err.message || "Internal Server Error" });
  }
}

export const vote = async (req, res) => {
  const { voterId, pollId } = req.body;
  if (!voterId || !pollId) {
    return res.status(400).json({
      success: false,
      message: "Both voterId and pollId are required",
    });
  }

  try {
    console.log(`Voting started by ${voterId} for poll ${pollId}...`);
    const tx = await contract.vote(pollId);
    const receipt = await tx.wait();

    console.log("Vote transaction confirmed:", await receipt.transactionHash);

    res.status(200).json({
      success: true,
      message: "Vote recorded successfully",
      voterId,
      pollId,
      txHash: tx.hash,
      blockNumber: receipt.blockNumber,
      gasUsed: receipt.gasUsed.toString(),
    });

  } catch (err) {
    console.error("Vote Error:", err);

    // Handle smart contract reverts 
    if (err.reason?.includes("Has Already Vote")) {
      return res.status(400).json({
        success: false,
        message: "You have already voted for this candidate",
      });
    }

    if (err.reason?.includes("You can't vote multiple times")) {
      return res.status(400).json({
        success: false,
        message: "Duplicate voting is not allowed",
      });
    }

    res.status(500).json({
      success: false,
      message: "Failed to record vote",
      error: err.message || err.toString(),
    });
  }
};

