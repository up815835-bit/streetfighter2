import { registerKeyboardEvents, registerGamepadEvents, pollGamepads } from './engine/InputHandler.js';
import { getContext } from './utils/context.js';
import { BattleScene } from './scenes/BattleScene.js';


export class StreetFighterGame{
    context = getContext();

    frameTime = {
        previous: 0,
        secondsPassed: 0,
    }; // this is a variable that will be used to store the time of the previous frame. It is used to calculate the time difference between frames, which is used to update the position of the fighters.
     
    constructor() {
        

        this.scene = new BattleScene();
    }

    frame(time) {  
        window.requestAnimationFrame(this.frame.bind(this));

        this.frameTime = {
            secondsPassed: (time - this.frameTime.previous) / 1000, // this is how we can calculate the time difference between frames. The time parameter is the current time in milliseconds, and previousTime is the time of the previous frame. We divide by 1000 to convert milliseconds to seconds.
            previous: time, // this is how we can update the time of the previous frame to the current time. This is necessary to calculate the time difference between frames.
        };

        pollGamepads();    
        this.scene.update(this.frameTime, this.context);
        this.scene.draw(this.context);
    }
   
    start(){
        registerKeyboardEvents();
        registerGamepadEvents();
    
        window.requestAnimationFrame(this.frame.bind(this)); // this is a method that tells the browser to call a specified function to update an animation before the next repaint. The method takes a callback function as an argument to be invoked before the repaint. It is a more efficient way to create animations than using setTimeout or setInterval, as it allows the browser to optimize the animation for better performance and smoother rendering.
    
    }
}
