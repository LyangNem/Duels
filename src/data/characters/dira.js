{
  "id": "dira",
  "name": "디라",
  "englishName": "Dira",
  "title": "최고의 요리사",
  "color": "#f3b36f",
  "classification": {
    "style": 3,
    "range": 4,
    "role": 4
  },
  "stats": {
    "maxHealth": 1200,
    "speed": 4,
    "radius": 20,
    "baseDamage": 100,
    "difficulty": 3
  },
  "desc": "식재료를 모아 요리로 아군을 지원하며 전투하는 캐릭터",
  "cooking": {
    "ingredientCapacity": 10.0,
    "fryingPanIngredientGain": 1.0,
    "counterIngredientGain": 1.0,
    "ingredientHealRatio": 0.2,
    "mealHealthRatioPerIngredient": 0.2,
    "mealStaminaRatioPerIngredient": 0.4,
    "mealReturnSpeed": 24,
    "mealTargetSelectionRadius": 90,
    "mealProjectileBaseRadius": 18,
    "mealProjectileRadiusPerIngredient": 2,
    "ingredientReadyStateKey": "cooking:ingredient-ready",
    "mealReadyStateKey": "cooking:meal-ready",
    "ingredientColor": "#ffd08a",
    "mealColor": "#ffe2ad",
    "mealCapacity": 5.0,
    "cookBatchCapacity": 5.0,
    "cookDuration": 500,
    "mealPushAttackId": "attack.dira.meal-push",
    "ingredientConsumeCount": 1
  },
  "worldEffectModules": [
    {
      "type": "effect.spawn",
      "renderType": "weaponImage",
      "style": "frying-pan",
      "scale": 1.9,
      "y": 0,
      "motionStateKey": "dira-kitchen-motion",
      "motionMs": 420,
      "motion": {
        "rotation": -0.6,
        "travelY": -0.35
      },
      "conditions": [
        {
          "type": "state.absent",
          "stateKey": "cooking:ingredient-ready"
        }
      ],
      "angle": -0.55,
      "x": 0
    },
    {
      "type": "effect.spawn",
      "renderType": "weaponImage",
      "style": "loaded-pan",
      "scale": 1.9,
      "y": 0,
      "motionStateKey": "dira-kitchen-motion",
      "motionMs": 420,
      "motion": {
        "rotation": -0.6,
        "travelY": -0.35
      },
      "conditions": [
        {
          "type": "state.exists",
          "stateKey": "cooking:ingredient-ready"
        }
      ],
      "angle": -0.55,
      "x": 0
    }
  ],
  "worldGaugeModules": [
    {
      "type": "gauge.arc",
      "visibility": "owner",
      "showEmpty": false,
      "lineWidth": 3,
      "color": "#d58b4a",
      "completeColor": "#ffe2ad",
      "completePulseColor": "#ffe2ad",
      "maxChargeFlash": true,
      "valueRef": {
        "type": "cooking-meal-ratio"
      },
      "conditions": [
        {
          "type": "state.exists",
          "stateKey": "cooking:meal-ready"
        }
      ]
    },
    {
      "type": "gauge.segmented",
      "visibility": "owner",
      "height": 4,
      "gap": 2,
      "valueMode": "count",
      "valueRef": {
        "type": "cooking-ingredient-count"
      },
      "segments": [
        {
          "value": 1,
          "color": "#ffd08a"
        },
        {
          "value": 2,
          "color": "#ffd08a"
        },
        {
          "value": 3,
          "color": "#ffd08a"
        },
        {
          "value": 4,
          "color": "#ffd08a"
        },
        {
          "value": 5,
          "color": "#ffd08a"
        },
        {
          "value": 6,
          "color": "#ffd08a"
        },
        {
          "value": 7,
          "color": "#ffd08a"
        },
        {
          "value": 8,
          "color": "#ffd08a"
        },
        {
          "value": 9,
          "color": "#ffd08a"
        },
        {
          "value": 10,
          "color": "#ffd08a"
        }
      ],
      "background": "rgba(10,18,22,.92)",
      "stroke": "rgba(255,255,255,.16)"
    }
  ],
  "tooltipKeywords": ["식재료", "보유 음식", "음식 완성도", "음식의 완성도", "음식 투척", "조리"],
  "tooltipSkills": [
    {
      "key": "LMB",
      "name": "이거나 먹어!",
      "attack": "fryingPan",
      "text": "프라이팬 투척. 식재료 보유 시 벽을 관통하는 식재료 추가 발사", "effects": [{"label": "프라이팬", "values": [{"type": "damage", "text": "피해 {damage}"}, {"type": "unique", "text": "식재료 {v:cooking.fryingPanIngredientGain}개 획득 (최대 {v:cooking.ingredientCapacity}개)"}]}, {"label": "식재료 적중", "values": [{"type": "unique", "text": "{v:cooking.ingredientConsumeCount}개 소모"}]}, {"label": "식재료 아군", "values": [{"type": "heal", "text": "최대 체력 {v:cooking.ingredientHealRatio|percent}% 회복"}]}]
    },
    {
      "key": "RMB",
      "name": "요리 시간",
      "attack": "cook",
      "text": "식재료를 조리해 보유 음식의 완성도 증가. 최대치에서는 추가 조리 불가", "effects": [{"values": [{"type": "stun", "text": "자체 기절 {v:cooking.cookDuration|seconds}초"}, {"type": "unique", "text": "최대 {v:cooking.cookBatchCapacity}개 조리, 음식 최대 {v:cooking.mealCapacity}단계"}]}]
    },
    {
      "key": "RMB FOOD",
      "name": "최상급 요리",
      "attack": "meal",
      "text": "음식 투척. 완성도에 비례해 회복량 증가", "condition": "음식 보유, 자신 또는 아군 조준", "effects": [{"label": "섭취", "values": [{"type": "neutral", "text": "주변 적 넉백(강)"}]}, {"label": "완성도 1단계 기준", "values": [{"type": "heal", "text": "최대 체력 {v:cooking.mealHealthRatioPerIngredient|percent}% 회복"}, {"type": "stamina", "text": "최대 스테미나 {v:cooking.mealStaminaRatioPerIngredient|percent}% 회복"}]}]
    },
    {
      "key": "L-Shift",
      "name": "주방 출입 금지",
      "attack": "counter",
      "text": "주변 프라이팬 휘두르기", "effects": [{"values": [{"type": "damage", "text": "피해 {damage}"}, {"type": "unique", "text": "식재료 {v:cooking.counterIngredientGain}개 획득"}, {"type": "neutralize", "text": "무력화 넉백(중)"}]}]
    }
  ],
  "attacks": {
    "fryingPan": {
      "id": "attack.dira.frying-pan",
      "damageRatio": 1,
      "cost": 100,
      "cd": 300,
      "attackDelayGroup": "dira-lmb",
      "attackDelay": 300,
      "range": 800,
      "modules": [
        {
          "type": "delivery.projectile",
          "speed": 27,
          "radius": 40.0,
          "hitRadius": 40.0
        },
        {
          "type": "projectile.pierce",
          "targets": false,
          "walls": false
        },
        {
          "type": "projectile.presentation",
          "kind": "range-projectile",
          "style": {
            "radius": 45.0,
            "fillAlpha": 0.24,
            "strokeColor": "#d57835",
            "strokeAlpha": 0.95,
            "strokeWidth": 3,
            "innerColor": "#f3b36f",
            "innerScale": 0.5,
            "innerAlpha": 0.52
          }
        },
        {
          "type": "cooking.acquire",
          "when": "on-hit",
          "amount": {
            "$ref": "cooking.fryingPanIngredientGain"
          },
          "oncePerExecution": true,
          "targetKinds": [
            "player",
            "dummy"
          ]
        },
        {
          "type": "cooking.launch-ingredient",
          "when": "after-attack"
        },
        {
          "type": "mode.toggle",
          "when": "on-delivery",
          "stateKey": "dira-kitchen-motion",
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
    "ingredient": {
      "id": "attack.dira.ingredient",
      "damageRatio": 0,
      "cost": 0,
      "cd": 0,
      "range": 800,
      "effectsOnly": true,
      "modules": [
        {
          "type": "delivery.projectile",
          "speed": 27,
          "radius": 30.0,
          "hitRadius": 30.0,
          "collisionTargets": true,
          "targetRelations": [
            "ally"
          ],
          "targetKinds": [
            "player",
            "summon"
          ],
          "applyHitEffects": true
        },
        {
          "type": "projectile.pierce",
          "targets": false,
          "walls": true
        },
        {
          "type": "resource.restore",
          "when": "on-hit",
          "resource": "health",
          "recipient": "target",
          "maxResourceRatio": {
            "$ref": "cooking.ingredientHealRatio"
          },
          "applyHealingModifier": false,
          "targetRelations": [
            "ally"
          ],
          "excludeTargetKinds": [
            "summon"
          ]
        },
        {
          "type": "cooking.consume-ingredient",
          "when": "on-hit",
          "targetRelations": [
            "ally"
          ],
          "oncePerExecution": true,
          "amount": {
            "$ref": "cooking.ingredientConsumeCount"
          }
        }
      ],
      "tags": [
        "지원"
      ]
    },
    "meal": {
      "id": "attack.dira.meal",
      "damageRatio": 0,
      "cost": 100,
      "cd": 300,
      "attackDelayGroup": "dira-lmb",
      "attackDelay": 300,
      "range": 800,
      "effectsOnly": true,
      "modules": [
        {
          "type": "delivery.projectile",
          "speed": 27,
          "radius": 15,
          "hitRadius": 15,
          "collisionTargets": true,
          "expireAtRange": false,
          "targetRelations": [
            "self",
            "ally"
          ],
          "targetKinds": [
            "player"
          ],
          "targetEntityOnly": true,
          "allowSourceTarget": true,
          "applyHitEffects": true,
          "supportHitEffect": {
            "type": "effect.spawn",
            "renderType": "areaCircle",
            "r": 72,
            "color": "character",
            "fillAlpha": 0.02,
            "strokeAlpha": 0.44,
            "lineWidth": 1.5,
            "duration": 220,
            "renderLayer": "below-entities"
          },
          "homing": {
            "startTravelRatio": 0,
            "maxTurnPerFrame": 6.283185307179586,
            "targetRelations": [
              "self",
              "ally"
            ],
            "targetEntityOnly": true
          }
        },
        {
          "type": "projectile.pierce",
          "targets": false,
          "walls": true
        },
        {
          "type": "projectile.presentation",
          "kind": "weapon-projectile",
          "style": {
            "type": "anchor-cross",
            "radius": 15,
            "fillAlpha": 0.28,
            "strokeColor": "#d58b4a",
            "strokeAlpha": 0.95,
            "strokeWidth": 3,
            "innerColor": "#fff0cf",
            "innerStrokeWidth": 2.5,
            "crossHalfLength": 7.5
          }
        },
        {
          "type": "trajectory.arc",
          "height": 90,
          "screenLiftRatio": 0.68,
          "apexScale": 0.9,
          "apexAlpha": 0.72,
          "apexStrokeAlpha": 0.9
        },
        {
          "type": "cooking.meal-heal",
          "when": "on-hit",
          "targetRelations": [
            "self",
            "ally"
          ]
        },
        {
          "type": "cooking.meal-commit",
          "when": "after-attack"
        },
        {
          "type": "effect.spawn",
          "when": "after-attack",
          "renderType": "weaponImageEcho",
          "duration": 650,
          "expansion": 0.45,
          "imageAlpha": 1,
          "imageConfig": {
            "type": "effect.spawn",
            "renderType": "weaponImage",
            "style": "cooked-meal",
            "scale": 1.9,
            "y": 0,
            "angle": 0,
            "x": 0
          }
        }
      ],
      "tags": [
        "평타",
        "지원"
      ]
    },
    "counter": {
      "id": "attack.dira.counter",
      "damageRatio": 1.5,
      "cost": 0,
      "cd": 500,
      "range": 190,
      "modules": [
        {
          "type": "delivery.area",
          "shape": "sector",
          "range": 190,
          "halfAngle": 1.0471975511965976,
          "wallPolicy": "block",
          "contactType": "melee",
          "color": "243,179,111",
          "fillAlpha": 0.13,
          "strokeAlpha": 0.92,
          "lineWidth": 3,
          "durationFrames": 20
        },
        {
          "type": "cooking.acquire",
          "when": "after-attack",
          "amount": {
            "$ref": "cooking.counterIngredientGain"
          }
        },
        {
          "type": "mode.toggle",
          "when": "on-delivery",
          "stateKey": "dira-kitchen-motion",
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
    "cook": {
      "id": "attack.dira.cook",
      "damageRatio": 0,
      "cost": 0,
      "cd": 500,
      "range": 0,
      "effectsOnly": true,
      "modules": [
        {
          "type": "cooking.start",
          "when": "after-attack"
        },
        {
          "type": "mode.toggle",
          "when": "after-attack",
          "stateKey": "dira-kitchen-motion",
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
    "mealPush": {
      "id": "attack.dira.meal-push",
      "damageRatio": 0,
      "cost": 0,
      "cd": 0,
      "range": 190,
      "effectsOnly": true,
      "modules": [
        {
          "type": "delivery.area",
          "shape": "circle",
          "range": 190,
          "wallPolicy": "block",
          "targetRelations": [
            "enemy"
          ],
          "color": "243,179,111",
          "fillAlpha": 0.06,
          "strokeAlpha": 0.8,
          "lineWidth": 2,
          "durationFrames": 16
        },
        {
          "type": "movement.knockback",
          "when": "on-hit",
          "target": "hit-target",
          "direction": "away-from-source",
          "distance": 240,
          "speed": 20,
          "oncePerExecution": true
        }
      ],
      "tags": [
        "지원"
      ]
    }
  },
  "abilities": {
    "lmb": {
      "id": "ability.dira.lmb",
      "input": "lmb",
      "attackId": "attack.dira.frying-pan",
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
      "id": "ability.dira.rmb",
      "input": "rmb",
      "attackId": "attack.dira.cook",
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
            "type": "cooking.select-meal-target"
          },
          {
            "type": "cooking.require-cookable"
          },
          {
            "type": "action.attack",
            "captureTargetPoint": true,
            "alternates": [
              {
                "attackId": "attack.dira.meal",
                "conditions": [
                  {
                    "type": "context.truthy",
                    "key": "targetEntityId"
                  }
                ]
              }
            ]
          },
          {
            "type": "status.apply",
            "status": "stun",
            "duration": {
              "$ref": "cooking.cookDuration"
            },
            "target": "source",
            "requireExecuted": true,
            "requireAttackId": "attack.dira.cook"
          },
          {
            "type": "timing.delay",
            "duration": {
              "$ref": "cooking.cookDuration"
            },
            "requireExecuted": true,
            "requireAttackId": "attack.dira.cook",
            "interruptOnForcedMovement": false
          },
          {
            "type": "cooking.finish",
            "requireAttackId": "attack.dira.cook",
            "requireExecuted": true
          }
        ]
      }
    },
    "counter": {
      "id": "ability.dira.counter",
      "input": "counter",
      "attackId": "attack.dira.counter",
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
  }
}
