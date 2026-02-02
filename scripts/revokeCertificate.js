const hre = require("hardhat");

async function main() {
  const contractAddress = "0x5FbDB2315678afecb367f032d93F642f64180aa3";

  const contract = await hre.ethers.getContractAt(
    "CertificateVerification",
    contractAddress
  );

  const tx = await contract.revokeCertificate("CERT001");
  await tx.wait();

  console.log("❌ Đã thu hồi chứng chỉ");
}

main().catch(console.error);
