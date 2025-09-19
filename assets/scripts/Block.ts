import { _decorator, Component, Label, CCInteger } from 'cc';
import { Constants } from './Constants';

const { ccclass, property } = _decorator;

@ccclass('Block')
export class Block extends Component {

    @property(Label)
    valueLabel: Label = null;

    @property(CCInteger)
    private value: number = 0;

    public init(value: number) {
        this.value = value;
        this.valueLabel.string = value.toString();
    }

    public getValue(): number {
        return this.value;
    }
}