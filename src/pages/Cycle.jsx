import { useBloom } from "../context/BloomContext";
import { calculateCycle } from "../utils/cycleCalculator";
import { calculateAverageCycle } from "../utils/historyCalculator";


export default function Cycle() {


  const { bloomData, setBloomData } = useBloom();


  const averageCycle = calculateAverageCycle(
    bloomData.cycleHistory
  );


  const cycleInfo = calculateCycle(
    bloomData.lastPeriodStart,
    averageCycle || bloomData.cycleLength
  );



  function updateMood(mood) {

    setBloomData({

      ...bloomData,

      mood

    });

  }



  function updateEnergy(energy) {

    setBloomData({

      ...bloomData,

      energy

    });

  }



  function updateDischarge(discharge) {

    setBloomData({

      ...bloomData,

      discharge

    });

  }



  function addIntimacy() {

    const today = new Date().toISOString().split("T")[0];


    setBloomData({

      ...bloomData,

      intimacyDays: [

        ...bloomData.intimacyDays,

        today

      ]

    });

  }



  return (

    <div className="page">


      <h1>
        🌸 Cycle
      </h1>



      <div className="card cycleHero">


        <p>
          Current Cycle
        </p>


        <h2>
          Day {bloomData.cycleDay}
        </h2>



        <div className="cycleBar">

          <div className="cycleFill"></div>

        </div>


        <p>
          🌱 Fertile window approaching
        </p>


      </div>




      <div className="card">


        <h2>
          Today
        </h2>



        <p>
          😊 Mood: {bloomData.mood}
        </p>


        <p>
          ⚡ Energy: {bloomData.energy}
        </p>


        <p>
          💧 Discharge: {bloomData.discharge}
        </p>


      </div>




      <div className="card">


        <h2>
          😊 Mood Tracker
        </h2>


        <button
          className="trackButton"
          onClick={() => updateMood("Happy")}
        >
          😊 Happy
        </button>


        <button
          className="trackButton"
          onClick={() => updateMood("Calm")}
        >
          😌 Calm
        </button>


        <button
          className="trackButton"
          onClick={() => updateMood("Tired")}
        >
          😴 Tired
        </button>


      </div>





      <div className="card">


        <h2>
          ⚡ Energy
        </h2>


        <button
          className="trackButton"
          onClick={() => updateEnergy("High")}
        >
          ⚡ High
        </button>


        <button
          className="trackButton"
          onClick={() => updateEnergy("Low")}
        >
          🌙 Low
        </button>


      </div>




      <div className="card">


        <h2>
          💧 Discharge
        </h2>


        <button
          className="trackButton"
          onClick={() => updateDischarge("Dry")}
        >
          ⚪ Dry
        </button>


        <button
          className="trackButton"
          onClick={() => updateDischarge("Creamy")}
        >
          🤍 Creamy
        </button>


        <button
          className="trackButton"
          onClick={() => updateDischarge("Watery")}
        >
          💧 Watery
        </button>


      </div>





      <div className="card">


        <h2>
          💗 Intimacy
        </h2>


        <button
          className="trackButton"
          onClick={addIntimacy}
        >
          {bloomData.intimacyDays.includes(
            new Date().toISOString().split("T")[0]
          )
            ? "💗 Logged Today"
            : "💗 Log Today"}
        </button>


      </div>



    </div>

  );

}
