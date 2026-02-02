const hre = require("hardhat");

async function main() {
  const contractAddress = "0x5FbDB2315678afecb367f032d93F642f64180aa3";

  const contract = await hre.ethers.getContractAt(
    "CertificateVerification",
    contractAddress
  );

  const result = await contract.verifyCertificate("CERT001");

  console.log("🎓 Student Name:", result[0]);
  console.log("📘 Course:", result[1]);
  console.log("📅 Issue Date:", new Date(Number(result[2]) * 1000));
  console.log("✅ Valid:", result[3]);
}

main().catch(console.error);
