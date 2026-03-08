import { useState } from "react";
import { analyzeTransactions } from "../services/api";

function FileUpload({ setResults, setError }) {

  const [file, setFile] = useState(null);
  const [loading, setLoading] = useState(false);

  const handleAnalyze = async () => {

    if (!file) {
      setError("Upload a CSV file first.");
      return;
    }

    try {

      setLoading(true);

      const data = await analyzeTransactions(file);

      setResults(data.suspicious_cards);

    } catch (err) {

      setError("Error analyzing dataset.");

    } finally {

      setLoading(false);

    }

  };

  return (

    <div className="text-center">

      <div className="border-2 border-dashed border-gray-600 p-10 rounded-xl mb-6 hover:border-blue-400 transition">

        <input
          type="file"
          accept=".csv"
          onChange={(e) => setFile(e.target.files[0])}
        />

        <p className="text-gray-400 mt-2">
          Upload transaction dataset (.csv)
        </p>

      </div>

      <button
        onClick={handleAnalyze}
        className="bg-blue-500 hover:bg-blue-600 px-8 py-3 rounded-lg glow transition"
      >

        {loading ? "Analyzing..." : "Run Fraud Detection"}

      </button>

    </div>

  );
}

export default FileUpload;