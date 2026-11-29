{
  "id": "kanon",
  "name": "카논",
  "englishName": "Kanon",
  "title": "실전파 싸움꾼",
  "color": "#c94141",
  "classification": {
    "style": 5,
    "range": 0,
    "role": 1
  },
  "stats": {
    "maxHealth": 1300,
    "speed": 4.25,
    "radius": 20,
    "baseDamage": 100,
    "difficulty": 3
  },
  "desc": "제자리 회피 이후 빠른 연속 공격으로 적을 압박하는 캐릭터",
  "dodgeFollowupState": {
    "duration": 2000,
    "movingStateKey": "kanon-dodge-moving",
    "stoppedStateKey": "kanon-dodge-stopped",
    "movingThreshold": 0.01,
    "stoppedEffects": [
      {
        "type": "weaponImageEcho",
        "duration": {
          "$ref": "weaponImageDuration"
        },
        "expansion": 0.4,
        "imageAlpha": 1,
        "imageConfig": {
          "renderType": "weaponImage",
          "style": "dodge-slip",
          "scale": 1.8,
          "alpha": 1
        }
      }
    ]
  },
  "worldGaugeModules": [
    {
      "type": "gauge.arc",
      "visibility": "owner",
      "valueRef": {
        "type": "timed-action-remaining",
        "stateKey": "kanon-dodge-stopped"
      },
      "color": {
        "$ref": "color"
      },
      "completeColor": {
        "$ref": "color"
      }
    }
  ],
  "tooltipSkills": [
    {
      "key": "LMB",
      "name": "연타",
      "attack": "lmb",
      "text": "짧게 전진하며 앞을 타격", "effects": [{"values": [{"type": "damage", "text": "피해 {damage}"}, {"type": "stamina", "text": "스테미나 {v:attacks.lmb.modules.2.amount} 회복"}]}]
    },
    {
      "key": "STOPPED SPACE/LMB",
      "name": "끊어치기",
      "attack": "lmbStopped",
      "linkedAttack": "lmbStoppedSecond",
      "text": "짧게 전진하며 {hitCount}회 연속 타격", "condition": "제자리 회피 직후", "effects": [{"values": [{"type": "damage", "text": "피해 {damage}/타"}, {"type": "stamina", "text": "스테미나 {v:attacks.lmbStopped.modules.3.amount} 회복/타"}]}]
    },
    {
      "key": "RMB",
      "name": "발차기",
      "attack": "rmb",
      "text": "전방 발차기", "effects": [{"values": [{"type": "damage", "text": "피해 {damage}"}, {"type": "stun", "text": "기절 {stunSeconds}초"}]}]
    },
    {
      "key": "STOPPED SPACE/RMB",
      "name": "높이차기",
      "attack": "rmbStopped",
      "text": "전방 발차기", "condition": "제자리 회피 직후", "effects": [{"values": [{"type": "damage", "text": "피해 {damage}"}, {"type": "stun", "text": "기절 {stunSeconds}초"}]}]
    },
    {
      "key": "L-Shift",
      "name": "올려치기",
      "attack": "counter",
      "text": "전방 강타", "effects": [{"values": [{"type": "damage", "text": "피해 {damage}"}]}]
    }
  ],
  "attacks": {
    "lmb": {
      "id": "attack.kanon.lmb",
      "damageRatio": 1,
      "cost": 0,
      "cd": 280,
      "range": 180,
      "modules": [
        {
          "type": "delivery.area",
          "contactType": "melee",
          "shape": "rect",
          "range": {
            "$ref": "attacks.lmb.range"
          },
          "halfWidth": 60,
          "wallPolicy": "block"
        },
        {
          "type": "movement.move",
          "when": "after-attack",
          "direction": "attack",
          "distance": 45,
          "duration": 90,
          "replaceActive": true,
          "collision": {
            "passWalls": false,
            "passEnemies": true
          },
          "tags": [
            "이동기"
          ]
        },
        {
          "type": "resource.restore",
          "when": "on-hit",
          "resource": "stamina",
          "recipient": "source",
          "amount": 60,
          "oncePerExecution": true,
          "excludeTargetKinds": [
            "summon",
            "trainingBot"
          ]
        },
        {
          "type": "mode.toggle",
          "when": "on-delivery",
          "stateKey": "kanon-dodge-image-spin",
          "values": [
            "a",
            "b"
          ],
          "step": 1
        }
      ],
      "tags": [
        "평타"
      ]
    },
    "lmbStopped": {
      "id": "attack.kanon.cut",
      "damageRatio": 1,
      "cost": 0,
      "cd": 360,
      "range": 186,
      "modules": [
        {
          "type": "movement.cancel-dodge",
          "when": "after-attack"
        },
        {
          "type": "delivery.area",
          "contactType": "melee",
          "shape": "rect",
          "range": {
            "$ref": "attacks.lmbStopped.range"
          },
          "halfWidth": 60,
          "wallPolicy": "block"
        },
        {
          "type": "movement.move",
          "when": "after-attack",
          "direction": "attack",
          "distance": 35,
          "duration": 70,
          "replaceActive": true,
          "cancelDodgeState": true,
          "collision": {
            "passWalls": false,
            "passEnemies": true
          },
          "tags": [
            "이동기"
          ]
        },
        {
          "type": "resource.restore",
          "when": "on-hit",
          "resource": "stamina",
          "recipient": "source",
          "amount": 60,
          "oncePerExecution": true,
          "excludeTargetKinds": [
            "summon",
            "trainingBot"
          ]
        },
        {
          "type": "mode.toggle",
          "when": "on-delivery",
          "stateKey": "kanon-dodge-image-spin",
          "values": [
            "a",
            "b"
          ],
          "step": 1
        }
      ],
      "tags": [
        "평타"
      ]
    },
    "lmbStoppedSecond": {
      "id": "attack.kanon.cut-second",
      "damageRatio": 1,
      "cost": 0,
      "cd": 0,
      "range": 186,
      "modules": [
        {
          "type": "delivery.area",
          "contactType": "melee",
          "shape": "rect",
          "range": {
            "$ref": "attacks.lmbStoppedSecond.range"
          },
          "halfWidth": 60,
          "wallPolicy": "block"
        },
        {
          "type": "movement.move",
          "when": "after-attack",
          "direction": "attack",
          "distance": 35,
          "duration": 70,
          "replaceActive": true,
          "collision": {
            "passWalls": false,
            "passEnemies": true
          },
          "tags": [
            "이동기"
          ]
        },
        {
          "type": "resource.restore",
          "when": "on-hit",
          "resource": "stamina",
          "recipient": "source",
          "amount": 60,
          "oncePerExecution": true,
          "excludeTargetKinds": [
            "summon",
            "trainingBot"
          ]
        },
        {
          "type": "mode.toggle",
          "when": "on-delivery",
          "stateKey": "kanon-dodge-image-spin",
          "values": [
            "a",
            "b"
          ],
          "step": 1
        }
      ],
      "tags": [
        "평타"
      ]
    },
    "rmb": {
      "id": "attack.kanon.kick",
      "damageRatio": 2,
      "cost": 200,
      "cd": 1000,
      "range": 192,
      "modules": [
        {
          "type": "delivery.area",
          "contactType": "melee",
          "shape": "rect",
          "range": {
            "$ref": "attacks.rmb.range"
          },
          "halfWidth": 44,
          "wallPolicy": "block"
        },
        {
          "type": "movement.knockback",
          "target": "hit-target",
          "direction": "attack",
          "distance": 60,
          "speed": 10,
          "oncePerExecution": true
        },
        {
          "type": "status.apply",
          "when": "on-hit",
          "target": "hit-target",
          "status": "stun",
          "duration": 600
        },
        {
          "type": "mode.toggle",
          "when": "on-delivery",
          "stateKey": "kanon-dodge-image-spin",
          "values": [
            "a",
            "b"
          ],
          "step": 1
        }
      ],
      "tags": [
        "스킬"
      ]
    },
    "rmbStopped": {
      "id": "attack.kanon.high-kick",
      "damageRatio": 2,
      "cost": 200,
      "cd": 1000,
      "range": 230.4,
      "modules": [
        {
          "type": "movement.cancel-dodge",
          "when": "after-attack"
        },
        {
          "type": "delivery.area",
          "contactType": "melee",
          "shape": "rect",
          "range": {
            "$ref": "attacks.rmbStopped.range"
          },
          "halfWidth": 44,
          "wallPolicy": "block"
        },
        {
          "type": "movement.knockback",
          "target": "hit-target",
          "direction": "attack",
          "distance": 50,
          "speed": 10,
          "oncePerExecution": true
        },
        {
          "type": "status.apply",
          "when": "on-hit",
          "target": "hit-target",
          "status": "stun",
          "duration": 600
        },
        {
          "type": "mode.toggle",
          "when": "on-delivery",
          "stateKey": "kanon-dodge-image-spin",
          "values": [
            "a",
            "b"
          ],
          "step": 1
        }
      ],
      "tags": [
        "스킬"
      ]
    },
    "counter": {
      "id": "attack.kanon.counter",
      "damageRatio": 3,
      "cost": 0,
      "cd": 350,
      "range": 180,
      "modules": [
        {
          "type": "delivery.area",
          "contactType": "melee",
          "shape": "rect",
          "range": {
            "$ref": "attacks.counter.range"
          },
          "halfWidth": 38,
          "wallPolicy": "block"
        },
        {
          "type": "mode.toggle",
          "when": "on-delivery",
          "stateKey": "kanon-dodge-image-spin",
          "values": [
            "a",
            "b"
          ],
          "step": 1
        }
      ],
      "tags": [
        "반격"
      ]
    }
  },
  "abilities": {
    "lmb": {
      "id": "ability.kanon.lmb",
      "input": "lmb",
      "attackId": "attack.kanon.lmb",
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
            "type": "action.attack",
            "alternates": [
              {
                "attackId": "attack.kanon.cut",
                "stateKey": "kanon-dodge-stopped",
                "consume": true
              }
            ]
          },
          {
            "type": "timing.delay",
            "duration": 95,
            "aimMode": "live-source",
            "requireAttackId": "attack.kanon.cut"
          },
          {
            "type": "action.trigger-attack",
            "attackId": "attack.kanon.cut-second",
            "requireAttackId": "attack.kanon.cut",
            "explicitNetworkReplay": true
          }
        ]
      }
    },
    "rmb": {
      "id": "ability.kanon.rmb",
      "input": "rmb",
      "attackId": "attack.kanon.kick",
      "inputPolicy": {
        "repeatWhileHeld": false
      },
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
            "type": "action.attack",
            "alternates": [
              {
                "attackId": "attack.kanon.high-kick",
                "stateKey": "kanon-dodge-stopped",
                "consume": true
              }
            ]
          }
        ]
      }
    },
    "counter": {
      "id": "ability.kanon.counter",
      "input": "counter",
      "attackId": "attack.kanon.counter",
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
      "style": "dodge-slip",
      "scale": 1.8,
      "rotationStateKey": "kanon-dodge-image-spin",
      "rotationMs": 350,
      "rotationRadians": 6.283185307179586
    }
  ],
  "weaponImageDuration": CHARACTER_RULES.weaponPresentation.transientMs
}
