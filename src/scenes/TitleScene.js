import Phaser from 'phaser';
import PachinkoBall from '../objects/PachinkoBall.js';
import { BASE_HEIGHT, BASE_WIDTH, SCALE } from '../constants.js';

export default class TitleScene extends Phaser.Scene {
  constructor() {
    super({ key: 'TitleScene' });
  }

  create() {
    this.cameras.main
      .setBounds(0, 0, BASE_WIDTH, BASE_HEIGHT)
      .setZoom(SCALE)
      .centerOn(BASE_WIDTH * 0.5, BASE_HEIGHT * 0.5);

    const textScale = 1 / SCALE;

    this.add
      .text(BASE_WIDTH * 0.5, 24, 'Pachinko No Katana', {
        fontFamily: '"title", monospace',
        fontSize: '80px',
        color: '#f5f0dc'
      })
      .setOrigin(0.5, 0)
      .setScale(textScale);

    this.matter.world.setBounds(0, 0, BASE_WIDTH, BASE_HEIGHT);

    const pegSpacingX = 40;
    const pegSpacingY = 30;
    const pegsPerRow = 6;
    const pegRows = 4;
    const rowOffsetX = pegSpacingX / 2;
    const pegRadius = 6;
    const pegSides = 8;
    const gridSpanX = (pegsPerRow - 1) * pegSpacingX + rowOffsetX;
    const offsetX = BASE_WIDTH * 0.5 - gridSpanX * 0.5;
    const offsetY = 70;

    for (let row = 0; row < pegRows; row += 1) {
      for (let col = 0; col < pegsPerRow; col += 1) {
        const x = offsetX + col * pegSpacingX + (row % 2) * rowOffsetX;
        const y = offsetY + row * pegSpacingY;
        const peg = this.matter.add.image(x, y, 'pachinko-normal-peg');
        peg.setPolygon(pegRadius, pegSides, { isStatic: true });
      }
    }

    const ball = new PachinkoBall(this, 160, 40);

    this.add
      .text(BASE_WIDTH * 0.5, 210, 'Press SPACE to launch', {
        fontFamily: '"standard", monospace',
        fontSize: '24px',
        color: '#f5f0dc'
      })
      .setOrigin(0.5, 0)
      .setScale(textScale);

    this.input.keyboard.on('keydown-SPACE', () => {
      ball.launch();
    });
  }
}
