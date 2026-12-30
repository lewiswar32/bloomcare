import { useState } from "react";
import { useBloom } from "../context/BloomContext";


export default function Settings() {


  const { bloomData, setBloomData } = useBloom();



  const [dark, setDark] = useState(() => {

    return localStorage.getItem("bloomcare-dark") === "true";

  });



  const [cycleLength, setCycleLength] = useState(
    bloomData.cycleLength
  );


  const [periodLength, setPeriodLength] = useState(
    bloomData.periodLength
  );


  const [lastPeriodStart, setLastPeriodStart] = useState(
    bloomData.lastPeriodStart
  );




  function toggleDark() {

    const value = !dark;

    setDark(value);

    localStorage.setItem(
      "bloomcare-dark",
      value
    );


    document.body.classList.toggle(
      "dark",
      value
    );

  }




  function saveCycleSettings() {


    setBloomData({

      ...bloomData,

      cycleLength: Number(cycleLength),

      periodLength: Number(periodLength),

      lastPeriodStart

    });


  }




  return (

    <div className="page">


      <h1>
        ⚙️ Settings
      </h1>




      <div className="card">


        <h2>
          Appearance
        </h2>


        <button
          className="addButton"
          onClick={toggleDark}
        >

          {dark ? "☀️ Light Mode" : "🌙 Dark Mode"}

        </button>


      </div>




      <div className="card">


        <h2>
          🌸 Cycle Settings
        </h2>



        <p>
          Cycle Length
        </p>


        <input

          value={cycleLength}

          onChange={(e)=>setCycleLength(e.target.value)}

        />



        <p>
          Period Length
        </p>


        <input

          value={periodLength}

          onChange={(e)=>setPeriodLength(e.target.value)}

        />



        <p>
          Last Period Start
        </p>


        <input

          type="date"

          value={lastPeriodStart}

          onChange={(e)=>setLastPeriodStart(e.target.value)}

        />



        <button

          className="trackButton"

          onClick={saveCycleSettings}

        >

          💾 Save Cycle Settings

        </button>


      </div>



    </div>

  );

}
