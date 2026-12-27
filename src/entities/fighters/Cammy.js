import { FighterState, 
FrameDelay, 
PushBox, 
HurtBox,
FIGHTER_HURT_DELAY
} from '../../constants/fighter.js'
import { Fighter } from './Fighter.js';

export class Cammy extends Fighter {

    image = document.querySelector('img[alt="cammy"]'); // this is how we can access the image of cammy that we added to the HTML file.

    frames = new Map ([
        // Cammy's idle animation
        ['idle-1', [[[2,118,72,92],[36,87]],PushBox.IDLE, [[-8, -88, 24, 16], [-26, -74, 40, 42], [-26, 31, 40, 32]]]],
        ['idle-2', [[[83,117,72,93],[36,88]],PushBox.IDLE,[[-8, -88, 24, 16], [-26, -74, 40, 42], [-26, 31, 40, 32]]]],
        ['idle-3', [[[165,116,71,94],[35,89]],PushBox.IDLE,[[-8, -88, 24, 16], [-26, -74, 40, 42], [-26, 31, 40, 32]]]],
        ['idle-4', [[[245,117,72,93],[36,88]],PushBox.IDLE,[[-8, -88, 24, 16], [-26, -74, 40, 42], [-26, 31, 40, 32]]]],
        ['idle-5', [[[326,118,70,92],[35,87]],PushBox.IDLE,[[-8, -88, 24, 16], [-26, -74, 40, 42], [-26, 31, 40, 32]]]],
        ['idle-6', [[[407,117,72,93],[36,88]],PushBox.IDLE,[[-8, -88, 24, 16], [-26, -74, 40, 42], [-26, 31, 40, 32]]]],
        ['idle-7', [[[489,116,71,94],[35,89]],PushBox.IDLE,[[-8, -88, 24, 16], [-26, -74, 40, 42], [-26, 31, 40, 32]]]],
        ['idle-8', [[[569,117,72,93],[36,88]],PushBox.IDLE,[[-8, -88, 24, 16], [-26, -74, 40, 42], [-26, 31, 40, 32]]]],
        ['idle-9', [[[650,117,69,93],[34,88]],PushBox.IDLE,[[-8, -88, 24, 16], [-26, -74, 40, 42], [-26, 31, 40, 32]]]],
        ['idle-10', [[[733,115,68,95],[34,90]],PushBox.IDLE,[[-8, -88, 24, 16], [-26, -74, 40, 42], [-26, 31, 40, 32]]]],
        ['idle-11', [[[821,117, 69,93],[34,88]],PushBox.IDLE,[[-8, -88, 24, 16], [-26, -74, 40, 42], [-26, 31, 40, 32]]]],
        
        // Cammy moves forwards
        ['forwards-1', [[[3, 1009, 72, 97],[36,93]],PushBox.IDLE]],
        ['forwards-2', [[[84, 1009, 72, 94],[36,90]],PushBox.IDLE]],
        ['forwards-3', [[[165, 1009, 72, 99],[36,95]],PushBox.IDLE]],
        ['forwards-4', [[[255, 1012, 64, 96],[32,92]],PushBox.IDLE]],
        ['forwards-5', [[[325, 1013, 46, 94],[23,90]],PushBox.IDLE]],
        ['forwards-6', [[[385, 1012, 64, 98],[32,94]],PushBox.IDLE]],
        ['forwards-7', [[[457, 1009, 72, 96],[36,92]],PushBox.IDLE]],
        ['forwards-8', [[[538, 1009, 72, 97],[36,98]],PushBox.IDLE]],
        ['forwards-9', [[[619, 1009, 73, 99],[36,93]],PushBox.IDLE]],
        ['forwards-10', [[[709, 1012, 64, 96],[32,92]],PushBox.IDLE]],
        ['forwards-11', [[[779, 1013, 51, 92],[25,89]],PushBox.IDLE]],
        ['forwards-12', [[[855, 1012, 64, 93],[32,90]],PushBox.IDLE]],

        // Cammy moves backwards
        ['backwards-1', [[[935, 1007, 68, 99],[34,96]],PushBox.IDLE]],
        ['backwards-2', [[[1016, 1007, 68, 96],[34,96]],PushBox.IDLE]],
        ['backwards-3', [[[1097, 1007, 68, 101],[34,96]],PushBox.IDLE]],
        ['backwards-4', [[[1169, 1010, 49, 98],[25,96]],PushBox.IDLE]],
        ['backwards-5', [[[1234, 1010, 42, 97],[21,93]],PushBox.IDLE]],
        ['backwards-6', [[[1283, 1010, 49, 100],[26,93]],PushBox.IDLE]],
        ['backwards-7', [[[1357, 1007, 68, 98],[34,96]],PushBox.IDLE]],
        ['backwards-8', [[[1438, 1007, 68, 90],[34,96]],PushBox.IDLE]],
        ['backwards-9', [[[1514, 1007, 73, 101],[37,96]],PushBox.IDLE]],
        ['backwards-10', [[[1601, 1010, 55, 98],[28,93]],PushBox.IDLE]],
        ['backwards-11', [[[1684, 1010, 46, 95],[23,93]],PushBox.IDLE]],
        ['backwards-12', [[[1737, 1010, 49, 95],[25,93]],PushBox.IDLE]],

        // Cammy jumps up
        ['jump-up-1', [[[680, 496, 57, 117],[29,96]],PushBox.JUMP]],
        ['jump-up-2', [[[755, 508, 45, 82],[23,96]],PushBox.JUMP]],
        ['jump-up-3', [[[820, 502, 49, 66],[25,96]],PushBox.JUMP]],
        ['jump-up-4', [[[883, 506, 58, 55],[29,96]],PushBox.JUMP]],
        ['jump-up-5', [[[964, 502, 54, 66],[27,93]],PushBox.JUMP]],
        ['jump-up-6', [[[1031, 496, 53, 94],[27,96]],PushBox.JUMP]],
        ['jump-up-7', [[[1086, 492, 57, 121],[29,96]],PushBox.JUMP]],

        // Cammy jumps Forwards/Backwards
        ['jump-roll-6', [[[598, 499, 75, 89],[38,96]],PushBox.JUMP]],
        ['jump-roll-5', [[[469, 510, 104, 55],[52,93]],PushBox.JUMP]],
        ['jump-roll-4', [[[376,485, 82, 64],[41,96]],PushBox.JUMP]],
        ['jump-roll-3', [[[258, 462, 100, 93],[50,96]],PushBox.JUMP]],
        ['jump-roll-2', [[[119, 490, 118, 64],[59,96]],PushBox.JUMP]],
        ['jump-roll-1', [[[5, 494, 100, 99],[50,96]],PushBox.JUMP]],
        //['jump-roll-7', [[[1086, 492, 57, 121],[29,96]],PushBox.JUMP]],
        
        // Cammy first/last frame
        ['jump-land', [[[3, 224, 66, 83],[33,80]],PushBox.IDLE]],

        // Cammy crouch
        ['crouch-1', [[[3, 224, 66, 83],[33,83]],PushBox.IDLE]],
        ['crouch-2', [[[88, 240, 61, 67],[31,67]],PushBox.BEND]],
        ['crouch-3', [[[167, 252, 64, 57],[32,57]],PushBox.BEND]],
        ['crouch-4', [[[250, 247, 60, 60],[30,60]],PushBox.BEND]],
        ['crouch-5', [[[334, 247, 58, 60],[29,60]],PushBox.BEND]],
        ['crouch-6', [[[420, 248, 60,59],[30,59]],PushBox.CROUCH]],            

        // Cammy Turn
        ['idle-turn-1', [[[569, 117, 72, 93],[36,90]],PushBox.IDLE,]],
        ['idle-turn-2', [[[650, 117, 69, 93],[35,90]],PushBox.IDLE]],
        ['idle-turn-3', [[[734, 115, 66, 94],[33,90]],PushBox.IDLE]],
        ['idle-turn-4', [[[821, 117, 69, 93],[35,90]],PushBox.IDLE]],

        // Cammy Crouch Turn
        ['crouch-turn-1', [[[3, 1132, 85, 64],[43,60]],PushBox.CROUCH]],
        ['crouch-turn-2', [[[105, 1132, 80, 64],[40,60]],PushBox.CROUCH]],
        ['crouch-turn-3', [[[206, 1132, 85, 64],[43,60]],PushBox.CROUCH]],

        // Cammy light Punch
        ['light-punch-1', [[[1, 1246, 69, 94], [36, 89]], PushBox.IDLE, HurtBox.IDLE]],
        ['light-punch-2', [[[86, 1246, 80, 94], [36, 89]], PushBox.IDLE, HurtBox.IDLE]],
        ['light-punch-3', [[[172, 1246, 107, 94], [36, 89]], PushBox.IDLE, HurtBox.IDLE, [-72, -78, 52, 16]]],
        
        // Cammy medium Punch
        ['med-punch-1', [[[293, 1246, 67, 95], [36, 90]], PushBox.IDLE, HurtBox.IDLE]],
        ['med-punch-2', [[[388, 1247, 68, 93], [36, 88]], PushBox.IDLE, HurtBox.IDLE]],
        ['med-punch-3', [[[485, 1250, 115, 90], [36, 85]], PushBox.IDLE, HurtBox.IDLE, [-80, -76, 60, 18]]],
    
        // Cammy heavy Punch
        ['heavy-punch-1', [[[702, 1255, 95, 85], [40, 80]], PushBox.IDLE, HurtBox.IDLE]],
        ['heavy-punch-2', [[[813, 1261, 97, 79], [40, 74]], PushBox.IDLE, HurtBox.IDLE]],
        ['heavy-punch-3', [[[929, 1263, 123, 77], [42, 72]], PushBox.IDLE, HurtBox.IDLE, [-85, -72, 65, 22]]],
        
        // Cammy light Kick
        ['light-kick-1', [[[239, 1379, 55, 90], [32, 85]], PushBox.IDLE, HurtBox.IDLE]],
        ['light-kick-2', [[[323, 1378, 102, 91], [36, 86]], PushBox.IDLE, HurtBox.IDLE]],
        ['light-kick-3', [[[323, 1378, 102, 91], [36, 86]], PushBox.IDLE, HurtBox.IDLE, [-68, -48, 50, 18]]],
        
        // Cammy medium Kick
        ['med-kick-1', [[[313, 1492, 77, 90], [38, 85]], PushBox.IDLE, HurtBox.IDLE]],
        ['med-kick-2', [[[407, 1484, 118, 98], [40, 93]], PushBox.IDLE, HurtBox.IDLE]],
        ['med-kick-3', [[[543, 1470, 120, 112], [40, 107]], PushBox.IDLE, HurtBox.IDLE, [-82, -78, 62, 22]]],
    
        // Cammy heavy Kick
        ['heavy-kick-1', [[[447, 1368, 47, 87], [28, 82]], PushBox.IDLE, HurtBox.IDLE]],
        ['heavy-kick-2', [[[693, 1505, 71, 77], [38, 72]], PushBox.IDLE, HurtBox.IDLE]],
        ['heavy-kick-3', [[[788, 1513, 91, 69], [44, 64]], PushBox.IDLE, HurtBox.IDLE]],
        ['heavy-kick-4', [[[900, 1515, 132, 67], [48, 62]], PushBox.IDLE, HurtBox.IDLE, [-86, -54, 66, 22]]],
        //['heavy-kick-4', [[[313, 1830, 136, 108],[99,103]],PushBox.IDLE]],
        
        // Cammy Hit in the face
        ['hit-face-1', [[[362, 345, 72, 91], [36, 117]], PushBox.IDLE, HurtBox.IDLE]],
        ['hit-face-2', [[[443, 347, 82, 89], [41, 107]], PushBox.IDLE, HurtBox.IDLE]],
        ['hit-face-3', [[[545, 350, 96, 86], [48, 98]], PushBox.IDLE, HurtBox.IDLE]],

        // Cammy Hit in the body
        ['hit-body-1', [[[5, 348, 72, 88], [36, 120]], PushBox.IDLE, HurtBox.IDLE]],
        ['hit-body-2', [[[86, 353, 88, 83], [44, 119]], PushBox.IDLE, HurtBox.IDLE]],
        ['hit-body-3', [[[194, 336, 81, 100], [41, 113]], PushBox.IDLE, HurtBox.IDLE, [-82, -85, 60, 26]]],
        
        // Cammy Hit in the body
        ['stun-1', [[[6, 2011, 65, 88], [33, 120]], PushBox.IDLE, HurtBox.IDLE]],
        ['stun-2', [[[87, 2010, 64, 89], [32, 119]], PushBox.IDLE, HurtBox.IDLE]],
        ['stun-3', [[[170, 2011, 62, 88], [31, 113]], PushBox.IDLE, HurtBox.IDLE, [-82, -85, 60, 26]]],
    ]);

    animations = {
        [FighterState.IDLE]: [
            ['idle-1',68], ['idle-2',68], 
            ['idle-3',68], ['idle-4',68], 
            ['idle-5',68], ['idle-6',68], 
            ['idle-7',68], ['idle-8',68],
        ],
        [FighterState.WALK_FORWARD]: [
                ['forwards-1',65], ['forwards-2',65], ['forwards-3',65], ['forwards-4',65], 
                ['forwards-5',65], ['forwards-6',65], ['forwards-7',65], ['forwards-8',65], 
                ['forwards-9',65], ['forwards-10',65], ['forwards-11',65], ['forwards-12',65],
            ],
        [FighterState.WALK_BACKWARD]: [ 
            ['backwards-1',65], ['backwards-2',65], ['backwards-3',65], ['backwards-4',65], 
            ['backwards-5',65], ['backwards-6',65], ['backwards-7',65], ['backwards-8',65], 
            ['backwards-9',65], ['backwards-10',65], ['backwards-11',65], ['backwards-12',65],
        ],
        [FighterState.JUMP_START]: [
            ['jump-land', 50],['jump-land', FrameDelay.TRANSITION],
        ],
        [FighterState.JUMP_FORWARD]: [ 
            ['jump-roll-1',200], ['jump-roll-2',50], ['jump-roll-3',50], 
            ['jump-roll-4',50], ['jump-roll-5',50], ['jump-roll-6',FrameDelay.FREEZE],
        ],
        [FighterState.JUMP_UP]: [ 
            ['jump-up-1',180], ['jump-up-2',180], ['jump-up-3',180], 
            ['jump-up-4',180], 
            ['jump-up-5',180], ['jump-up-6',180], ['jump-up-7', FrameDelay.FREEZE],
        ],
        [FighterState.JUMP_BACKWARD]: [ 
            ['jump-roll-6',200], ['jump-roll-5',50], ['jump-roll-4',50], 
            ['jump-roll-3',50], ['jump-roll-2',50], ['jump-roll-1',FrameDelay.FREEZE],
        ],
        [FighterState.JUMP_LAND]: [
            ['jump-land', 33],['jump-land',117],
            ['jump-land', FrameDelay.TRANSITION],
        ],
        [FighterState.CROUCH_DOWN]: [
            ['crouch-1',33],['crouch-2',33],['crouch-3',33], 
            ['crouch-3',FrameDelay.TRANSITION],
        ], 
        [FighterState.CROUCH]: [['crouch-3',FrameDelay.FREEZE]],
        [FighterState.CROUCH_UP]: [ 
            ['crouch-3',30],['crouch-3',30],['crouch-1',30], 
            ['crouch-1',FrameDelay.TRANSITION],
        ],
        [FighterState.IDLE_TURN]: [
            ['idle-turn-3', 33],['idle-turn-2',33],
            ['idle-turn-1', 33],['idle-turn-1',FrameDelay.TRANSITION],
        ],
        [FighterState.CROUCH_TURN]: [
            ['crouch-turn-3', 33],['crouch-turn-2', 33],
            ['crouch-turn-1', 33],['crouch-turn-1', FrameDelay.TRANSITION],
        ],
        [FighterState.LIGHT_PUNCH]: [
            ['light-punch-1', 33], ['light-punch-2', 50], ['light-punch-3', 50],
            ['light-punch-2', 33],
            ['light-punch-1', FrameDelay.TRANSITION],
        ],
        [FighterState.MEDIUM_PUNCH]: [
            ['med-punch-1', 50], ['med-punch-2', 66], ['med-punch-3', 80],
            ['med-punch-2', 50],
            ['med-punch-1', FrameDelay.TRANSITION],
        ],
        [FighterState.HEAVY_PUNCH]: [
            ['heavy-punch-1', 80], ['heavy-punch-2', 80], ['heavy-punch-3', 110],
            ['heavy-punch-2', 80],
            ['heavy-punch-1', FrameDelay.TRANSITION],
        ],
        [FighterState.LIGHT_KICK]: [
            ['light-kick-1', 33], ['light-kick-2', 50], ['light-kick-3', 50],
            ['light-kick-2', 33],
            ['light-kick-1', FrameDelay.TRANSITION],
        ],
        [FighterState.MEDIUM_KICK]: [
            ['med-kick-1', 50], ['med-kick-2', 66], ['med-kick-3', 80],
            ['med-kick-2', 50],
            ['med-kick-1', FrameDelay.TRANSITION],
        ],
        [FighterState.HEAVY_KICK]: [
            ['heavy-kick-1', 66], ['heavy-kick-2', 66], ['heavy-kick-3', 66], ['heavy-kick-4', 110],
            ['heavy-kick-3', 66], ['heavy-kick-2', 66],
            ['heavy-kick-1', FrameDelay.TRANSITION],
        ],
        [FighterState.HURT_HEAD_LIGHT]: [
            ['hit-face-1', FIGHTER_HURT_DELAY], ['hit-face-2', 3],
            ['hit-face-2', FrameDelay.TRANSITION],
        ],
        [FighterState.HURT_HEAD_MEDIUM]: [
            ['hit-face-1', FIGHTER_HURT_DELAY], ['hit-face-1', 3],
            ['hit-face-2', FrameDelay.TRANSITION],
        ],
        [FighterState.HURT_HEAD_HEAVY]: [
            ['hit-face-3', FIGHTER_HURT_DELAY], ['hit-face-7', 3],
            ['stun-3', FrameDelay.TRANSITION],
        ],
        [FighterState.HURT_BODY_LIGHT]: [
            ['hit-body-1', FIGHTER_HURT_DELAY], ['hit-body-2', 33],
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

    initialVelocity ={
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




