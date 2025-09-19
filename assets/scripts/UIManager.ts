import { _decorator, Component, Node, Label } from 'cc';
import { GameFlow } from './GameFlow';

const { ccclass, property } = _decorator;

@ccclass('UIManager')
export class UIManager extends Component {

    @property(Node)
    mainMenu: Node = null;

    @property(Node)
    gameScreen: Node = null;

    @property(Node)
    gameOverScreen: Node = null;

    @property(Label)
    scoreLabel: Label = null;

    public showMainMenu() {
        this.mainMenu.active = true;
        this.gameScreen.active = false;
        this.gameOverScreen.active = false;
    }

    public showGameScreen() {
        this.mainMenu.active = false;
        this.gameScreen.active = true;
        this.gameOverScreen.active = false;
    }

    public showGameOverScreen() {
        this.mainMenu.active = false;
        this.gameScreen.active = false;
        this.gameOverScreen.active = true;
    }

    public updateScore(score: number) {
        this.scoreLabel.string = "Score: " + score;
    }

    public onRestartButtonClicked() {
        GameFlow.getInstance().restartGame();
    }
}