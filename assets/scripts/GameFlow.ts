import { _decorator, Component, director, Node, EventTouch, input, Input, Prefab, Label } from 'cc';
import { UIManager } from './UIManager';
import { Constants } from './Constants';
import { Spawner } from './Spawner';

const { ccclass, property } = _decorator;

@ccclass('GameFlow')
export class GameFlow extends Component {

    @property(UIManager)
    uiManager: UIManager = null;

    @property(Spawner)
    spawner: Spawner = null;

    private static instance: GameFlow;
    public gameState: number = Constants.GAME_STATE.MAIN_MENU;

    onLoad() {
        if (GameFlow.instance) {
            this.destroy();
            return;
        }
        GameFlow.instance = this;
    }

    start() {
        this.uiManager.showMainMenu();
        input.on(Input.EventType.TOUCH_START, this.onTouchStart, this);
    }

    public static getInstance(): GameFlow {
        return GameFlow.instance;
    }

    onTouchStart(event: EventTouch) {
        if (this.gameState === Constants.GAME_STATE.MAIN_MENU) {
            this.startGame();
        }
    }

    startGame() {
        this.gameState = Constants.GAME_STATE.PLAYING;
        this.uiManager.showGameScreen();
        this.spawner.startSpawning();
    }

    gameOver() {
        this.gameState = Constants.GAME_STATE.GAME_OVER;
        this.uiManager.showGameOverScreen();
        this.spawner.stopSpawning();
    }

    restartGame() {
        director.loadScene(director.getScene().name);
    }
}