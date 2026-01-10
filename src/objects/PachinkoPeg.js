const PEG_STATS = {
  normal: {
    bounceFactor: 0.6,
    damage: 1,
    damageType: 'passive'
  },
  passive: {
    bounceFactor: 0.5,
    damage: 1,
    damageType: 'passive'
  },
  physical: {
    bounceFactor: 0.7,
    damage: 3,
    damageType: 'physical'
  },
  magic: {
    bounceFactor: 0.6,
    damage: 2,
    damageType: 'magic'
  }
};

export default class PachinkoPeg {
  constructor(scene, x, y, type = 'normal') {
    this.scene = scene;
    this.type = type;

    const textureKey = this.getTextureKey(type);
    this.sprite = scene.physics.add.staticImage(x, y, textureKey);

    const stats = PEG_STATS[type] || PEG_STATS.normal;
    this.bounceFactor = stats.bounceFactor;
    this.damage = stats.damage;
    this.damageType = stats.damageType;
  }

  getTextureKey(type) {
    if (type === 'normal') {
      return 'pachinko-normal-peg';
    }

    return 'pachinko-normal-peg';
  }
}
