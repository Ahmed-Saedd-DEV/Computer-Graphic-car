import * as THREE from 'three';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';

const scene = new THREE.Scene();
scene.background = new THREE.Color(0x9bb9d1);

const camera = new THREE.PerspectiveCamera(
    45,
    window.innerWidth / window.innerHeight,
    0.1,
    1000
);
camera.position.set(16, 13, 20);

const renderer = new THREE.WebGLRenderer({ antialias: true });
renderer.setSize(window.innerWidth, window.innerHeight);
renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
renderer.shadowMap.enabled = true;
renderer.shadowMap.type = THREE.PCFSoftShadowMap;
renderer.outputColorSpace = THREE.SRGBColorSpace;

document.getElementById('scene-container').appendChild(renderer.domElement);

const controls = new OrbitControls(camera, renderer.domElement);
controls.enableDamping = true;
controls.target.set(0, 1, 0);
controls.maxPolarAngle = Math.PI / 2.05;

scene.add(new THREE.AmbientLight(0xffffff, 1.5));

const sunlight = new THREE.DirectionalLight(0xffffff, 2);
sunlight.position.set(10, 20, 10);
sunlight.castShadow = true;
sunlight.shadow.mapSize.set(2048, 2048);
scene.add(sunlight);

const floorMaterial = new THREE.MeshStandardMaterial({
    color: 0x777777,
    roughness: 0.9
});
const wallMaterial = new THREE.MeshStandardMaterial({ color: 0xd1d5db });
const columnMaterial = new THREE.MeshStandardMaterial({ color: 0xeeeeee });
const roofMaterial = new THREE.MeshStandardMaterial({ color: 0x555b65 });

const floor = new THREE.Mesh(
    new THREE.BoxGeometry(24, 0.3, 18),
    floorMaterial
);
floor.position.y = -0.15;
floor.receiveShadow = true;
scene.add(floor);

const garageWidth = 20;
const garageDepth = 14;
const wallHeight = 5;

function createWall(width, height, depth, x, y, z) {
    const wall = new THREE.Mesh(
        new THREE.BoxGeometry(width, height, depth),
        wallMaterial
    );
    wall.position.set(x, y, z);
    wall.castShadow = true;
    wall.receiveShadow = true;
    scene.add(wall);
}

createWall(garageWidth, wallHeight, 0.4, 0, wallHeight / 2, -7);
createWall(0.4, wallHeight, garageDepth, -10, wallHeight / 2, 0);
createWall(0.4, wallHeight, garageDepth, 10, wallHeight / 2, 0);

function createColumn(x, z) {
    const column = new THREE.Mesh(
        new THREE.BoxGeometry(0.6, wallHeight, 0.6),
        columnMaterial
    );
    column.position.set(x, wallHeight / 2, z);
    column.castShadow = true;
    column.receiveShadow = true;
    scene.add(column);
}

createColumn(-8, 6);
createColumn(-3, 6);
createColumn(3, 6);
createColumn(8, 6);
createColumn(-8, -6);
createColumn(0, -6);
createColumn(8, -6);

const roof = new THREE.Mesh(
    new THREE.BoxGeometry(20.5, 0.5, 14.5),
    roofMaterial
);
roof.position.set(0, wallHeight + 0.25, 0);
roof.castShadow = true;
scene.add(roof);

const ground = new THREE.Mesh(
    new THREE.PlaneGeometry(200, 200),
    new THREE.MeshStandardMaterial({ color: 0x566b55 })
);
ground.rotation.x = -Math.PI / 2;
ground.position.y = -0.32;
ground.receiveShadow = true;
scene.add(ground);

const parkingLineMaterial = new THREE.MeshStandardMaterial({
    color: 0xf2d84b,
    roughness: 0.7
});

function createParkingLine(x, z, width, depth) {
    const line = new THREE.Mesh(
        new THREE.BoxGeometry(width, 0.025, depth),
        parkingLineMaterial
    );
    line.position.set(x, 0.01, z);
    line.receiveShadow = true;
    scene.add(line);
}

[-6, 0, 6].forEach((x) => createParkingLine(x, 1.7, 0.12, 7.5));
createParkingLine(0, -2.1, 12.1, 0.12);

function createCar({ x, z, color }) {
    const car = new THREE.Group();
    const bodyMaterial = new THREE.MeshStandardMaterial({
        color,
        metalness: 0.55,
        roughness: 0.35
    });
    const glassMaterial = new THREE.MeshStandardMaterial({
        color: 0x18232b,
        metalness: 0.25,
        roughness: 0.15
    });
    const tireMaterial = new THREE.MeshStandardMaterial({
        color: 0x111111,
        roughness: 0.95
    });

    const body = new THREE.Mesh(
        new THREE.BoxGeometry(3.8, 0.75, 1.8),
        bodyMaterial
    );
    body.position.y = 0.75;
    body.castShadow = true;
    body.receiveShadow = true;
    car.add(body);

    const hood = new THREE.Mesh(
        new THREE.BoxGeometry(1.25, 0.18, 1.72),
        bodyMaterial
    );
    hood.position.set(-1.25, 1.24, 0);
    hood.castShadow = true;
    car.add(hood);

    const cabin = new THREE.Mesh(
        new THREE.BoxGeometry(1.9, 0.75, 1.55),
        glassMaterial
    );
    cabin.position.set(0.35, 1.45, 0);
    cabin.castShadow = true;
    car.add(cabin);

    const roof = new THREE.Mesh(
        new THREE.BoxGeometry(1.35, 0.12, 1.48),
        bodyMaterial
    );
    roof.position.set(0.35, 1.86, 0);
    roof.castShadow = true;
    car.add(roof);

    [
        [-1.25, 0.42, -0.95],
        [1.25, 0.42, -0.95],
        [-1.25, 0.42, 0.95],
        [1.25, 0.42, 0.95]
    ].forEach(([wheelX, wheelY, wheelZ]) => {
        const wheel = new THREE.Mesh(
            new THREE.CylinderGeometry(0.42, 0.42, 0.22, 20),
            tireMaterial
        );
        wheel.rotation.x = Math.PI / 2;
        wheel.position.set(wheelX, wheelY, wheelZ);
        wheel.castShadow = true;
        car.add(wheel);
    });

    car.position.set(x, 0.05, z);
    scene.add(car);
}

createCar({ x: -6, z: 2.8, color: 0xd44a4a });
createCar({ x: 0, z: 2.8, color: 0x315c9a });
createCar({ x: 6, z: 2.8, color: 0xf1c40f });

function animate() {
    controls.update();
    renderer.render(scene, camera);
    requestAnimationFrame(animate);
}
animate();

window.addEventListener('resize', () => {
    camera.aspect = window.innerWidth / window.innerHeight;
    camera.updateProjectionMatrix();
    renderer.setSize(window.innerWidth, window.innerHeight);
});
