import { motion } from "framer-motion";

function Scanner(){

return(

<div className="relative h-2 w-full bg-gray-800 overflow-hidden rounded-lg mt-6">

<motion.div
animate={{x:["-100%","100%"]}}
transition={{repeat:Infinity,duration:2}}
className="absolute h-full w-1/3 bg-blue-400"
/>

</div>

);

}

export default Scanner;