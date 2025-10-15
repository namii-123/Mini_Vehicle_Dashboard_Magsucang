import { registerButtonEvent } from "./modules/eventModule.js";
import { VehicleModule } from "./modules/modulePattern.js";
import { createVehicle } from "./modules/factoryModule.js";
import { EventEmitter } from "./modules/observerModule.js";
import { clamp, toFixed } from "./modules/compositionModule.js";

const eventBus = new EventEmitter();
let vehicle = createVehicle("car");

const vType = document.getElementById("vType");
const vSpeed = document.getElementById("vSpeed");
const vFuel = document.getElementById("vFuel");
const vDistance = document.getElementById("vDistance");
const vEngine = document.getElementById("vEngine");
const logBox = document.getElementById("logBox");

function updateDisplay() {
  const { speed, fuel, distance, engineOn } = VehicleModule.getStatus();
  vType.textContent = vehicle.type;
  vSpeed.textContent = clamp(speed, 0, vehicle.maxSpeed);
  vFuel.textContent = clamp(fuel, 0, 100);
  vDistance.textContent = toFixed(distance);
  vEngine.textContent = engineOn ? "Running" : "Stopped";
}

function log(message) {
  const time = new Date().toLocaleTimeString();
  const entry = document.createElement("div");
  entry.textContent = `[${time}] ${message}`;
  logBox.appendChild(entry);
  logBox.scrollTop = logBox.scrollHeight;
}


registerButtonEvent("carBtn", () => { vehicle = createVehicle("car"); updateDisplay(); log("Car selected."); });
registerButtonEvent("motorcycleBtn", () => { vehicle = createVehicle("motorcycle"); updateDisplay(); log("Motorcycle selected."); });
registerButtonEvent("truckBtn", () => { vehicle = createVehicle("truck"); updateDisplay(); log("Truck selected."); });

registerButtonEvent("startEngineBtn", () => {
  const result = VehicleModule.startEngine();
  updateDisplay();
  log(result.msg);
});

registerButtonEvent("stopEngineBtn", () => {
  const result = VehicleModule.stopEngine();
  updateDisplay();
  log(result.msg);
});


registerButtonEvent("accelerateBtn", () => {
  const result = VehicleModule.accelerate();
  updateDisplay();
  log(result.msg);
});

registerButtonEvent("brakeBtn", () => {
  const result = VehicleModule.brake();
  updateDisplay();
  log(result.msg);
});

registerButtonEvent("refuelBtn", () => {
  const result = VehicleModule.refuel();
  updateDisplay();
  log(result.msg);
});

registerButtonEvent("resetBtn", () => {
  const result = VehicleModule.reset();
  updateDisplay();
  log(result.msg);
});

eventBus.on("update", updateDisplay);
updateDisplay();
