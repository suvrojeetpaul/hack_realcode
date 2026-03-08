import { RadialBarChart, RadialBar } from "recharts";

function RiskMeter({ results }) {

  const risk = results.length * 20;

  const data = [
    {
      name: "Risk",
      value: risk
    }
  ];

  return (

    <div className="glass p-6 rounded-xl">

      <h2 className="text-xl mb-4">
        Fraud Risk Level
      </h2>

      <RadialBarChart
        width={250}
        height={250}
        innerRadius="60%"
        outerRadius="100%"
        data={data}
        startAngle={180}
        endAngle={0}
      >

        <RadialBar
          dataKey="value"
          fill="#ef4444"
        />

      </RadialBarChart>

      <p className="text-center text-red-400 text-2xl font-bold">
        {risk}%
      </p>

    </div>

  );
}

export default RiskMeter;