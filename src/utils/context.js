import { SCREEN_WIDTH, SCREEN_HEIGHT } from '../constants/game.js';

export function getContext() {
    const canvasEl = document.querySelector('canvas'); // this event prevents your code from running until the whole HTML page has finished loading any necessary ressources
    const context = canvasEl.getContext('2d'); // because canvas element has no drawing functions itself, the canvas has various contexts that we can look into like '2d' 
    
    context.imageSmoothingEnabled = false;
    context.canvas.width = SCREEN_WIDTH;
    context.canvas.height = SCREEN_HEIGHT;

    return context;
}

 
export function drawFrame(context, image, dimensions, x, y, direction = 1 ) {
    const [sourceX, sourceY, sourceWidth, sourceHeight] = dimensions;
    
    context.scale(direction, 1);
    context.drawImage(
        image,
        sourceX, sourceY, sourceWidth, sourceHeight,
        x * direction, y, sourceWidth, sourceHeight,    
    );
    context.setTransform(1, 0, 0, 1, 0, 0);
}