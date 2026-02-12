import * as PIXI from "pixi.js";

export class Platform {
  public sprite: PIXI.Graphics;
  public x: number;
  public y: number;
  public width: number;
  public height: number;

  constructor(
    stage: PIXI.Container,
    x: number,
    y: number,
    width: number,
    // eslint-disable-next-line prettier/prettier
    height: number
  ) {
    this.x = x;
    this.y = y;
    this.width = width;
    this.height = height;

    this.sprite = new PIXI.Graphics();
    this.sprite.beginFill(0x8b4513);
    this.sprite.drawRect(0, 0, width, height);
    this.sprite.endFill();

    this.sprite.position.set(x, y);
    stage.addChild(this.sprite);
  }
}
