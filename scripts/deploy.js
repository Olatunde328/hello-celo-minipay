const fs = require("fs");
const { ethers } = require("ethers");
require("dotenv").config();

async function main() {
 const abi = JSON.parse(
   fs.readFileSync(
   "./contracts_HelloCelo_sol_HelloCelo.abi",
   "utf8"
   )
 );

 const bytecode =
 "0x" +
 fs.readFileSync(
 "./contracts_HelloCelo_sol_HelloCelo.bin",
 "utf8"
 );

 const provider =
 new ethers.JsonRpcProvider(
 process.env.RPC_URL
 );

 const wallet =
 new ethers.Wallet(
 process.env.PRIVATE_KEY,
 provider
 );

 const factory =
 new ethers.ContractFactory(
 abi,
 bytecode,
 wallet
 );

 const contract =
 await factory.deploy();

 await contract.waitForDeployment();

 console.log(
 "DEPLOYED:",
 await contract.getAddress()
 );
}

main();
