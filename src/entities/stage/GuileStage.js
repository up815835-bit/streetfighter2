// import { FRAME_TIME } from '../../constants/game.js';
// import { STAGE_MID_POINT, STAGE_PADDING } from '../../constants/stage.js';
// import { drawFrame } from '../../utils/context.js';
// import { BackgroundAnimation } from './shared/BackgrounAnimation.js';
// import { SkewedFloor } from './shared/SkewedFloor.js';

// export class GuileStage {
//     constructor() {
//         this.image = document.querySelector('img[alt="stage"]') // this is how we can access the image of the background that we added to the HTML file.
//         this.floor = new SkewedFloor(this.image, [8, 392, 896, 72]);

//         this.frames = new Map ([
//             ['stage-background', [8, 256, 768, 224]],
//             ['stage-aeroplane', [297, 110, 561, 74]],
//             ['stage-floor-bottom', [8, 181, 1024, 67]],
        
    
//             // Wooden Crates 
//             ['crate-wooden', [784, 256, 96, 80]],
//         ]);

//         this.brunetteWoman = new BackgroundAnimation(
//                 this.image,
//                 [
//                     ['brunette-woman-1', [224, 568, 48, 42]],
//                     ['brunette-woman-2', [280, 568, 48, 43]],
//                     ['brunette-woman-3', [336, 552, 16, 57]],
//                 ],
//                 [['brunette-woman-1', 100], [['brunette-woman-2', 133], ['brunette-woman-3', 664], ['brunette-woman-4', 133]]],
//             );
//         this.cappedMan = new BackgroundAnimation(
//                 this.image,
//                 [
//                     ['this-capped-Man-1', [224, 494, 48, 42]],
//                     ['this-capped-Man-2', [280, 493, 48, 43]],
//                     ['this-capped-Man-3', [224, 494, 48, 42]],
//                 ],
//                 [['capped-man-1', 100], [['capped-man-2', 133], ['capped-man-2', 664], ['capped-man-2', 133]]],
//             );
//         this.shadesGreenMan = new BackgroundAnimation(
//                 this.image,
//                 [
//                     ['this-shades-green-man-1', [391, 489, 25, 39]],
//                     ['this-shades-green-man-2', [424, 489, 24, 39]],
//                     ['this-shades-green-man-3', [458, 489, 22, 39]],
//                 ],
//                 [['shades-green-man-1', 100], [['shades-green-man-2', 133], ['shades-green-man-3', 664], ['shades-green-man-4', 133]]],
//             );
//         this.jacketGreenMan = new BackgroundAnimation(
//                 this.image,
//                 [
//                     ['jacket-green-man-1', [480, 540, 40, 76]],
//                     ['jacket-green-man-2', [528, 562, 24, 50]],
//                     ['jacket-green-man-3', [560, 592, 24, 50]],
//                 ],
//                 [['jacket-green-man-1', 100], [['jacket-green-man-2', 133], ['jacket-green-man-3', 664], ['jacket-green-man', 133]]],
//             );
//         this.standingGreenMan = new BackgroundAnimation(
//                 this.image,
//                 [
//                     ['standing-green-man-1', [640, 528, 24, 16]],
//                     ['standing-green-man-2', [641, 552, 23, 16]],
//                     ['standing-green-man-3', [640, 576, 24, 16]],
//                 ],
//                 [['standing-green-man-1', 100], [['standing-green-man-2', 133], ['standing-green-man-3', 664], ['standing-green-man', 133]]],
//             );
//         this.blondeWoman = new BackgroundAnimation(
//                 this.image,
//                 [
//                     ['blonde-woman-1', [448, 492, 24, 16]],
//                     ['blonde-woman-2', [520, 492, 18, 36]],
//                     ['blonde-woman-3', [552, 484, 17, 44]],
//                     ['blonde-woman-4', [672, 512, 27, 45]],
//                     ['blonde-woman-5', [672, 568, 29, 45]],

//                 ],
//                 [['blonde-woman-1', 100], [['blonde-woman-2', 133], ['blonde-woman-3', 664], ['blonde-woman-4', 133], ['blonde-woman-5', 133]]],
//             );      
//         }

//     update(time) {
//         this.brunetteWoman.update(time);
//         this.cappedMan.update(time);
//         this.shadesGreenMan.update(time);
//         this.jacketGreenMan.update(time);
//         this.standingGreenMan.update(time);
//         this.blondeWoman.update(time); 
//     }

//     drawFrame(context, frameKey, x, y) {
//         drawFrame(context, this.image, this.frames.get(frameKey), x, y);
//     }
    
//     drawSkyOcean(context, camera) {
//         const backgroundX = Math.floor(16 -(camera.position.x / 2.157383))

//         this.drawFrame(context, 'stage-background', backgroundX, -camera.position.y)
//         this.planeflaps.draw(context, backgroundX + 560, 16 - camera.position.y);
//     }

//     drawAeroplane(context, camera) {
//         this.drawAeroplane.position = {
//             x: Math.floor(150 - (camera.position.x)),
//             y: Math.floor(-camera.position.y),     
//         };

//         this.drawFrame(
//             context, 
//             'Aeroplane', 
//             this.aeroplane.position.x, 
//             this.aeroplane.position.y);
        
//         this.planeflaps.draw(context, this.aeroplane.position.x + 128, this.aeroplane.position.y + 96);
//             this.drawFrame(
//                 context,
//                 this.aeroplane.position.x + 167,
//                 this.aeroplane.position.y + 112,
//         );

//         this.brunetteWoman.draw(context, this.aeroplane.x + 128, this.aeroplane.position.y);
//         this.cappedMan.draw(context, this.aeroplane.x + 128, this.aeroplane.position.y + 96);
//         this.shadesGreenMan.draw(context, this.aeroplane.x + 128, this.aeroplane.position.y + 96);
//         this.jacketGreenMan.draw(context, this.aeroplane.x + 128, this.aeroplane.position.y + 96);
//         this.standingGreenMan.draw(context, this.aeroplane.x + 128, this.aeroplane.position.y + 96);
//         this.blondeWoman.draw(context, this.aeroplane.x + 128, this.aeroplane.position.y + 96);
//     }

//     drawFloor(context, camera) {
//         this.floor.draw[context, camera, 176];
        
//         this.drawFrame(
//             context, 'stage-floor-bottom',
//             STAGE_PADDING - camera.position.x * 1.1, 232 - camera.position.y,
//         );
//     }

//     drawWoodenCrates (context, camera) {
//         const cameraXOffset = camera.position.x / 1.54;
//         const y = camera.position.y;

//         this.drawFrame(context, 'crate-wooden', Math.floor(468 - 92 - cameraXOffset), y);
//         this.drawFrame(context, 'crate-wooden', Math.floor(468 + 92 - cameraXOffset), y);
        
//     }
//     // drawFrame(context, frameKey, x, y) {
//     //     const [sourceX, sourceY, sourceWidth, sourceHeight] = this.frames.get(frameKey);

//     //     context.drawImage(
//     //         this.image,
//     //         sourceX, sourceY, sourceWidth, sourceHeight,
//     //         x, y, sourceWidth, sourceHeight,
//     //     );
//     // }

//     drawBackground(context,camera) {

//         this.drawSkyOcean(context, camera);
//         this.drawAeroplane(context, camera);
//         this.drawFloor(context,camera);
//         this.drawWoodenCrates(context, camera);
//         this.drawFrame (context, 'wooodencrates', Math.floor(872 - camera.position.x), 120 - camera.position.y);
//         // this.drawFrame(context, 'stage-background', Math.floor(16 -(camera.position.x)), -camera.position.y );
//         // this.drawFrame(context, 'stage-aeroplane',Math.floor(150 -(camera.position.x)), -camera.position.y );
//         // this.drawFrame (context, 'stage-floor',Math.floor(192 -(camera.position.x)), -camera.position.y );

//         // this.floor.draw(context, camera, 176);
        
    
//     drawForeGround(context, camera); {
//        const midPoint = STAGE_MID_POINT + STAGE_PADDING;
//        const cameraXOffset = camera.position.x / 0.958;
//        const y = 288 - camera.position.y;


//        this.drawFrame(context, 'wooden-crates', Math.floor (midPoint - 147 - cameraXOffset), y);
//     }
//     context.drawImage(this.image, 0, 0, ) // context.canvas.width, context.canvas.height); // this draws the background image which will cover the canvas
//     }
// }
