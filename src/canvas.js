import { randomIntFromRange, randomColor, distance } from './utils/utils.js';
// import { color3 } from './utils/colorArrays.js';

const canvas = document.querySelector('canvas');
const c = canvas.getContext('2d');

canvas.width = innerWidth;
canvas.height = innerHeight;

addEventListener('resize', () => {
    canvas.width = innerWidth
    canvas.height = innerHeight

    init()
})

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
        this.lastMousePosi = { x: x, y: y };

        this.update = () => {
            // dRAG EFFECT ON MOUSE MOVE
            this.lastMousePosi.x += (mouse.x - this.lastMousePosi.x) * 0.05;
            this.lastMousePosi.y += (mouse.y - this.lastMousePosi.y) * 0.05;

            this.radians += this.velocity;
            this.x = this.lastMousePosi.x + Math.cos(this.radians) * this.distanceFromCenter;
            this.y = this.lastMousePosi.y + Math.sin(this.radians) * this.distanceFromCenter;

            this.draw();
        }

        this.draw = () => {
            c.beginPath();
            c.arc(this.x, this.y, this.radius, 0, Math.PI * 2, false);
            c.fillStyle = this.color;
            c.fill();
            c.closePath();
        }
    }
}

let particles;
function init() {
    particles = [];

    for (let i = 0; i < 5; i++) {
        particles.push(new Particle(canvas.width / 2, canvas.height / 2, 5, 'blue'));
    }
}

function animate() {
    requestAnimationFrame(animate);
    c.fillStyle = 'rgba(255,255,255, 0.065)';
    c.fillRect(0, 0, canvas.width, canvas.height);

    particles.forEach(particle => {
        particle.update();
    });

    // c.fillText('dattebayo', mouse.x, mouse.y);
    //call the object.update() method
}

init();
animate();