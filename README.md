# City Drive — 3D Car Garage

An interactive single-floor parking garage and a small city street environment built with **Three.js**, HTML, CSS and vanilla JavaScript.

## Features
- Single-floor open-front garage with eight marked parking bays.
- Five low-poly cars with different colors and styles.
- Select a car by clicking its 3D model or choosing it from the vehicle panel.
- Start driving and control the selected car with the keyboard.
- Chase camera while driving; orbit and zoom the camera while exploring.
- Connected street with lane markings, pedestrian crossing, stop line and the **EL GEISH STREET** sign.
- Traffic signal with red, amber and green phases.
- Sidewalk pedestrians, nearby buildings, trees, streetlights, clouds, sky and outdoor ground.
- Responsive on-screen vehicle list, speed display and driving instructions.

## Run locally
1. Download or clone this repository.
2. Open the project folder in VS Code.
3. Run `index.html` with the **Live Server** extension. Do not open it using `file://`.
4. Keep an internet connection available because Three.js modules and the display font are loaded from CDNs.

## Controls
| Input | Action |
|---|---|
| Click a car | Select that vehicle |
| Vehicle list | Select a vehicle |
| Start Driving | Enter driving mode |
| W / Arrow Up | Accelerate |
| S / Arrow Down | Reverse |
| A / Arrow Left | Steer left |
| D / Arrow Right | Steer right |
| Space | Brake |
| E / Exit Vehicle | Leave driving mode |
| Mouse drag | Orbit camera (when not driving) |
| Mouse wheel | Zoom camera |
| Camera icon | Reset camera |

## Project files
- `index.html` — page layout, HUD and import map.
- `style.css` — responsive interface styling.
- `main.js` — Three.js scene, garage, cars, city props, traffic light and driving controls.

## Notes
This is a graphics-course simulation, not a real-world driving or traffic simulator. Vehicle motion is intentionally simplified.