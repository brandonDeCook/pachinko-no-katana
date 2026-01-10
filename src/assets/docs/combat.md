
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
 