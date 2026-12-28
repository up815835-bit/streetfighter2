import { FRAME_TIME } from '../../constants/game.js';
import { STAGE_MID_POINT, STAGE_PADDING } from '../../constants/stage.js';
import { drawFrame } from '../../utils/context.js';
import { BackgroundAnimation } from './shared/BackgrounAnimation.js';
import { SkewedFloor } from './shared/SkewedFloor.js';

export class KenStage { 
    image = (document.querySelector('img[alt="stage"]')); // this is how we can access the image of the background that we added to the HTML file.
    music = document.querySelector('audio#theme-dudley');
    floor = new SkewedFloor(this.image, [8, 392, 896, 56]);

    frames = new Map ([
        ['stage-background', [72, 208, 768, 176]],
        ['stage-boat', [8, 16, 521, 180]],
        ['stage-floor-bottom', [8, 448, 896, 16]],

        //Grey Suit Man
        ['grey-suit-1', [600, 24, 16, 24]],
        ['grey-suit-2', [600, 88, 16, 24]],

        // Small Bollard
        ['bollard-small',[800, 184, 21, 16]],
        ['bollard-large',[760, 176, 31, 24]],

        ['barrels', [560, 472, 151, 96]],
    ]);

    flag = new BackgroundAnimation(
        this.image,
        [
            ['flag-1',[848, 312, 40, 32]],
            ['flag-2',[848, 264, 40, 32]],
            ['flag-3',[848, 216, 40, 32]],
        ],
        [['flag-1',133],['flag-2',133], ['flag-3',133]],
    );
    baldMan = new BackgroundAnimation (
        this.image,
        [
            ['bald-man-1', [552, 8, 40, 64]],
            ['bald-man-2', [552, 72, 40, 64]],
            ['bald-man-3', [552, 136, 40, 64]],
        ],
        [['bald-man-1', 100], ['bald-man-2', 133], ['bald-man-3', 664], ['bald-man-2', 133]],
    );
    cheeringWoman = new BackgroundAnimation(
        this.image,
        [
            ['woman-1', [624, 16, 32, 56]],
            ['woman-2', [624, 80, 32, 56]],
            ['woman-3', [624, 144, 32, 56]],
        ],
        [['woman-1', 216], ['woman-2', 216], ['woman-3', 216], ['woman-2', 216]],
    );
    greenJumperGuy = new BackgroundAnimation(
        this.image,
        [
            ['green-jumper-1', [664, 16, 32, 56]],
            ['green-jumper-2', [664, 80, 32, 56]],
        ],
        [
            ['green-jumper-1', 664], ['green-jumper-2', 498], ['green-jumper-1', 133],
            ['green-jumper-2', 133],
        ],
    );
    blueCoatGuy = new BackgroundAnimation(
        this.image,
        [
            ['blue-coat-1', [704, 16, 48, 56]],
            ['blue-coat-2', [704, 80, 48, 56]],
            ['blue-coat-3', [704, 144, 48, 56]],
        ],
        [
            ['blue-coat-1', 996], ['blue-coat-2', 133],['blue-coat-3', 100],
            ['blue-coat-2', 133],['blue-coat-1', 249],['blue-coat-2', 133],
            ['blue-coat-3', 100],['blue-coat-2', 133],
        ],
    );
    purpleJumperGuy = new BackgroundAnimation(
        this.image,
        [
            ['purple-jumper-1', [808, 24, 48, 32]],
            ['purple-jumper-2', [808, 72, 48, 32]],
            ['purple-jumper-3', [808, 120, 48, 32]],
        ],
        [
            ['purple-jumper-1', 1992], ['purple-jumper-2', 166], ['purple-jumper-3', 166],
            ['purple-jumper-2', 166],['purple-jumper-1', 664],['purple-jumper-2', 166],
            ['purple-jumper-3', 166],['purple-jumper-2', 166],['purple-jumper-3', 166],
            ['purple-jumper-2', 166],
        ],
    );
    brownSuitGuy = new BackgroundAnimation (
        this.image,
        [
            ['brown-suit-1',[760, 16, 40, 40]],
            ['brown-suit-2',[760, 64, 40, 40]],
            ['brown-suit-3',[760, 112, 40, 40]],
        ],
        [
            ['brown-suit-1', 133],['brown-suit-2', 133],['brown-suit-3', 133],
            ['brown-suit-2', 133],
        ],
    );

    greySuitMan = {
        animationFrame: 0,
        animationTimer: 0,
        animationDelay: 0,
    };
    boat = {
        position: {x :0, y: 0},
        animationFrame: 0,
        animationTimer :0,
        animationDelay: 18,
        animationBob: [0, -1, -2, -3, -4, -3, -2, -1],
    };   
    
    constructor() {
        this.music.play();
    }
        
    updateBoat(time) {
        if (time.previous > this.boat.animationTimer + this.boat.animationDelay * FRAME_TIME) {
            this.boat.animationTimer = time.previous;
            this.boat.animationFrame += 1;
            this.boat.animationDelay = 22 + (Math.random() * 16 - 8);

            if (this.boat.animationFrame >= this.boat.animationBob.length) {
                this.boat.animationFrame = 0;
            }
        }   
    }

    updateGreySuitMan(time) {
        if (time.previous > this.greySuitMan.animationTimer + this.greySuitMan.animationDelay) {
            this.greySuitMan.animationTimer = time.previous;
            this.greySuitMan.animationDelay = 100 + (Math.random() * 900);
            this.greySuitMan.animationFrame = !this.greySuitMan.animationFrame;
        }
    }

    update(time) {
        this.flag.update(time);
        this.updateBoat(time);
        this.baldMan.update(time);  
        this.updateGreySuitMan(time);
        this.cheeringWoman.update(time);
        this.greenJumperGuy.update(time);
        this.blueCoatGuy.update(time);
        this.purpleJumperGuy.update(time);
        this.brownSuitGuy.update(time);
    }

    drawFrame(context, key, x, y) {
        drawFrame(context, this.image, this.frames.get(key), x, y);
    }
    
    drawSkyOcean(context, camera) {
        const backgroundX = Math.floor(16 -(camera.position.x / 2.157383));

        this.drawFrame(context, 'stage-background', backgroundX, -camera.position.y);
        this.flag.draw(context, backgroundX + 560, 16 - camera.position.y);
    }


    drawBoat(context, camera) {
        this.boat.position = {
            x: Math.floor(150 - (camera.position.x / 1.613445)),
            y: Math.floor(-camera.position.y + this.boat.animationBob[this.boat.animationFrame]), 
        };

        this.drawFrame(context, 'stage-boat', this.boat.position.x, this.boat.position.y);
        this.baldMan.draw(context, this.boat.position.x + 128, this.boat.position.y + 96);
        this.drawFrame(
            context, 
            `grey-suit-${this.greySuitMan.animationFrame + 1}`, 
            this.boat.position.x + 167, 
            this.boat.position.y+ 112
        );
        this.cheeringWoman.draw(context, this.boat.position.x + 192, this.boat.position.y + 104);
        this.greenJumperGuy.draw(context, this.boat.position.x + 224, this.boat.position.y + 104);
        this.blueCoatGuy.draw(context, this.boat.position.x + 288, this.boat.position.y + 96);
        this.purpleJumperGuy.draw(context, this.boat.position.x + 128, this.boat.position.y + 24);
        this.brownSuitGuy.draw(context, this.boat.position.x + 88, this.boat.position.y + 24);
    }

    drawFloor(context, camera) {
        this.floor.draw(context, camera, 176);
        this.drawFrame(
            context, 'stage-floor-bottom',
            STAGE_PADDING - camera.position.x * 1.1, 232 - camera.position.y,
        );
    }

    drawSmallBollards (context, camera) {
        const cameraXOffset = camera.position.x / 1.54;
        const y = 166 - camera.position.y;

        this.drawFrame(context, 'bollard-small', Math.floor(468 - 92 - cameraXOffset), y);
        this.drawFrame(context, 'bollard-small', Math.floor(468 + 92 - cameraXOffset), y);
    }

    drawLargeBollards (context, camera) {
        const midPoint = STAGE_MID_POINT + STAGE_PADDING;
        const cameraXOffset = camera.position.x / 0.958;
        const y = 200 - camera.position.y;

        this.drawFrame(context, 'bollard-large', Math.floor(midPoint - 147 - cameraXOffset), y);
        this.drawFrame(context, 'bollard-large', Math.floor(midPoint + 147 - cameraXOffset), y);
    }


    // drawImage(context, frameKey, x, y) {
    //     const [sourceX, sourceY, sourceWidth, sourceHeight] = this.frames.get(frameKey);

    //     context.drawImage(
    //         this.image,
    //         sourceX, sourceY, sourceWidth, sourceHeight,
    //         x, y, sourceWidth, sourceHeight,
    //     );
    // }

    drawBackground(context, camera) {
        this.drawSkyOcean(context, camera);
        this.drawBoat(context, camera);
        this.drawFloor(context,camera);
        this.drawSmallBollards(context, camera);
        this.drawFrame (context, 'barrels', Math.floor(872 - camera.position.x), 120 - camera.position.y);
    } 
        // this.drawImage(context, 'stage-background', Math.floor(16 -(camera.position.x)), -camera.position.y );
        // this.drawImage(context, 'stage-aeroplane',Math.floor(150 -(camera.position.x)), -camera.position.y );
        // this.drawImage (context, 'stage-floor',Math.floor(192 -(camera.position.x)), -camera.position.y );

        // this.floor.draw(context, camera, 176);
    
    
    drawForeground(context, camera) {
        this.drawLargeBollards(context, camera);
    }
    

}
        // this.drawLargeWoodenCrates(context, camera);
        // context.drawImage(this.image, 0, 0, ) // context.canvas.width, context.canvas.height); // this draws the background image which will cover the canvas

