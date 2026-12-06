{
  "worldEffectModules": [
    {"type":"effect.spawn","renderType":"weaponImage","style":"thorn-vine-spindle","scale":1.42,"angle":-0.45,"x":0,"y":0,"alpha":0.66,"motionStateKey":"tadta-weapon-action","motionMs":180,"motion":{"rotation":1.1,"travelX":-0.32},"rotationStateKey":"tadta-weapon-spin","rotationMs":300,"motionKeyframes":[{"at":0,"value":0.95},{"at":0.12,"value":1},{"at":0.58,"value":0.34,"easing":"ease-out"},{"at":1,"value":0}]}
  ],
  "id": "tadta",
  "name": "타다타",
  "englishName": "Tadta",
  "title": "타락한 정령",
  "color": "#2f7a40",
  "classification": {
    "style": 8,
    "range": 0,
    "role": 5
  },
  "stats": {
    "maxHealth": 1600,
    "speed": 3.5,
    "radius": 20,
    "baseDamage": 50,
    "difficulty": 3
  },
  "desc": "타락한 덩굴의 정령에게 잠식당한 캐릭터",
  "tooltipSkills": [
    {
      "key": "LMB",
      "name": "덩굴 씨앗",
      "attack": "lmb",
      "text": "덩굴 씨앗 {burstCount}발 연사", "effects": [{"values": [{"type": "damage", "text": "피해 {damage}/발"}]}]
    },
    {
      "key": "LMB BIND",
      "name": "",
      "attack": "lmb",
      "showCost": false,
      "text": "감속된 적을 묶음", "condition": "감속된 적 적중", "effects": [{"values": [{"type": "bind", "text": "속박 {bindSeconds}초"}]}]
    },
    {
      "key": "RMB",
      "name": "덩굴 지대",
      "attack": "rmb",
      "detailAttack": "vineTick",
      "text": "지정 위치에 덩굴 지대 생성", "effects": [{"values": [{"type": "unique", "text": "덩굴 지대 {v:attacks.rmb.modules.2.field.duration|seconds}초"}, {"type": "damage", "text": "피해 {detailDamage}/타"}, {"type": "slow", "text": "지대에 머무는 동안 감속"}]}]
    },
    {
      "key": "L-Shift",
      "name": "덩굴 묶기",
      "attack": "counter",
      "text": "덩굴을 크게 {repeatCount}회 휘두르기", "effects": [{"values": [{"type": "damage", "text": "피해 {damage}/타"}, {"type": "slow", "text": "감속 {v:attacks.counter.modules.3.duration|seconds}초"}]}]
    },
    {
      "key": "L-Shift BIND",
      "name": "",
      "attack": "counter",
      "showCost": false,
      "text": "감속된 적을 묶음", "condition": "감속된 적 적중", "effects": [{"values": [{"type": "bind", "text": "속박 {bindSeconds}초"}]}]
    }
  ],
  "attacks": {
    "lmb": {
      "id": "attack.tadta.lmb",
      "damageRatio": 1,
      "cost": 350,
      "cd": 800,
      "range": 480,
      "presentation": {
        "color": "#2f7a40"
      },
      "modules": [
        {
          "type": "delivery.projectile",
          "speed": 22,
          "radius": 7
        },
        {
          "type": "delivery.delayed-projectile-volley",
          "count": 9,
          "interval": 50,
          "aimMode": "locked",
          "angleOffsets": [
            0,
            -0.17,
            0,
            0.17,
            0,
            -0.17,
            0,
            0.17,
            0
          ],
          "phaseKey": "tadta-seed-burst"
        },
        {
          "type": "status.apply",
          "status": "bind",
          "duration": 500,
          "onAppliedEffects": [{"type":"effect.spawn","renderType":"weaponImageEcho","presentationAuthority":"target","position":"source","target":"source","duration":560,"expansion":0.48,"imageAlpha":0.88}],
          "conditions": [
            {
              "type": "target.status-active",
              "status": "slow"
            }
          ]
        },
        {"type": "mode.toggle","when": "on-projectile-shot","stateKey": "tadta-weapon-action","values": ["a","b"]}
      ],
      "tags": [
        "평타"
      ]
    },
    "rmb": {
      "id": "attack.tadta.rmb",
      "damageRatio": 0,
      "cost": 500,
      "cd": 1000,
      "range": 440,
      "presentation": {
        "color": "#2f7a40"
      },
      "modules": [
        {
          "type": "delivery.projectile",
          "speed": 18,
          "radius": 10,
          "damageOnTravel": false,
          "collisionTargets": false,
          "targetPoint": true,
          "targetPointResolve": "nearest-open",
          "targetPointClearance": 2,
          "arrival": {
            "passWallsInFlight": true
          }
        },
        {
          "type": "projectile.pierce",
          "targets": true,
          "walls": true
        },
        {
          "type": "projectile.impact",
          "attackIds": [
            "attack.tadta.vine-slow-field"
          ],
          "field": {
            "type": "field.area",
            "stateKey": "tadta-vine-damage-zone",
            "anchorMode": "point",
            "shape": "circle",
            "range": 180,
            "wallPolicy": "block",
            "duration": 4500,
            "targetRelations": [
              "enemy"
            ],
            "interval": 1000,
            "intervalMode": "per-target",
            "triggerOnEnter": false,
            "damageOnPlacement": true,
            "attackId": "attack.tadta.vine-tick",
            "damageOnTrigger": true
          }
        },
        {"type": "mode.toggle","when": "on-delivery","stateKey": "tadta-weapon-action","values": ["a","b"]}
      ],
      "tags": [
        "스킬"
      ]
    },
    "vineTick": {
      "id": "attack.tadta.vine-tick",
      "damageRatio": 2,
      "cost": 0,
      "cd": 0,
      "range": 180,
      "modules": [
        {
          "type": "delivery.area",
          "shape": "circle",
          "range": {
            "$ref": "attacks.vineTick.range"
          },
          "wallPolicy": "block",
          "render": false
        }
      ],
      "tags": [
        "스킬"
      ]
    },
    "vineSlowField": {
      "id": "attack.tadta.vine-slow-field",
      "damageRatio": 0,
      "cost": 0,
      "cd": 0,
      "range": 180,
      "effectsOnly": true,
      "modules": [
        {
          "type": "field.area",
          "stateKey": "tadta-vine-zone",
          "anchorMode": "target-point",
          "clampToAttackRange": false,
          "shape": "circle",
          "range": {
            "$ref": "attacks.vineSlowField.range"
          },
          "wallPolicy": "block",
          "duration": 4500,
          "targetRelations": [
            "enemy"
          ],
          "interval": 100,
          "intervalMode": "per-target",
          "triggerOnEnter": true,
          "damageOnTrigger": false,
          "onTrigger": [
            {
              "type": "status.apply",
              "status": "slow",
              "duration": 120,
              "removeOnExit": true,
              "data": {
                "factor": {
                  "$ref": "statusDefaults.slow.factor"
                },
                "stackMode": "replace-source"
              }
            }
          ],
          "presentation": {
            "type": "slowZoneAppear",
            "r": {
              "$ref": "attacks.vineSlowField.modules.0.range"
            },
            "color": "47,122,64"
          }
        }
      ],
      "tags": [
        "스킬"
      ]
    },
    "counter": {
      "id": "attack.tadta.counter",
      "damageRatio": 4,
      "cost": 0,
      "cd": 700,
      "range": 170,
      "modules": [
        {
          "type": "delivery.area",
          "shape": "circle",
          "range": {
            "$ref": "attacks.counter.range"
          },
          "wallPolicy": "block",
          "repeatCount": 2,
          "repeatInterval": 300,
          "renderType": "annularDoubleSweep",
          "span": 6.283185307179586,
          "sweepCount": 1,
          "repeatSweepDirections": [
            "clockwise",
            "counterclockwise"
          ],
          "sweepFraction": 0.55,
          "fadePower": 1.5,
          "lifetimeAlpha": true,
          "hitColor": "47,122,64",
          "color": "47,122,64",
          "fillAlpha": 0.28,
          "strokeAlpha": 0.95,
          "lineWidth": 2.5,
          "edgeLine": true,
          "edgeColor": "255,255,255",
          "edgeAlpha": 0.75,
          "edgeLineWidth": 2.5,
          "durationFrames": 22
        },
        {
          "type": "movement.neutralize-knockback",
          "target": "hit-target",
          "targetRelations": [
            "enemy"
          ],
          "direction": "away-from-impact",
          "distance": 84,
          "speed": 10,
          "oncePerExecution": true,
          "conditions": [
            {
              "type": "target.status-absent",
              "status": "slow"
            }
          ]
        },
        {
          "type": "status.apply",
          "status": "bind",
          "duration": 1000,
          "onAppliedEffects": [{"type":"effect.spawn","renderType":"weaponImageEcho","presentationAuthority":"target","position":"source","target":"source","duration":560,"expansion":0.48,"imageAlpha":0.88}],
          "conditions": [
            {
              "type": "target.status-active",
              "status": "slow"
            }
          ]
        },
        {
          "type": "status.apply",
          "status": "slow",
          "duration": 1000,
          "data": {
            "factor": {
              "$ref": "statusDefaults.slow.factor"
            },
            "stackMode": "replace-source"
          },
          "conditions": [
            {
              "type": "target.status-absent",
              "status": "slow"
            }
          ]
        },
        {"type": "mode.toggle","when": "on-delivery","stateKey": "tadta-weapon-action","values": ["a","b"]},
        {"type":"mode.toggle","when":"on-delivery","stateKey":"tadta-weapon-spin","values":["a","b"],"everyDelivery":true,"alternateStep":true}
      ],
      "tags": [
        "반격"
      ]
    }
  },
  "abilities": {
    "lmb": {
      "id": "ability.tadta.lmb",
      "input": "lmb",
      "attackId": "attack.tadta.lmb",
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
      "id": "ability.tadta.rmb",
      "input": "rmb",
      "attackId": "attack.tadta.rmb",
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
      "id": "ability.tadta.counter",
      "input": "counter",
      "attackId": "attack.tadta.counter",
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
              "type": "status.apply",
              "status": "slow",
              "duration": {
                "$ref": "attacks.counter.modules.2.duration"
              },
              "conditions": [
                {
                  "type": "target.status-absent",
                  "status": "slow"
                }
              ],
              "data": {
                "factor": {
                  "$ref": "statusDefaults.slow.factor"
                }
              }
            }
          }
        ]
      }
    }
  },
  "statusDefaults": {
    "slow": {
      "factor": 0.5
    }
  }
}
