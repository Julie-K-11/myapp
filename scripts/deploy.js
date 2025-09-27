const { ethers } = require("hardhat");

async function deploy() {
    const factory = await ethers.getContractFactory("Counter");

    const contract = await factory.deploy();

    await contract.waitForDeployment();

    console.log("Contract deployed at:", await contract.getAddress());
}

deploy().catch((err) => {
    console.error(err);
    process.exitCode = -1;
});
