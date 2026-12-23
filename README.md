# City Drive — 3D Car Garage

An interactive 3D car garage and city-street environment built with **Three.js**, HTML, CSS and vanilla JavaScript. Explore the scene, select a vehicle, and drive it through the environment from an in-car camera view.

## Features

### Garage and vehicles
- Single-floor open-front garage with marked parking bays.
- Five low-poly cars with different colors and styles.
- Select a car by clicking its 3D model or choosing it from the vehicle panel.
- Start a driving session and control the selected car with the keyboard.
- Enter/exit garage driving flow.

### Driving and camera
- First-person driver's-eye camera inside the vehicle while driving.
- Camera follows the vehicle's movement and turns smoothly with steering.
- Mouse movement lets the driver look around inside the cabin.
- Reset-view control returns the driver's view to the forward direction.
- Exterior orbit camera for exploring the scene when not driving.
- Approximate collision detection against garage walls, columns, buildings, other cars and pedestrians. The car stops on impact and can slide along obstacles.

### City environment
- Connected street with lane markings, pedestrian crossing, stop line and the **EL GEISH STREET** sign.
- Traffic signal with red, amber and green phases.
- Sidewalk pedestrians with individually colored, opaque clothing.
- Blue **TAB SOFTWARE** shop beside the garage, with a storefront sign, glass frontage and interior details.
- Nearby buildings, trees, streetlights, clouds, sky and outdoor ground.

### Interface
- Responsive vehicle-selection panel.
- Driving HUD with speed and keyboard instructions.
- On-screen feedback messages for vehicle selection and collisions.

## Run locally

1. Clone or download this repository.
2. Open the project folder in VS Code.
3. Run `index.html` with the **Live Server** extension. Do not open it using `file://`.
4. Keep an internet connection available because Three.js modules and the display font are loaded from CDNs.

## Controls

| Input | Action |
|---|---|
| Click a car | Select that vehicle |
| Vehicle list | Select a vehicle |
| Start Driving | Start the selected driving session |
| W / Arrow Up | Accelerate |
| S / Arrow Down | Reverse |
| A / Arrow Left | Steer left |
| D / Arrow Right | Steer right |
| Space | Brake |
| E / Exit Vehicle | Leave driving mode |
| Mouse drag | Orbit the exterior camera when not driving; look around when driving |
| Mouse wheel | Zoom the exterior camera |
| Reset-view control | Return the driver's view to facing forward |

## Project files

- `index.html` — page layout, HUD and import map.
- `style.css` — responsive interface styling.
- `main.js` — Three.js scene, garage, cars, city environment, pedestrians, shop, collision handling, camera and driving logic.

## Notes

This is a graphics-course simulation, not a real-world driving or traffic simulator. Vehicle movement and collision handling are simplified approximations.