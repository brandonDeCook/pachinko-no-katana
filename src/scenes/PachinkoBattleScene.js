import Phaser from 'phaser';
import { BASE_HEIGHT, BASE_WIDTH, SCALE } from '../constants.js';

export default class PachinkoBattleScene extends Phaser.Scene {
  constructor() {
    super({ key: 'PachinkoBattleScene' });
  }

  create() {
    this.cameras.main
      .setBounds(0, 0, BASE_WIDTH, BASE_HEIGHT)
      .setZoom(SCALE)
      .centerOn(BASE_WIDTH * 0.5, BASE_HEIGHT * 0.5);

    this.add.image(BASE_WIDTH * 0.5, BASE_HEIGHT * 0.5, 'pachinko-board');
  }
}
