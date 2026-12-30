import { useState } from "react";


export default function Events() {


  const today = new Date();


  const [title,setTitle] = useState("");

  const [date,setDate] = useState("");



  const [events,setEvents] = useState(()=>{

    const saved = localStorage.getItem("bloomcare-events");

    return saved ? JSON.parse(saved) : [];

  });



  function saveEvents(updated){

    setEvents(updated);

    localStorage.setItem(
      "bloomcare-events",
      JSON.stringify(updated)
    );

  }



  function addEvent(){

    if(title.trim()==="" || date==="") return;


    const updated=[

      ...events,

      {
        title,
        date
      }

    ];


    saveEvents(updated);

    setTitle("");

    setDate("");

  }




  function deleteEvent(index){

    const updated = events.filter(

      (_,i)=>i!==index

    );


    saveEvents(updated);

  }




  const days = [];


  const year = today.getFullYear();

  const month = today.getMonth();



  const totalDays = new Date(

    year,

    month + 1,

    0

  ).getDate();



  for(let i=1;i<=totalDays;i++){

    days.push(i);

  }





  return (

    <div className="page">


      <h1>
        📅 Calendar
      </h1>



      <div className="card">


        <h2>

          {today.toLocaleString(

            "default",

            {month:"long"}

          )}

          {" "}

          {year}

        </h2>



        <div className="calendar">


          {days.map(day=>(


            <div

              className={

                day === today.getDate()

                ?

                "day today"

                :

                "day"

              }

              key={day}

            >

              {day}


            </div>


          ))}


        </div>


      </div>




      <div className="card">


        <input

          placeholder="Event name..."

          value={title}

          onChange={(e)=>setTitle(e.target.value)}

        />



        <input

          type="date"

          value={date}

          onChange={(e)=>setDate(e.target.value)}

        />



        <button

          className="addButton"

          onClick={addEvent}

        >

          Add Event 📅

        </button>


      </div>





      <div className="card">


        <h2>
          Upcoming
        </h2>


        {events.map((event,index)=>(


          <div

            className="eventItem"

            key={index}

          >

            <h3>
              {event.title}
            </h3>


            <p>
              📅 {event.date}
            </p>


            <button

              className="deleteButton"

              onClick={()=>deleteEvent(index)}

            >

              Delete

            </button>


          </div>


        ))}


      </div>



    </div>

  );

}
