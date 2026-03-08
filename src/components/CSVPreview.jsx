import { useState } from "react";
import Papa from "papaparse";

function CSVPreview() {

  const [rows,setRows]=useState([]);

  const handleFile=(file)=>{

    Papa.parse(file,{
      header:true,
      complete:(result)=>{
        setRows(result.data.slice(0,5));
      }
    });

  };

  return(

    <div className="glass p-6 rounded-xl mb-10">

      <h2 className="text-xl mb-4">
        CSV Preview
      </h2>

      <input
        type="file"
        accept=".csv"
        onChange={(e)=>handleFile(e.target.files[0])}
      />

      <table className="mt-4 w-full text-sm">

        <tbody>

        {rows.map((row,i)=>(
          <tr key={i} className="border-b border-gray-700">

            {Object.values(row).map((v,j)=>(
              <td key={j} className="p-2">
                {v}
              </td>
            ))}

          </tr>
        ))}

        </tbody>

      </table>

    </div>

  );

}

export default CSVPreview;