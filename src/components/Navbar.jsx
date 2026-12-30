import { useState } from "react";


export default function Navbar({ setPage }) {


  const [open,setOpen] = useState(false);



  return (

    <>


      {open && (

        <div className="quickMenu">


          <button onClick={()=>{

            setPage("notes");

            setOpen(false);

          }}>

            📝 New Note

          </button>



          <button onClick={()=>{

            setPage("events");

            setOpen(false);

          }}>

            📅 Event

          </button>



          <button onClick={()=>{

            setPage("calendar");

            setOpen(false);

          }}>

            🌸 Cycle Calendar

          </button>



          <button onClick={()=>{

            setPage("love");

            setOpen(false);

          }}>

            ❤️ Memory

          </button>



          <button onClick={()=>{

            setPage("settings");

            setOpen(false);

          }}>

            ⚙️ Settings

          </button>


        </div>

      )}



      <div className="navbar">


        <button onClick={()=>setPage("home")}>

          🏠

          <span>Home</span>

        </button>



        <button onClick={()=>setPage("cycle")}>

          🌸

          <span>Cycle</span>

        </button>



        <button

          className="addCircle"

          onClick={()=>setOpen(!open)}

        >

          +

        </button>



        <button onClick={()=>setPage("love")}>

          ❤️

          <span>Love</span>

        </button>



        <button onClick={()=>setPage("notes")}>

          📝

          <span>Notes</span>

        </button>


      </div>


    </>

  );

}
