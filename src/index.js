import { StreetFighterGame } from './StreetFighterGame.js';

// window.onload = function () {} used to execute code after the entire page has loaded and so if used elsewhere in the code it will not work because the code will be executed before the page has finished loading. second windows.onload used after the first or any subsequent use like this will overwirite and delete the previous. 

window.addEventListener('load', function () {
    window.addEventListener('click', function () { 
        new StreetFighterGame().start();
    }, {once: true});
});
    
//     const canvasEl = document.querySelector('canvas'); // this event prevents your code from running until the whole HTML page has finished loading any necessary ressources
//     const context = canvasEl.getContext('2d'); // because canvas element has no drawing functions itself, the canvas has various contexts that we can look into like '2d' 
    
//     context.imageSmoothingEnabled = false;

//     const fighters = [
//         new Cammy(104, STAGE_FLOOR, FighterDirection.RIGHT),
//         new Sagat(280, STAGE_FLOOR, FighterDirection.LEFT),
//     ];

//      document.addEventListener('submit', (event) => handleFormSubmit(event, fighters));

//     const entities = [// this is an array that will hold all the entities in the game. An entity is anything that can be drawn on the screen, such as a fighter or a background. This array will be used to update and draw all the entities in the game.
//         new Stage(), 
//         ... fighters,
//         new FpsCounter(),
//     ];

//     let frameTime = {
//      previous: 0,
//      secondsPassed: 0,
//     }; // this is a variable that will be used to store the time of the previous frame. It is used to calculate the time difference between frames, which is used to update the position of the fighters.

//     wrappping code in a function so it is executed after each frame
//     function frame(time) {  
//         window.requestAnimationFrame(frame);

//         frameTime = {
//             secondsPassed: (time - frameTime.previous) / 1000, // this is how we can calculate the time difference between frames. The time parameter is the current time in milliseconds, and previousTime is the time of the previous frame. We divide by 1000 to convert milliseconds to seconds.
//             previous: time, // this is how we can update the time of the previous frame to the current time. This is necessary to calculate the time difference between frames.
//         }

//         for (const entity of entities) { 
//             entity.update(frameTime, context); 
//         }// this is how we can loop through all the entities in the game and update their position based on the time difference between frames. This is necessary to make the fighters move across the screen.

//         for (const entity of entities) {
//             entity.draw(context); 
//         }
//     }
//         sagat.update(secondsPassed, context); // GameViewport.HEIGHT); 
//         cammy.update(secondsPassed, context); // GameViewport.HEIGHT);

//    context.clearRect(0, 0, GameViewport.WIDTH, GameViewport.HEIGHT); // this clears the canvas before each frame is drawn to prevent the image from being drawn on top of itself

//     context.fillStyle = 'black'; 

//     context.fillRect(0, 0, GameViewport.WIDTH, GameViewport.HEIGHT);
        
//         stage.draw(context);
//         sagat.draw(context);
//         cammy.draw(context);

//         console.log (time);

     
    

//     this.document.addEventListener('submit', (event) => handleFormSubmit(event, fighters));

//     window.requestAnimationFrame(frame); // this is a method that tells the browser to call a specified function to update an animation before the next repaint. The method takes a callback function as an argument to be invoked before the repaint. It is a more efficient way to create animations than using setTimeout or setInterval, as it allows the browser to optimize the animation for better performance and smoother rendering.
    
// console.log(context); // how the code talks to confirm that things work  
// });
 