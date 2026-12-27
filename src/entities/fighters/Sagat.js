import { FighterState, 
FrameDelay, 
PushBox, 
HurtBox,
FIGHTER_HURT_DELAY } from '../../constants/fighter.js'
import { Fighter } from './Fighter.js';

export class Sagat extends Fighter {
    
    image = document.querySelector('img[alt="sagat"]'); // this is how we can access the image of sagat that we added to the HTML file.

    frames = new Map ([
        // sagat's idle animation
        ['idle-1', [[[3,788, 74,117],[37,112]], PushBox.IDLE, HurtBox.IDLE]],
        ['idle-2', [[[84,786, 74,119],[37,114]], PushBox.IDLE, HurtBox.IDLE]],
        ['idle-3', [[[165,785, 74,120],[37,115]], PushBox.IDLE, HurtBox.IDLE]],
        ['idle-4', [[[246,790, 74,115],[37,110]], PushBox.IDLE, HurtBox.IDLE]],


        //sagat moves forwards
        ['forwards-1', [[[3,1206, 71,121],[35,116]],PushBox.IDLE]],
        ['forwards-2', [[[84,1206, 66,123],[33,118]],PushBox.IDLE]],
        ['forwards-3', [[[165,1206, 65,124],[32,119]],PushBox.IDLE]],

        // sagat moves backwards
        ['backwards-1', [[[3,1206, 71,121],[35,116]],PushBox.IDLE]],
        ['backwards-2', [[[84,1206, 66,123],[37,112]],PushBox.IDLE]],
        ['backwards-3', [[[165,1206, 65,124],[32,119]],PushBox.IDLE]],

        // sagat jumps up
        ['jump-up-1', [[[6, 1357, 61, 132],[31,96]],PushBox.JUMP]],
        ['jump-up-2', [[[96, 1361, 66, 96],[33,96]],PushBox.JUMP]],
        ['jump-up-3', [[[166, 1358, 61, 77],[31,96]],PushBox.JUMP]],

        // sagat jumps Forwards/Backwards
        ['jump-roll-1', [[[6, 1357, 61, 132],[31,96]],PushBox.JUMP]],
        ['jump-roll-2', [[[96, 1361, 66, 96],[33,96]],PushBox.JUMP]],
        ['jump-roll-3', [[[166, 1358, 61, 77],[31,96]],PushBox.JUMP]],

        // Sagat first/last frame
        ['jump-land', [[[3, 1036, 74, 95],[37,95]],PushBox.IDLE]],

        // Sagat Crouch
        ['crouch-1', [[[1, 1132, 85, 64],[43,64]],PushBox.IDLE]],
        ['crouch-2', [[[105, 1132, 80, 64],[40,64]],PushBox.BEND]],
        ['crouch-3', [[[206, 1132, 85, 64],[43,64]],PushBox.CROUCH]],

        // Sagat Turn
        ['idle-turn-1', [[[5, 913, 72, 121],[36,112]],PushBox.IDLE]],
        ['idle-turn-2', [[[88, 912, 71, 122],[36,112]],PushBox.IDLE]],
        ['idle-turn-3', [[[167, 914, 72, 120],[36,112]],PushBox.IDLE]],

        // Sagat Crouch Turn
        ['crouch-turn-1', [[[1, 1132, 85, 64],[43,64]],PushBox.CROUCH]],
        ['crouch-turn-2', [[[105, 1132, 80, 64],[40,64]],PushBox.CROUCH]],
        ['crouch-turn-3', [[[206, 1132, 85, 64],[43,64]],PushBox.CROUCH]],

        // Sagat light Punch
        ['light-punch-1', [[[6, 1509, 77, 122], [42, 117]], PushBox.IDLE, HurtBox.IDLE]],
        ['light-punch-2', [[[98, 1519, 91, 112], [56, 107]], PushBox.IDLE, HurtBox.IDLE]],
        ['light-punch-3', [[[10, 1641, 130, 103], [95, 98]], PushBox.IDLE, HurtBox.IDLE, [-65, -85, 45, 18]]],


        // Sagat medium Punch
        ['med-punch-1', [[[6, 1509, 77, 122],[39,117]],PushBox.IDLE]],
        ['med-punch-2', [[[98, 1519, 91, 112],[58,107]],PushBox.IDLE]],
        ['med-punch-3', [[[199, 1528, 167, 103],[125,98]], PushBox.IDLE, HurtBox.IDLE, [-105, -85, 85, 20]]],

    
        // Sagat heavy Punch
        ['heavy-punch-1', [[[6, 1509, 77, 122],[39,117]],PushBox.IDLE]],
        ['heavy-punch-2', [[[98, 1519, 91, 112],[58,107]],PushBox.IDLE]],
        ['heavy-punch-3', [[[199, 1528, 167, 103],[125,98]], PushBox.IDLE, HurtBox.IDLE, [-110, -90, 90, 26]]],

        
                    // Sagat light Kick
        ['light-kick-1', [[[3, 1813, 106, 125], [71, 120]], PushBox.IDLE, HurtBox.IDLE]],
        ['light-kick-2', [[[125, 1814, 94, 124], [59, 119]], PushBox.IDLE, HurtBox.IDLE]],
        ['light-kick-3', [[[11, 1943, 131, 108], [96, 103]], PushBox.IDLE, HurtBox.IDLE, [-90, -55, 65, 22]]],
        
        // Sagat medium Kick
        ['med-kick-1', [[[3, 1813, 106, 125], [71, 120]], PushBox.IDLE, HurtBox.IDLE]],
        ['med-kick-2', [[[125, 1814, 94, 124], [59, 119]], PushBox.IDLE, HurtBox.IDLE]],
        ['med-kick-3', [[[313, 1830, 136, 108], [101, 103]], PushBox.IDLE, HurtBox.IDLE, [-98, -65, 72, 24]]],
    
        // Sagat heavy Kick
        ['heavy-kick-1', [[[3, 1813, 106, 125], [71, 120]], PushBox.IDLE, HurtBox.IDLE]],
        ['heavy-kick-2', [[[125, 1814, 94, 124], [59, 119]], PushBox.IDLE, HurtBox.IDLE]],
        ['heavy-kick-3', [[[9, 2062, 117, 118], [82, 113]], PushBox.IDLE, HurtBox.IDLE, [-82, -85, 60, 26]]],
        
        // Sagat Hit in the face
        ['hit-face-1', [[[3, 3220, 66, 123], [33, 118]], PushBox.IDLE, HurtBox.IDLE]],
        ['hit-face-2', [[[84, 3222, 78, 121], [39, 116]], PushBox.IDLE, HurtBox.IDLE]],
        ['hit-face-3', [[[163, 3224, 77, 119], [39, 114]], PushBox.IDLE, HurtBox.IDLE]],
        ['hit-face-4', [[[245, 3224, 79, 119], [40, 114]], PushBox.IDLE, HurtBox.IDLE, [-110, -90, 90, 26]]],
        
        // Sagat Hit in the body
        ['hit-body-1', [[[7, 3104, 94, 110], [47, 105]], PushBox.IDLE, HurtBox.IDLE]],
        ['hit-body-2', [[[114, 3115, 103, 99], [52, 94]], PushBox.IDLE, HurtBox.IDLE]],
        ['hit-body-3', [[[232, 3118, 105, 96], [53, 91]], PushBox.IDLE, HurtBox.IDLE, [-82, -85, 60, 26]]],           
        
        // Sagat stun
        ['stun-3', [[[3, 4315, 66, 123], [33, 113]], PushBox.IDLE, HurtBox.IDLE, [-82, -85, 60, 26]]],
    ]); 
    
    animations = { 
        [FighterState.IDLE]: [
            ['idle-1',76.5], 
            ['idle-2',76.5], 
            ['idle-3',76.5], 
            ['idle-4',76.5],
        ],
        [FighterState.WALK_FORWARD]: [
            ['forwards-1',65], 
            ['forwards-2',65], 
            ['forwards-3',65],
        ],
        [FighterState.WALK_BACKWARD]: [
            ['backwards-1',65], 
            ['backwards-2',65], 
            ['backwards-3',65],
        ],
        [FighterState.JUMP_START]: [
            ['jump-land', 50],['jump-land',FrameDelay.TRANSITION],
        ],
        
        [FighterState.JUMP_FORWARD]: [ 
            ['jump-roll-1',200], 
            ['jump-roll-2',50], 
            ['jump-roll-3',FrameDelay.FREEZE],
        ],
        [FighterState.JUMP_UP]: [ 
            ['jump-up-1',180], 
            ['jump-up-2',180], 
            ['jump-up-3',FrameDelay.FREEZE],
        ],
        [FighterState.JUMP_BACKWARD]: [ 
            ['jump-roll-3',249], 
            ['jump-roll-2',50], 
            ['jump-roll-1',FrameDelay.FREEZE],
        ],
        [FighterState.JUMP_LAND]: [
            ['jump-land', 33],['jump-land',117],
            ['jump-land', FrameDelay.TRANSITION],
        ],
        [FighterState.CROUCH_DOWN]: [
            ['crouch-1',33], ['crouch-2',33], ['crouch-3',33], 
            ['crouch-3',FrameDelay.TRANSITION],
        ],
        [FighterState.CROUCH]: [['crouch-3',FrameDelay.FREEZE]],
        [FighterState.CROUCH_UP]: [ 
            ['crouch-3',33], ['crouch-2',33], ['crouch-1',33], 
            ['crouch-1',FrameDelay.TRANSITION],
        ],
        [FighterState.IDLE_TURN]: [
            ['idle-turn-3', 33],['idle-turn-2',33],
            ['idle-turn-1', 33],  ['idle-turn-1', FrameDelay.TRANSITION],
        ],
        [FighterState.CROUCH_TURN]: [
            ['crouch-turn-3', 33],['crouch-turn-2', 33],
            ['crouch-turn-1', 33], ['crouch-turn-1', FrameDelay.TRANSITION],
        ],
        [FighterState.LIGHT_PUNCH]: [
            ['light-punch-1', 33],['light-punch-2', 66],['light-punch-3', 33],
            ['light-punch-2', 33],
            ['light-punch-1', FrameDelay.TRANSITION],
        ],
        [FighterState.MEDIUM_PUNCH]: [
            ['med-punch-1', 33],['med-punch-2', 66],['med-punch-3', 66],
            ['med-punch-2', 33],
            ['med-punch-1', FrameDelay.TRANSITION],
        ],
        [FighterState.HEAVY_PUNCH]: [
            ['heavy-punch-1', 33],['heavy-punch-2', 66],['heavy-punch-3', 66],
            ['heavy-punch-2', 33],
            ['heavy-punch-1', FrameDelay.TRANSITION],
        ],
        [FighterState.LIGHT_KICK]: [
            ['light-kick-1', 33],['light-kick-2', 50],['light-kick-3', 50],
            ['light-kick-2', 33],
            ['light-kick-1', FrameDelay.TRANSITION],
        ],
        [FighterState.MEDIUM_KICK]: [
            ['med-kick-1', 50],['med-kick-2', 66],['med-kick-3', 80],
            ['med-kick-2', 50],
            ['med-kick-1', FrameDelay.TRANSITION],
        ],
        [FighterState.HEAVY_KICK]: [
            ['heavy-kick-1', 80],['heavy-kick-2', 80],['heavy-kick-3', 110],
            ['heavy-kick-2', 80],
            ['heavy-kick-1', FrameDelay.TRANSITION],
        ],[FighterState.HURT_HEAD_LIGHT]: [
            ['hit-face-1', FIGHTER_HURT_DELAY], ['hit-face-2', 3],
            ['hit-face-2', FrameDelay.TRANSITION],
        ],
        [FighterState.HURT_HEAD_MEDIUM]: [
            ['hit-face-1', FIGHTER_HURT_DELAY], ['hit-face-1', 3],
            ['hit-face-2', FrameDelay.TRANSITION],
        ],
        [FighterState.HURT_HEAD_HEAVY]: [
            ['hit-face-3', FIGHTER_HURT_DELAY], ['hit-face-3', 3],
            ['stun-3', FrameDelay.TRANSITION],
        ],
        [FighterState.HURT_BODY_LIGHT]: [
            ['hit-body-1', FIGHTER_HURT_DELAY], ['hit-body-2', 3],
            ['hit-body-1', FrameDelay.TRANSITION],
        ],
        [FighterState.HURT_BODY_MEDIUM]: [
            ['hit-body-1', FIGHTER_HURT_DELAY], ['hit-body-1', 3],
            ['hit-body-2', FrameDelay.TRANSITION],
        ],
        [FighterState.HURT_BODY_HEAVY]: [
            ['hit-body-2', FIGHTER_HURT_DELAY], ['hit-body-2', 3],
            ['stun-3', FrameDelay.TRANSITION],
        ],
    };

    initialVelocity = {
        x: {
            [FighterState.WALK_FORWARD]: 150,
            [FighterState.WALK_BACKWARD]: -110,
            [FighterState.JUMP_FORWARD]: 170,
            [FighterState.JUMP_BACKWARD]: -170,
        },
        jump: -420,

    };

    gravity = 1000;

    constructor(playerId, onAttackHit) {
        super(playerId, onAttackHit);
    }

}



