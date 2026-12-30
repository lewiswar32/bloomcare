export function calculateFertilityLevel(
  date,
  cycleInfo
) {

  const current = new Date(date);


  const fertileStart = new Date(
    cycleInfo.fertileStart
  );


  const fertileEnd = new Date(
    cycleInfo.fertileEnd
  );


  const ovulation = new Date(
    cycleInfo.ovulation
  );


  if (
    current.toDateString() === ovulation.toDateString()
  ) {
    return "🔥 Peak Fertility";
  }


  if (
    current >= fertileStart &&
    current < ovulation
  ) {
    return "🌸 High Fertility";
  }


  if (
    current > ovulation &&
    current <= fertileEnd
  ) {
    return "✨ Falling Fertility";
  }


  return "Low Fertility";

}
