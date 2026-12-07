{
  "id": "levina",
  "name": "레비나",
  "englishName": "Levina",
  "title": "악마의 거래인",
  "color": "#a63b46",
  "classification": {
    "style": 1,
    "range": 0,
    "role": 2
  },
  "stats": {
    "maxHealth": 1000,
    "speed": 4.5,
    "radius": 20,
    "baseDamage": 100,
    "difficulty": 5
  },
  "desc": "악마의 삼지창을 조종해 적을 공격하는 캐릭터",
  "tooltipSkills": [
    {
      "key": "LMB HOLD",
      "name": "삼지창",
      "attack": "lmb",
      "condition": "최대 {chargeSeconds}초 홀드",
      "text": "창의 경로 지정. 차징에 비례해 창 이동속도 최대 100% 증가",
      "effects": [
        {
          "values": [
            {
              "type": "damage",
              "text": "피해 {damage}"
            }
          ]
        }
      ]
    },
    {
      "key": "RMB",
      "name": "악마의 거래",
      "attack": "rmb",
      "text": "창 주변을 즉시 공격하고 창 회수",
      "effects": [
        {
          "values": [
            {
              "type": "damage",
              "text": "피해 {damage}"
            }
          ]
        }
      ]
    },
    {
      "key": "L-Shift",
      "name": "영혼의 계약",
      "attack": "counter",
      "text": "창 위치로 순간이동. 출발점과 도착점에서 공격. 창 회수",
      "effects": [
        {
          "values": [
            {
              "type": "damage",
              "text": "피해 {damage}"
            }
          ]
        }
      ]
    }
  ],
  "attacks": {
    "lmb": {
      "id": "attack.levina.lmb",
      "previewProjectilePaths": true,
      "damageRatio": 1.5,
      "cost": 100,
      "cd": 100,
      "range": 700,
      "modules": [
        {
          "type": "delivery.projectile",
          "speed": 19.32,
          "radius": 12,
          "hitRadius": 18,
          "targetPoint": true,
          "targetPointClampToAttackRange": false,
          "stateKey": "levina-spear"
        },
        {
          "type": "projectile.pierce",
          "targets": true,
          "walls": true
        },
        {
          "type": "projectile.return",
          "stateKey": "levina-spear",
          "returnAttackId": "attack.levina.return-lmb",
          "speed": 23,
          "damageOnReturn": true
        },
        {
          "type": "projectile.waypoint-path",
          "stateKey": "levina-spear",
          "segmentKind": "lmb",
          "returnLockAttackId": "attack.levina.lmb",
          "returnLockDuration": {"$ref": "attacks.lmb.cd"},
          "presentation": {
            "lmbColor": "166,59,70",
            "chargeColor": true,
            "rmbColor": "230,190,50",
            "waypointLmbColor": "166,59,70",
            "waypointRmbColor": "255,220,80",
            "suppressOwnerAimLine": true
          },
          "appendExisting": true
        },
        {
          "type": "projectile.presentation",
          "kind": "weapon-projectile",
          "style": {
            "type": "anchor-cross",
            "radius": 16,
            "fillAlpha": 0.3,
            "pulseMin": 0.7,
            "pulseMax": 1,
            "pulseSpeed": 0.014,
            "strokeColor": "166,59,70",
            "innerColor": "166,59,70",
            "strokeWidth": 3.5,
            "innerStrokeWidth": 2.5,
            "crossHalfLength": 8,
            "returningAlpha": 0.6,
            "allyAlpha": 0.45
          }
        }
      ],
      "tags": [
        "평타"
      ],
      "charge": {
        "duration": 500,
        "preview": true,
        "gauge": true,
        "costMin": 100,
        "costMax": 200,
        "projectileSpeed": {
          "from": 19.32,
          "to": 38.64
        },
        "targetPoint": true
      }
    },
    "rmb": {
      "id": "attack.levina.rmb",
      "damageRatio": 2.5,
      "cost": 600,
      "cd": 300,
      "range": 120,
      "modules": [
        {
          "type": "delivery.area",
          "shape": "circle",
          "range": 120,
          "centerMode": "projectile",
          "projectileStateKey": "levina-spear",
          "wallPolicy": "block",
          "color": "166,59,70"
        },
        {
          "type": "projectile.waypoint-recall",
          "when": "after-attack",
          "stateKey": "levina-spear"
        }
      ],
      "tags": [
        "스킬"
      ]
    },
    "returnLmb": {
      "id": "attack.levina.return-lmb",
      "damageRatio": 1.5,
      "cost": 0,
      "cd": 0,
      "range": 700,
      "modules": [
        {
          "type": "delivery.projectile",
          "phase": "returning",
          "speed": 23,
          "radius": 12,
          "hitRadius": 18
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
            "radius": 16,
            "fillAlpha": 0.3,
            "pulseMin": 0.7,
            "pulseMax": 1,
            "pulseSpeed": 0.014,
            "strokeColor": "166,59,70",
            "innerColor": "166,59,70",
            "strokeWidth": 3.5,
            "innerStrokeWidth": 2.5,
            "crossHalfLength": 8,
            "returningAlpha": 0.6,
            "allyAlpha": 0.45
          }
        }
      ],
      "tags": [
        "평타"
      ]
    },
    "counter": {
      "id": "attack.levina.counter",
      "damageRatio": 2.5,
      "cost": 0,
      "cd": 600,
      "range": 120,
      "modules": [
        {
          "type": "delivery.area",
          "shape": "circle",
          "range": {
            "$ref": "attacks.counter.range"
          },
          "wallPolicy": "block",
          "color": "166,59,70"
        },
        {
          "type": "movement.move",
          "when": "after-attack",
          "target": {
            "type": "projectile",
            "stateKey": "levina-spear"
          },
          "stateKey": "movement:levina-counter-teleport",
          "duration": 1,
          "replaceActive": true,
          "collision": {
            "passWalls": true,
            "passEnemies": true
          },
          "resolveOverlapOnEnd": true,
          "onEndAttackIds": [
            "attack.levina.counter-arrival"
          ],
          "presentation": false
        },
        {
          "type": "projectile.waypoint-recall",
          "when": "after-attack",
          "stateKey": "levina-spear"
        }
      ],
      "tags": [
        "반격"
      ]
    },
    "counterArrival": {
      "id": "attack.levina.counter-arrival",
      "damageRatio": 2.5,
      "cost": 0,
      "cd": 0,
      "range": 120,
      "modules": [
        {
          "type": "delivery.area",
          "shape": "circle",
          "range": {
            "$ref": "attacks.counterArrival.range"
          },
          "wallPolicy": "block",
          "color": "166,59,70"
        },
        {
          "type": "movement.neutralize-knockback",
          "target": "hit-target",
          "direction": "away-from-source",
          "distance": 84,
          "speed": 10,
          "oncePerExecution": true
        }
      ],
      "tags": [
        "반격"
      ]
    }
  },
  "abilities": {
    "lmb": {
      "id": "ability.levina.lmb",
      "input": "lmb",
      "attackId": "attack.levina.lmb",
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
            "type": "combat.can-act"
          }
        ],
        "modules": [
          {
            "type": "charge.attack.start",
            "stateKey": "charge:primary"
          }
        ]
      },
      "releaseTrigger": {
        "type": "trigger",
        "event": "input.release",
        "conditions": [
          {
            "type": "input.slot",
            "slot": "lmb"
          },
          {
            "type": "entity.alive"
          }
        ],
        "modules": [
          {
            "type": "charge.attack.release",
            "stateKey": "charge:primary"
          }
        ]
      },
      "inputPolicy": {
        "repeatWhileHeld": false
      }
    },
    "rmb": {
      "id": "ability.levina.rmb",
      "input": "rmb",
      "attackId": "attack.levina.rmb",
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
            "type": "combat.can-act"
          },
          {
            "type": "projectile.exists",
            "stateKey": "levina-spear"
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
      "id": "ability.levina.counter",
      "input": "counter",
      "attackId": "attack.levina.counter",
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
              "shape": "attack-shape",
              "projectiles": [
                {
                  "stateKey": "levina-spear",
                  "attackId": "attack.levina.counter-arrival"
                }
              ]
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
      "style": "demon-trident",
      "scale": 1.58175,
      "angle": -0.6,
      "conditions": [
        {
          "type": "projectile.absent",
          "stateKey": "levina-spear"
        }
      ]
    }
  ]
}
