const { ethers } = require("hardhat");
const { expect } = require("chai");

describe("Voter Smart Contract", function () {
  let Voter, voter, accounts;

  beforeEach(async function () {
    Voter = await ethers.getContractFactory("voter");
    voter = await Voter.deploy();
    accounts = await ethers.getSigners();
  });

  //Candidate Registration 
  describe("Candidate Registration", function () {
    it("should register a new candidate", async function () {
      await voter.addCandidate("Paras", 1);
      const [names, ids] = await voter.showCandidateList();

      expect(names[0]).to.equal("Paras");
      expect(Number(ids[0])).to.equal(1);
    });

    it("should revert on duplicate candidate ID", async function () {
      await voter.addCandidate("Paras", 1);
      await expect(voter.addCandidate("Alice", 1)).to.be.revertedWith("Already Exists");
    });

    it("should register multiple candidates successfully", async function () {
      await voter.addCandidate("Paras", 1);
      await voter.addCandidate("Alice", 2);
      await voter.addCandidate("Bob", 3);

      const [names, ids] = await voter.showCandidateList();

      expect(names).to.deep.equal(["Paras", "Alice", "Bob"]);
      expect(ids.map(Number)).to.deep.equal([1, 2, 3]);
    });
  });

  // Voting Process
  describe("Voting Process", function () {
    beforeEach(async function () {
      await voter.addCandidate("Paras", 1);
      await voter.addCandidate("Alice", 2);
    });

    it("should allow different users to vote for the same candidate", async function () {
      await voter.connect(accounts[1]).vote(1);
      await voter.connect(accounts[2]).vote(1);

      const count = await voter.voteCount_Particular(1);
      expect(count).to.equal(2);
    });

    it("should revert if the same user votes twice in the same poll", async function () {
      await voter.connect(accounts[1]).vote(1);
      await expect(voter.connect(accounts[1]).vote(1)).to.be.revertedWith("Has Already Vote");
    });

    it("should revert if the same user tries to vote for multiple candidates (if using global hasVoted)", async function () {
      await voter.connect(accounts[1]).vote(1);
      await expect(voter.connect(accounts[1]).vote(2)).to.be.revertedWith("You can't vote multiple times");
    });
  });

  // Poll Booth Management 
  describe("Poll Booth Management", function () {
    it("should create a new poll booth", async function () {
      await voter.createPollBooth("General Elections 2025", 1001);

      const [names, ids] = await voter.showPollBooths();
      expect(names[0]).to.equal("General Elections 2025");
      expect(Number(ids[0])).to.equal(1001);
    });

    it("should revert when creating duplicate poll booth IDs", async function () {
      await voter.createPollBooth("Local Poll", 200);
      await expect(voter.createPollBooth("Duplicate Poll", 200)).to.be.revertedWith(
        "Poll booth already exists"
      );
    });

    it("should return all created poll booths correctly", async function () {
      await voter.createPollBooth("Poll 1", 1);
      await voter.createPollBooth("Poll 2", 2);
      await voter.createPollBooth("Poll 3", 3);

      const [names, ids] = await voter.showPollBooths();
      expect(names).to.deep.equal(["Poll 1", "Poll 2", "Poll 3"]);
      expect(ids.map(Number)).to.deep.equal([1, 2, 3]);
    });
  });

  // Integration Tests 
  describe("Integrated Flow", function () {
    it("should allow full process: register → create poll → vote → count", async function () {
      // Register candidates
      await voter.addCandidate("Paras", 1);
      await voter.addCandidate("Alice", 2);

      // Create poll booth
      await voter.createPollBooth("Election 2025", 10);

      // Cast votes
      await voter.connect(accounts[1]).vote(10);
      await voter.connect(accounts[2]).vote(10);
      await voter.connect(accounts[3]).vote(10);

      // Validate total count
      const count = await voter.voteCount_Particular(10);
      expect(count).to.equal(3);
    });

    it("should revert vote if poll does not exist", async function () {
      await expect(voter.connect(accounts[1]).vote(99)).to.be.revertedWith("Poll booth does not exist");
    });
  });
});
