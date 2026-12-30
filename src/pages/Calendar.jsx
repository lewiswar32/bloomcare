import { useBloom } from "../context/BloomContext";
import { useState } from "react";
import { calculateCycle } from "../utils/cycleCalculator";


export default function Calendar() {


  const { bloomData, setBloomData } = useBloom();


  const cycleInfo = calculateCycle(
    bloomData.lastPeriodStart,
    bloomData.cycleLength
  );


  const [selectedDay, setSelectedDay] = useState(null);



  const days = Array.from({ length: 31 }, (_, i) => i + 1);



  function toggleDay(type) {


    if (!selectedDay) return;


    if (type === "period") {


      setBloomData({

        ...bloomData,

        periodDays: [

          ...bloomData.periodDays,

          selectedDay

        ]

      });


    }



    if (type === "ovulation") {


      setBloomData({

        ...bloomData,

        ovulationDays: [

          ...bloomData.ovulationDays,

          selectedDay

        ]

      });


    }



    if (type === "intimacy") {


      const date =
        `2026-12-${String(selectedDay).padStart(2,"0")}`;


      setBloomData({

        ...bloomData,

        intimacyDays: [

          ...bloomData.intimacyDays,

          date

        ]

      });


    }


  }




  function getMarker(day) {


    const date =
      `2026-12-${String(day).padStart(2,"0")}`;


    if (bloomData.intimacyDays.includes(date))
      return "💗";


    if (bloomData.periodDays.includes(day))
      return "🔴";


    if (bloomData.ovulationDays.includes(day))
      return "🌱";


    return "";

  }




  return (

    <div className="page">


      <h1>
        📅 Cycle Calendar
      </h1>



      <div className="card">


        <h2>
          December
        </h2>



        <div className="calendar">


          {days.map(day => (

            <button

              key={day}

              className="day"

              onClick={() => setSelectedDay(day)}

            >

              <span>
                {day}
              </span>


              <strong>
                {getMarker(day)}
              </strong>


            </button>

          ))}


        </div>


      </div>




      <div className="card">


        <h2>
          🌸 Cycle Prediction
        </h2>


        <p>
          🔴 Next Period:
          {cycleInfo.nextPeriod.toDateString()}
        </p>


        <p>
          🌱 Ovulation:
          {cycleInfo.ovulation.toDateString()}
        </p>


        <p>
          ✨ Fertile Window:
          {cycleInfo.fertileStart.toDateString()}
          -
          {cycleInfo.fertileEnd.toDateString()}
        </p>


      </div>



      <div className="card">


        <h2>
          Selected Day: {selectedDay || "None"}
        </h2>


        <button
          className="trackButton"
          onClick={() => toggleDay("period")}
        >
          🔴 Period
        </button>


        <button
          className="trackButton"
          onClick={() => toggleDay("ovulation")}
        >
          🌱 Ovulation
        </button>


        <button
          className="trackButton"
          onClick={() => toggleDay("intimacy")}
        >
          💗 Intimacy
        </button>


      </div>


    </div>

  );

}
