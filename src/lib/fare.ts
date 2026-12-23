export function computeExpectedFare(params: {
  tripType?: string | null;
  vehicleCategory?: string | null;
  pickup?: string | null;
  drop?: string | null;
}): number {
  const trip = String(params.tripType ?? "outstation").toLowerCase();
  const cat = String(params.vehicleCategory ?? "Prime Sedan").toLowerCase();
  const route = `${params.pickup ?? ""} ${params.drop ?? ""}`.toLowerCase();

  let mult = 1.0;
  if (cat.includes("hatch")) mult = 0.85;
  else if (cat.includes("innova") || cat.includes("large")) mult = 1.55;
  else if (cat.includes("suv")) mult = 1.35;
  else if (cat.includes("tempo") || cat.includes("urbania") || cat.includes("minibus")) {
    mult = 2.3;
  }

  let base = 1950;
  if (trip === "hourly") {
    base = 1899;
  } else if (trip === "airport" || trip === "transfer") {
    base = route.includes("puri")
      ? 1500
      : route.includes("kataka") || route.includes("cuttack")
      ? 950
      : 650;
  } else if (trip === "local") {
    base = 500;
  } else {
    // outstation
    if (route.includes("sambalpur")) base = 4200;
    else if (route.includes("chilika") || route.includes("satapada")) base = 2650;
    else if (route.includes("konark")) base = 1950;
    else if (route.includes("puri")) base = 1850;
    else base = 1950;
  }

  return Math.round(base * mult);
}
