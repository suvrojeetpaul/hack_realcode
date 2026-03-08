import { ComposableMap, Geographies, Geography } from "react-simple-maps";

function IPMap() {

  return (

    <div className="glass p-6 rounded-xl mt-10">

      <h2 className="text-2xl mb-6">
        Global Fraud Activity
      </h2>

      <ComposableMap>

        <Geographies geography="https://raw.githubusercontent.com/deldersveld/topojson/master/world-countries.json">

          {({ geographies }) =>
            geographies.map((geo) => (

              <Geography
                key={geo.rsmKey}
                geography={geo}
                fill="#1e293b"
                stroke="#334155"
              />

            ))
          }

        </Geographies>

      </ComposableMap>

    </div>

  );

}

export default IPMap;