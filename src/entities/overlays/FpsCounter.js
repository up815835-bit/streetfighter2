
import { SCREEN_HEIGHT, SCREEN_WIDTH } from '../../constants/game.js';
// This is a class that will be used to display the frames per second (FPS) of the game. The FPS is a measure of how many frames are being rendered per second, and is an important metric for determining the performance of the game. A higher FPS means that the game is running more smoothly. The FPS counter will be displayed in the middle of the screen, and will be updated every frame.
// this class is especially useful for debugging and performance testing, as it allows us to see how well the game is running on different devices and under different conditions. By monitoring the FPS, we can identify performance bottlenecks and optimize the game to run more efficiently.  A non online game can be optimized to run at a hon rime a opposed to FPS. 
export class FpsCounter {
    constructor() {
        this.fps = 0;
    }

    update(time) {
        this.fps = Math.trunc(1 / time.secondsPassed);
    }

    draw(context) {
        context.font = '14px Arial';
        context.fillStyle = '88FF88';
        context.textAlign = 'right';
        context.fillText(`${this.fps}`, SCREEN_WIDTH - 2, SCREEN_HEIGHT -2);
    }
}