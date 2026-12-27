import { FighterId } from '../constants/fighter.js';
import { createDefaultFighterState } from './fighterState.js';

export const gameState = {
    fighters: [
        createDefaultFighterState(FighterId.CAMMY),
        createDefaultFighterState(FighterId.SAGAT),
    ],
};