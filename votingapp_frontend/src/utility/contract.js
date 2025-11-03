import {ethers} from 'ethers';
import {BASIC_CONTRACT_ABI, CONTRACT_ADDRESS} from '../config';

export const getContract = async ()=>{
    if(!window.ethereum){
        return "Please install MetaMask!";
    }
    await window.ethereum.request({method: 'eth_requestAccounts'});
    // ethers v6 uses BrowserProvider instead of providers.Web3Provider
    const provider = new ethers.BrowserProvider(window.ethereum);
    const signer = await provider.getSigner();
    const contact = new ethers.Contract(
        CONTRACT_ADDRESS,
        BASIC_CONTRACT_ABI,
        signer
    );
    return contact;
};