import { STAGE_FLOOR } from '../../../constants/stage.js';

export class Shadow { 
    image = document.querySelector('img[alt="shadow"]');
    frame = [[0, 0, ,45, 9], [23, 7]];
    
    constructor (fighter) { 
        this.fighter = fighter;  
    }

    update = () => undefined;
    
    draw(context, camera) {
        const [
            [x, y, width, height],
            [originX, originY],
        ] = this.frame;

        const scale = 1 - (STAGE_FLOOR - this.fighter.position.y) / 250;

        context.globalAlpha = 0.5;
        context.drawImage(
            this.image,
            x, y, 
            width, height,
            Math.floor(this.fighter.position.x - camera.position.x - originX),
            Math.floor(STAGE_FLOOR - originY),
            width, height,
            Math.floor(this.fighter.position.x - originX * scale),
            Math.floor(STAGE_FLOOR - camera.position.y - originY * scale),
            Math.floor(width * scale), Math.floor(height * scale),
        );
        context.globalAlpha = 1;
    }
}