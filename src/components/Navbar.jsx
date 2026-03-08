import { ShieldAlert } from "lucide-react";

function Navbar() {

  return (

    <div className="flex justify-between items-center mb-10">

      <div className="flex items-center gap-3">

        <ShieldAlert size={32} className="text-red-400"/>

        <h1 className="text-2xl font-bold">
          Fraud Intelligence
        </h1>

      </div>

      <p className="text-gray-400">
        Real-Time Monitoring System
      </p>

    </div>

  );

}

export default Navbar;