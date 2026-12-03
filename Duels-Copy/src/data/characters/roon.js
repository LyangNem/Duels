{
  "id": "roon",
  "name": "로온",
  "englishName": "Roon",
  "title": "메론 빙수",
  "color": "#A5F9A6",
  "classification": {
    "style": 9,
    "range": 0,
    "role": 5
  },
  "stats": {
    "maxHealth": 1300,
    "speed": 4.25,
    "radius": 20,
    "baseDamage": 150,
    "difficulty": 4
  },
  "desc": "적을 얼리며 빙수로 움직임을 봉쇄하는 캐릭터",
  "worldEffectModules": [
    {
      "type": "effect.spawn",
      "renderType": "weaponImage",
      "style": "melon-slice",
      "color": "#65965B",
      "scale": 1.75,
      "angle": -0.35,
      "motionStateKey": "roon-weapon-motion",
      "motionMs": 420,
      "motion": {
        "rotation": 0.4,
        "travelX": 0.65,
        "travelY": -0.2
      },
      "conditions": [
        {
          "type": "field.exists",
          "stateKey": "roon-slush-zone",
          "activeOnly": true,
          "negate": true
        }
      ],
      "preservePalette": true
    },
    {
      "type": "effect.spawn",
      "renderType": "weaponImage",
      "style": "melon-slush",
      "color": "#A5F9A6",
      "scale": 1.65,
      "angle": 0,
      "motionStateKey": "roon-weapon-motion",
      "motionMs": 420,
      "motion": {
        "rotation": 0.4,
        "travelX": 0.65,
        "travelY": -0.2
      },
      "conditions": [
        {
          "type": "field.exists",
          "stateKey": "roon-slush-zone",
          "activeOnly": true
        }
      ],
      "preservePalette": true
    }
  ],
  "tooltipKeywords": ["빙수 게이지"],
  "tooltipSkills": [
    {
      "key": "LMB",
      "name": "얼린 멜론",
      "attack": "lmb",
      "text": "얼린 멜론 {burstCount}개 투척. 적중 시 대상의 빙수 게이지 충전", "effects": [{"values": [{"type": "damage", "text": "피해 {damage}/발"}]}]
    },
    {
      "key": "LMB CRIT", "showCost": false,
      "name": "",
      "attack": "lmb",
      "text": "얼린 멜론 {burstCount}개 투척", "condition": "빙수 게이지 최대", "effects": [{"values": [{"type": "freeze", "text": "빙결 {freezeSeconds}초"}]}]
    },
    {
      "key": "LMB FREEZE", "showCost": false,
      "name": "",
      "attack": "lmb",
      "text": "빙수 게이지 충전량 증가", "condition": "빙결 지대 위의 적 적중"
    },
    {
      "key": "RMB",
      "name": "빙수 지대",
      "attack": "rmb",
      "text": "커다란 빙수 투척. 적중 위치에 지대를 만들고 적을 안에 가둠. 자신은 지대 중앙으로 이동", "effects": [{"values": [{"type": "damage", "text": "피해 {damage}"}]}]
    },
    {
      "key": "L-Shift",
      "name": "급속 냉동",
      "attack": "counter",
      "text": "한기를 내보내 적의 빙수 게이지 충전", "effects": [{"values": [{"type": "damage", "text": "피해 {damage}"}]}]
    }
  ],
  "attacks": {
    "lmb": {
      "id": "attack.roon.lmb",
      "damageRatio": 1.3333333333333333,
      "cost": 300,
      "cd": 500,
      "range": 400,
      "presentation": {
        "color": "#A5F9A6"
      },
      "modules": [
        {
          "type": "delivery.projectile",
          "speed": 20.4,
          "radius": 14
        },
        {
          "type": "delivery.delayed-projectile-volley",
          "count": 2,
          "delay": 0,
          "interval": 150,
          "aimMode": "locked"
        },
        {
          "type": "state.progress",
          "when": "on-hit",
          "recipient": "target",
          "stateKey": "roon-slush",
          "operation": "add",
          "amount": 1,
          "max": 8,
          "amountVariants": [
            {
              "amount": 2,
              "conditions": [
                {
                  "type": "field.contains-target",
                  "stateKey": "roon-slush-zone"
                }
              ]
            }
          ],
          "presentation": {
            "type": "segmented-gauge",
            "height": 4,
            "gap": 2,
            "valueMode": "count",
            "activeAlpha": 0.95,
            "background": "rgba(10,18,22,0.92)",
            "stroke": "rgba(165,249,166,0.34)",
            "segments": [
              {
                "value": 1,
                "color": "#A5F9A6"
              },
              {
                "value": 2,
                "color": "#A5F9A6"
              },
              {
                "value": 3,
                "color": "#A5F9A6"
              },
              {
                "value": 4,
                "color": "#A5F9A6"
              },
              {
                "value": 5,
                "color": "#A5F9A6"
              },
              {
                "value": 6,
                "color": "#A5F9A6"
              },
              {
                "value": 7,
                "color": "#A5F9A6"
              },
              {
                "value": 8,
                "color": "#A5F9A6"
              }
            ]
          },
          "onFull": {
            "status": "freeze",
            "duration": 700,
            "reset": true,
            "onAppliedEffects": [
              {
                "type": "effect.spawn",
                "renderType": "weaponImageEcho",
                "position": "source",
                "target": "source",
                "duration": 650,
                "presentationAuthority": "target",
                "expansion": 0.45,
                "imageAlpha": 0.9
              }
            ]
          }
        },
        {
          "type": "mode.toggle",
          "when": "on-delivery",
          "stateKey": "roon-weapon-motion",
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
      "id": "attack.roon.rmb",
      "damageRatio": 1,
      "cost": 800,
      "cd": 1000,
      "range": 550,
      "presentation": {
        "color": "#7aeeff"
      },
      "modules": [
        {
          "type": "delivery.projectile",
          "speed": 16.25,
          "radius": 30,
          "stateKey": "roon-blizzard"
        },
        {
          "type": "projectile.pierce",
          "targets": false,
          "walls": true
        },
        {
          "type": "projectile.impact",
          "requireSuccessfulHit": true,
          "sourceRelocate": {
            "reasons": [
              "target"
            ],
            "duration": 1,
            "collision": {
              "passWalls": true,
              "passEnemies": true
            },
            "tags": [
              "이동기"
            ]
          },
          "cooldown": {
            "attackId": "attack.roon.rmb",
            "duration": 1000,
            "reasons": [
              "range",
              "boundary",
              "wall"
            ]
          },
          "field": {
            "reasons": [
              "target"
            ],
            "type": "field.area",
            "stateKey": "roon-slush-zone",
            "shape": "circle",
            "range": 160,
            "wallPolicy": "ignore",
            "duration": 5000,
            "activeDuration": 4000,
            "damageOnTrigger": false,
            "targetRelations": [
              "enemy"
            ],
            "containEnteredTargets": true,
            "containDodgeEscape": false,
            "presentation": {
              "type": "areaCircle",
              "color": "122,238,255",
              "strokeColor": "165,249,166",
              "strokeColorMode": "explicit",
              "fillAlpha": 0.22,
              "strokeAlpha": 0.8,
              "lineWidth": 3,
              "fadeOut": false,
              "initialVisibleDuration": 4000,
              "innerRingScale": 0.6,
              "innerRingStrokeColor": "200,255,255",
              "innerRingStrokeAlpha": 0.35,
              "innerRingLineWidth": 1.5,
              "remainingArcGauge": true,
              "remainingArcOffset": 8,
              "remainingArcLineWidth": 3.5,
              "remainingArcColor": "165,249,166",
              "remainingArcAlpha": 0.9
            }
          }
        },
        {
          "type": "mode.toggle",
          "when": "on-delivery",
          "stateKey": "roon-weapon-motion",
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
      "id": "attack.roon.counter",
      "damageRatio": 1.3333333333333333,
      "cost": 0,
      "cd": 400,
      "range": 160,
      "presentation": {
        "color": "#A5F9A6"
      },
      "modules": [
        {
          "type": "delivery.area",
          "shape": "sector",
          "range": {
            "$ref": "attacks.counter.range"
          },
          "halfAngle": 1.1,
          "contactType": "melee",
          "wallPolicy": "block"
        },
        {
          "type": "state.progress",
          "when": "on-hit",
          "recipient": "target",
          "stateKey": "roon-slush",
          "operation": "add",
          "amount": 4,
          "max": {
            "$ref": "attacks.lmb.modules.2.max"
          },
          "presentation": {
            "type": "segmented-gauge",
            "height": 4,
            "gap": 2,
            "valueMode": "count",
            "activeAlpha": 0.95,
            "background": "rgba(10,18,22,0.92)",
            "stroke": "rgba(165,249,166,0.34)",
            "segments": [
              {
                "value": 1,
                "color": "#A5F9A6"
              },
              {
                "value": 2,
                "color": "#A5F9A6"
              },
              {
                "value": 3,
                "color": "#A5F9A6"
              },
              {
                "value": 4,
                "color": "#A5F9A6"
              },
              {
                "value": 5,
                "color": "#A5F9A6"
              },
              {
                "value": 6,
                "color": "#A5F9A6"
              },
              {
                "value": 7,
                "color": "#A5F9A6"
              },
              {
                "value": 8,
                "color": "#A5F9A6"
              }
            ]
          },
          "onFull": {
            "status": "freeze",
            "duration": 700,
            "reset": true,
            "onAppliedEffects": [
              {
                "type": "effect.spawn",
                "renderType": "weaponImageEcho",
                "position": "source",
                "target": "source",
                "duration": 650,
                "presentationAuthority": "target",
                "expansion": 0.45,
                "imageAlpha": 0.9
              }
            ]
          }
        },
        {
          "type": "mode.toggle",
          "when": "on-delivery",
          "stateKey": "roon-weapon-motion",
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
      "id": "ability.roon.lmb",
      "input": "lmb",
      "attackId": "attack.roon.lmb",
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
      "id": "ability.roon.rmb",
      "input": "rmb",
      "attackId": "attack.roon.rmb",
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
            "type": "field.exists",
            "stateKey": "roon-slush-zone",
            "negate": true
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
      "id": "ability.roon.counter",
      "input": "counter",
      "attackId": "attack.roon.counter",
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
              "status": "freeze",
              "duration": 800,
              "data": {
                "ratio": {
                  "$ref": "statusDefaults.freeze.ratio"
                },
                "interval": {
                  "$ref": "statusDefaults.freeze.interval"
                }
              },
              "onAppliedEffects": [
                {
                  "type": "effect.spawn",
                  "renderType": "weaponImageEcho",
                  "position": "source",
                  "target": "source",
                  "duration": 650,
                  "presentationAuthority": "target",
                  "expansion": 0.45,
                  "imageAlpha": 0.9
                }
              ]
            }
          }
        ]
      }
    }
  },
  "statusDefaults": {
    "freeze": {
      "ratio": 0.05,
      "interval": 1000
    }
  }
}
