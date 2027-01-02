
/* =====================================
   QR CODE GENERATOR
   Author: Shaidur Rahman Siam
===================================== */

// DOM Elements
const qrInput = document.getElementById("qr-input");

const generateBtn = document.getElementById("generate-btn");
const clearBtn = document.getElementById("clear-btn");
const downloadBtn = document.getElementById("download-btn");
const copyBtn = document.getElementById("copy-btn");

const qrResult = document.getElementById("qr-result");
const qrCodeContainer = document.getElementById("qr-code");

const qrSize = document.getElementById("qr-size");
const qrColor = document.getElementById("qr-color");
const bgColor = document.getElementById("bg-color");

const statusMessage = document.getElementById("status-message");


// =====================================
// SHOW STATUS MESSAGE
// =====================================

function showMessage(message, type) {
    statusMessage.textContent = message;
    statusMessage.className = type;
}

function clearMessage() {
    statusMessage.textContent = "";
    statusMessage.className = "";
}


// =====================================
// GENERATE QR CODE
// =====================================

generateBtn.addEventListener("click", function () {

    const text = qrInput.value.trim();

    // Validate empty input
    if (text === "") {
        showMessage("Please enter some text or a URL!", "error");
        return;
    }

    // Check QR library
    if (typeof QRCode === "undefined") {
        showMessage(
            "QR Code library failed to load. Check your internet connection.",
            "error"
        );
        return;
    }

    // Get customization values
    const selectedSize = Number(qrSize.value);
    const selectedColor = qrColor.value;
    const selectedBackground = bgColor.value;

    // Clear previous QR code
    qrCodeContainer.innerHTML = "";

    try {

        // Generate new QR code
        new QRCode(qrCodeContainer, {
            text: text,
            width: selectedSize,
            height: selectedSize,
            colorDark: selectedColor,
            colorLight: selectedBackground,
            correctLevel: QRCode.CorrectLevel.H
        });

        // Show result
        qrResult.style.display = "block";

        showMessage(
            "QR Code generated successfully!",
            "success"
        );

    } catch (error) {

        qrCodeContainer.innerHTML = "";

        showMessage(
            "Something went wrong while generating the QR code.",
            "error"
        );

        console.error("QR Generation Error:", error);
    }
});


// =====================================
// DOWNLOAD QR CODE
// =====================================

downloadBtn.addEventListener("click", function () {

    const canvas = qrCodeContainer.querySelector("canvas");

    if (!canvas) {
        showMessage(
            "Please generate a QR Code first!",
            "error"
        );
        return;
    }

    try {

        const link = document.createElement("a");

        link.href = canvas.toDataURL("image/png");
        link.download = "my-qr-code.png";

        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);

        showMessage(
            "QR Code downloaded successfully!",
            "success"
        );

    } catch (error) {

        showMessage(
            "Unable to download the QR Code.",
            "error"
        );

        console.error("Download Error:", error);
    }
});


// =====================================
// COPY TEXT
// =====================================

copyBtn.addEventListener("click", async function () {

    const text = qrInput.value.trim();

    if (text === "") {
        showMessage(
            "Nothing to copy! Please enter some text.",
            "error"
        );
        return;
    }

    try {

        await navigator.clipboard.writeText(text);

        showMessage(
            "Text copied successfully!",
            "success"
        );

    } catch (error) {

        showMessage(
            "Unable to copy. Check your browser permissions.",
            "error"
        );

        console.error("Copy Error:", error);
    }
});


// =====================================
// CLEAR EVERYTHING
// =====================================

clearBtn.addEventListener("click", function () {

    qrInput.value = "";

    qrCodeContainer.innerHTML = "";

    qrResult.style.display = "none";

    clearMessage();

    qrInput.focus();
});


// =====================================
// CLEAR OLD MESSAGE WHEN USER TYPES
// =====================================

qrInput.addEventListener("input", function () {
    clearMessage();
});
