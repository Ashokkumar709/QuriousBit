import { _decorator, Component, Collider } from 'cc';
import { Snake } from './Snake';

const { ccclass, property } = _decorator;

@ccclass('SnakeSegment')
export class SnakeSegment extends Component {

    private snake: Snake;

    onLoad() {
        let collider = this.getComponent(Collider);
        if (collider) {
            collider.on('onCollisionEnter', this.onCollisionEnter, this);
        }
    }

    public setSnake(snake: Snake) {
        this.snake = snake;
    }

    onCollisionEnter(event) {
        if (this.snake) {
            this.snake.onCollisionEnter(event.otherCollider, event.selfCollider);
        }
    }
}