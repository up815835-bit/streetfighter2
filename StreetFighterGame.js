import { Sagat } from './entities/fighters/Sagat.js';
import { Cammy } from './entities/fighters/Cammy.js';
import { Stage } from './entities/Stage.js';
import { FpsCounter } from './entities/FpsCounter.js';
import { STAGE_MID_POINT, STAGE_PADDING } from './constants/stage.js';
import { pullGamepads, registerGamepadEvents, registerKeyboardEvents } from './InputHandler.js';
import { StatusBar } from './entities/overlays/StatusBar.js';
import { Camera } from './Camera.js';
import { getContext } from './utils/context.js';

export class StreetFighterGame{
    constructor() {
        this.context = getContext();
        this.fighters = [new Cammy(0),new Sagat(1),
        ];

        this.fighters[1].opponent = this.fighters[0];
        this.fighters[0].opponent = this.fighters[1];

        this.camera = new Camera (STAGE_MID_POINT + STAGE_PADDING - (this.context.canvas.width /2 ), 16, this.fighters);

        
        
    //document.addEventListener('submit', (event) => handleFormSubmit(event, fighters));

        this.entities = [// this is an array that will hold all the entities in the game. An entity is anything that can be drawn on the screen, such as a fighter or a background. This array will be used to update and draw all the entities in the game.
            new Stage(), 
            ... this.fighters,
            new FpsCounter(),
            new StatusBar(this.fighters),
        ];

        this.frameTime = {
            previous: 0,
            secondsPassed: 0,
        }; // this is a variable that will be used to store the time of the previous frame. It is used to calculate the time difference between frames, which is used to update the position of the fighters.
    } 

    
    update() {
        this.camera.update(this.frameTime, this.context);

        for (const entity of this.entities) {
            entity.update(this.frameTime, this.context, this.camera); 
        }// this is how we can loop through all the entities in the game and update their position based on the time difference between frames. This is necessary to make the fighters move across the screen.
    }

    draw() {
        for (const entity of this.entities) {
            entity.draw(this.context, this.camera); 
        }    
    }

//wrappping code in a function so it is executed after each frame
    frame(time) {  
        window.requestAnimationFrame(this.frame.bind(this));

        this.frameTime = {
            secondsPassed: (time - this.frameTime.previous) / 1000, // this is how we can calculate the time difference between frames. The time parameter is the current time in milliseconds, and previousTime is the time of the previous frame. We divide by 1000 to convert milliseconds to seconds.
            previous: time, // this is how we can update the time of the previous frame to the current time. This is necessary to calculate the time difference between frames.
        }

        pullGamepads();    
        this.update();
        this.draw();
    }

    // sagat.update(secondsPassed, context); // GameViewport.HEIGHT); 
    // cammy.update(secondsPassed, context); // GameViewport.HEIGHT);

// context.clearRect(0, 0, GameViewport.WIDTH, GameViewport.HEIGHT); // this clears the canvas before each frame is drawn to prevent the image from being drawn on top of itself

// context.fillStyle = 'black'; 

// context.fillRect(0, 0, GameViewport.WIDTH, GameViewport.HEIGHT);
        
    // stage.draw(context);
    // sagat.draw(context);
    // cammy.draw(context);

    // console.log (time);
   
    start(){
        registerKeyboardEvents();
        registerGamepadEvents();

    
        window.requestAnimationFrame(this.frame.bind(this)); // this is a method that tells the browser to call a specified function to update an animation before the next repaint. The method takes a callback function as an argument to be invoked before the repaint. It is a more efficient way to create animations than using setTimeout or setInterval, as it allows the browser to optimize the animation for better performance and smoother rendering.
    
// console.log(context); // how the code talks to confirm that things work
    }
}
