import Phaser from 'phaser';

export default class PreloadScene extends Phaser.Scene {
  constructor() {
    super({ key: 'PreloadScene' });
  }

  preload() {
    this.load.setPath('assets/images');

    const imageFiles = [
      'pachinko-ball.png',
      'pachinko-board.png',
      'pachinko-normal-peg.png'
    ];

    imageFiles.forEach((file) => {
      const key = file.replace(/\.png$/, '');
      this.load.image(key, file);
    });
  }

  create() {
    this.scene.start('TitleScene');
  }
}
