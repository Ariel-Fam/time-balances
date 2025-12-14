"use client"
import Image from "next/image";
import Header from "@/components/Header";
import Button from "@/components/Button"
import TextCard from "@/components/TextCard";
import {useRef, useState} from "react";




export default function Home() {


  const [activeButton, setActiveButton] = useState(false)

  const buttonTimeFrames = {
    week: "1 Week",
    month: "1 Month",
    year: "1 Year",
    decade: "10 Years"
  
  }

  const weekValues = {

    timeText: {
      days: "days",
      hours: "hours",
      minutes: "minutes",
      seconds: "seconds"
    },

    data: {
      days: 7,
      hours: 168,
      minutes: 10080,
      seconds: 604800

    },

    funFact:{
      days: "Almost a fortnight!",
      hours: "Enough time for a good road trip.",
      minutes: "Plenty of minutes for mindful moments.",
      seconds: "Seems like a lot when you're waiting!",
    },

      
    }

    const monthValues = {

    timeText: {
      days: "days",
      hours: "hours",
      minutes: "minutes",
      seconds: "seconds"
    },

    data: {
      days: 30.4,
      hours: 731,
      minutes: 43830,
      seconds: 2629800

    },

    funFact:{
      days: "Roughly 1/12th of a year.",
      hours: "That's over 700 hours!",
      minutes: "Imagine all the songs you could listen to!",
      seconds: "Millions of moments passing by.",
    },

      
    }

    const yearValues = {

    timeText: {
      days: "days",
      hours: "hours",
      minutes: "minutes",
      seconds: "seconds"
    },

    data: {
      days: 365,
      hours: 8760,
      minutes: 525600,
      seconds: 31536000

    },

    funFact:{
      days: "One trip around the sun!",
      hours: "Almost 9,000 hours of experiences.",
      minutes: "Over half a million minutes.",
      seconds: "Over 30 million seconds!",
    },

      
    }

    const decadeValues = {

    timeText: {
      days: "days",
      hours: "hours",
      minutes: "minutes",
      seconds: "seconds"
    },

    data: {
      days: 3650,
      hours: 87600,
      minutes: 5256000,
      seconds: 315360000

    },

    funFact:{
      days: "A full decade!",
      hours: "Wow, that's nearly 90,000 hours.",
      minutes: "Over 5 million minutes!",
      seconds: "Over 300 million seconds ticking away.",
    },

      
    }

  

  const weekRef = useRef<HTMLDivElement>(null);

  const monthRef = useRef<HTMLDivElement>(null);

  const yearRef = useRef<HTMLDivElement>(null);

  const decadeRef = useRef<HTMLDivElement>(null);

  const showWeek = () => {
    if (!weekRef.current) return;

    if (weekRef.current.classList.contains("hidden")){
      weekRef.current.classList.remove("hidden")
      weekRef.current.classList.add("show");

    }

    

    if(monthRef.current?.classList.contains("show")){
      monthRef.current.classList.remove("show")
      monthRef.current.classList.add("hidden")
    }


    if(yearRef.current?.classList.contains("show")){
      yearRef.current.classList.remove("show")
      yearRef.current.classList.add("hidden")
    }
    
    if(decadeRef.current?.classList.contains("show")){
      decadeRef.current.classList.remove("show")
      decadeRef.current.classList.add("hidden")
    }

  };

  const showMonth = () => {

    if (!monthRef.current) return;

    if (monthRef.current.classList.contains("hidden")){
      monthRef.current.classList.remove("hidden");
      monthRef.current.classList.add("show");
    }

    if(weekRef.current?.classList.contains("show")){
      weekRef.current.classList.remove("show")
      weekRef.current.classList.add("hidden")
    }

    if(yearRef.current?.classList.contains("show")){
      yearRef.current.classList.remove("show")
      yearRef.current.classList.add("hidden")
    }

    if(decadeRef.current?.classList.contains("show")){
      decadeRef.current.classList.remove("show")
      decadeRef.current.classList.add("hidden")
    }
  }

  const showYear = () => {

    if (!yearRef.current) return;

    if (yearRef.current.classList.contains("hidden")){
      yearRef.current.classList.remove("hidden");
      yearRef.current.classList.add("show");
    }

    if(weekRef.current?.classList.contains("show")){
      weekRef.current.classList.remove("show")
      weekRef.current.classList.add("hidden")
    }

    if(monthRef.current?.classList.contains("show")){
      monthRef.current.classList.remove("show")
      monthRef.current.classList.add("hidden")
    }

    if(decadeRef.current?.classList.contains("show")){
      decadeRef.current.classList.remove("show")
      decadeRef.current.classList.add("hidden")
    }
  }
  

  const showDecade = () => {

    if (!decadeRef.current) return;

    if (decadeRef.current.classList.contains("hidden")){
      decadeRef.current.classList.remove("hidden");
      decadeRef.current.classList.add("show");
    }

    if(weekRef.current?.classList.contains("show")){
      weekRef.current.classList.remove("show")
      weekRef.current.classList.add("hidden")
    }

    if(monthRef.current?.classList.contains("show")){
      monthRef.current.classList.remove("show")
      monthRef.current.classList.add("hidden")
    }

    if(yearRef.current?.classList.contains("show")){
      yearRef.current.classList.remove("show")
      yearRef.current.classList.add("hidden")
    }
  }

  //Keys

  type Key = keyof typeof weekValues.timeText; 
  const keys = Object.keys(weekValues.timeText) as Key[];
  

  return (
    <div>

      <Header />
      
      <div className="flex flex-row items-center justify-center">
        <Button onClick={showWeek} timeFrame={buttonTimeFrames.week} />
        <Button onClick={showMonth} timeFrame={buttonTimeFrames.month} />
        <Button onClick={showYear} timeFrame={buttonTimeFrames.year} />
        <Button onClick={showDecade} timeFrame={buttonTimeFrames.decade} />



      
      </div>


      <div className="hidden flex flex-row justify-center" ref={weekRef} >

        
      {keys.map((k) =>(

        <TextCard key={k}
        timeFrame={weekValues.timeText[k]}
        numberFrame={weekValues.data[k]}
        funFact={weekValues.funFact[k]}
        
        />
      ))}
        


      </div>


      <div className="hidden flex flex-row justify-center" ref={monthRef} >

        
      {keys.map((k) =>(

        <TextCard key={k}
        timeFrame={monthValues.timeText[k]}
        numberFrame={monthValues.data[k]}
        funFact={monthValues.funFact[k]}
        
        />
      ))}
        


      </div>

      <div className="hidden flex flex-row justify-center" ref={yearRef} >

        
      {keys.map((k) =>(

        <TextCard key={k}
        timeFrame={yearValues.timeText[k]}
        numberFrame={yearValues.data[k]}
        funFact={yearValues.funFact[k]}
        
        />
      ))}
        


      </div>



      <div className="hidden flex flex-row justify-center" ref={decadeRef} >

        
      {keys.map((k) =>(

        <TextCard key={k}
        timeFrame={decadeValues.timeText[k]}
        numberFrame={decadeValues.data[k]}
        funFact={decadeValues.funFact[k]}
        
        />
      ))}
        


      </div>



      
      
      
    

    </div>
  );
}
