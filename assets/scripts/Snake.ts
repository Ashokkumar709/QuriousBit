import { _decorator, Component, Node, Prefab, instantiate, Vec3, Label, CCInteger } from 'cc';
import { SnakeSegment } from './SnakeSegment';
import { Constants } from './Constants';
import { GameFlow } from './GameFlow';
import { Block } from './Block';
import { PickUp } from './PickUp';

const { ccclass, property } = _decorator;

@ccclass('Snake')
export class Snake extends Component {

    @property(Prefab)
    segmentPrefab: Prefab = null;

    @property(Label)
    lengthLabel: Label = null;

    @property(CCInteger)
    initialLength: number = 5;

    private segments: Node[] = [];
    private direction: number = 0; // -1 for left, 1 for right, 0 for straight
    private speed: number = Constants.SNAKE_SPEED;
    private turnSpeed: number = Constants.SNAKE_TURN_SPEED;

    start() {
        for (let i = 0; i < this.initialLength; i++) {
            this.addSegment();
        }
        this.updateLengthLabel();
    }

    update(deltaTime: number) {
        if (GameFlow.getInstance().gameState !== Constants.GAME_STATE.PLAYING) {
            return;
        }

        // Move head
        const head = this.segments[0];
        const newPos = head.position.clone();
        newPos.x += this.direction * this.turnSpeed * deltaTime;
        newPos.z -= this.speed * deltaTime;
        head.setPosition(newPos);

        // Move body
        for (let i = 1; i < this.segments.length; i++) {
            const segment = this.segments[i];
            const target = this.segments[i - 1];
            const direction = target.position.clone().subtract(segment.position).normalize();
            const distance = Vec3.distance(target.position, segment.position);
            const moveAmount = Math.min(distance - 20, this.speed * deltaTime);
            segment.position = segment.position.add(direction.multiplyScalar(moveAmount));
        }
    }

    public setDirection(dir: number) {
        this.direction = dir;
    }

    addSegment() {
        const newSegment = instantiate(this.segmentPrefab);
        if (this.segments.length > 0) {
            const lastSegment = this.segments[this.segments.length - 1];
            newSegment.setPosition(lastSegment.position.x, lastSegment.position.y, lastSegment.position.z + 20);
        } else {
            newSegment.setPosition(this.node.position);
        }
        this.node.parent.addChild(newSegment);
        this.segments.push(newSegment);
        this.updateLengthLabel();
    }

    removeSegment() {
        if (this.segments.length > 1) {
            const segmentToRemove = this.segments.pop();
            segmentToRemove.destroy();
            this.updateLengthLabel();
        } else {
            GameFlow.getInstance().gameOver();
        }
    }

    onCollisionEnter(other: any, self: any) {
        if (other.node.getComponent(Block)) {
            const block = other.node.getComponent(Block);
            for (let i = 0; i < block.getValue(); i++) {
                this.removeSegment();
            }
            block.node.destroy();
        } else if (other.node.getComponent(PickUp)) {
            const pickup = other.node.getComponent(PickUp);
            for (let i = 0; i < pickup.getValue(); i++) {
                this.addSegment();
            }
            pickup.node.destroy();
        }
    }
    
    updateLengthLabel() {
        this.lengthLabel.string = this.segments.length.toString();
    }
}