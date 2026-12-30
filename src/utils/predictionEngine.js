export function generatePredictionRange(
  lastPeriodStart,
  cycleLength,
  variation = 2
) {

  const start = new Date(lastPeriodStart);


  const earliest = new Date(start);
  earliest.setDate(
    start.getDate() + cycleLength - variation
  );


  const latest = new Date(start);
  latest.setDate(
    start.getDate() + cycleLength + variation
  );


  return {
    earliest,
    latest
  };

}



export function calculateOvulationWindow(
  periodDate
) {

  const ovulation = new Date(periodDate);

  ovulation.setDate(
    periodDate.getDate() - 14
  );


  const start = new Date(ovulation);

  start.setDate(
    ovulation.getDate() - 1
  );


  const end = new Date(ovulation);

  end.setDate(
    ovulation.getDate() + 1
  );


  return {
    start,
    ovulation,
    end
  };

}
