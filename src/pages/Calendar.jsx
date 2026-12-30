import { useBloom } from "../context/BloomContext";
import { useState } from "react";
import { calculateCycle } from "../utils/cycleCalculator";
import { calculateAverageCycle } from "../utils/historyCalculator";
import { calculateFertilityLevel } from "../utils/fertilityCalculator";
import { generateFutureCycles } from "../utils/futureCycles";
import { generatePredictionRange, calculateOvulationWindow } from "../utils/predictionEngine";
import { calculateConfidence } from "../utils/confidenceCalculator";


export default function Calendar() {


  const { bloomData, setBloomData } = useBloom();


  const averageCycle = calculateAverageCycle(
    bloomData.cycleHistory
  );


  const cycleInfo = calculateCycle(
    bloomData.lastPeriodStart,
    averageCycle || bloomData.cycleLength
  );


  const futureCycles = generateFutureCycles(
    bloomData.lastPeriodStart,
    averageCycle || bloomData.cycleLength
  );


  const predictionRange = generatePredictionRange(
    bloomData.lastPeriodStart,
    averageCycle || bloomData.cycleLength
  );


  const ovulationWindow = calculateOvulationWindow(
    cycleInfo.nextPeriod
  );


  const confidence = calculateConfidence(
    bloomData.cycleHistory
  );


  const [selectedDay, setSelectedDay] = useState(null);


  const [currentMonth, setCurrentMonth] = useState(
    new Date("2026-12-01")
  );


  const year = currentMonth.getFullYear();

  const month = currentMonth.getMonth();


  const monthName = currentMonth.toLocaleString(
    "default",
    { month: "long" }
  );


  const daysInMonth = new Date(
    year,
    month + 1,
    0
  ).getDate();


  const emptyDays = new Date(
    year,
    month,
    1
  ).getDay();


  const days = Array.from(
    { length: daysInMonth },
    (_, i) => i + 1
  );


  const selectedFertility =
    selectedDay
      ? calculateFertilityLevel(
          new Date(year, month, selectedDay),
          cycleInfo
        )
      : null;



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
        `${year}-${String(month + 1).padStart(2,"0")}-${String(selectedDay).padStart(2,"0")}`;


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
      new Date(year, month, day);



    const predictedPeriod =
      futureCycles.some(
        cycle =>
          date.toDateString() === cycle.period.toDateString()
      );



    const predictedOvulation =
      futureCycles.some(
        cycle =>
          date.toDateString() === cycle.ovulation.toDateString()
      );



    const fertile =
      futureCycles.some(
        cycle =>
          date >= cycle.fertileStart &&
          date <= cycle.fertileEnd
      );




    if (predictedPeriod)
      return "🔴";



    if (predictedOvulation)
      return "🔥";



    if (fertile)
      return "✨";



    return "";

  }



  function previousMonth() {

    setCurrentMonth(
      new Date(year, month - 1, 1)
    );

  }


  function nextMonth() {

    setCurrentMonth(
      new Date(year, month + 1, 1)
    );

  }


  return (

    <div className="page">


      <h1>
        📅 Cycle Calendar
      </h1>



      <div className="card">


        <div className="monthHeader">

          <button onClick={previousMonth}>
            ◀️
          </button>


          <h2>
            {monthName} {year}
          </h2>


          <button onClick={nextMonth}>
            ▶️
          </button>

        </div>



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
                      `${year}-${String(month + 1).padStart(2,"0")}-${String(day).padStart(2,"0")}`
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
          🔴 Expected Period:
          {predictionRange.earliest.toDateString()}
          -
          {predictionRange.latest.toDateString()}
        </p>


        <p>
          🔥 Ovulation Window:
          {ovulationWindow.start.toDateString()}
          -
          {ovulationWindow.end.toDateString()}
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
          📊 Prediction Confidence
        </h2>


        <p>
          {confidence.icon} {confidence.level}
        </p>


        <p>
          {confidence.message}
        </p>

      </div>



      <div className="card">


        <h2>
          Selected Day: {selectedDay || "None"}
        </h2>


        {selectedFertility && (

          <p>
            {selectedFertility}
          </p>

        )}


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
