import { useState } from "react";


export default function Settings() {


  const [dark, setDark] = useState(() => {

    return localStorage.getItem("bloomcare-dark") === "true";

  });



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



    </div>

  );

}
