import { FRAME_TIME } from '../../../constants/game.js';

export class HitSplash {

    frames = []; 
    animationFrame =-1;
    animationTimer = 0;
    image = document.querySelector('img[alt="decals"]');
        
    constructor (x, y, playerId,time, onEnd) {
        this.position = { x, y };
        this.playerId = playerId;
        this.onEnd = onEnd;  
    }

    update (time) {
        if (time.previous < this.animationTimer + 4 * FRAME_TIME) return;
        this.animationFrame += 1;
        this.animationTimer = time.previous;

        if (this.animationFrame >= 4) this.onEnd(this);
    }


    draw(context, camera) {
        const [
            [x, y, width, height], [originX, originY],
        ] = this.frames[this.animationFrame + this.playerId * 4];

        context.drawImage(
            this.image,
            x, y,
            width, height,
            Math.floor(this.position.x - camera.position.x - originX),
            Math.floor(this.position.y - camera.position.y - originY),
            width, height,
        );        
    }
}