import { useState } from "react";
import { QRCodeCanvas } from "qrcode.react";
import { FiDownload, FiCopy, FiCheck, FiX } from "react-icons/fi";
import { BsQrCode } from "react-icons/bs";

function ACSQRGenerator() {
  const [inputText, setInputText] = useState("");
  const [copied, setCopied] = useState(false);

  const handleDownload = () => {
    const canvas = document.querySelector("canvas");
    if (!canvas) return;
    const pngUrl = canvas.toDataURL("image/png").replace("image/png", "image/octet-stream");
    const link = document.createElement("a");
    link.href = pngUrl;
    link.download = "qr-code.png";
    link.click();
  };

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(inputText);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch (err) {
      console.error("Copy failed", err);
    }
  };

  const handleClear = () => {
    setInputText("");
  };

  return (
   <div className="min-h-screen w-full flex items-center justify-center" style={{ background: "linear-gradient(135deg, #0C652F, #3EB14C)" }}>
      <div className="w-full max-w-md p-8 bg-white rounded-3xl shadow-lg flex flex-col items-center">

        {/* Header */}
        <div className="flex flex-col items-center mb-6">
         <div className="mb-2">
  <img
    src="/ACS LOGO.jpg"
    alt="ACS Logo"
    className="w-40 h-40 object-contain rounded-full"
  />
</div>
          <h1 className="text-xl font-semibold text-gray-800 mb-1">ACS QR Generator</h1>
          <p className="text-sm text-gray-500">Enter the text or URL to generate a QR code</p>
        </div>

        {/* Textarea */}
        <textarea
          value={inputText}
          onChange={(e) => setInputText(e.target.value)}
          placeholder="Type your URL here"
          rows={3}
          className="w-full mb-5 px-4 py-3 bg-gray-50 border border-gray-200 rounded-lg focus:ring-2 focus:ring-green-400 outline-none resize-none text-gray-700 placeholder-gray-400 shadow-sm transition duration-300"
        />

        {/* QR Display */}
        <div className="mb-5 flex items-center justify-center w-full">
          <div className="bg-white border border-gray-200 rounded-xl shadow-sm flex items-center justify-center p-4 min-h-[200px] w-full">
            {inputText.trim() ? (
              <QRCodeCanvas value={inputText} size={200} className="rounded" />
            ) : (
              <BsQrCode className="w-16 h-16 text-gray-300" />
            )}
          </div>
        </div>

        {/* Buttons */}
        <div className="flex sm:flex-row flex-col w-full gap-3 mb-2">

          <button
            onClick={handleDownload}
            disabled={!inputText.trim()}
            className="flex-1 flex items-center justify-center gap-2 px-4 py-2 bg-green-500 text-white rounded-lg hover:bg-green-600 disabled:bg-gray-200 disabled:text-gray-400 disabled:cursor-not-allowed transition cursor-pointer"
          >
            <FiDownload className="w-4 h-4" />
            Download
          </button>

          <button
            onClick={handleCopy}
            disabled={!inputText.trim()}
            className="flex-1 flex items-center justify-center gap-2 px-4 py-2 bg-green-500 text-white rounded-lg hover:bg-green-600 disabled:bg-gray-200 disabled:text-gray-400 disabled:cursor-not-allowed transition cursor-pointer"
          >
            {copied ? <FiCheck className="w-4 h-4 text-white" /> : <FiCopy className="w-4 h-4" />}
            {copied ? "Copied!" : "Copy"}
          </button>

          <button
            onClick={handleClear}
            disabled={!inputText.trim()}
            className="flex-1 flex items-center justify-center gap-2 px-4 py-2 bg-red-500 text-white rounded-lg hover:bg-red-600 disabled:bg-gray-200 disabled:text-gray-400 disabled:cursor-not-allowed transition cursor-pointer"
          >
            <FiX className="w-4 h-4" />
            Clear
          </button>

        </div>
      </div>
    </div>
  );
}

export default ACSQRGenerator;