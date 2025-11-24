import { useState } from 'react'
import './App.css'
import { ethers } from 'ethers';

const provider = typeof window !== 'undefined' && window.ethereum ? new ethers.providers.Web3Provider(window.ethereum) : null;
const ABI = [
  "function balanceOf(address owner) view returns (uint256)",
  "function decimals() view returns (uint8)",
  "function symbol() view returns (string)",
  "function transfer(address to, uint amount) returns (bool)",
  "event Transfer(address indexed from, address indexed to, uint amount)"
];
const CONTRACT_ADDRESS = "0xe7f1725E7734CE288F8367e1Bb143E90bb3F0512"; // replace after deploy

function App() {
  const [account, setAccount] = useState('')
  const [tokens, setTokens] = useState('no')
  const [signer, setSigner] = useState(null)
  const [contract, setContract] = useState(null)

  async function updateAccount() {
    if (!provider) {
      alert("No web3 provider detected. Install MetaMask and connect to hardhat network.");
      return;
    }
    const accounts = await provider.send('eth_requestAccounts', []);
    const account = accounts[0];
    setAccount(account);

    const signer = provider.getSigner();
    setSigner(signer);

    const contract = new ethers.Contract(CONTRACT_ADDRESS, ABI, signer);
    setContract(contract);

    if (contract){
      const tokens = await contract.balanceOf(account);
      setTokens(tokens.toString());
    }
  }

  async function transferToken(){
    const address = document.getElementById("address").value;
    const amount  = document.getElementById("amount").value;
    if (!contract || !signer) {
      alert("Connect your wallet first (Update Balance).");
      return;
    }
    const trx = await contract.connect(signer).transfer(address, amount);
    await trx.wait();
    updateAccount();
  }

  return (
    <>
      <h1>Token vending machine</h1>
      <h3>Current account {account} has {tokens} Tokens</h3>

      <button onClick={(e)=>{e.preventDefault(); updateAccount();}}>Update Balance</button>

      <div>
        <label>Send to:
          <input type="text" id="address"/>
        </label>

        <label>Amount:
          <input type="text" id="amount"/>
        </label>

        <button onClick={(e)=>{e.preventDefault(); transferToken();}}> Transfer </button>
      </div>
    </>
  )
}

export default App
