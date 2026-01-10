import './styles.css';
import Phaser from 'phaser';
import PreloadScene from './scenes/PreloadScene.js';
import TitleScene from './scenes/TitleScene.js';
import PachinkoBattleScene from './scenes/PachinkoBattleScene.js';
import { BASE_HEIGHT, BASE_WIDTH, SCALE } from './constants.js';

const mountNode = document.getElementById('app');

const config = {
  type: Phaser.AUTO,
  width: BASE_WIDTH * SCALE,
  height: BASE_HEIGHT * SCALE,
  parent: 'game-container',
  backgroundColor: '#000000',
  pixelArt: true,
  roundPixels: true,
  scale: {
    mode: Phaser.Scale.NONE,
    autoCenter: Phaser.Scale.CENTER_BOTH
  },
  texture: {
    antialias: false
  },
  render: {
    antialias: false
  },
  physics: {
    default: 'matter',
    arcade: {
      gravity: { y: 100 },
      debug: false
    },
    matter: {
      gravity: { y: 1, scale: 0.00018 },
      debug: false
    }
  },
  scene: [PreloadScene, TitleScene, PachinkoBattleScene]
};

new Phaser.Game(config);
