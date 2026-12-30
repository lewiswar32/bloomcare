import { useState } from "react";


export default function Love() {


  const [memory, setMemory] = useState("");


  const [memories, setMemories] = useState(() => {

    const saved = localStorage.getItem("bloomcare-memories");

    return saved ? JSON.parse(saved) : [];

  });



  function saveMemories(updated) {

    setMemories(updated);

    localStorage.setItem(
      "bloomcare-memories",
      JSON.stringify(updated)
    );

  }




  function addMemory() {

    if(memory.trim() === "") return;


    const updated = [

      ...memories,

      {

        text: memory,

        date: new Date().toLocaleDateString()

      }

    ];


    saveMemories(updated);

    setMemory("");

  }





  function deleteMemory(index) {

    const updated = memories.filter(

      (_,i)=>i !== index

    );


    saveMemories(updated);

  }




  return (

    <div className="page">


      <h1>
        ❤️ Love
      </h1>



      <div className="card loveHero">

        <h2>
          Our Memories 🌸
        </h2>


        <p>
          Keep your favourite moments safe
        </p>


      </div>




      <div className="card">


        <textarea

          value={memory}

          onChange={(e)=>setMemory(e.target.value)}

          placeholder="Write a special memory..."

        />


        <button

          className="addButton"

          onClick={addMemory}

        >

          Save Memory ❤️

        </button>


      </div>




      {memories.map((item,index)=>(


        <div className="card memoryCard" key={index}>


          <h2>
            ❤️
          </h2>


          <p>
            {item.text}
          </p>


          <small>
            📅 {item.date}
          </small>


          <button

            className="deleteButton"

            onClick={()=>deleteMemory(index)}

          >

            Remove

          </button>


        </div>


      ))}



    </div>

  );

}
