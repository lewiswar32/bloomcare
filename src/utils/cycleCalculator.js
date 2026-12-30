export function calculateCycle(lastPeriodStart, cycleLength) {


  const start = new Date(lastPeriodStart);



  const nextPeriod = new Date(start);

  nextPeriod.setDate(
    start.getDate() + cycleLength
  );



  const ovulation = new Date(nextPeriod);

  ovulation.setDate(
    nextPeriod.getDate() - 14
  );



  const fertileStart = new Date(ovulation);

  fertileStart.setDate(
    ovulation.getDate() - 5
  );



  const fertileEnd = new Date(ovulation);

  fertileEnd.setDate(
    ovulation.getDate() + 1
  );



  return {

    nextPeriod,

    ovulation,

    fertileStart,

    fertileEnd

  };


}
