import { useState } from "react";


export default function Notes() {


  const [title,setTitle] = useState("");

  const [text,setText] = useState("");



  const [notes,setNotes] = useState(()=>{

    const saved = localStorage.getItem("bloomcare-notes");

    return saved ? JSON.parse(saved) : [];

  });



  function saveNotes(updated){

    setNotes(updated);

    localStorage.setItem(
      "bloomcare-notes",
      JSON.stringify(updated)
    );

  }




  function addNote(){


    if(title.trim()==="" || text.trim()==="") return;


    const updated=[

      ...notes,

      {

        title,

        text,

        date:new Date().toLocaleDateString(),

        pinned:false

      }

    ];


    saveNotes(updated);


    setTitle("");

    setText("");

  }





  function deleteNote(index){

    const updated=notes.filter(

      (_,i)=>i!==index

    );


    saveNotes(updated);

  }





  return (

    <div className="page">


      <h1>
        📝 Notes
      </h1>



      <div className="card">


        <input

          value={title}

          onChange={(e)=>setTitle(e.target.value)}

          placeholder="Note title..."

        />



        <textarea

          value={text}

          onChange={(e)=>setText(e.target.value)}

          placeholder="Write something..."

        />



        <button

          className="addButton"

          onClick={addNote}

        >

          Save Note ✨

        </button>


      </div>





      {notes.map((note,index)=>(


        <div className="card noteCard" key={index}>


          <h2>
            {note.title}
          </h2>


          <p>
            {note.text}
          </p>


          <small>
            📅 {note.date}
          </small>



          <button

            className="deleteButton"

            onClick={()=>deleteNote(index)}

          >

            Delete 🗑️

          </button>


        </div>


      ))}


    </div>

  );

}
