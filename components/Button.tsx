import React from "react";

interface ButtonProps {
  timeFrame: string;
  onClick?: () => void;
}

export default function Button({timeFrame, onClick}: ButtonProps) {
    return ( 
        <button onClick={onClick} className="bg-white text-blue-400 shadow-xs p-4 rounded-md mt-20 mr-4 hover:bg-blue-800 hover:scale-110 transition transform ease-in-out duration-500   ">{timeFrame}</button>
     );
}

