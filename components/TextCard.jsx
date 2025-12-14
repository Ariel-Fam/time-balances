import React from "react";

function TextCard({timeFrame, numberFrame, funFact}) {
    return ( 
        <div className="bg-white h-80 w-40 p-[1.5rem] flex flex-col items-center justify-center mr-4 mt-10 text-center rounded-md transition duration-1000 ease-in-out ">
            <p className="text-2xl mb-3" >{timeFrame}</p>

            <h1 className="text-3xl font-bold mb-7">{numberFrame}</h1>

            <p>{funFact}</p>
        </div>
     );
}

export default TextCard;