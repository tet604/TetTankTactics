export class terminal {
	constructor() {
		this.history = []; //array of past inputs
		this.input;
		this.container = createDiv();
		//this.player = ¿?
	} 
	setup(){
		this.container = createDiv();
		this.container.style('background-color','black');
		this.container.style('color','white');
		this.container.style('width','400px');
		this.container.position(canvasWidth/2,100);
		this.input = createInput('> ','autofocus');
		this.input.style('background-color','black');
		this.input.style('color','white');
		this.input.style('width','400px');
		this.input.parent(this.container);
		this.input.attribute('align', 'bottom');
		this.container.draggable();
	}
	enter(){
		this.manageCommands(this.input.value());
		this.addToHistory(this.input.value());
		this.input.value('> ','autofocus');
	}
	addToHistory(text){
		this.container.remove();
		this.setup();
		let size = this.history.push(text);
		if (size > 5) { 
			this.history = this.history.slice(1); // Removes first/oldest entry if theres more than 5
			console.log(this.history);
		}
		for(let _ = 0; _ < size; _++) {
			let buffer = [];
			buffer[_] = createP(this.history[_]);
			buffer[_].parent(this.container);
		}
	}
	manageCommands(command){
		command = command.split(" ");
		if (command.lenght > 3) {
			// output error code too many args
			return;
		}
		else if (command[0].toUpperCase() in moveCommand) {
			return;
		}
		else if (command[0].toUpperCase() in shootCommand) {
			return;
		}
		else if (command[0].toUpperCase() in aidCommand) {
			return;
		}
				else if (command[0].toUpperCase() in helpCommand) {
			return;
		}
		else
			return;
	}
}

// Commands
export const moveCommand = ['M', 'G', 'GO', 'MOVE'];
export const shootCommand = ['S', 'SHOOT', 'FIGHT'];
export const aidCommand = ['A', 'AID'];
export const helpCommand = ['H','HELP', 'INFO', 'COMMANDS'];
