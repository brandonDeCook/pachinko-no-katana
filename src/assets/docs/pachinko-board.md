
# Pachinko Board & Peg System

## Board Layout

The pachinko board is divided into:

- Entry Zone (top)
- Peg Interaction Zone (middle)
- Drain / Damage Zone (bottom)

A **Pachinko Frame** defines board shape, placement rules, and peg slot count.

---

## Peg Slots

Each board has a limited number of customizable peg slots.

Peg placement affects:
- Ball pathing / deflection
- Damage volume
- Meter generation
- Defense reliability

---

## Peg Types & Damage Roles

All pegs have two primary stats:

- **Ball Damage** → reduces Ball HP
- **Resolve Damage** → damages Enemy Core HP

| Peg Type | Ball Damage | Resolve Damage | Notes |
|---------|-------------|----------------|------|
| Passive | Low | Low | Reliable chip pressure |
| Physical | High | Medium | Best for destroying balls fast |
| Magic | Medium | High | Best for boss damage |

Optional hybrid pegs exist with conditional effects.

---

## Peg Progression

Pegs gain experience when struck by balls.

Leveling up can improve:
- Damage stats (Ball + Resolve)
- Trigger chance for special effects
- Durability vs. ball disruption effects
- Elemental enhancements when unlocked

Some high-level pegs unlock **new mechanics** (e.g. split hits, chain attacks).

---

## Drain Damage

If balls reach the drain:
Player HP -= Ball Remaining HP × Drain Multiplier

Drain lanes determine multiplier:
- **Center = High damage**
- **Edges = Lower damage**

This introduces controlled randomness and board-shape strategy.

## Enemy Ball System

Enemy balls are the main form of attack. They enter in waves and must be damaged before they reach the drain.

---

### Ball Properties

Each ball has the following attributes:

- **Ball HP**: Must be reduced to 0 or it will damage the player
- **Damage Value**: How much player HP it causes if drained
- **Damage Type**: Physical, magic, corruption, etc.
- **Board Interaction Effects**
- **Wave Synergy Tags** (affect combined behaviors)

---

### Ball Effects

#### Resistance Effects
- Can selectively ignore damage from certain peg types
- Forces build diversity in peg layouts

#### Disruption Effects
- Stun pegs (no damage + no Action Meter gain)
- Corrupt pegs (invert or weaken ability)
- Seal pegs (fully disabled temporarily)

#### Area Effects
- Speed zones (gravity increase)
- Silence zones (no Meter gain)
- Fog zones (visual occlusion)

#### Persistent Effects
- Peg burn over time
- Reduced peg effectiveness
- Zone-level weakening

These effects create tactical pressure that builds across waves.

---

### Destroying Balls

When Ball HP reaches zero:
- Ball is removed from the board
- Enemy loses a source of damage and control
- Pegs generate **Resolve Damage** on hits leading up to destruction

This reinforces **offense through defense**.