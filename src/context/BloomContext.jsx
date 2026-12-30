import { createContext, useContext, useState } from "react";


const BloomContext = createContext();


export function BloomProvider({ children }) {


  const [bloomData, setBloomData] = useState({

    mood: "Happy",

    energy: "High",

    cycleDay: 14,

    cycleLength: 28,

    periodDays: [],

    ovulationDays: [],

    intimacyDays: [],

    discharge: "Creamy"

  });



  return (

    <BloomContext.Provider
      value={{
        bloomData,
        setBloomData
      }}
    >

      {children}

    </BloomContext.Provider>

  );

}



export function useBloom() {

  return useContext(BloomContext);

}
