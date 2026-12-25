// Grid constants
export const rows = 12;
export const columns = 12;
export const epsilon = 10;
export const gap = 100;
export let canvasWidth;
export let canvasHeight;
export let squareSize;
export let availableLocations = [];

export function gridSetup() {
	createLocations()
	canvasWidth = windowWidth/2;
	canvasHeight = windowHeight/2; 
	// Check wether the rows or the columns are the limiting factor
	squareSize = min(canvasWidth/rows, canvasHeight/columns);
}
export function drawGrid() {
	translate(0,0,0 );
	fill(200,200,200);
	// loops over all coordinates.
	for(let i = 0; i < rows; i++) {
		for(let j = 0; j < columns; j++) {
			let coordinatesX = i*squareSize - canvasWidth/4 + epsilon;
			let coordinatesY = j*squareSize - canvasHeight/4 + epsilon;
			square(coordinatesX, coordinatesY, squareSize);
		}
	}
}

export function createLocations() {
	// UNnlike a regular array is 1-indexxed to simplify other functions
	for (let row = 1; row < rows + 1; row++) {
		availableLocations[row] = [];
		for(let column = 1; column < columns + 1; column++){
			availableLocations[row][column] = true;
		}
	}
}
