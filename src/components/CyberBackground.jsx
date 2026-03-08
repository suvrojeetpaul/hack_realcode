import { motion } from "framer-motion";

function CyberBackground() {
  return (
    <div className="fixed inset-0 -z-10 overflow-hidden">

      <motion.div
        animate={{ y: [0, 40, 0] }}
        transition={{ duration: 8, repeat: Infinity }}
        className="absolute w-[1200px] h-[1200px] bg-blue-500/10 blur-3xl rounded-full"
        style={{ top: "-300px", left: "-300px" }}
      />

      <motion.div
        animate={{ y: [0, -40, 0] }}
        transition={{ duration: 10, repeat: Infinity }}
        className="absolute w-[1000px] h-[1000px] bg-purple-500/10 blur-3xl rounded-full"
        style={{ bottom: "-300px", right: "-300px" }}
      />

    </div>
  );
}

export default CyberBackground;