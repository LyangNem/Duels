{
  "id": "maisil",
  "name": "메이실",
  "title": "기사의 재단사",
  "color": "#ffd700",
  "classification": {
    "style": 5,
    "range": 0,
    "role": 1
  },
  "stats": {
    "maxHealth": 1200,
    "speed": 4.25,
    "radius": 20,
    "baseDamage": 150,
    "difficulty": 1
  },
  "desc": "가위로 정확한 중앙 타격을 노리며 전투하는 캐릭터",
  "tooltipSkills": [
    {
      "key": "LMB",
      "name": "가위질",
      "attack": "lmb",
      "text": "가위로 베기", "effects": [{"values": [{"type": "damage", "text": "피해 {damage}"}]}]
    },
    {
      "key": "LMB CRIT",
      "name": "",
      "attack": "lmb",
      "linkedAttack": "lmbCritical",
      "showCost": false,
      "text": "가위 중앙으로 베기", "condition": "중앙 적중", "effects": [{"values": [{"type": "damage", "text": "피해 {combinedDamage}"}]}]
    },
    {
      "key": "RMB",
      "name": "가위 찌르기",
      "attack": "rmb",
      "text": "가위로 찌르기", "effects": [{"values": [{"type": "damage", "text": "피해 {damage}"}, {"type": "neutral", "text": "약하게 끌어당김"}]}]
    },
    {
      "key": "L-Shift",
      "name": "가위 던지기",
      "attack": "counter",
      "text": "커다란 가위 투척. 최대 사거리에서 귀환", "effects": [{"values": [{"type": "damage", "text": "피해 {damage}"}]}]
    }
  ],
  "worldEffectModules": [
    {
      "type": "effect.spawn",
      "renderType": "weaponImage",
      "style": "tailor-scissors",
      "scale": 2,
      "y": 0,
      "motionStateKey": "maisil-scissor-motion",
      "motionMs": 360,
      "motion": {
        "travelY": -0.4,
        "rotation": 0.23
      },
      "rotationStateKey": "maisil-scissor-throw",
      "rotationMs": 500,
      "rotationRadians": -6.283185307179586,
      "angle": -0.48,
      "x": 0,
      "motionKeyframes": [
        {
          "at": 0,
          "value": 0
        },
        {
          "at": 0.07,
          "value": -0.12
        },
        {
          "at": 0.2,
          "value": 1,
          "easing": "ease-in"
        },
        {
          "at": 0.3,
          "value": 1
        },
        {
          "at": 1,
          "value": 0,
          "easing": "ease-out"
        }
      ]
    }
  ],
  "attacks": {
    "lmb": {
      "id": "attack.maisil.lmb",
      "damageRatio": 1,
      "cost": 200,
      "cd": 380,
      "range": 200,
      "modules": [
        {
          "type": "delivery.area",
          "contactType": "melee",
          "shape": "sector",
          "range": {
            "$ref": "attacks.lmb.range"
          },
          "halfAngle": 1.0471975511965976,
          "wallPolicy": "block"
        },
        {
          "type": "effect.spawn",
          "when": "after-attack",
          "renderType": "arcSweep",
          "position": "attack-center",
          "range": {
            "$ref": "attacks.lmb.range"
          },
          "halfAngle": {
            "$ref": "attacks.lmb.modules.0.halfAngle"
          },
          "color": "250,204,21",
          "fillAlpha": 0.22,
          "strokeAlpha": 0.8,
          "lineWidth": 2,
          "durationFrames": 14,
          "clipToAttackArea": true,
          "replaceAutoAreaEffect": true
        },
        {
          "type": "mode.toggle",
          "when": "on-delivery",
          "stateKey": "maisil-scissor-motion",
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
    "lmbCritical": {
      "id": "attack.maisil.lmb-critical",
      "damageRatio": 1,
      "cost": 0,
      "cd": 0,
      "range": 200,
      "modules": [
        {
          "type": "delivery.area",
          "contactType": "melee",
          "shape": "sector",
          "range": {
            "$ref": "attacks.lmbCritical.range"
          },
          "halfAngle": 0.10053096491487339,
          "wallPolicy": "block"
        },
        {
          "type": "effect.spawn",
          "when": "after-attack",
          "renderType": "arcSweep",
          "position": "attack-center",
          "range": {
            "$ref": "attacks.lmbCritical.range"
          },
          "halfAngle": {
            "$ref": "attacks.lmbCritical.modules.0.halfAngle"
          },
          "color": "250,204,21",
          "fillAlpha": 0.46,
          "strokeAlpha": 0.96,
          "lineWidth": 2.4,
          "durationFrames": 14,
          "clipToAttackArea": true,
          "replaceAutoAreaEffect": true
        },
        {
          "type": "movement.knockback",
          "target": "hit-target",
          "direction": "away-from-source",
          "distance": 21,
          "speed": 10,
          "oncePerExecution": true
        }
      ],
      "tags": [
        "평타",
        "크리티컬"
      ]
    },
    "rmb": {
      "id": "attack.maisil.rmb",
      "damageRatio": 1,
      "cost": 350,
      "cd": 900,
      "range": 420,
      "modules": [
        {
          "type": "delivery.area",
          "contactType": "melee",
          "shape": "tapered-rect",
          "range": {
            "$ref": "attacks.rmb.range"
          },
          "startHalfWidth": 50.4,
          "endHalfWidth": 0,
          "wallPolicy": "block"
        },
        {
          "type": "movement.pull",
          "target": "hit-target",
          "distance": 126,
          "speed": 7.5,
          "oncePerExecution": true
        },
        {
          "type": "effect.spawn",
          "when": "after-attack",
          "renderType": "taperedArea",
          "position": "source",
          "range": {
            "$ref": "attacks.rmb.range"
          },
          "startHalfWidth": 50.4,
          "endHalfWidth": 0,
          "fillAlpha": 0.28,
          "strokeAlpha": 0.9,
          "lineWidth": 2.5,
          "color": "250,204,21",
          "durationFrames": 12,
          "clipToAttackArea": true,
          "replaceAutoAreaEffect": true
        },
        {
          "type": "mode.toggle",
          "when": "on-delivery",
          "stateKey": "maisil-scissor-motion",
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
      "id": "attack.maisil.counter",
      "damageRatio": 1.3333333333333333,
      "cost": 0,
      "cd": 500,
      "range": 525,
      "modules": [
        {
          "type": "delivery.projectile",
          "speed": 35.1,
          "radius": 40
        },
        {
          "type": "projectile.return",
          "stateKey": "maisil-scissors",
          "returnAttackId": "attack.maisil.counter-return",
          "stopAtRange": true,
          "returnAtRange": true,
          "speed": 35.1,
          "damageOnReturn": true
        },
        {
          "type": "projectile.pierce",
          "targets": true,
          "walls": true
        },
        {
          "type": "projectile.presentation",
          "kind": "weapon-projectile",
          "style": {
            "type": "anchor-cross",
            "radius": {
              "$ref": "attacks.counter.modules.0.radius"
            },
            "fillAlpha": 0.28,
            "pulseMin": 0.7,
            "pulseMax": 1,
            "pulseSpeed": 0.012,
            "strokeWidth": 3.5,
            "innerStrokeWidth": 2.5,
            "crossHalfLength": 16,
            "returningAlpha": 0.62,
            "strokeColor": "250,204,21",
            "innerColor": "255,255,150",
            "showLink": false
          }
        },
        {
          "type": "movement.knockback",
          "target": "hit-target",
          "direction": "away-from-impact",
          "distance": 84,
          "speed": 10,
          "oncePerExecution": false
        },
        {
          "type": "mode.toggle",
          "when": "on-delivery",
          "stateKey": "maisil-scissor-motion",
          "values": [
            "a",
            "b"
          ]
        },
        {
          "type": "mode.toggle",
          "when": "on-delivery",
          "stateKey": "maisil-scissor-throw",
          "values": [
            "a",
            "b"
          ]
        }
      ],
      "tags": [
        "반격"
      ]
    },
    "counterReturn": {
      "id": "attack.maisil.counter-return",
      "damageRatio": 1.3333333333333333,
      "cost": 0,
      "cd": 0,
      "range": 350,
      "modules": [
        {
          "type": "delivery.projectile",
          "phase": "returning",
          "speed": 23.4,
          "radius": 40
        },
        {
          "type": "projectile.pierce",
          "targets": true,
          "walls": true
        },
        {
          "type": "projectile.presentation",
          "kind": "weapon-projectile",
          "style": {
            "type": "anchor-cross",
            "radius": {
              "$ref": "attacks.counterReturn.modules.0.radius"
            },
            "fillAlpha": 0.28,
            "pulseMin": 0.7,
            "pulseMax": 1,
            "pulseSpeed": 0.012,
            "strokeWidth": 3.5,
            "innerStrokeWidth": 2.5,
            "crossHalfLength": 16,
            "returningAlpha": 0.62,
            "strokeColor": "250,204,21",
            "innerColor": "255,255,150",
            "showLink": false
          }
        },
        {
          "type": "movement.neutralize-knockback",
          "target": "hit-target",
          "direction": "away-from-impact",
          "distance": 84,
          "speed": 10,
          "oncePerExecution": false
        }
      ],
      "tags": [
        "반격"
      ]
    }
  },
  "abilities": {
    "lmb": {
      "id": "ability.maisil.lmb",
      "input": "lmb",
      "attackId": "attack.maisil.lmb",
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
          },
          {
            "type": "action.trigger-attack",
            "attackId": "attack.maisil.lmb-critical",
            "requireExecuted": true
          }
        ]
      }
    },
    "rmb": {
      "id": "ability.maisil.rmb",
      "input": "rmb",
      "attackId": "attack.maisil.rmb",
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
      "id": "ability.maisil.counter",
      "input": "counter",
      "attackId": "attack.maisil.counter",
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
              "shape": "attack-shape"
            },
            "cc": {
              "type": "movement.neutralize-knockback",
              "target": "hit-target",
              "direction": "away-from-impact",
              "distance": 84,
              "speed": 10,
              "oncePerExecution": true
            }
          }
        ]
      }
    }
  }
}
