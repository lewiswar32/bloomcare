import { useBloom } from "../context/BloomContext";


export default function Calendar() {


  const { bloomData } = useBloom();


  const days = Array.from({ length: 31 }, (_, i) => i + 1);



  function getDayType(day) {

    const date = `2026-12-${String(day).padStart(2, "0")}`;


    if (bloomData.intimacyDays.includes(date)) {

      return "💗";

    }


    if (bloomData.periodDays.includes(day)) {

      return "🔴";

    }


    if (bloomData.ovulationDays.includes(day)) {

      return "🌱";

    }


    return "";

  }



  return (

    <div className="page">


      <h1>
        📅 Calendar
      </h1>



      <div className="card">


        <h2>
          December
        </h2>



        <div className="calendar">


          {days.map(day => (


            <div
              key={day}
              className="day"
            >

              <span>
                {day}
              </span>


              <strong>
                {getDayType(day)}
              </strong>


            </div>


          ))}


        </div>


      </div>



      <div className="card">


        <h2>
          Legend
        </h2>


        <p>
          🔴 Period
        </p>


        <p>
          🌱 Ovulation
        </p>


        <p>
          💗 Intimacy
        </p>


      </div>


    </div>

  );

}
