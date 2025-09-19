import { _decorator, Component, Prefab, Node, instantiate, Vec3, randomRangeInt } from 'cc';
import { ObjectPool } from './ObjectPool';
import { Block } from './Block';
import { PickUp } from './PickUp';
import { Constants } from './Constants';

const { ccclass, property } = _decorator;

@ccclass('Spawner')
export class Spawner extends Component {

    @property(Prefab)
    blockPrefab: Prefab = null;

    @property(Prefab)
    pickupPrefab: Prefab = null;

    @property(ObjectPool)
    blockPool: ObjectPool = null;

    @property(ObjectPool)
    pickupPool: ObjectPool = null;

    private spawnInterval: number = 1;
    private spawnTimer: number = 0;

    startSpawning() {
        this.spawnTimer = this.spawnInterval;
    }

    stopSpawning() {
        this.spawnTimer = 0;
    }

    update(deltaTime: number) {
        if (this.spawnTimer > 0) {
            this.spawnTimer -= deltaTime;
            if (this.spawnTimer <= 0) {
                this.spawnRow();
                this.spawnTimer = this.spawnInterval;
            }
        }
    }

    spawnRow() {
        const spawnZ = this.node.position.z;
        const laneWidth = 100;
        const lanes = [-laneWidth, 0, laneWidth];

        for (let i = 0; i < lanes.length; i++) {
            if (Math.random() > 0.5) {
                const laneX = lanes[i];
                if (Math.random() > 0.3) {
                    const blockValue = randomRangeInt(1, 10) * Constants.BLOCK_VALUE_MULTIPLIER;
                    const blockNode = this.blockPool.get();
                    blockNode.setPosition(new Vec3(laneX, 0, spawnZ));
                    blockNode.getComponent(Block).init(blockValue);
                } else {
                    const pickupValue = randomRangeInt(Constants.PICKUP_VALUE_MIN, Constants.PICKUP_VALUE_MAX);
                    const pickupNode = this.pickupPool.get();
                    pickupNode.setPosition(new Vec3(laneX, 0, spawnZ));
                    pickupNode.getComponent(PickUp).init(pickupValue);
                }
            }
        }
    }
}