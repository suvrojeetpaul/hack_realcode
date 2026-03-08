function ResultsTable({ results }) {

  if (!results || results.length === 0) {

    return (
      <p className="text-center text-gray-400">
        No suspicious activity detected yet.
      </p>
    );

  }

  return (

    <div className="glass p-8 rounded-xl">

      <h2 className="text-2xl mb-6">
        Suspicious Card Activity
      </h2>

      <table className="w-full text-left">

        <thead>

          <tr className="border-b border-gray-700">

            <th className="p-3">Card Number</th>
            <th className="p-3">Transactions</th>
            <th className="p-3">Unique IPs</th>
            <th className="p-3">Risk</th>

          </tr>

        </thead>

        <tbody>

          {results.map((card, index) => (

            <tr
              key={index}
              className="border-b border-gray-800 hover:bg-red-900/30 transition"
            >

              <td className="p-3">{card.card_number}</td>
              <td className="p-3">{card.transactions}</td>
              <td className="p-3">{card.unique_ips}</td>

              <td className="p-3 text-red-400 font-bold">
                HIGH
              </td>

            </tr>

          ))}

        </tbody>

      </table>

    </div>

  );
}

export default ResultsTable;