export default function Cycle() {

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
          Day 14
        </h2>

        <div className="cycleBar">

          <div className="cycleFill"></div>

        </div>


        <p>
          Ovulation window approaching ✨
        </p>


      </div>



      <div className="card">

        <h2>
          Today
        </h2>


        <p>
          😊 Mood: Good
        </p>


        <p>
          ⚡ Energy: High
        </p>


        <p>
          💧 Symptoms: None
        </p>


      </div>



      <div className="card">

        <h2>
          Quick Track
        </h2>


        <button className="trackButton">
          😊 Mood
        </button>


        <button className="trackButton">
          💧 Symptoms
        </button>


        <button className="trackButton">
          🌸 Flow
        </button>


      </div>


    </div>

  );

}
