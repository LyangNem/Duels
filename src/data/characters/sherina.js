{
  "echoHalfWidth": 18,
  "worldEffectModules": [
    {"type":"effect.spawn","renderType":"weaponImage","style":"resonance-harp-bow","scale":1.42,"angle":-0.52,"x":0,"y":0,"alpha":0.66,"motionStateKey":"sherina-weapon-action","motionMs":380,"motion":{"rotation":0.4,"travelX":0.32}}
  ],
  "id": "sherina",
  "name": "셰리나 비아",
  "englishName": "Sherina Via",
  "title": "엘프의 희망",
  "color": "#6a36c9",
  "classification": {
    "style": 8,
    "range": 0,
    "role": 2
  },
  "stats": {
    "maxHealth": 1000,
    "speed": 3.75,
    "radius": 20,
    "baseDamage": 200,
    "difficulty": 1
  },
  "extraTags": [
    "차징형"
  ],
  "desc": "소리의 잔향을 이용해 공간을 장악하는 캐릭터",
  "tooltipKeywords": ["에코 지대", "잔향"],
  "tooltipSkills": [
    {
      "key": "LMB HOLD",
      "name": "소리의 활",
      "attack": "lmb",
      "text": "전방에 소리 발사. 차징에 비례해 사거리 증가", "condition": "최대 {chargeSeconds}초 홀드", "effects": [{"values": [{"type": "damage", "text": "피해 {damage}"}]}]
    },
    {
      "key": "LMB REVERB", "showCost": false,
      "name": "잔향",
      "attack": "echoTick",
      "fieldAttack": "lmb",
      "text": "소리가 지나간 경로에 에코 지대 생성", "effects": [{"values": [{"type": "unique", "text": "에코 지대 {fieldSeconds}초"}, {"type": "damage", "text": "피해 {damage}/타"}]}]
    },
    {
      "key": "RMB",
      "name": "더블링",
      "attack": "rmb",
      "text": "최근 에코 지대 {recentPathLimit}개의 범위 확장"
    },
    {
      "key": "L-Shift",
      "name": "멀티샷",
      "attack": "counter",
      "text": "세 방향으로 소리 발사. 각 경로에 에코 지대 생성", "effects": [{"values": [{"type": "unique", "text": "에코 지대 {v:attacks.counter.modules.1.duration|seconds}초"}, {"type": "damage", "text": "피해 {damage}"}]}]
    }
  ],
  "attacks": {
    "lmb": {
      "id": "attack.sherina.lmb",
      "damageRatio": 1.25,
      "cost": 100,
      "cd": 350,
      "range": 798,
      "charge": {
        "duration": 700,
        "costMin": 100,
        "costMax": 200,
        "costTiming": "during-charge",
        "staminaRegenDuringCharge": false,
        "range": {
          "from": 159.6,
          "to": 798
        },
        "gauge": true,
        "preview": true
      },
      "modules": [
        {
          "type": "effect.spawn",
          "when": "after-attack",
          "renderType": "progressRect",
          "hidePresentation": true,
          "position": "source",
          "range": 798,
          "halfWidth": {"$ref":"echoHalfWidth"},
          "angleOffset": 0,
          "syncRangeFromAttack": true,
          "growthSpeed": 1,
          "travelSpeed": 1680,
          "animation": true,
          "clipToAttackArea": true,
          "color": "#6a36c9",
          "strokeColor": "#6a36c9",
          "fillAlpha": 0.18,
          "strokeAlpha": 0.9,
          "lineWidth": 2.5,
          "endCap": true,
          "duration": 475,
          "damage": {
            "attackId": "attack.sherina.lmb",
            "hitMode": "progressive-rect",
            "guardAdvancingFront": true,
            "guardPathField": "sherina-lmb-echo",
            "module": {
              "type": "delivery.area",
              "shape": "rect",
              "range": 798,
              "halfWidth": {"$ref":"echoHalfWidth"},
              "wallPolicy": "ignore"
            }
          }
        },
        {
          "type": "field.area",
          "stateKey": "sherina-lmb-echo",
          "anchorMode": "attack-path",
          "revealSpeed": 1680,
          "shape": "rect",
          "halfWidth": {"$ref":"echoHalfWidth"},
          "wallPolicy": "ignore",
          "duration": 2500,
          "pathTimeline": {
            "revealRatio": 0.1,
            "fadeStart": 0.75
          },
          "retainRecentPath": true,
          "recentPathLimit": 3,
          "damageStackGroup": "sherina-echo-damage",
          "attackId": "attack.sherina.echo-tick",
          "damageOnTrigger": true,
          "targetRelations": [
            "enemy"
          ],
          "interval": 500,
          "intervalMode": "per-target",
          "triggerOnEnter": false,
          "removeOnTrigger": false,
          "presentation": {
            "type": "progressRect",
            "color": "120,0,200",
            "strokeColor": "180,80,255",
            "fillAlpha": 0.2,
            "strokeAlpha": 0.9,
            "lineWidth": 1.5,
            "fullLength": true,
            "hideDuringReveal": false,
            "fadeOut": true
          },
          "when": "after-attack",
          "revealSpeed": 1680,
          "angleOffset": 0
        },
        {"type": "mode.toggle","when": "after-attack","stateKey": "sherina-weapon-action","values": ["a","b"]}
      ],
      "tags": [
        "평타"
      ],
      "halfWidth": {"$ref":"echoHalfWidth"}
    },
    "echoTick": {
      "id": "attack.sherina.echo-tick",
      "damageRatio": 0.75,
      "cost": 0,
      "cd": 0,
      "range": 0,
      "modules": [],
      "tags": [
        "평타"
      ]
    },
    "rmb": {
      "id": "attack.sherina.rmb",
      "damageRatio": 0,
      "cost": 500,
      "cd": 700,
      "range": 0,
      "effectsOnly": true,
      "modules": [
        {
          "type": "effect.spawn",
          "when": "after-attack",
          "renderType": "areaCircle",
          "position": "source",
          "range": 72,
          "r": 72,
          "color": "100,0,180",
          "fillAlpha": 0.04,
          "strokeAlpha": 0.82,
          "lineWidth": 2.5,
          "durationFrames": 20
        },
        {"type": "mode.toggle","when": "after-attack","stateKey": "sherina-weapon-action","values": ["a","b"]},
        {"type": "effect.spawn","when": "after-attack","renderType": "weaponImageEcho","position": "source","target": "source","duration": 650,"expansion": 0.55,"imageAlpha": 0.84}
      ],
      "tags": [
        "스킬"
      ]
    },
    "rmbEchoTick": {
      "id": "attack.sherina.rmb-echo-tick",
      "damageRatio": 1,
      "cost": 0,
      "cd": 0,
      "range": 0,
      "modules": [],
      "tags": [
        "스킬"
      ]
    },
    "counter": {
      "id": "attack.sherina.counter",
      "damageRatio": 1.25,
      "cost": 0,
      "cd": 300,
      "range": 798,
      "modules": [
        {
          "type": "effect.spawn",
          "when": "after-attack",
          "renderType": "progressRect",
          "hidePresentation": true,
          "position": "source",
          "range": 798,
          "halfWidth": {"$ref":"echoHalfWidth"},
          "angleOffset": -0.47123889803846897,
          "syncRangeFromAttack": true,
          "growthSpeed": 1,
          "travelSpeed": 1680,
          "animation": true,
          "clipToAttackArea": true,
          "color": "#6a36c9",
          "strokeColor": "#6a36c9",
          "fillAlpha": 0.18,
          "strokeAlpha": 0.9,
          "lineWidth": 2.5,
          "endCap": true,
          "duration": 475,
          "damage": {
            "attackId": "attack.sherina.counter",
            "hitMode": "progressive-rect",
            "guardAdvancingFront": true,
            "guardPathField": "sherina-counter-echo",
            "module": {
              "type": "delivery.area",
              "shape": "rect",
              "range": 798,
              "halfWidth": {"$ref":"echoHalfWidth"},
              "wallPolicy": "ignore"
            }
          }
        },
        {
          "type": "field.area",
          "stateKey": "sherina-counter-echo",
          "anchorMode": "attack-path",
          "revealSpeed": 1680,
          "shape": "rect",
          "halfWidth": {"$ref":"echoHalfWidth"},
          "wallPolicy": "ignore",
          "duration": 2500,
          "pathTimeline": {
            "revealRatio": 0.1,
            "fadeStart": 0.75
          },
          "damageStackGroup": "sherina-echo-damage",
          "attackId": "attack.sherina.counter-echo-tick",
          "damageOnTrigger": true,
          "targetRelations": [
            "enemy"
          ],
          "interval": 500,
          "intervalMode": "per-target",
          "triggerOnEnter": false,
          "removeOnTrigger": false,
          "presentation": {
            "type": "progressRect",
            "color": "120,0,200",
            "strokeColor": "180,80,255",
            "fillAlpha": 0.2,
            "strokeAlpha": 0.9,
            "lineWidth": 1.5,
            "fullLength": true,
            "hideDuringReveal": false
          },
          "when": "after-attack",
          "revealSpeed": 1680,
          "angleOffset": -0.47123889803846897
        },
        {
          "type": "effect.spawn",
          "when": "after-attack",
          "renderType": "progressRect",
          "hidePresentation": true,
          "position": "source",
          "range": 798,
          "halfWidth": {"$ref":"echoHalfWidth"},
          "angleOffset": 0,
          "syncRangeFromAttack": true,
          "growthSpeed": 1,
          "travelSpeed": 1680,
          "animation": true,
          "clipToAttackArea": true,
          "color": "#6a36c9",
          "strokeColor": "#6a36c9",
          "fillAlpha": 0.18,
          "strokeAlpha": 0.9,
          "lineWidth": 2.5,
          "endCap": true,
          "duration": 475,
          "damage": {
            "attackId": "attack.sherina.counter",
            "hitMode": "progressive-rect",
            "guardAdvancingFront": true,
            "guardPathField": "sherina-counter-echo",
            "module": {
              "type": "delivery.area",
              "shape": "rect",
              "range": 798,
              "halfWidth": {"$ref":"echoHalfWidth"},
              "wallPolicy": "ignore"
            }
          }
        },
        {
          "type": "field.area",
          "stateKey": "sherina-counter-echo",
          "anchorMode": "attack-path",
          "revealSpeed": 1680,
          "shape": "rect",
          "halfWidth": {"$ref":"echoHalfWidth"},
          "wallPolicy": "ignore",
          "duration": 2500,
          "pathTimeline": {
            "revealRatio": 0.1,
            "fadeStart": 0.75
          },
          "damageStackGroup": "sherina-echo-damage",
          "attackId": "attack.sherina.counter-echo-tick",
          "damageOnTrigger": true,
          "targetRelations": [
            "enemy"
          ],
          "interval": 500,
          "intervalMode": "per-target",
          "triggerOnEnter": false,
          "removeOnTrigger": false,
          "presentation": {
            "type": "progressRect",
            "color": "120,0,200",
            "strokeColor": "180,80,255",
            "fillAlpha": 0.2,
            "strokeAlpha": 0.9,
            "lineWidth": 1.5,
            "fullLength": true,
            "hideDuringReveal": false
          },
          "when": "after-attack",
          "revealSpeed": 1680,
          "angleOffset": 0
        },
        {
          "type": "effect.spawn",
          "when": "after-attack",
          "renderType": "progressRect",
          "hidePresentation": true,
          "position": "source",
          "range": 798,
          "halfWidth": {"$ref":"echoHalfWidth"},
          "angleOffset": 0.47123889803846897,
          "syncRangeFromAttack": true,
          "growthSpeed": 1,
          "travelSpeed": 1680,
          "animation": true,
          "clipToAttackArea": true,
          "color": "#6a36c9",
          "strokeColor": "#6a36c9",
          "fillAlpha": 0.18,
          "strokeAlpha": 0.9,
          "lineWidth": 2.5,
          "endCap": true,
          "duration": 475,
          "damage": {
            "attackId": "attack.sherina.counter",
            "hitMode": "progressive-rect",
            "guardAdvancingFront": true,
            "guardPathField": "sherina-counter-echo",
            "module": {
              "type": "delivery.area",
              "shape": "rect",
              "range": 798,
              "halfWidth": {"$ref":"echoHalfWidth"},
              "wallPolicy": "ignore"
            }
          }
        },
        {
          "type": "field.area",
          "stateKey": "sherina-counter-echo",
          "anchorMode": "attack-path",
          "revealSpeed": 1680,
          "shape": "rect",
          "halfWidth": {"$ref":"echoHalfWidth"},
          "wallPolicy": "ignore",
          "duration": 2500,
          "pathTimeline": {
            "revealRatio": 0.1,
            "fadeStart": 0.75
          },
          "damageStackGroup": "sherina-echo-damage",
          "attackId": "attack.sherina.counter-echo-tick",
          "damageOnTrigger": true,
          "targetRelations": [
            "enemy"
          ],
          "interval": 500,
          "intervalMode": "per-target",
          "triggerOnEnter": false,
          "removeOnTrigger": false,
          "presentation": {
            "type": "progressRect",
            "color": "120,0,200",
            "strokeColor": "180,80,255",
            "fillAlpha": 0.2,
            "strokeAlpha": 0.9,
            "lineWidth": 1.5,
            "fullLength": true,
            "hideDuringReveal": false
          },
          "when": "after-attack",
          "revealSpeed": 1680,
          "angleOffset": 0.47123889803846897
        },
        {"type": "mode.toggle","when": "after-attack","stateKey": "sherina-weapon-action","values": ["a","b"]}
      ],
      "tags": [
        "반격"
      ],
      "halfWidth": {"$ref":"echoHalfWidth"}
    },
    "counterEchoTick": {
      "id": "attack.sherina.counter-echo-tick",
      "damageRatio": 0.75,
      "cost": 0,
      "cd": 0,
      "range": 0,
      "modules": [
        {
          "type": "movement.neutralize-knockback",
          "target": "hit-target",
          "targetRelations": [
            "enemy"
          ],
          "direction": "away-from-impact-axis",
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
      "id": "ability.sherina.lmb",
      "input": "lmb",
      "attackId": "attack.sherina.lmb",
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
            "type": "state.absent",
            "stateKey": "charge:primary"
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
          },
          {
            "type": "state.exists",
            "stateKey": "charge:primary"
          }
        ],
        "modules": [
          {
            "type": "charge.attack.release",
            "stateKey": "charge:primary"
          }
        ]
      }
    },
    "rmb": {
      "id": "ability.sherina.rmb",
      "input": "rmb",
      "attackId": "attack.sherina.rmb",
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
          },
          {
            "type": "field.expand-recent",
            "sourceStateKey": "sherina-lmb-echo",
            "outputStateKey": "sherina-rmb-echo",
            "maxCount": 3,
            "halfWidthMultiplier": 2.5,
            "duration": 3800,
            "revealSpeed": 28,
            "fadeStart": 0.75,
            "interval": 500,
            "triggerOnEnter": true,
            "damageStackGroup": "sherina-echo-damage",
            "attackId": "attack.sherina.rmb-echo-tick",
            "presentation": {
              "type": "progressRect",
              "color": "120,0,200",
              "strokeColor": "180,80,255",
              "fillAlpha": 0.24,
              "strokeAlpha": 0.95,
              "lineWidth": 2,
              "fullLength": true,
              "fadeOut": true
            },
            "requireExecuted": true
          }
        ]
      }
    },
    "counter": {
      "id": "ability.sherina.counter",
      "input": "counter",
      "attackId": "attack.sherina.counter",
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
            "charge": {
              "duration": 300,
              "range": {
                "from": 0,
                "to": 798
              }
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
