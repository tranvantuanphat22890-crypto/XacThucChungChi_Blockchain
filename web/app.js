const contractAddress = "0x5FbDB2315678afecb367f032d93F642f64180aa3";

const abi = [
  {
    "inputs": [
      { "internalType": "string", "name": "certId", "type": "string" }
    ],
    "name": "verifyCertificate",
    "outputs": [
      { "internalType": "string", "name": "studentName", "type": "string" },
      { "internalType": "string", "name": "course", "type": "string" },
      { "internalType": "uint256", "name": "issueDate", "type": "uint256" },
      { "internalType": "bool", "name": "isValid", "type": "bool" }
    ],
    "stateMutability": "view",
    "type": "function"
  }
];

async function verify() {
  const certId = document.getElementById("certId").value;
  const resultDiv = document.getElementById("result");

  if (!certId) {
    resultDiv.innerHTML = "❌ Vui lòng nhập mã chứng chỉ";
    return;
  }

  if (!window.ethereum) {
    resultDiv.innerHTML = "❌ Chưa cài MetaMask";
    return;
  }

  const provider = new ethers.BrowserProvider(window.ethereum);
  const signer = await provider.getSigner();
  const contract = new ethers.Contract(contractAddress, abi, signer);

  try {
    const cert = await contract.verifyCertificate(certId);

    const date = new Date(Number(cert[2]) * 1000);

    resultDiv.innerHTML = `
      <p><b>🎓 Sinh viên:</b> ${cert[0]}</p>
      <p><b>📘 Khóa học:</b> ${cert[1]}</p>
      <p><b>📅 Ngày cấp:</b> ${date.toLocaleDateString()}</p>
      <p><b>Trạng thái:</b> ${cert[3] ? "✅ Hợp lệ" : "❌ Đã thu hồi"}</p>
    `;
  } catch (err) {
    console.error(err);
    resultDiv.innerHTML = "❌ Không tìm thấy chứng chỉ";
  }
}
