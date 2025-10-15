export function createVehicle(type) {
  if (type === "car") return { type, maxSpeed: 180 };
  if (type === "motorcycle") return { type, maxSpeed: 160 };
  if (type === "truck") return { type, maxSpeed: 120 };
  return { type: "Unknown", maxSpeed: 0 };
}
