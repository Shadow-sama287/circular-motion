import { randomIntFromRange, randomColor, distance } from './utils/utils.js';
import { color10 } from './utils/colorArrays.js';

const canvas = document.querySelector('canvas');
const c = canvas.getContext('2d');

canvas.width = innerWidth;
canvas.height = innerHeight;

addEventListener('resize', () => {
    canvas.width = innerWidth
    canvas.height = innerHeight

    init()
})

let isMousePressed = false;

addEventListener('mousedown', (event) => {
    if (event.button === 0) { //left click
        isMousePressed = true;
    }
})

addEventListener('mouseup', (event) => {
    if (event.button === 0) { //left click
        isMousePressed = false;
    }
})

let orbitCenter = {
    x: canvas.width / 2,
    y: canvas.height / 2
}

var mouse = {
    x: canvas.width / 2,
    y: canvas.height / 2
}

addEventListener('mousemove', (event) => {
    mouse.x = event.clientX;
    mouse.y = event.clientY;
})

class Particle {
    constructor(x, y, radius, color) {
        this.x = x;
        this.y = y;
        this.radius = radius;
        this.color = color;
        this.distanceFromCenter = randomIntFromRange(50, 150);
        this.radians = Math.random() * Math.PI * 2;
        this.velocity = 0.05;
        this.lastMousePosi = { x: orbitCenter.x, y: orbitCenter.y };

        this.update = () => {
            // for smoothing we use line instead of circles
            const lastPoint = { x: this.x, y: this.y };

            // ONLY update orbit center when mouse is pressed
            if (isMousePressed) {
                this.lastMousePosi.x += (mouse.x - this.lastMousePosi.x) * 0.05;
                this.lastMousePosi.y += (mouse.y - this.lastMousePosi.y) * 0.05;
            }

            this.radians += this.velocity;
            this.x = this.lastMousePosi.x + Math.cos(this.radians) * this.distanceFromCenter;
            this.y = this.lastMousePosi.y + Math.sin(this.radians) * this.distanceFromCenter;

            this.draw(lastPoint);
        }

        this.draw = (lastPoint) => {
            c.beginPath();
            c.strokeStyle = this.color;
            c.lineWidth = this.radius;
            c.moveTo(lastPoint.x, lastPoint.y);
            c.lineTo(this.x, this.y);
            c.stroke();
            c.closePath();
        }
    }
}

let particles;
function init() {
    particles = [];

    for (let i = 0; i < 50; i++) {
        let randomRadius = randomIntFromRange(1, 7)
        particles.push(new Particle(canvas.width / 2, canvas.height / 2, randomRadius, randomColor(color10)));
    }
}

function animate() {
    requestAnimationFrame(animate);
    c.fillStyle = 'rgba(255,255,255, 0.065)';
    c.fillRect(0, 0, canvas.width, canvas.height);
    console.log(isMousePressed);


    particles.forEach(particle => {
        particle.update();
    });

    // c.fillText('dattebayo', mouse.x, mouse.y);
    //call the object.update() method
}

init();
animate();