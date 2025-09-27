const web3 = new Web3(window.ethereum);
// !!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!
const contractAddress = ""; 
// npx hardhat run scripts/deploy.js --network localhost

const contractAbi = [
    {
      "inputs": [],
      "name": "Count",
      "outputs": [
        {
          "internalType": "uint256",
          "name": "",
          "type": "uint256"
        }
      ],
      "stateMutability": "nonpayable",
      "type": "function"
    },
    {
      "inputs": [],
      "name": "decrement",
      "outputs": [
        {
          "internalType": "uint256",
          "name": "",
          "type": "uint256"
        }
      ],
      "stateMutability": "nonpayable",
      "type": "function"
    },
    {
      "inputs": [],
      "name": "getCount",
      "outputs": [
        {
          "internalType": "uint256",
          "name": "",
          "type": "uint256"
        }
      ],
      "stateMutability": "view",
      "type": "function"
    },
    {
      "inputs": [],
      "name": "increment",
      "outputs": [],
      "stateMutability": "nonpayable",
      "type": "function"
    },
    {
      "inputs": [
        {
          "internalType": "uint256",
          "name": "value",
          "type": "uint256"
        }
      ],
      "name": "setCount",
      "outputs": [],
      "stateMutability": "nonpayable",
      "type": "function"
    }
  ]

const contract = new web3.eth.Contract(contractAbi, contractAddress);

document.addEventListener("DOMContentLoaded", ()=>{
    const connectionButton = document.getElementById("connectButton");
    connectionButton.addEventListener("click", connectWallet);
})

async function getAccounts() {
    const accounts = await window.ethereum.request({
        "method": "eth_requestAccounts",
        "params": []   
    }).catch((err) => {
        if (err.code === 4001) {
            console.warn("Please connect to MetaMask");
        } else {
            console.log(err);
        }
    })
    return accounts;
}

function drawAccountInfo(account){
    const accountInfoLabel = document.getElementById("accountInfoLabel");
    accountInfoLabel.textContent = account;
    accountInfoLabel.style.color='darkgreen';
}

async function connectWallet(){
    if(window.ethereum){
        const accounts = await getAccounts();
        console.log(accounts);
        drawAccountInfo(accounts[0]);

        // contract.methods.getCount().call().then((result)=>{
        //     console.log("Contract count: ", result);
        // }).catch((err)=>{
        //     console.error("Error:", err);
        // })

        // const contractCount = await contract.methods.getCount().call();
        // alert(`Contract count: ${contractCount}`);
        // await contract.methods.setCount(100).send({from:accounts[0]})
        // alert(`Contract count: ${await contract.methods.getCount().call()}`);
    
      } else {
        console.log("No web3 provider detected");
    }
}

// -----------------Counter---------------------

async function updateCounterDisplay() {
    const value = await contract.methods.getCount().call();
    document.getElementById("counterDisplay").textContent = value;
}

async function setCounter() {
    const accounts = await getAccounts();
    if (!accounts || !accounts.length) return;

    const newValue = document.getElementById("newValueInput").value;
    if (newValue === "") return alert("Enter input value");

    await contract.methods.setCount(newValue).send({ from: accounts[0] });
    updateCounterDisplay();
}

async function incrementCounter() {
    const accounts = await getAccounts();
    if (!accounts || !accounts.length) return;

    await contract.methods.increment().send({ from: accounts[0] });
    updateCounterDisplay();
}

async function decrementCounter() {
    const accounts = await getAccounts();
    if (!accounts || !accounts.length) return;

    await contract.methods.decrement().send({ from: accounts[0] });
    updateCounterDisplay();
}

document.addEventListener("DOMContentLoaded", () => {
    document.getElementById("connectButton").addEventListener("click", connectWallet);
    document.getElementById("setButton").addEventListener("click", setCounter);
    document.getElementById("incrementButton").addEventListener("click", incrementCounter);
    document.getElementById("decrementButton").addEventListener("click", decrementCounter);
});