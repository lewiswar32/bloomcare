export function calculateConfidence(cycleHistory) {

  if (!cycleHistory || cycleHistory.length < 3) {
    return {
      level: "Low",
      icon: "🔴",
      message: "Add more cycle history for better predictions"
    };
  }


  const lengths = cycleHistory.map(
    cycle => cycle.length
  );


  const average =
    lengths.reduce((a,b) => a + b, 0) / lengths.length;


  const variation =
    Math.max(...lengths) - Math.min(...lengths);


  if (variation <= 3) {
    return {
      level: "High",
      icon: "🟢",
      message: "Your cycles are very consistent"
    };
  }


  if (variation <= 7) {
    return {
      level: "Medium",
      icon: "🟡",
      message: "Your cycles vary slightly"
    };
  }


  return {
    level: "Low",
    icon: "🔴",
    message: "Your cycles vary a lot"
  };

}
