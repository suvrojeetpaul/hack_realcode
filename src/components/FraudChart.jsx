import {
  Chart as ChartJS,
  BarElement,
  CategoryScale,
  LinearScale,
  Tooltip,
  Legend
} from "chart.js";

import { Bar } from "react-chartjs-2";

ChartJS.register(
  BarElement,
  CategoryScale,
  LinearScale,
  Tooltip,
  Legend
);

function FraudChart({ results }) {

  const data = {
    labels: results.map((r) => r.card_number),
    datasets: [
      {
        label: "Unique IPs",
        data: results.map((r) => r.unique_ips),
        backgroundColor: "rgba(239,68,68,0.7)"
      }
    ]
  };

  return (

    <div className="glass p-6 rounded-xl mt-10">

      <h2 className="text-2xl mb-6">
        Fraud Risk Analytics
      </h2>

      <Bar data={data} />

    </div>

  );

}

export default FraudChart;