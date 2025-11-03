// SPDX-License-Identifier: MIT
pragma solidity ^0.8.0;

contract voter {
    mapping(address => mapping(uint => bool)) public votes;
    mapping(uint => uint) public voteCount;
    mapping(string => uint) public candidateList;
    string[] public candidateRegisterName;
    mapping(uint => bool) public idExist;

    struct PollBooth {
        string name;
        uint id;
        bool exists;
    }

    mapping(uint => PollBooth) public pollBooths;
    string[] public pollNames;
    uint[] public pollIds;

    // Add new Candidate
    function addCandidate(string memory nameCandidate, uint candidateId) public {
        require(!idExist[candidateId], "Candidate already exists");
        candidateList[nameCandidate] = candidateId;
        idExist[candidateId] = true;
        candidateRegisterName.push(nameCandidate);
    }

    function showCandidateList() public view returns (string[] memory, uint[] memory) {
        uint length = candidateRegisterName.length;
        uint[] memory idx = new uint[](length);
        for (uint i = 0; i < length; i++) {
            idx[i] = candidateList[candidateRegisterName[i]];
        }
        return (candidateRegisterName, idx);
    }

    // Poll Both Registration
    function createPollBooth(string memory pollName, uint pollid) public {
        require(!pollBooths[pollid].exists, "Poll booth already exists");
        pollBooths[pollid] = PollBooth(pollName, pollid, true);
        pollNames.push(pollName);
        pollIds.push(pollid);
    }

    function showPollBooths() public view returns (string[] memory, uint[] memory) {
        return (pollNames, pollIds);
    }

    // Voting
    function vote(uint pollId) public {
    require(pollBooths[pollId].exists, "Poll booth does not exist");
    require(voteCount[pollId] == 0, "Already voted in this poll");
    votes[msg.sender][pollId] = true;
    voteCount[pollId]++;
}


    function voteCount_Particular(uint pollId) public view returns (uint) {
        return voteCount[pollId];
    }
}