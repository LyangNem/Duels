{
  "id": "elin",
  "name": "엘린",
  "title": "유령 친구",
  "color": "#c8d8f0",
  "classification": {
    "style": 3,
    "range": 0,
    "role": 4
  },
  "stats": {
    "maxHealth": 1200,
    "speed": 3.75,
    "radius": 20,
    "baseDamage": 100,
    "difficulty": 4
  },
  "desc": "유령 친구를 소환해 서포트하는 캐릭터",
  "tooltipSkills": [
    {
      "key": "LMB",
      "name": "유령 구체",
      "attack": "lmb",
      "linkedAttack": "lmbExplosion",
      "healAttack": "lmbHeal",
      "text": "유령 구체 발사. 지정 지점에서 벽을 관통하는 폭발",
      "effects": [
        {
          "values": [
            {
              "type": "damage",
              "text": "피해 {linkedDamage}"
            },
            {
              "type": "heal",
              "text": "아군 회복 {healAmount}"
            }
          ]
        }
      ]
    },
    {
      "key": "RMB",
      "name": "유령 친구",
      "attack": "rmb",
      "text": "현재 위치에 유령 소환"
    },
    {
      "key": "RMB SUMMONER",
      "name": "유령 명령",
      "costText": "스테미나 0",
      "text": "아군 지정 시 주변을 맴돌며 범위 내 적 공격. 적 지정 시 해당 적 추적 및 공격. 아군 우선"
    },
    {
      "key": "L-Shift",
      "name": "도와줘!",
      "attack": "counterExplosion",
      "text": "엘린과 유령의 위치에서 공격한 뒤 서로 자리 교환",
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
  "summonSpecs": [
    {
      "stateKey": "spirit",
      "stats": [
        {
          "key": "HEALTH",
          "text": "{maxHealth}"
        },
        {
          "key": "MOVE SPEED",
          "text": "{moveLabel}"
        },
        {
          "key": "AUTO ATTACK",
          "text": "기본적으로 엘린 주변을 맴돎. 엘린 사망 시 아군을 따르고, 부활 시 복귀. 따르는 아군 주변의 적 또는 지정한 적 공격 피해 {autoAttackDamage}"
        },
        {
          "key": "DEATH",
          "text": "사망 시 {respawnSeconds}초 후 다시 소환 가능"
        }
      ]
    }
  ],
  "worldEffectModules": [
    {
      "type": "effect.spawn",
      "renderType": "weaponImage",
      "style": "spirit-shield",
      "scale": 1.9,
      "y": 0,
      "conditions": [
        {
          "type": "state.mode-is",
          "stateKey": "spirit-mode",
          "initial": "guard",
          "value": "guard"
        }
      ],
      "alphaVariants": [
        {
          "conditions": [
            {
              "type": "summon.inactive",
              "stateKey": "spirit"
            }
          ],
          "alpha": 0.3333333333333333
        }
      ],
      "x": 0
    },
    {
      "type": "effect.spawn",
      "renderType": "weaponImage",
      "style": "spirit-goggles",
      "scale": 1.65,
      "y": 0,
      "conditions": [
        {
          "type": "state.mode-is",
          "stateKey": "spirit-mode",
          "initial": "guard",
          "value": "explore"
        }
      ],
      "alphaVariants": [
        {
          "conditions": [
            {
              "type": "summon.inactive",
              "stateKey": "spirit"
            }
          ],
          "alpha": 0.3333333333333333
        }
      ],
      "x": 0
    }
  ],
  "worldGaugeModules": [],
  "summons": {
    "spirit": {
      "id": "summon.elin.spirit",
      "name": "유령",
      "maxHealth": 1200,
      "respawnDelay": 7000,
      "respawnHealth": {
        "$ref": "summons.spirit.maxHealth"
      },
      "radius": 20,
      "speed": 4.5,
      "moveLabel": "매우 빠름",
      "baseDamage": 100,
      "tags": [
        "소환수"
      ],
      "modeState": {
        "stateKey": "spirit-mode",
        "initial": "guard",
        "values": [
          "guard",
          "explore"
        ]
      },
      "ai": {
        "type": "chase-melee",
        "enabled": true,
        "idleWander": {
          "minRadius": 60,
          "maxRadius": 135,
          "retargetMinMs": 650,
          "retargetMaxMs": 1350,
          "moveSpeed": 3.0
        },
        "meleeRange": 132,
        "stopRangeRef": "melee-range",
        "stopRangeRatio": 0.7575757575757576,
        "meleeWindup": 500,
        "meleeInterval": 800,
        "meleeAttackId": "attack.elin.spirit-melee",
        "pathCellSize": 48,
        "pathRecalcMs": 500,
        "emptyPathRecalcMs": 200,
        "maxPathExpansions": 2600,
        "commandedAnchor": true,
        "ownerGuardRange": 500
      },
      "spawnEffect": {
        "type": "areaCircle",
        "range": 50,
        "r": 0,
        "maxR": 50,
        "durationFrames": 22,
        "color": "200,216,240"
      },
      "ownerRangePresentation": {
        "visibility": "owner",
        "anchorTarget": "command-anchor",
        "rangeRef": "ai.ownerGuardRange",
        "alpha": 0.28,
        "lineWidth": 2,
        "dash": [10, 8]
      },
      "attackRangePresentation": {
        "visibility": "owner-team",
        "shape": "circle",
        "attackId": "attack.elin.spirit-melee",
        "range": 132,
        "lineWidth": 1.5,
        "dash": [
          6,
          5
        ],
        "alpha": 0.25
      },
      "worldEffectModules": [
        {
          "type": "effect.spawn",
          "renderType": "weaponImage",
          "style": "spirit-shield",
          "scale": 1.9,
          "y": 0,
          "conditions": [
            {
              "type": "summon.recipient-is-enemy",
              "stateKey": "spirit",
              "invert": true
            }
          ],
          "conditionTarget": "owner",
          "x": 0
        },
        {
          "type": "effect.spawn",
          "renderType": "weaponImage",
          "style": "spirit-goggles",
          "scale": 1.65,
          "y": 0,
          "conditions": [
            {
              "type": "summon.recipient-is-enemy",
              "stateKey": "spirit"
            }
          ],
          "conditionTarget": "owner",
          "x": 0
        }
      ],
      "worldGaugeModules": [],
      "presentation": {
        "profile": "classicMinion",
        "color": "#c8d8f0",
        "attackFeedback": {
          "durationMs": 190,
          "recoil": 5.5,
          "squashX": 0.2,
          "stretchY": 0.15
        }
      },
      "onHealedEffects": [
        {
          "type": "effect.spawn",
          "renderType": "weaponImageEcho",
          "position": "source",
          "target": "source",
          "duration": 650,
          "expansion": 0.45,
          "imageAlpha": 0.9
        }
      ],
      "passWalls": true
    }
  },
  "attacks": {
    "lmb": {
      "id": "attack.elin.lmb",
      "damageRatio": 0,
      "cost": 200,
      "cd": 400,
      "range": 1100,
      "modules": [
        {
          "type": "delivery.projectile",
          "speed": 22.5,
          "radius": 15,
          "targetPoint": true,
          "damageOnTravel": false,
          "collisionTargets": false
        },
        {
          "type": "projectile.pierce",
          "targets": true,
          "walls": true
        },
        {
          "type": "projectile.impact",
          "authoritativeTerminal": true,
          "attackIds": [
            "attack.elin.lmb-explosion",
            "attack.elin.lmb-heal"
          ]
        },
        {
          "type": "projectile.presentation",
          "kind": "projectile-style",
          "style": {
            "type": "orb",
            "radius": {
              "$ref": "attacks.lmb.modules.0.radius"
            },
            "strokeColor": "200,216,240",
            "fillColor": "220,235,255",
            "fillAlpha": 0.35,
            "strokeWidth": 2
          }
        }
      ],
      "tags": [
        "평타"
      ]
    },
    "lmbExplosion": {
      "id": "attack.elin.lmb-explosion",
      "damageRatio": 1,
      "cost": 0,
      "cd": 0,
      "range": 104,
      "modules": [
        {
          "type": "delivery.area",
          "shape": "circle",
          "range": {
            "$ref": "attacks.lmbExplosion.range"
          },
          "wallPolicy": "ignore",
          "targetRelations": [
            "enemy"
          ]
        }
      ],
      "tags": [
        "평타"
      ]
    },
    "lmbHeal": {
      "id": "attack.elin.lmb-heal",
      "damageRatio": 0,
      "cost": 0,
      "cd": 0,
      "range": 104,
      "effectsOnly": true,
      "modules": [
        {
          "type": "delivery.area",
          "shape": "circle",
          "range": {
            "$ref": "attacks.lmbHeal.range"
          },
          "wallPolicy": "ignore",
          "targetRelations": [
            "ally"
          ],
          "applyHitEffects": true,
          "visual": false
        },
        {
          "type": "resource.restore",
          "when": "on-hit",
          "resource": "health",
          "recipient": "target",
          "targetRelations": [
            "ally"
          ],
          "amount": 150,
          "onRestoredEffects": [
            {
              "type": "effect.spawn",
              "renderType": "weaponImageEcho",
              "position": "source",
              "target": "source",
              "duration": 650,
              "expansion": 0.45,
              "imageAlpha": 0.9
            }
          ]
        }
      ],
      "tags": [
        "평타"
      ]
    },
    "rmb": {
      "id": "attack.elin.rmb",
      "damageRatio": 0,
      "cost": 750,
      "cd": 500,
      "range": 0,
      "modules": [],
      "tags": [
        "스킬"
      ],
      "effectsOnly": true
    },
    "spiritMelee": {
      "id": "attack.elin.spirit-melee",
      "damageRatio": 1,
      "cost": 0,
      "cd": 0,
      "range": 132,
      "modules": [
        {
          "type": "delivery.area",
          "contactType": "melee",
          "shape": "sector",
          "range": {
            "$ref": "attacks.spiritMelee.range"
          },
          "halfAngle": 1.5707963267948966,
          "wallPolicy": "ignore"
        },
        {
          "type": "effect.spawn",
          "when": "after-attack",
          "renderType": "annularDoubleSweep",
          "position": "attack-center",
          "r": {
            "$ref": "attacks.spiritMelee.range"
          },
          "span": 1.5707963267948966,
          "converge": true,
          "sweepFraction": 0.62,
          "fadePower": 1.5,
          "hitColor": "200,216,240",
          "fillAlpha": 0.25,
          "strokeAlpha": 0.85,
          "lineWidth": 1.5,
          "edgeLine": false,
          "durationFrames": 16,
          "clipToAttackArea": true,
          "replaceAutoAreaEffect": true
        }
      ],
      "tags": [
        "평타",
        "소환수"
      ]
    },
    "counterExplosion": {
      "id": "attack.elin.counter-explosion",
      "damageRatio": 1,
      "cost": 0,
      "cd": 0,
      "range": 120,
      "modules": [
        {
          "type": "delivery.area",
          "shape": "circle",
          "range": {
            "$ref": "attacks.counterExplosion.range"
          },
          "wallPolicy": "block",
          "targetRelations": [
            "enemy"
          ]
        },
        {
          "type": "movement.neutralize-knockback",
          "target": "hit-target",
          "direction": "away-from-impact",
          "distance": 84,
          "speed": 10,
          "oncePerExecution": true
        },
        {
          "type": "summon.swap-pulse",
          "stateKey": "spirit",
          "attackId": "attack.elin.counter-spirit-explosion"
        }
      ],
      "tags": [
        "반격"
      ]
    },
    "counterSpiritExplosion": {
      "id": "attack.elin.counter-spirit-explosion",
      "damageRatio": 1,
      "cost": 0,
      "cd": 0,
      "range": 120,
      "modules": [
        {
          "type": "delivery.area",
          "shape": "circle",
          "range": {
            "$ref": "attacks.counterSpiritExplosion.range"
          },
          "wallPolicy": "block",
          "targetRelations": [
            "enemy"
          ]
        },
        {
          "type": "movement.neutralize-knockback",
          "target": "hit-target",
          "direction": "away-from-impact",
          "distance": 84,
          "speed": 10,
          "oncePerExecution": true
        }
      ],
      "tags": [
        "반격",
        "소환수"
      ]
    }
  },
  "abilities": {
    "lmb": {
      "id": "ability.elin.lmb",
      "input": "lmb",
      "attackId": "attack.elin.lmb",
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
      "id": "ability.elin.rmb",
      "input": "rmb",
      "attackId": "attack.elin.rmb",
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
            "type": "target.select",
            "targetRelations": [
              "self",
              "ally",
              "enemy"
            ],
            "targetKinds": [
              "player",
              "dummy"
            ],
            "includeSource": true,
            "unlimitedRange": true,
            "pointerRadius": 80,
            "requireClearPath": false,
            "showTargetRange": true,
            "preferRelations": [
              "ally",
              "self",
              "enemy"
            ],
            "relationPriorityFirst": true,
            "conditions": [
              {
                "type": "summon.active",
                "stateKey": "spirit"
              }
            ]
          },
          {
            "type": "summon.toggle",
            "stateKey": "spirit",
            "placeDistance": 0,
            "recallCooldown": 450,
            "retargetWhileActive": true,
            "recipientSelection": {
              "useSelectedTarget": true
            }
          }
        ]
      }
    },
    "counter": {
      "id": "ability.elin.counter",
      "input": "counter",
      "attackId": "attack.elin.counter-explosion",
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
            "cc": {
              "type": "movement.neutralize-knockback",
              "target": "hit-target",
              "direction": "away-from-impact",
              "distance": {
                "$ref": "attacks.counterExplosion.modules.1.distance"
              },
              "speed": {
                "$ref": "attacks.counterExplosion.modules.1.speed"
              },
              "oncePerExecution": true
            }
          }
        ]
      }
    }
  }
}
