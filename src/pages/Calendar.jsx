import { useBloom } from "../context/BloomContext";
import { useState } from "react";
import { calculateCycle } from "../utils/cycleCalculator";
import { calculateAverageCycle } from "../utils/historyCalculator";


export default function Calendar() {


  const { bloomData, setBloomData } = useBloom();


  const averageCycle = calculateAverageCycle(
    bloomData.cycleHistory
  );


  const cycleInfo = calculateCycle(
    bloomData.lastPeriodStart,
    averageCycle || bloomData.cycleLength
  );


  const [selectedDay, setSelectedDay] = useState(null);



  const emptyDays = 2;

  const days = Array.from(
    { length: 31 },
    (_, i) => i + 1
  );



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
      new Date(`2026-12-${String(day).padStart(2,"0")}`);



    const predictedPeriod =
      cycleInfo.nextPeriod.getDate() === day &&
      cycleInfo.nextPeriod.getMonth() === 11;



    const predictedOvulation =
      cycleInfo.ovulation.getDate() === day &&
      cycleInfo.ovulation.getMonth() === 11;



    const fertile =
      day >= cycleInfo.fertileStart.getDate() &&
      day <= cycleInfo.fertileEnd.getDate();



    if (bloomData.intimacyDays.includes(
      `2026-12-${String(day).padStart(2,"0")}`
    ))
      return "💗";


    if (predictedPeriod)
      return "🔴";


    if (predictedOvulation)
      return "🌱";


    if (fertile)
      return "✨";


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


          {["Sun","Mon","Tue","Wed","Thu","Fri","Sat"].map(day => (

            <div key={day} className="day headerDay">

              {day}

            </div>

          ))}


          {Array.from({ length: emptyDays }).map((_, i) => (

            <div key={"empty" + i}></div>

          ))}


          {days.map(day => (

            <button

              key={day}

              className={`day ${
                bloomData.periodDays.includes(day)
                  ? "periodDay"
                  : bloomData.ovulationDays.includes(day)
                  ? "ovulationDay"
                  : bloomData.intimacyDays.includes(
                      `2026-12-${String(day).padStart(2,"0")}`
                    )
                  ? "intimacyDay"
                  : ""
              }`}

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
