import { _decorator, Component, input, Input, EventTouch, Vec2 } from 'cc';
import { Snake } from './Snake';

const { ccclass, property } = _decorator;

@ccclass('InputController')
export class InputController extends Component {

    @property(Snake)
    snake: Snake = null;

    private touchStartPos: Vec2 = null;

    onLoad() {
        input.on(Input.EventType.TOUCH_START, this.onTouchStart, this);
        input.on(Input.EventType.TOUCH_MOVE, this.onTouchMove, this);
        input.on(Input.EventType.TOUCH_END, this.onTouchEnd, this);
    }

    onTouchStart(event: EventTouch) {
        this.touchStartPos = event.getLocation();
    }

    onTouchMove(event: EventTouch) {
        if (this.touchStartPos) {
            const touchPos = event.getLocation();
            const deltaX = touchPos.x - this.touchStartPos.x;
            this.snake.setDirection(deltaX);
            this.touchStartPos = touchPos;
        }
    }

    onTouchEnd(event: EventTouch) {
        this.touchStartPos = null;
        this.snake.setDirection(0);
    }
}