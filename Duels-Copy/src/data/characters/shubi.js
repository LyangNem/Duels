{
  "id": "shubi",
  "name": "슈비",
  "title": "샷건 소녀",
  "color": "#ff4500",
  "classification": {
    "style": 1,
    "range": 0,
    "role": 1
  },
  "stats": {
    "maxHealth": 1200,
    "speed": 4,
    "radius": 20,
    "baseDamage": 100,
    "difficulty": 2
  },
  "desc": "샷건으로 근거리를 장악하는 캐릭터",
  "tooltipSkills": [
    {
      "key": "LMB",
      "name": "샷건",
      "attack": "lmb",
      "text": "산탄 {pellets}발 발사", "effects": [{"values": [{"type": "damage", "text": "피해 {damage}/발"}]}]
    },
    {
      "key": "RMB",
      "name": "반동샷",
      "attack": "rmb",
      "text": "산탄 {pellets}발 발사", "effects": [{"values": [{"type": "damage", "text": "피해 {damage}/발"}, {"type": "neutral", "text": "자체 넉백(중)"}]}]
    },
    {
      "key": "L-Shift",
      "name": "충전 사격",
      "attack": "counter",
      "text": "사거리, 집탄률, 탄속이 강화된 산탄 {pellets}발 발사", "effects": [{"values": [{"type": "damage", "text": "피해 {damage}/발"}, {"type": "neutral", "text": "자체 넉백(중)"}, {"type": "neutralize", "text": "무력화 넉백(중)"}]}]
    }
  ],
  "attacks": {
    "lmb": {
      "id": "attack.shubi.lmb",
      "damageRatio": 1,
      "cost": 300,
      "cd": 400,
      "range": 300,
      "modules": [
        {
          "type": "pattern.scatter",
          "count": 4,
          "spread": 0.28
        },
        {
          "type": "delivery.projectile",
          "speed": 24,
          "radius": 10.4
        },
        {
          "type": "mode.toggle",
          "when": "on-delivery",
          "stateKey": "shubi-lmb-motion",
          "values": [
            "a",
            "b"
          ]
        }
      ],
      "tags": [
        "평타"
      ]
    },
    "rmb": {
      "id": "attack.shubi.rmb",
      "damageRatio": 1,
      "cost": 600,
      "cd": 700,
      "range": 450,
      "modules": [
        {
          "type": "pattern.scatter",
          "count": 6,
          "spread": 0.28
        },
        {
          "type": "delivery.projectile",
          "speed": 36,
          "radius": 11.7
        },
        {
          "type": "movement.move",
          "direction": "opposite-aim",
          "motionMode": "knockback",
          "distance": 90,
          "duration": 140,
          "collision": {
            "passWalls": false,
            "passEnemies": true
          },
          "presentation": false
        },
        {
          "type": "mode.toggle",
          "when": "on-delivery",
          "stateKey": "shubi-shotgun-motion",
          "values": [
            "a",
            "b"
          ]
        }
      ],
      "tags": [
        "스킬"
      ]
    },
    "counter": {
      "id": "attack.shubi.counter",
      "damageRatio": 1,
      "cost": 0,
      "cd": 300,
      "range": 650,
      "modules": [
        {
          "type": "pattern.scatter",
          "count": 6,
          "spread": 0.15
        },
        {
          "type": "delivery.projectile",
          "speed": 64.8,
          "radius": 11.7
        },
        {
          "type": "movement.move",
          "direction": "opposite-aim",
          "motionMode": "knockback",
          "distance": 90,
          "duration": 140,
          "collision": {
            "passWalls": false,
            "passEnemies": true
          },
          "presentation": false
        },
        {
          "type": "mode.toggle",
          "when": "on-delivery",
          "stateKey": "shubi-shotgun-motion",
          "values": [
            "a",
            "b"
          ]
        }
      ],
      "tags": [
        "반격"
      ]
    }
  },
  "abilities": {
    "lmb": {
      "id": "ability.shubi.lmb",
      "input": "lmb",
      "attackId": "attack.shubi.lmb",
      "trigger": {
        "type": "trigger",
        "event": "input.press",
        "conditions": [
          {
            "type": "input.slot",
            "slot": "lmb"
          },
          {
            "type": "entity.alive"
          },
          {
            "type": "ability.pending-ready"
          },
          {
            "type": "combat.can-act"
          }
        ],
        "modules": [
          {
            "type": "action.attack"
          }
        ]
      }
    },
    "rmb": {
      "id": "ability.shubi.rmb",
      "input": "rmb",
      "attackId": "attack.shubi.rmb",
      "trigger": {
        "type": "trigger",
        "event": "input.press",
        "conditions": [
          {
            "type": "input.slot",
            "slot": "rmb"
          },
          {
            "type": "entity.alive"
          },
          {
            "type": "ability.pending-ready"
          },
          {
            "type": "combat.can-act"
          }
        ],
        "modules": [
          {
            "type": "action.attack"
          }
        ]
      }
    },
    "counter": {
      "id": "ability.shubi.counter",
      "input": "counter",
      "attackId": "attack.shubi.counter",
      "trigger": {
        "type": "trigger",
        "event": "input.press",
        "conditions": [
          {
            "type": "input.slot",
            "slot": "counter"
          },
          {
            "type": "entity.alive"
          },
          {
            "type": "ability.pending-ready"
          },
          {
            "type": "combat.can-act"
          },
          {
            "type": "source.property.falsy",
            "property": "counterWindup"
          },
          {
            "type": "counter.ready"
          }
        ],
        "modules": [
          {
            "type": "counter.execute",
            "windup": 300,
            "consumeState": "counter-ready",
            "preview": {
              "type": "preview.create",
              "shape": "attack-sector"
            },
            "cc": {
              "type": "movement.neutralize-knockback",
              "target": "hit-target",
              "direction": "away-from-source",
              "distance": 84,
              "speed": 10,
              "oncePerExecution": true
            }
          }
        ]
      }
    }
  },
  "worldEffectModules": [
    {
      "type": "effect.spawn",
      "renderType": "weaponImage",
      "style": "electronic-shotgun",
      "color": "#ff4500",
      "scale": 2,
      "angle": -0.48,
      "motionStateKey": "shubi-lmb-motion",
      "motionMs": 420,
      "motion": {
        "rotation": -0.48,
        "travelX": -0.3,
        "travelY": 0.12
      },
      "rotationStateKey": "shubi-shotgun-motion",
      "rotationMs": 350,
      "rotationRadians": -6.283185307179586
    }
  ]
}
