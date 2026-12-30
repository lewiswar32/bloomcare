import { useState } from "react";

import Home from "./pages/Home";
import Cycle from "./pages/Cycle";
import Notes from "./pages/Notes";
import Love from "./pages/Love";
import Events from "./pages/Events";
import Settings from "./pages/Settings";
import Calendar from "./pages/Calendar";

import Navbar from "./components/Navbar";

import "./App.css";


function App() {

  const [page, setPage] = useState("home");


  function renderPage() {

    if (page === "cycle") return <Cycle />;

    if (page === "notes") return <Notes />;

    if (page === "love") return <Love />;

    if (page === "events") return <Events />;

    if (page === "settings") return <Settings />;

    if (page === "calendar") return <Calendar />;

    return <Home />;

  }


  return (

    <div className="phone">

      <div className="app">

        {renderPage()}

        <Navbar setPage={setPage} />

      </div>

    </div>

  );

}


export default App;
