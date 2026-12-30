export function generateFutureCycles(
  lastPeriodStart,
  cycleLength,
  numberOfCycles = 6
) {

  const cycles = [];

  let start = new Date(lastPeriodStart);


  for (let i = 0; i < numberOfCycles; i++) {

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


    cycles.push({
      period: nextPeriod,
      ovulation,
      fertileStart,
      fertileEnd
    });


    start = nextPeriod;

  }


  return cycles;

}
