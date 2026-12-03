{
  "id": "yui",
  "name": "유이",
  "englishName": "Yui",
  "title": "무감정 소녀",
  "color": "#6e97ff",
  "classification": {
    "style": 2,
    "range": 0,
    "role": 6
  },
  "stats": {
    "maxHealth": 900,
    "speed": 4.25,
    "radius": 20,
    "baseDamage": 300,
    "difficulty": 6
  },
  "desc": "무한히 스테미나를 복원하며 텔레포트로 적에게 혼란을 주는 캐릭터",
  "temporalMemory": {
    "stateKey": "yui-rewind",
    "sampleInterval": 30,
    "maxDuration": 3500,
    "rewindTime": 3000,
    "resources": [
      "stamina"
    ],
    "color": "#6e97ff"
  },
  "worldEffectModules": [
    {
      "type": "effect.spawn",
      "renderType": "weaponImage",
      "style": "temporal-dagger",
      "scale": 1.8,
      "angle": 0.6,
      "rotationStateKey": "yui-dagger-spin",
      "rotationMs": 350,
      "rotationRadians": -6.283185307179586
    }
  ],
  "tooltipSkills": [
    {
      "key": "LMB",
      "name": "텔레포트 단검",
      "attack": "lmb",
      "text": "전방 부채꼴 베기. 적중하면 조준 방향으로 순간이동", "effects": [{"values": [{"type": "damage", "text": "피해 {damage}"}]}]
    },
    {
      "key": "RMB",
      "name": "공간 역행",
      "attack": "rmb",
      "text": "{rewindSeconds}초 전 위치로 돌아가며 당시 스테미나 복원"
    },
    {
      "key": "L-Shift",
      "name": "순간이동 베기",
      "attack": "counter",
      "text": "전방으로 순간이동하며 경로 공격", "effects": [{"values": [{"type": "damage", "text": "피해 {damage}"}]}]
    }
  ],
  "attacks": {
    "lmb": {
      "id": "attack.yui.lmb",
      "damageRatio": 1,
      "cost": 250,
      "cd": 400,
      "range": 144,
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
          "renderType": "arcSweep",
          "range": {
            "$ref": "attacks.lmb.range"
          },
          "halfAngle": {
            "$ref": "attacks.lmb.modules.0.halfAngle"
          },
          "animateSweep": true,
          "sweepSpeed": 6.6666667,
          "sweepDirection": "counterclockwise",
          "edgeLine": true,
          "edgeColor": "255,255,255",
          "edgeAlpha": 0.95,
          "edgeLineWidth": 2.5,
          "color": "110,151,255",
          "fillAlpha": 0.22,
          "strokeAlpha": 0.9,
          "lineWidth": 2,
          "durationFrames": 25,
          "clipToAttackArea": true,
          "replaceAutoAreaEffect": true,
          "scaleWithAttackRange": true
        },
        {
          "type": "movement.move",
          "when": "on-hit",
          "target": "attack-direction",
          "distance": 192,
          "duration": 1,
          "oncePerExecution": true,
          "replaceActive": true,
          "collision": {
            "passWalls": true,
            "passEnemies": true
          },
          "resolveOverlapOnEnd": true,
          "tags": [
            "이동기"
          ],
          "presentation": {
            "type": "dash-line",
            "color": "110,151,255",
            "width": 6,
            "alpha": 0.4,
            "duration": 167
          }
        },
        {
          "type": "mode.toggle",
          "when": "after-attack",
          "stateKey": "yui-dagger-spin",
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
      "id": "attack.yui.rmb",
      "damageRatio": 0,
      "cost": 600,
      "cd": 500,
      "range": 0,
      "effectsOnly": true,
      "modules": [
        {
          "type": "mode.toggle",
          "when": "after-attack",
          "stateKey": "yui-dagger-spin",
          "values": [
            "a",
            "b"
          ],
          "step": -1
        }
      ],
      "tags": [
        "스킬"
      ]
    },
    "counter": {
      "id": "attack.yui.counter",
      "damageRatio": 1,
      "cost": 0,
      "cd": 300,
      "range": 320,
      "effectsOnly": false,
      "previewGeometry": {
        "shape": "rect",
        "range": {
          "$ref": "attacks.counter.range"
        },
        "halfWidth": 40,
        "wallPolicy": "ignore"
      },
      "modules": [
        {
          "type": "movement.move",
          "speedMultiplier": 1.35,
          "direction": "attack",
          "distance": {
            "$ref": "attacks.counter.range"
          },
          "duration": 1,
          "replaceActive": true,
          "collision": {
            "passWalls": true,
            "passEnemies": true
          },
          "resolveOverlapOnEnd": true,
          "tags": [
            "이동기"
          ]
        },
        {
          "type": "effect.spawn",
          "when": "after-attack",
          "renderType": "effectShape",
          "visible": false,
          "duration": 16.6667,
          "animation": {
            "mode": "forward",
            "distance": {
              "$ref": "attacks.counter.range"
            },
            "easing": "linear",
            "clipByMovementCollision": true
          },
          "damage": {
            "attackId": "attack.yui.counter",
            "requireMovementExecution": true,
            "movementStateKey": "movement:move",
            "oncePerExecution": true,
            "hitMode": "body-contact",
            "contactRadius": 40,
            "pathPresentation": {
              "width": 40,
              "duration": 200
            },
            "stopAfterFirstContact": false
          }
        },
        {
          "type": "mode.toggle",
          "when": "after-attack",
          "stateKey": "yui-dagger-spin",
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
      "id": "ability.yui.lmb",
      "input": "lmb",
      "attackId": "attack.yui.lmb",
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
          },
          {
            "type": "cooldowns.ready",
            "attackIds": [
              "attack.yui.lmb"
            ]
          },
          {
            "type": "resource.gte",
            "resource": "stamina",
            "value": {
              "$ref": "attacks.lmb.cost"
            }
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
      "id": "ability.yui.rmb",
      "input": "rmb",
      "attackId": "attack.yui.rmb",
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
          },
          {
            "type": "cooldowns.ready",
            "attackIds": [
              "attack.yui.rmb"
            ]
          },
          {
            "type": "resource.gte",
            "resource": "stamina",
            "value": {
              "$ref": "attacks.rmb.cost"
            }
          }
        ],
        "modules": [
          {
            "type": "context.temporal-snapshot",
            "rewindTime": 3000
          },
          {
            "type": "action.attack"
          },
          {
            "type": "movement.move",
            "requireExecuted": true,
            "stateKey": "movement:move",
            "direction": "target-point",
            "replaceActive": true,
            "duration": 1,
            "collision": {
              "passWalls": true,
              "passEnemies": true
            },
            "resolveOverlapOnEnd": true,
            "tags": [
              "이동기"
            ]
          },
          {
            "type": "resource.restore-snapshot",
            "resource": "stamina",
            "requireExecuted": true
          },
          {
            "type": "effect.spawn",
            "requireExecuted": true,
            "position": "rewind-path",
            "renderType": "temporalRewind",
            "durationFrames": 18,
            "ringColor": "180,210,255",
            "fillColor": "69,122,255",
            "strokeColor": "130,170,255"
          }
        ]
      }
    },
    "counter": {
      "id": "ability.yui.counter",
      "input": "counter",
      "attackId": "attack.yui.counter",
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
              "direction": "attack",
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
