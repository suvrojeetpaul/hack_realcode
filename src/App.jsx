import { useState } from "react";

import Navbar from "./components/Navbar";
import CyberBackground from "./components/CyberBackground";
import Scanner from "./components/Scanner";

import FileUpload from "./components/FileUpload";
import FraudChart from "./components/FraudChart";
import RiskMeter from "./components/RiskMeter";

import CSVPreview from "./components/CSVPreview";
import IPMap from "./components/IPMap";
import ResultsTable from "./components/ResultsTable";

function App() {

  const [results, setResults] = useState([]);
  const [error, setError] = useState("");

  return (

    <div className="min-h-screen p-10 text-white">

      {/* animated background */}
      <CyberBackground />

      {/* navbar */}
      <Navbar />

      {/* scanning animation */}
      <Scanner />

      {/* ===== DASHBOARD CARDS ===== */}

      <div className="grid-perfect section">

        <div className="neon-card p-6">

          <h2 className="text-gray-400">
            Suspicious Cards
          </h2>

          <p className="text-4xl text-red-400 font-bold mt-2">
            {results.length}
          </p>

        </div>

        <div className="neon-card p-6">

          <h2 className="text-gray-400">
            Monitoring Status
          </h2>

          <p className="text-3xl text-green-400 font-bold mt-2">
            ACTIVE
          </p>

        </div>

        <div className="neon-card p-6">

          <h2 className="text-gray-400">
            Threat Level
          </h2>

          <p className="text-3xl text-yellow-400 font-bold mt-2">
            MODERATE
          </p>

        </div>

      </div>

      {/* ===== FILE UPLOAD ===== */}

      <div className="neon-card p-8 section">

        <FileUpload
          setResults={setResults}
          setError={setError}
        />

        {error && (
          <p className="text-red-500 mt-4">
            {error}
          </p>
        )}

      </div>

      {/* ===== ANALYTICS ===== */}

      <div className="grid md:grid-cols-2 gap-8 section">

        <RiskMeter results={results} />

        <FraudChart results={results} />

      </div>

      {/* ===== CSV PREVIEW ===== */}

      <div className="section">
        <CSVPreview />
      </div>

      {/* ===== GLOBAL MAP ===== */}

      <div className="section">
        <IPMap />
      </div>

      {/* ===== RESULTS TABLE ===== */}

      <div className="section">
        <ResultsTable results={results} />
      </div>

    </div>

  );
}

export default App;