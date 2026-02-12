import * as PIXI from "pixi.js";
import { Platform } from "./Platform";

export class Player {
  public sprite: PIXI.Graphics;

  private velocityX = 0;
  private velocityY = 0;

  private speed = 4;
  private jumpForce = 12;
  private gravity = 0.6;

  private isGrounded = false;

  public width = 40;
  public height = 40;

  constructor(stage: PIXI.Container, x: number, y: number) {
    this.sprite = new PIXI.Graphics();
    this.sprite.beginFill(0x00ff00);
    this.sprite.drawRect(0, 0, this.width, this.height);
    this.sprite.endFill();

    this.sprite.position.set(x, y);
    stage.addChild(this.sprite);
  }

  public update(platforms: Platform[]): void {
    // Apply gravity
    this.velocityY += this.gravity;

    // Apply movement
    this.sprite.x += this.velocityX;
    this.resolveCollisions(platforms, true);

    this.sprite.y += this.velocityY;
    this.resolveCollisions(platforms, false);
  }

  public moveLeft(): void {
    this.velocityX = -this.speed;
  }

  public moveRight(): void {
    this.velocityX = this.speed;
  }

  public stop(): void {
    this.velocityX = 0;
  }

  public jump(): void {
    if (this.isGrounded) {
      this.velocityY = -this.jumpForce;
      this.isGrounded = false;
    }
  }

  private resolveCollisions(platforms: Platform[], horizontal: boolean): void {
    for (const platform of platforms) {
      if (this.checkCollision(platform)) {
        if (horizontal) {
          if (this.velocityX > 0) {
            this.sprite.x = platform.x - this.width;
          } else if (this.velocityX < 0) {
            this.sprite.x = platform.x + platform.width;
          }
          this.velocityX = 0;
        } else {
          if (this.velocityY > 0) {
            this.sprite.y = platform.y - this.height;
            this.isGrounded = true;
          } else if (this.velocityY < 0) {
            this.sprite.y = platform.y + platform.height;
          }
          this.velocityY = 0;
        }
      }
    }
  }

  private checkCollision(platform: Platform): boolean {
    return (
      this.sprite.x < platform.x + platform.width &&
      this.sprite.x + this.width > platform.x &&
      this.sprite.y < platform.y + platform.height &&
      this.sprite.y + this.height > platform.y
    );
  }
}
