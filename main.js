import * as THREE from 'three';
// Importamos GLTFLoader para que quede listo para tus modelos de Blender
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js';

// Setup básico de Three.js
const container = document.getElementById('canvas-container');
const scene = new THREE.Scene();

const camera = new THREE.PerspectiveCamera(75, window.innerWidth / window.innerHeight, 0.1, 1000);
camera.position.z = 15;
camera.position.x = 8; // Mover la cámara un poco a la derecha para dar espacio a la UI

const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
renderer.setSize(window.innerWidth, window.innerHeight);
renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
container.appendChild(renderer.domElement);

// --- LUCES DOMINANTES ---
const ambientLight = new THREE.AmbientLight(0xffffff, 0.5);
scene.add(ambientLight);

// Usamos Variables para transiciones suaves de color
export const targetColor = new THREE.Color(0xffaa00);
export const currentColor = new THREE.Color(0xffaa00);

const pointLight = new THREE.PointLight(0xffffff, 500, 100); 
pointLight.position.set(5, 5, 5);
scene.add(pointLight);

const pointLight2 = new THREE.PointLight(0xffffff, 300, 100);
pointLight2.position.set(-5, -5, -5);
scene.add(pointLight2);

// --- MODELO 3D: PLANETAS Y SISTEMA SOLAR ---
const solarSystem = new THREE.Group();
scene.add(solarSystem);

// --- CURSOR NAVE ESPACIAL 3D (Estilo Guitarra Interstella 5555) ---
export const spaceshipGroup = new THREE.Group();
const shipMat = new THREE.MeshStandardMaterial({ color: 0x0055ff, metalness: 0.8, roughness: 0.2 });
const whiteMat = new THREE.MeshStandardMaterial({ color: 0xffffff, metalness: 0.5, roughness: 0.1 });
const detailMat = new THREE.MeshStandardMaterial({ color: 0x00aaff, emissive: 0x00aaff, emissiveIntensity: 1.5 });

// Guitar Body (Cuerpo base)
const bodyGeo = new THREE.CylinderGeometry(0.6, 0.6, 0.2, 32);
const bodyMesh = new THREE.Mesh(bodyGeo, shipMat);
bodyMesh.rotation.x = Math.PI / 2;
spaceshipGroup.add(bodyMesh);

const bodyGeo2 = new THREE.CylinderGeometry(0.4, 0.4, 0.2, 32);
const bodyMesh2 = new THREE.Mesh(bodyGeo2, shipMat);
bodyMesh2.rotation.x = Math.PI / 2;
bodyMesh2.position.set(0, -0.6, 0);
spaceshipGroup.add(bodyMesh2);

// Cabina brillante sobresaliendo en el frente (+Z) para definir claramente 'arriba'
const cabinGeo = new THREE.BoxGeometry(0.35, 0.5, 0.2);
const cabinMesh = new THREE.Mesh(cabinGeo, detailMat);
cabinMesh.position.set(0, -0.3, 0.15);
spaceshipGroup.add(cabinMesh);

// Alerones transversales cruzando la nave en la cara principal
const alaGeo = new THREE.BoxGeometry(1.8, 0.1, 0.05);
const alaMesh = new THREE.Mesh(alaGeo, whiteMat);
alaMesh.position.set(0, 0, 0.1);
spaceshipGroup.add(alaMesh);

// Guitar Neck (Mastil/Nose principal)
const neckGeo = new THREE.BoxGeometry(0.15, 1.5, 0.1);
const neckMesh = new THREE.Mesh(neckGeo, whiteMat);
neckMesh.position.set(0, 0.8, 0.05);
spaceshipGroup.add(neckMesh);

// Faro delantero en la punta del mastil
const tipGeo = new THREE.ConeGeometry(0.1, 0.2, 8);
const tipMesh = new THREE.Mesh(tipGeo, detailMat);
tipMesh.position.set(0, 1.6, 0.05);
spaceshipGroup.add(tipMesh);

// Thrusters (Motores de luz)
const thrusterGeo = new THREE.ConeGeometry(0.15, 0.4, 16);
const thruster1 = new THREE.Mesh(thrusterGeo, detailMat);
thruster1.position.set(-0.3, -1, 0);
thruster1.rotation.x = Math.PI;
spaceshipGroup.add(thruster1);

const thruster2 = thruster1.clone();
thruster2.position.set(0.3, -1, 0);
spaceshipGroup.add(thruster2);

// Añadimos una luz 3D a la nave para iluminar los planetas
const shipPointLight = new THREE.PointLight(0x00aaff, 50, 20); // Color cyan, alta intensidad
shipPointLight.position.set(0, 1, 0); // En la punta de la nave
spaceshipGroup.add(shipPointLight);

// Setup inicial para tamaño y posicion
spaceshipGroup.scale.set(0.25, 0.25, 0.25);
spaceshipGroup.position.set(8, 0, 12);
scene.add(spaceshipGroup);

// 0. Hero (Sol Digital / The Grid) - y = 0
const sunMat = new THREE.MeshStandardMaterial({ color: 0xffaa00, emissive: 0xffaa00, emissiveIntensity: 0.2, wireframe: true });
const sun = new THREE.Mesh(new THREE.IcosahedronGeometry(3.5, 1), sunMat);
sun.position.set(14, 0, 0); // Texto a la izquierda, sol a la derecha
solarSystem.add(sun);

// 1. RAM (Módulos Aleatorios) - y = -15
const ramMat = new THREE.MeshStandardMaterial({ color: 0xffaa00, metalness: 0.8, roughness: 0.2 });
const ramGroup = new THREE.Group();
const ramPlanet = new THREE.Mesh(new THREE.BoxGeometry(3.2, 3.2, 3.2), ramMat);
ramGroup.add(ramPlanet);
// Pequeños módulos flotando
for(let i=0; i<3; i++) {
    const subModule = new THREE.Mesh(new THREE.BoxGeometry(1.2, 1.2, 1.2), ramMat);
    subModule.position.set((Math.random()-0.5)*5, (Math.random()-0.5)*5, (Math.random()-0.5)*5);
    ramGroup.add(subModule);
}
ramGroup.position.set(14, -15, 0); // Texto a la izquierda, planeta a la derecha
solarSystem.add(ramGroup);

// 2. Disk-Overy (Luna Plateada con Anillo) - y = -30
const diskMat = new THREE.MeshStandardMaterial({ color: 0xc0c0c0, metalness: 1, roughness: 0.1 });
const diskGroup = new THREE.Group();
const diskPlanet = new THREE.Mesh(new THREE.SphereGeometry(2.4, 32, 32), diskMat);
const diskRing = new THREE.Mesh(new THREE.TorusGeometry(4.2, 0.08, 16, 100), diskMat);
diskRing.rotation.x = Math.PI / 2;
diskRing.rotation.y = 0.2;
diskGroup.add(diskPlanet);
diskGroup.add(diskRing);
diskGroup.position.set(2, -30, 0); // Texto a la derecha, planeta a la izquierda
solarSystem.add(diskGroup);

// 3. Human Error All (Caos Mecánico) - y = -45
const errorMat = new THREE.MeshStandardMaterial({ color: 0xff2a2a, metalness: 0.5, roughness: 0.5, wireframe: true });
const errorPlanet = new THREE.Mesh(new THREE.TorusKnotGeometry(2.2, 0.5, 100, 16), errorMat);
errorPlanet.position.set(14, -45, 0); // Texto a la izquierda, planeta a la derecha
solarSystem.add(errorPlanet);

// 4. Home-Work (Red IoT Neón) - y = -60
const homeGroup = new THREE.Group();
const homeMat = new THREE.MeshStandardMaterial({ color: 0x00eeff, wireframe: true });
const homePlanet = new THREE.Mesh(new THREE.IcosahedronGeometry(3, 2), homeMat); 
const coreMat = new THREE.MeshStandardMaterial({ color: 0x0088ff, emissive: 0x0022ff });
const corePlanet = new THREE.Mesh(new THREE.IcosahedronGeometry(1.8, 2), coreMat);
homeGroup.add(homePlanet);
homeGroup.add(corePlanet);
homeGroup.position.set(2, -60, 0); // Texto a la derecha, planeta a la izquierda
solarSystem.add(homeGroup);

// Estrellas de fondo (Efecto de Viaje Espacial)
const particlesGeo = new THREE.BufferGeometry();
const particlesCount = 8000; // Agregamos muchas más estrellas
const posArray = new Float32Array(particlesCount * 3);

for(let i = 0; i < particlesCount * 3; i += 3) {
    // Esparcir partículas masivamente en todos los ejes
    posArray[i] = (Math.random() - 0.5) * 150; // X ancho
    posArray[i+1] = (Math.random() - 0.5) * 300; // Y profundo para cubrir el scroll
    posArray[i+2] = Math.random() * 100 - 80; // Z progresivo hacia el fondo
}

particlesGeo.setAttribute('position', new THREE.BufferAttribute(posArray, 3));
const particlesMat = new THREE.PointsMaterial({
    size: 0.08, // Ligeramente más notables
    color: 0xffaa00, // Estrellas base
    transparent: true,
    opacity: 0.8,
    blending: THREE.AdditiveBlending
});
const particlesMesh = new THREE.Points(particlesGeo, particlesMat);
solarSystem.add(particlesMesh);

// --- INTERACTIVIDAD CON EL MOUSE ---
let mouseX = 0;
let mouseY = 0;
let targetX = 0;
let targetY = 0;

let normalizedMouseX = 0;
let normalizedMouseY = 0;
const cursorVector = new THREE.Vector3();
const targetShipPos = new THREE.Vector3();

const windowHalfX = window.innerWidth / 2;
const windowHalfY = window.innerHeight / 2;

document.addEventListener('mousemove', (event) => {
    mouseX = (event.clientX - windowHalfX);
    mouseY = (event.clientY - windowHalfY);
    
    normalizedMouseX = (event.clientX / window.innerWidth) * 2 - 1;
    normalizedMouseY = - (event.clientY / window.innerHeight) * 2 + 1;
    
    // Mostramos y movemos el cursor 2D que ahora actúa como luz
    const cursor = document.querySelector('.custom-cursor');
    if (cursor) {
        cursor.style.display = 'block'; 
        cursor.style.left = event.clientX + 'px';
        cursor.style.top = event.clientY + 'px';
    }
});

// Agrandar la nave o efecto al hacer hover en botones (opcional, dejamos que el 3D actúe nativamente)
const buttons = document.querySelectorAll('a, .btn, .glass');
buttons.forEach(btn => {
    btn.addEventListener('mouseenter', () => {
        detailMat.emissiveIntensity = 2.0; // Brillar al hacer hover
        spaceshipGroup.scale.lerp(new THREE.Vector3(0.35, 0.35, 0.35), 0.5);
        document.querySelector('.custom-cursor').style.width = '400px';
        document.querySelector('.custom-cursor').style.height = '400px';
    });
    btn.addEventListener('mouseleave', () => {
        detailMat.emissiveIntensity = 0.8;
        spaceshipGroup.scale.lerp(new THREE.Vector3(0.25, 0.25, 0.25), 0.5);
        document.querySelector('.custom-cursor').style.width = '250px';
        document.querySelector('.custom-cursor').style.height = '250px';
    });
});

// --- CÓMO CARGAR TU MODELO DE BLENDER (.glb o .gltf) ---
/* 
INSTRUCCIONES PARA CUANDO TENGAS TUS MODELOS:
1. Exporta tu escena de Blender como archivo .glb
2. Crea una carpeta llamada "models" en la misma ruta que este archivo.
3. Descomenta el código de abajo y borra o comenta la sección "GEOMETRÍA TEMPORAL" arriba.

const loader = new GLTFLoader();
loader.load(
    'models/tu_modelo.glb', // Ruta de tu archivo
    function (gltf) {
        const model = gltf.scene;
        // Escalar y posicionar tu modelo según necesites
        model.scale.set(1.5, 1.5, 1.5);
        model.position.set(0, 0, 0);
        
        // Lo añadimos al mismo grupo para que rote y reaccione al mouse
        group.add(model);
        
        console.log("Modelo de Blender cargado exitosamente!");
    },
    undefined,
    function (error) {
        console.error("Hubo un error cargando el modelo:", error);
    }
);
*/

// --- LOOP DE ANIMACIÓN ---
const clock = new THREE.Clock();

// --- LOGICA DE SCROLL Y COLORES ---
let targetSolarY = 0;

window.addEventListener('scroll', () => {
    // Un mapeo directo al scroll para que el texto HTML y el planeta suban juntos
    // Cada seccion de 100vh corresponde a 15 unidades del mundo 3D
    targetSolarY = (window.scrollY / window.innerHeight) * 15;

    const sections = document.querySelectorAll('.hero, .project-container');
    sections.forEach((sec, index) => {
        const rect = sec.getBoundingClientRect();
        // Si la sección está visible en la parte media de la ventana
        if (rect.top < window.innerHeight * 0.6 && rect.bottom > window.innerHeight * 0.4) {
            const colorHex = sec.getAttribute('data-color');
            if (colorHex) {
                targetColor.set(colorHex);
            }
        }
    });
});

function animate() {
    requestAnimationFrame(animate);

    const elapsedTime = clock.getElapsedTime();

    // Lerp de colores para animaciones suaves basadas en el scroll
    currentColor.lerp(targetColor, 0.05);
    
    // Actualizar luces y polvo en ThreeJS
    pointLight.color.copy(currentColor);
    particlesMat.color.copy(currentColor);

    // Actualizar variables de CSS para que la interface web coincida
    const r = Math.floor(currentColor.r * 255);
    const g = Math.floor(currentColor.g * 255);
    const b = Math.floor(currentColor.b * 255);
    
    document.documentElement.style.setProperty('--accent-color', `rgb(${r}, ${g}, ${b})`);
    document.documentElement.style.setProperty('--accent-glow', `rgba(${r}, ${g}, ${b}, 0.6)`);
    document.documentElement.style.setProperty('--glass-bg', `rgba(${r}, ${g}, ${b}, 0.05)`);
    document.documentElement.style.setProperty('--glass-border', `rgba(${r}, ${g}, ${b}, 0.15)`);

    // Interpolar la posición Y del sistema solar hacia arriba
    // targetSolarY cambia según el div en pantalla
    solarSystem.position.y += 0.05 * (targetSolarY - solarSystem.position.y);

    // Rotación de cada planeta/grupo de los proyectos
    solarSystem.children.forEach(planet => {
        // Excluimos las partículas de animarse como planeta (es el último objeto)
        if (planet.type === "Group" || planet.type === "Mesh") {
            planet.rotation.y += 0.005;
            planet.rotation.x += 0.002;
        }
    });

    // Efecto de Hipervelocidad (Viaje Espacial)
    const positions = particlesGeo.attributes.position.array;
    for(let i = 2; i < particlesCount * 3; i += 3) {
        positions[i] += 0.25; // Velocidad con la que vienen hacia la cámara
        
        // Si las estrellas superan la cámara de frente, regresan al fondo del universo
        if(positions[i] > 20) {
            positions[i] = -80; 
            positions[i-2] = (Math.random() - 0.5) * 150; // Nuevo random X
            positions[i-1] = (Math.random() - 0.5) * 300; // Nuevo random Y
        }
    }
    particlesGeo.attributes.position.needsUpdate = true;
    
    // Rotación suave del cosmos para que no se vea aburrido
    particlesMesh.rotation.y = -elapsedTime * 0.02;
    particlesMesh.rotation.z = elapsedTime * 0.01;

    // Efecto Parallax interactivo guiado por el mouse de manera segura
    // Evitamos rotar todo el solarSystem porque los planetas inferiores orbitarían fuera de cuadro
    const targetCamX = 8 + (mouseX * 0.003); 
    const targetCamY = - (mouseY * 0.003); // inverts to feel natural

    camera.position.x += 0.05 * (targetCamX - camera.position.x);
    camera.position.y += 0.05 * (targetCamY - camera.position.y);

    // --- Animación de Nave 3D ---
    // Calculamos qué coordenada 3D corresponde a la posición del mouse en la pantalla
    cursorVector.set(normalizedMouseX, normalizedMouseY, 0.5);
    cursorVector.unproject(camera);
    cursorVector.sub(camera.position).normalize();
    const distance = - (camera.position.z - 12) / cursorVector.z; // Distancia fija frente a cámara
    targetShipPos.copy(camera.position).add(cursorVector.multiplyScalar(distance));
    
    // Suavizado (Lerping) hacia el destino
    spaceshipGroup.position.lerp(targetShipPos, 0.15);
    
    // Matemáticas para apuntar la nave a la dirección que se mueve
    const diffX = targetShipPos.x - spaceshipGroup.position.x;
    const diffY = targetShipPos.y - spaceshipGroup.position.y;
    
    if (Math.abs(diffX) > 0.01 || Math.abs(diffY) > 0.01) {
        const targetAngle = Math.atan2(diffY, diffX) - Math.PI / 2;
        
        let diffZ = targetAngle - spaceshipGroup.rotation.z;
        // Normalizar diferencia para seguir el camino más corto
        while(diffZ < -Math.PI) diffZ += Math.PI * 2;
        while(diffZ > Math.PI) diffZ -= Math.PI * 2;
        
        spaceshipGroup.rotation.z += diffZ * 0.15; // Velocidad de giro
    }

    // Inclinación hacia adelante: nariz hacia dentro de la pantalla, cola hacia afuera
    // Esto hace que siempre mires la parte superior y la cabina prominente (+Z face)
    spaceshipGroup.rotation.x = 0.5; 
    
    // Ladeo de avión inverso en rol (banking) en base a la velocidad
    spaceshipGroup.rotation.y = diffX * -0.4;

    renderer.render(scene, camera);
}

// Empezar animación
animate();

// --- RESPONSIVE DESIGN ---
window.addEventListener('resize', () => {
    camera.aspect = window.innerWidth / window.innerHeight;
    camera.updateProjectionMatrix();
    renderer.setSize(window.innerWidth, window.innerHeight);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
});
