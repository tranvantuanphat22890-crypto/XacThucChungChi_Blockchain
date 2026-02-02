// SPDX-License-Identifier: MIT
pragma solidity ^0.8.20;

contract CertificateVerification {

    // =========================
    // 1. OWNER (ADMIN)
    // =========================
    address public owner;

    constructor() {
        owner = msg.sender;
    }

    modifier onlyOwner() {
        require(msg.sender == owner, "Only owner can perform this action");
        _;
    }

    // =========================
    // 2. STRUCT CERTIFICATE
    // =========================
    struct Certificate {
        string studentName;
        string course;
        uint256 issueDate;
        bool isValid;
    }

    // certId => Certificate
    mapping(string => Certificate) private certificates;

    // =========================
    // 3. EVENTS (LOG BLOCKCHAIN)
    // =========================
    event CertificateIssued(
        string certId,
        string studentName,
        string course,
        uint256 issueDate
    );

    event CertificateRevoked(
        string certId,
        uint256 revokeDate
    );

    // =========================
    // 4. ISSUE CERTIFICATE
    // =========================
    function issueCertificate(
        string memory certId,
        string memory studentName,
        string memory course
    )
        public
        onlyOwner
    {
        certificates[certId] = Certificate(
            studentName,
            course,
            block.timestamp,
            true
        );

        emit CertificateIssued(
            certId,
            studentName,
            course,
            block.timestamp
        );
    }

    // =========================
    // 5. VERIFY CERTIFICATE
    // =========================
    function verifyCertificate(string memory certId)
        public
        view
        returns (
            string memory studentName,
            string memory course,
            uint256 issueDate,
            bool isValid
        )
    {
        Certificate memory cert = certificates[certId];

        // Phân biệt: không tồn tại vs đã thu hồi
        require(cert.issueDate != 0, "Certificate does not exist");

        return (
            cert.studentName,
            cert.course,
            cert.issueDate,
            cert.isValid
        );
    }

    // =========================
    // 6. REVOKE CERTIFICATE
    // =========================
    function revokeCertificate(string memory certId)
        public
        onlyOwner
    {
        require(certificates[certId].issueDate != 0, "Certificate does not exist");

        certificates[certId].isValid = false;

        emit CertificateRevoked(
            certId,
            block.timestamp
        );
    }
}
