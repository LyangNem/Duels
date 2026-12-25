{
  "id": "lilith",
  "name": "릴리트",
  "englishName": "Lilith",
  "title": "친절한 흑막",
  "color": "#304577",
  "classification": {
    "style": 5,
    "range": 0,
    "role": 1
  },
  "stats": {
    "maxHealth": 1100,
    "speed": 4.25,
    "radius": 20,
    "baseDamage": 100,
    "difficulty": 3
  },
  "desc": "사복검의 형태를 바꿔 근접 연타와 끝거리 공격을 오가는 캐릭터",
  "initialModes": [
    {
      "stateKey": "lilith-sword",
      "values": [
        "closed"
      ]
    }
  ],
  "tooltipSkills": [
    {
      "key": "LMB COMBINED",
      "name": "사복검",
      "attack": "lmb",
      "text": "짧은 사거리로 전방을 빠르게 벰",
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
      "key": "LMB EXTENDED",
      "name": "사복검",
      "attack": "lmb-extended",
      "text": "전방을 벰. 거리가 멀수록 피해 증가",
      "effects": [
        {
          "values": [
            {
              "type": "damage",
              "text": "피해 {minDamage}~{maxDamage}"
            }
          ]
        }
      ]
    },
    {
      "key": "RMB COMBINED",
      "name": "사복검 전개",
      "attack": "rmb-impact",
      "text": "전방을 찌르며 사복검 전개",
      "effects": [
        {
          "values": [
            {
              "type": "damage",
              "text": "피해 {damage}"
            },
            {
              "type": "neutral",
              "text": "넉백(강)"
            }
          ]
        }
      ],
      "costAttack": "rmb"
    },
    {
      "key": "RMB EXTENDED",
      "name": "사복검 결합",
      "attack": "rmb-retract-impact",
      "text": "전방을 내려치며 사복검 결합",
      "effects": [
        {
          "values": [
            {
              "type": "damage",
              "text": "피해 {damage}"
            },
            {
              "type": "neutral",
              "text": "끌어당김"
            }
          ]
        }
      ],
      "costAttack": "rmb-retract"
    },
    {
      "key": "L-Shift",
      "name": "낮게 베기",
      "attack": "counter",
      "text": "사복검을 전개하며 전방을 넓게 벰",
      "effects": [
        {
          "values": [
            {
              "type": "damage",
              "text": "피해 {damage}"
            },
            {
              "type": "neutralize",
              "text": "무력화 넉백(중)"
            }
          ]
        }
      ]
    }
  ],
  "attacks": {
    "lmb": {
      "id": "attack.lilith.lmb",
      "damageRatio": 1.5,
      "cost": 150,
      "cd": 300,
      "range": 160,
      "modules": [
        {
          "type": "delivery.area",
          "shape": "sector",
          "range": 160,
          "contactType": "melee",
          "wallPolicy": "block",
          "halfAngle": 0.92
        },
        {
          "type": "effect.spawn",
          "when": "after-attack",
          "renderType": "arcSweep",
          "position": "attack-center",
          "range": 160,
          "halfAngle": 0.92,
          "animateSweep": true,
          "sweepSpeed": 1.7,
          "animation": true,
          "color": "71,104,194",
          "fillAlpha": 0.23,
          "strokeAlpha": 0.95,
          "lineWidth": 2.5,
          "edgeLine": true,
          "edgeColor": "174,195,254",
          "edgeAlpha": 0.85,
          "edgeLineWidth": 3,
          "durationFrames": 10,
          "clipToAttackArea": true,
          "replaceAutoAreaEffect": true,
          "drawsClippedOutline": true,
          "scaleWithAttackRange": true,
          "sweepDirection": "clockwise"
        }
      ],
      "tags": [
        "평타"
      ]
    },
    "lmb-extended": {
      "id": "attack.lilith.lmb-extended",
      "damageRatio": 1,
      "cost": 200,
      "cd": 460,
      "range": 300,
      "modules": [
        {
          "type": "delivery.area",
          "shape": "sector",
          "range": 300,
          "contactType": "melee",
          "wallPolicy": "block",
          "halfAngle": 0.77
        },
        {
          "type": "damage.range-band-multiplier",
          "mode": "radial",
          "thresholdRatio": 0.16666666666666666,
          "multiplier": 1.5
        },
        {
          "type": "damage.range-band-multiplier",
          "mode": "radial",
          "thresholdRatio": 0.3333333333333333,
          "multiplier": 1.3333333333333333
        },
        {
          "type": "damage.range-band-multiplier",
          "mode": "radial",
          "thresholdRatio": 0.6666666666666666,
          "multiplier": 1.25
        },
        {
          "type": "effect.spawn",
          "when": "after-attack",
          "renderType": "arcSweep",
          "position": "attack-center",
          "range": 300,
          "halfAngle": 0.77,
          "animateSweep": true,
          "sweepSpeed": 1.7,
          "animation": true,
          "color": "71,104,194",
          "fillAlpha": 0.23,
          "strokeAlpha": 0.95,
          "lineWidth": 2.5,
          "edgeLine": true,
          "edgeColor": "174,195,254",
          "edgeAlpha": 0.85,
          "edgeLineWidth": 3,
          "durationFrames": 10,
          "clipToAttackArea": true,
          "replaceAutoAreaEffect": true,
          "drawsClippedOutline": true,
          "scaleWithAttackRange": true,
          "sweepDirection": "counterclockwise"
        }
      ],
      "tags": [
        "평타"
      ]
    },
    "rmb": {
      "id": "attack.lilith.rmb",
      "damageRatio": 2.0,
      "cost": 400,
      "cd": 800,
      "range": 235,
      "tags": [
        "스킬",
        "선딜레이"
      ],
      "previewGeometry": {
        "shape": "rect",
        "range": 235,
        "halfWidth": 32,
        "wallPolicy": "block"
      },
      "modules": [],
      "effectsOnly": true
    },
    "rmb-retract": {
      "id": "attack.lilith.rmb-retract",
      "damageRatio": 2.0,
      "cost": 400,
      "cd": 800,
      "range": 300,
      "tags": [
        "스킬",
        "선딜레이"
      ],
      "previewGeometry": {
        "shape": "rect",
        "range": 300,
        "halfWidth": 47,
        "wallPolicy": "block"
      },
      "modules": [],
      "effectsOnly": true
    },
    "counter": {
      "id": "attack.lilith.counter",
      "damageRatio": 3.0,
      "cost": 0,
      "cd": 300,
      "range": 285,
      "modules": [
        {
          "type": "delivery.area",
          "shape": "sector",
          "range": 285,
          "contactType": "melee",
          "wallPolicy": "block",
          "halfAngle": 1.65
        },
        {
          "type": "mode.set",
          "when": "on-delivery",
          "stateKey": "lilith-sword",
          "value": "open",
          "initial": "closed"
        },
        {
          "type": "movement.neutralize-knockback",
          "target": "hit-target",
          "direction": "attack",
          "distance": 84,
          "speed": 10,
          "oncePerExecution": true
        }
      ],
      "tags": [
        "반격기"
      ]
    },
    "rmb-impact": {
      "id": "attack.lilith.rmb-impact",
      "damageRatio": 2.0,
      "cost": 0,
      "cd": 0,
      "range": 235,
      "tags": [
        "스킬"
      ],
      "previewGeometry": {
        "shape": "rect",
        "range": 235,
        "halfWidth": 32,
        "wallPolicy": "block"
      },
      "modules": [
        {
          "type": "effect.spawn",
          "when": "after-attack",
          "renderType": "progressRect",
          "position": "source",
          "range": 235,
          "halfWidth": 32,
          "growthSpeed": 1,
          "travelSpeed": 2300,
          "animation": true,
          "clipToAttackArea": true,
          "color": "#6686d3",
          "strokeColor": "#b6c9ff",
          "fillAlpha": 0.22,
          "strokeAlpha": 0.94,
          "lineWidth": 2.5,
          "endCap": true,
          "duration": 220,
          "damage": {
            "attackId": "attack.lilith.rmb-impact",
            "hitMode": "progressive-rect",
            "guardAdvancingFront": true,
            "module": {
              "type": "delivery.area",
              "contactType": "melee",
              "shape": "rect",
              "range": 235,
              "halfWidth": 32,
              "wallPolicy": "block"
            }
          }
        },
        {
          "type": "mode.set",
          "when": "after-attack",
          "stateKey": "lilith-sword",
          "value": "open",
          "initial": "closed"
        },
        {
          "type": "movement.knockback",
          "target": "hit-target",
          "direction": "attack",
          "distance": 155,
          "speed": 18,
          "oncePerExecution": true
        }
      ],
      "effectsOnly": false
    },
    "rmb-retract-impact": {
      "id": "attack.lilith.rmb-retract-impact",
      "damageRatio": 2.0,
      "cost": 0,
      "cd": 0,
      "range": 300,
      "tags": [
        "스킬"
      ],
      "previewGeometry": {
        "shape": "rect",
        "range": 300,
        "halfWidth": 47,
        "wallPolicy": "block"
      },
      "modules": [
        {
          "type": "effect.spawn",
          "when": "after-attack",
          "renderType": "progressRect",
          "position": "source",
          "range": 300,
          "halfWidth": 47,
          "growthSpeed": 1,
          "travelSpeed": 2500,
          "animation": true,
          "clipToAttackArea": true,
          "color": "#6686d3",
          "strokeColor": "#b6c9ff",
          "fillAlpha": 0.22,
          "strokeAlpha": 0.94,
          "lineWidth": 2.5,
          "endCap": true,
          "duration": 220,
          "damage": {
            "attackId": "attack.lilith.rmb-retract-impact",
            "hitMode": "progressive-rect",
            "guardAdvancingFront": true,
            "module": {
              "type": "delivery.area",
              "contactType": "melee",
              "shape": "rect",
              "range": 300,
              "halfWidth": 47,
              "wallPolicy": "block"
            }
          }
        },
        {
          "type": "mode.set",
          "when": "after-attack",
          "stateKey": "lilith-sword",
          "value": "closed",
          "initial": "closed"
        },
        {
          "type": "movement.pull",
          "target": "hit-target",
          "distance": 180,
          "speed": 12,
          "duration": 240,
          "oncePerExecution": true,
          "suspension": {
            "liftHeight": 26
          }
        }
      ],
      "effectsOnly": false
    }
  },
  "abilities": {
    "lmb": {
      "id": "ability.lilith.lmb",
      "input": "lmb",
      "attackId": "attack.lilith.lmb",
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
                "attackId": "attack.lilith.lmb-extended",
                "conditions": [
                  {
                    "type": "state.mode-is",
                    "stateKey": "lilith-sword",
                    "initial": "closed",
                    "value": "open"
                  }
                ]
              }
            ]
          }
        ]
      }
    },
    "rmb": {
      "id": "ability.lilith.rmb",
      "input": "rmb",
      "attackId": "attack.lilith.rmb",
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
                "attackId": "attack.lilith.rmb-retract",
                "conditions": [
                  {
                    "type": "state.mode-is",
                    "stateKey": "lilith-sword",
                    "initial": "closed",
                    "value": "open"
                  }
                ]
              }
            ]
          },
          {
            "type": "preview.create",
            "shape": "attack-shape",
            "duration": 400,
            "followSource": true,
            "aimMode": "live-source",
            "includeDeliveryAreas": false,
            "requireExecuted": true
          },
          {
            "type": "timing.delay",
            "duration": 400,
            "aimMode": "live-source",
            "requireExecuted": true
          },
          {
            "type": "preview.remove",
            "requireExecuted": true
          },
          {
            "type": "action.trigger-attack",
            "attackId": "attack.lilith.rmb-impact",
            "requireAttackId": "attack.lilith.rmb",
            "requireExecuted": true,
            "explicitNetworkReplay": true
          },
          {
            "type": "action.trigger-attack",
            "attackId": "attack.lilith.rmb-retract-impact",
            "requireAttackId": "attack.lilith.rmb-retract",
            "requireExecuted": true,
            "explicitNetworkReplay": true
          }
        ]
      }
    },
    "counter": {
      "id": "ability.lilith.counter",
      "input": "counter",
      "attackId": "attack.lilith.counter",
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
            "ccRefAttackId": "attack.lilith.counter"
          }
        ]
      },
      "inputPolicy": {
        "repeatWhileHeld": false
      }
    }
  },
  "worldEffectModules": [
    {
      "type": "effect.spawn",
      "renderType": "weaponImage",
      "style": "lilith-sword-closed",
      "scale": 1.28,
      "angle": -0.75,
      "conditions": [
        {
          "type": "state.mode-is",
          "stateKey": "lilith-sword",
          "value": "closed",
          "initial": "closed"
        }
      ]
    },
    {
      "type": "effect.spawn",
      "renderType": "weaponImage",
      "style": "lilith-sword-open",
      "scale": 1.28,
      "angle": -0.75,
      "conditions": [
        {
          "type": "state.mode-is",
          "stateKey": "lilith-sword",
          "value": "open",
          "initial": "closed"
        }
      ]
    }
  ]
}
