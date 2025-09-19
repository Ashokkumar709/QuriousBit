import { _decorator, Component, Node, Vec3 } from 'cc';

const { ccclass, property } = _decorator;

@ccclass('CameraFollow')
export class CameraFollow extends Component {

    @property(Node)
    target: Node = null;

    private offset: Vec3 = new Vec3();

    start() {
        if (this.target) {
            this.offset = this.node.position.clone().subtract(this.target.position);
        }
    }

    lateUpdate(deltaTime: number) {
        if (this.target) {
            const targetPos = this.target.position.clone();
            this.node.position = targetPos.add(this.offset);
        }
    }
}