import { useLocation, Navigate, Link } from "react-router-dom";
import { HiPrinter, HiDownload, HiHome, HiCheckCircle } from "react-icons/hi";
import { generateCertificate } from "../utils/certificate";

export default function Confirmation() {
  const location = useLocation();
  const { name, registrationNumber } = location.state || {};

  // Redirect if accessed directly
  if (!name || !registrationNumber) {
    return <Navigate to="/register" replace />;
  }

  const handlePrint = () => window.print();

  const handleDownloadCertificate = () => {
    generateCertificate(name, registrationNumber);
  };

  return (
    <div className="min-h-screen bg-gray-50 pt-20 pb-10 px-4 flex items-center justify-center">
      <div className="max-w-lg w-full">

        {/* Card */}
        <div className="bg-white border rounded-lg p-6 shadow-sm text-center">

          {/* Icon */}
          <div className="flex justify-center mb-4 text-green-600">
            <HiCheckCircle size={50} />
          </div>

          {/* Title */}
          <h2 className="text-2xl font-bold text-gray-800 mb-2">
            Registration Confirmed!
          </h2>

          <p className="text-gray-600 mb-6">
            You are successfully registered for DEVCLASH 2026
          </p>

          {/* Name */}
          <div className="bg-gray-100 p-4 rounded-md mb-4">
            <p className="text-xs text-gray-500 mb-1">
              Participant Name
            </p>
            <p className="text-lg font-semibold text-gray-800">
              {name}
            </p>
          </div>

          {/* Registration Number */}
          <div className="bg-gray-100 p-4 rounded-md mb-4">
            <p className="text-xs text-gray-500 mb-1">
              Registration Number
            </p>
            <p className="text-xl font-bold text-blue-600">
              {registrationNumber}
            </p>
          </div>

          {/* Important Info */}
          <div className="bg-yellow-50 border border-yellow-200 p-4 rounded-md mb-6 text-left">
            <p className="text-sm font-semibold text-yellow-700 mb-2">
              Important Information
            </p>
            <ul className="text-sm text-gray-700 space-y-1">
              <li>• Save your registration number</li>
              <li>• Presentation Date: 14 April 2026</li>
              <li>• Download your certificate below</li>
            </ul>
          </div>

          {/* Buttons */}
          <div className="flex flex-col sm:flex-row gap-3">
            <button
              onClick={handlePrint}
              className="flex-1 flex items-center justify-center gap-2 px-4 py-2 border rounded-md text-gray-700 hover:bg-gray-100"
            >
              <HiPrinter size={18} />
              Print
            </button>

            <button
              onClick={handleDownloadCertificate}
              className="flex-1 flex items-center justify-center gap-2 bg-blue-600 text-white py-2 rounded-md hover:bg-blue-700"
            >
              <HiDownload size={18} />
              Download Certificate
            </button>
          </div>

          {/* Back */}
          <Link
            to="/"
            className="flex items-center justify-center gap-1 mt-5 text-sm text-gray-600 hover:text-blue-600"
          >
            <HiHome size={16} />
            Back to Home
          </Link>

        </div>
      </div>
    </div>
  );
}