import 'tanks.js'
import 'grid.js'
import 'terminal.js'

let cam;
let tanks = [];

function setup() {
	createCanvas(windowWidth, windowHeight, WEBGL);
	gridSetup();
	test = new tank("test");
	terminal = new terminal();
	terminal.setup();
	setupCamera();
}
function draw() {
	background(100);
	drawGrid();
	test.draw();
	orbitControl(0.01,1,1);
}
function setupCamera() {
	cam = createCamera();
	setCamera(cam);
	// Place the camera at 
   cam.setPosition(0, 600, -400);
   // Point the camera at the origin.
   cam.lookAt(0, 0, 0);
}

function keyTyped() {
    if (keyCode === 13) { // Enter key
		terminal.enter();
  } 
}
