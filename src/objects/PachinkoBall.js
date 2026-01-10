import Phaser from 'phaser';

export default class PachinkoBall {
  constructor(scene, x, y) {
    this.scene = scene;
    this.sprite = scene.matter.add.image(x, y, 'pachinko-ball');
    this.sprite.setCircle(this.sprite.width * 0.45);
    this.sprite.setBounce(0.6);
    this.sprite.setFriction(0, 0, 0);
    this.sprite.setIgnoreGravity(true);
  }

  launch() {
    if (this.sprite.body.ignoreGravity) {
      this.sprite.setIgnoreGravity(false);
      this.sprite.setVelocity(Phaser.Math.FloatBetween(-2, 2), 0);
    }
  }
}
