 export class tank { //remember to make actions lose AP***
	constructor(player) {
		this.location = {x:1,y:1},
		this.hp = 3,
		this.ap = 1,
		this.player = player,
		this.color = [random(255), random(255), random(255)] //fix later?
		
	}
	
	move(amount, direction) {
		// Buffer variable
		let newLocation = {x:this.location.x, y:this.location.y}
		// If it wants to move in x add to the first location. else add to the second
		if (direction == 'x')
			newLocation.x += amount
		else if (direction == 'y')
			newLocation.y += amount
		else {
			console.log('Function was called wrong')
			return
		}
		this.updateLocation(newLocation)
	}

	 moveTo(x,y) { // Not to be used by players, so dont apply AP cost
		let newLocation = {x:x, y:y}
		
	 }
	
	damage(amount){
		this.hp -= amount
	}
	
	draw() {
		const floatGap = 10
		// These are the same as the grid drawing algorythm 
		// except theyre offset slightly so that their "0" is in the middle of a square
		let coordinatesX = (this.location.x*squareSize - canvasWidth/4 + epsilon) - squareSize/2
		let coordinatesY = (this.location.y*squareSize - canvasHeight/4 + epsilon) - squareSize/2
		translate(coordinatesX, coordinatesY, - floatGap)
		fill(this.color)
		box(squareSize-10)
		for(let i = 0; i < this.hp; i++) {
			
		}
		translate(0,0,0)
		return
	}

	gainAP(amount){
		this.ap += amount
	}
	spendAP(amount){
		this.ap -= amount
		if (this.ap < 0) {
			this.ap += amount
			console.log('insufficient AP')
		}
	}

	 updateLocation(newLocation) {
		// Check that the new location is available by comparing it to the global array
 		try {
			if (availableLocations[newLocation.x][newLocation.y] == false || availableLocations[newLocation.x][newLocation.y] === undefined) {
				console.log('location is unavailable')
				return;
			}
		}
		catch {
			console.log('location is out of bounds')
			return
		}
		availableLocations[newLocation.x][newLocation.y] = false
		availableLocations[this.location.x][this.location.y] = true
		this.location = newLocation
	  }
}

export function isLocationAvailable(location) {
	if (location == false || location === undefined) {
		return false;
	}
	return true;
}

