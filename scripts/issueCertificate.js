const hre = require("hardhat");

async function main() {
  const [owner] = await hre.ethers.getSigners();

  console.log("Using account:", owner.address);

  const contractAddress = "0x5FbDB2315678afecb367f032d93F642f64180aa3";

  const contract = await hre.ethers.getContractAt(
    "CertificateVerification",
    contractAddress
  );

  const tx = await contract.issueCertificate(
    "NCT219573",
    "Trần Văn Tuấn Phát",
    "kĩ sư CNTT"
  );

  await tx.wait();

  console.log("✅ Đã cấp chứng chỉ thành công!");
}

main().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});


