import { createContext, useContext, useState } from "react";


const BloomContext = createContext();


export function BloomProvider({ children }) {


  const [bloomData, setBloomData] = useState({

    mood: "Happy",

    energy: "High",

    cycleDay: 14,

    cycleLength: 28,

    periodLength: 5,

    lastPeriodStart: "2026-12-01",

    cycleHistory: [
      {
        start: "2026-10-01",
        length: 29
      },
      {
        start: "2026-11-01",
        length: 31
      }
    ],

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
