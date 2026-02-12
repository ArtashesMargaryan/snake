import * as PIXI from "pixi.js";
import { Player } from "./Player";
import { Platform } from "./Platform";

export class Game {
  private app: PIXI.Application;
  private player: Player;
  private platforms: Platform[] = [];
  private keys: Record<string, boolean> = {};

  constructor() {
    // Create Pixi application
    this.app = new PIXI.Application();
    this.app.init({
      width: 800,
      height: 500,
      backgroundColor: 0x87ceeb,
    });

    // Append Pixi canvas to body
    document.body.appendChild(this.app.canvas);

    this.createLevel();

    this.player = new Player(this.app.stage, 100, 100);

    this.setupInput();

    this.app.ticker.add(this.update.bind(this));
  }

  private createLevel(): void {
    this.platforms.push(new Platform(this.app.stage, 0, 460, 800, 40)); // ground
    this.platforms.push(new Platform(this.app.stage, 300, 350, 200, 20));
    this.platforms.push(new Platform(this.app.stage, 550, 280, 150, 20));
  }

  private setupInput(): void {
    window.addEventListener("keydown", (e) => {
      this.keys[e.code] = true;
    });

    window.addEventListener("keyup", (e) => {
      this.keys[e.code] = false;
    });
  }

  private update(): void {
    if (this.keys["ArrowLeft"]) this.player.moveLeft();
    else if (this.keys["ArrowRight"]) this.player.moveRight();
    else this.player.stop();

    if (this.keys["Space"]) this.player.jump();

    this.player.update(this.platforms);
  }
}
