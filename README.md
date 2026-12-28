KINDLY PRESS THE BLACK SCREEN TO PLAY xD
PLAYER1 CONTROLS - WASD - Up,Left,Down,Right      CTRL,ALT,SPACEBAR - Light, Medium, Heavy Punch        
                                                  SHIFT,Z,X - Light, Medium, Heavy Kick
                  

                   

PLAYER2 CONTROLS - (Not Num Lock) Up,Left,Down,Right   J,K,L - Light, Medium, Heavy Punch
                                                       B,N,M - Light, Medium, Heavy Kick
                  

constructive criticism always appreciated 

Ce jeux/code est du copier coller from a software developer called Anthony Sherratt je ne vais pas vous mentir. Outside of the scope of the tutorial I will be adding the following:

crouching moves
jumping moves
special moves
blocking mechanic
unique moves
3d-character models to 2d sprites from usfiv will be and are not limted to 
Juri
C-Viper
Rose
Ibuki/(maybe Guy)
Abel
Gen/Gouken
Dudley


# Street Fighter II Clone - Development Notes

Ce jeux/code est du copier coller from a software developer called Anthony Sherratt je ne vais pas vous mentir. Outside of the scope of the tutorial I will be adding the following:

crouching moves
jumping moves
special moves
blocking mechanic
unique moves
3d-character models to 2d sprites from usfiv will be and are not limted to 
Juri
C-Viper
Rose
Ibuki/(maybe Guy)
Abel
Gen/Gouken
Dudley

## 🥊 Code Differences Summary
* **Image Selection:** Loaded both images into a list using `document.querySelectorAll('img')` instead of individual variables.
* **The Bracket Fix:** Changed `const [sagat]` to `const sagat` so JavaScript keeps the full list instead of unpacking only the first item.
* **Array Indexing (`[0]` and `[1]`):** Used index `[0]` to target Sagat and `[1]` to target the stage background.
* **Dimension Logic:** Specified `sagat[0].width` and `sagat[0].height` to correctly read the character's exact frame dimensions for calculations.

## 📐 Why Pre-Editing Sprites Matters for Physics
* **Invisible Hitboxes:** If a sprite has a solid background card, the engine treats that box as solid. Characters would collide while standing feet apart.
* **Pixel-Perfect Math:** Removing the color beforehand changes those pixels to true transparency, allowing collision algorithms to safely ignore empty space.
* **Performance:** Deleting backgrounds ahead of time saves your code from filtering out colors dynamically on every single frame.

## 💾 Core Code Architecture
```javascript
// 1. GAME VIEWPORT SETUP
// Defines the fixed internal resolution so physics match classic arcade scales.
// const GameViewport = { WIDTH: 384, HEIGHT: 224 };
// let position; 

// // 2. INITIALIZATION
// // Waits for HTML assets to load fully before executing the script.
// window.onload = function() {
//     const canvas = document.querySelector('canvas');
//     const context = canvas.getContext('2d');
//     const sagat = document.querySelectorAll('img'); // Grabs all images into a list
    
//     // Centers the character frame using Sagat's specific width/height dimensions.
//     position = {
//         x: GameViewport.WIDTH / 2 - sagat[0].width / 2,
//         y: GameViewport.HEIGHT / 2 - sagat[0].height / 2
//     };
    
//     // 3. THE GAME LOOP
//     // Runs infinitely to clear, recalculate, and redraw the screen.
//     function frame() {
//         context.drawImage(sagat[1], 0, 0, GameViewport.WIDTH, GameViewport.HEIGHT); // Draws background
//         context.drawImage(sagat[0], position.x, position.y);                        // Draws player sprite
//         window.requestAnimationFrame(frame); // Loops to the next monitor refresh cycle
//     }
//     window.requestAnimationFrame(frame); // Spawns the loop

    //Introduction of modules: it provides a way for frontend developers to split code pver multiple files and then reference from within other files, p.s defer attribute can be removed when using module

    // when splitting code into sperate files (modules) javascript locks the code peventing them from communicating i.e, drawing something in sagat.js uses the context variable which would be in index.js

    //entities an object within a game can but is not limited to interacting with other entities and/or player input

    // for functions to be visible to to other files we use import/export directives



    ## 🗄️ Code Archive (Reference Notes)

### Frame Timing & Clearing Logic
* **Original Location:** Removed from `index.js` inside the `frame()` function (previously lines 29–37).
* **Context:** This code was used early on to clear the viewport screen and draw a black background block during testing.

```javascript

// //

// // context.strokeStyle = 'rgba(255, 0, 0, 0.5)';
// // context.lineWidth = 40;
// // context.lineCap = 'round';
// // context.beginPath();
// // context.moveTo(GameViewport.WIDTH, GameViewport.HEIGHT);
// // context.lineTo(GameViewport.WIDTH, GameViewport.HEIGHT);
// // context.stroke();
```

;

```
// all of the properties below are now in our fighter class

// definition of variables


const sagat = document.querySelector('img[alt="sagat"]'); // this is how we can access the image of sagat that we added to the HTML file.

// definition of variables
const position = {
        x: 80, // this is how we can center the image of sagat on the canvas by setting its x position to half the width of the canvas minus half the width of the image
        y: 0  // this is how we can center the image of sagat on the canvas by setting its y position to half the height of the canvas minus half the height of the image
    };

    let velocity = 1; // this is how we can control the speed of sagat's movement across the screen. The higher the number, the faster he will move.

    // movement
export function updateSagat(context, viewportHeight) {
    position.y = 400 - (sagat.height * 2) / 2; // this is how we can center the image of sagat on the canvas by setting its y position to half the height of the canvas minus half the height of the image
    position.x += velocity; // this is how we can move the image of sagat across the screen by changing its x position

    if (position.x > context.canvas.width - sagat.width || position.x < 0) { // this is how we can make the image of sagat wrap around the screen when it goes off the right edge
        velocity = -velocity; // this is how we can make the image of sagat wrap around the screen when it goes off the left edge
    }
}

//draw 
export function drawSagat(context){
    context.drawImage (sagat, position.x, position.y,  
    ); // no need to use 0,0 because qhwn the loop refreshes it doesnt sit stil at the origin, it moves adjusting to the frames which are variable. Essentially when the script loads an object is at the top of the code which stores variables these variables are evaluated by the browser
}


const position = {
        x: 80, // this is how we can center the image of cammy on the canvas by setting its x position to half the width of the canvas minus half the width of the image
        y: 0  // this is how we can center the image of cammy on the canvas by setting its y position to half the height of the canvas minus half the height of the image
    };

    let velocity = -1; // this is how we can control the speed of cammy's movement across the screen. The higher the number, the faster he will move.

    // movement
export function updateCammy(context, viewportHeight) {

}

// draw 
export function drawCammy(context){
   
}



// ![alt text](image.png)

// export function drawBackground (context, width, height ){
    
}

# 2D Fighting Game Engine (JavaScript & HTML Canvas)

A retro-style 2D fighting game clone inspired by Street Fighter, built using pure JavaScript and HTML5 Canvas. This project focuses on object-oriented game architecture, frame-perfect sprite animations, and custom collision/origin-point physics.

## 🚀 Progress Update

### Asset Optimization & Alpha Masking (Paint.NET)
*   **Background Removal:** Cleaned and stripped solid white backgrounds from massive arcade sprite sheets into transparent PNG files.
*   **Global Mask Clearing:** Leveraged Global Flood Selection modes to universally delete legacy magenta/pink dynamic mask outlines (`#FF00FF`) across entire character rows instantly.
*   **Bit-Depth Preservation:** Configured asset exports at 32-bit depth to maintain vital alpha transparency channels for game engine rendering.

### Modular Code Architecture
*   **Object-Oriented Refactoring:** Migrated character setups from monolithic scripts into individual modular classes (`cammy.js`, `sagat.js`) inheriting from a centralized parent `Fighter` class.
*   **Dynamic Asset Loading:** Decoupled hardcoded DOM queries (`document.querySelector`) from local files. Sub-classes now stream contextual file path arguments directly into the `super()` constructor engine.

### Frame Boundaries & Origin Points (The Foot-Baseline Method)
*   **Bounding Coordinates:** Extracted exact bounding box coordinates (`X, Y, Width, Height`) for character positioning grids using Paint.NET status bar tracking.
*   **Origin Offsets:** Implemented a 6-digit array schema `[X, Y, W, H, OriginX, OriginY]` to resolve frame-shaking and positioning jitters.
*   **Floor-Line Calibration:** Standardised horizontal dimensions using the `Width / 2` method, while locking vertical foot anchors (`OriginY`) to uniform floor-planes to keep characters grounded throughout complex movement states.

---

## 🛠️ Code Structure Overview

### Character Mapping Setup (`Map` Configuration)
Animations are driven by a JavaScript `Map` architecture pairing unique state keys to specific crop frames and relative origin anchors:

```javascript
// Example structural implementation from cammy.js
this.frames = new Map([
    // Key Identifier      [  X,    Y,   W,  H,  OriginX, OriginY ]
    ['forwards-1',  [2, 1009, 72, 97,    36,     93 ]],
    ['forwards-2',  [83, 1012, 72, 94,   36,     90 ]],
    
    ['backwards-1', [2, 1007, 72, 99,    36,     96 ]],
    ['backwards-2', [83, 1007, 72, 96,   36,     96 ]]
]);
```

### Bounding Box Anchor Logic (`fighter.js`)
The parent draw engine handles variable bounding boxes dynamically by subtracting the localized origin offsets from the entity's core placement positions:

```javascript
draw(context) {
    const [
        [sourceX, sourceY, sourceWidth, sourceHeight],
        [originX, originY]
    ] = this.frames.get(this.currentFrame);

    context.drawImage(
        this.image,
        sourceX, sourceY, sourceWidth, sourceHeight,
        this.position.x - originX, 
        this.position.y - originY, 
        sourceWidth, sourceHeight
    );
}
```

---

## 📅 Next Steps
*   [ ] Complete coordinate mappings for Sagat's shared forward/backward loop.
*   [ ] Implement the `InputHandler` class to monitor keyboard events.
*   [ ] Connect movement velocities to active character state triggers.


// Introduction to of GameViewPort, which is the area of the game that is visible to the player. The viewport is defined by its width and height, and can be scaled up or down to fit different screen sizes. I t is essentially a central reference 'cheat sheet' that will be used or called upon later on.
const GameViewport = {
    WIDTH: 338,
    HEIGHT: 224,
    // SCALE: 1 // size must be adjusted according to screen and resolution size to account for the number of pixels.
};

canvasEl.width = GameViewport.WIDTH; // this sets the width of the canvas to the width of the window
    canvasEl.height = GameViewport.HEIGHT; // this sets the height of the canvas to the height of the window
