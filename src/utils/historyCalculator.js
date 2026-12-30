export function calculateAverageCycle(cycleHistory) {


  if (!cycleHistory.length) {

    return null;

  }


  const total = cycleHistory.reduce(
    (sum, cycle) => sum + cycle.length,
    0
  );


  return Math.round(
    total / cycleHistory.length
  );


}
