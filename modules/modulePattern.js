export const VehicleModule = (() => {
  let speed = 0;
  let fuel = 100;
  let distance = 0;
  let engineOn = false;

  return {
    startEngine() {
      if (engineOn) return { msg: "Engine already running!", type: "info" };
      engineOn = true;
      return { msg: "Engine started.", type: "success" };
    },
    stopEngine() {
      if (!engineOn) return { msg: "Engine already stopped.", type: "info" };
      engineOn = false;
      speed = 0;
      return { msg: "Engine stopped.", type: "warning" };
    },
    accelerate() {
      if (!engineOn) return { msg: "Start the engine first!", type: "warning" };
      if (fuel <= 0) return { msg: "Fuel empty!", type: "danger" };
      if (speed >= 180) return { msg: "Max speed reached!", type: "alert" };
      speed += 10;
      fuel -= 5;
      distance += speed * 0.05;
      return { msg: "Accelerated!", type: "info" };
    },
    brake() {
      if (!engineOn) return { msg: "Engine is off.", type: "warning" };
      speed = Math.max(0, speed - 10);
      return { msg: "Braked!", type: "info" };
    },
    refuel() {
      fuel = 100;
      return { msg: "Refueled to 100%.", type: "success" };
    },
    reset() {
      speed = 0;
      fuel = 100;
      distance = 0;
      engineOn = false;
      return { msg: "Vehicle reset.", type: "reset" };
    },
    getStatus() {
      return { speed, fuel, distance, engineOn };
    },
  };
})();
