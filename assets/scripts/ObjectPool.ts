import { _decorator, Component, Prefab, Node, instantiate } from 'cc';

const { ccclass, property } = _decorator;

@ccclass('ObjectPool')
export class ObjectPool extends Component {

    @property(Prefab)
    prefab: Prefab = null;

    @property
    initialSize: number = 10;

    private pool: Node[] = [];

    onLoad() {
        for (let i = 0; i < this.initialSize; i++) {
            const newNode = instantiate(this.prefab);
            newNode.active = false;
            this.node.addChild(newNode);
            this.pool.push(newNode);
        }
    }

    get(): Node {
        for (let i = 0; i < this.pool.length; i++) {
            if (!this.pool[i].active) {
                this.pool[i].active = true;
                return this.pool[i];
            }
        }

        const newNode = instantiate(this.prefab);
        this.node.addChild(newNode);
        this.pool.push(newNode);
        return newNode;
    }

    put(node: Node) {
        node.active = false;
    }
}