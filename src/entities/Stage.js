import { STAGE_PADDING } from "../constants/stage.js";

export class Stage {
    constructor() {
        this.image = document.querySelector('img[alt="background"]') // this is how we can access the image of the background that we added to the HTML file.
    }

    update() {}

    drawFrame(context, frameKey, x, y, direction = 1) {
        const [sourceX, sourceY, sourceWidth, sourceHeight] = this.frames.get(frameKey);

        context.scale(direction, 1);
        context.drawImage(
            this.image,
            sourceX, sourceY, sourceWidth, sourceHeight,
            x * direction, y, sourceWidth, sourceHeight,
        );
        context.setTransform(1, 0, 0, 1, 0, 0);
    }

    draw(context,camera) {
        context.drawImage
            this.image,
            Math.floor(STAGE_PADDING - camera.position.x),
            Math.floor(-camera.position.y),
            context.canvas.width,
            context.canvas.height,
        context.drawImage(this.image, 0, 0, ) // context.canvas.width, context.canvas.height); // this draws the background image which will cover the canvas
    }
}
