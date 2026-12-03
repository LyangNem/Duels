{
  "id": "sherbet",
  "name": "샤베트",
  "englishName": "Sherbet",
  "title": "아이스크림 애호가",
  "color": "#f2d98a",
  "classification": {
    "style": 5,
    "range": 2,
    "role": 5
  },
  "stats": {
    "maxHealth": 1300,
    "speed": 4,
    "radius": 20,
    "baseDamage": 100,
    "difficulty": 4
  },
  "desc": "적을 빙결시키고 강제로 해제시키며 피해를 주는 캐릭터",
  "worldGaugeModules": [
    {
      "type": "gauge.arc",
      "visibility": "owner",
      "valueRef": {
        "type": "timed-action-progress",
        "stateKey": "sherbet-overcool-window"
      },
      "color": {
        "$ref": "color"
      },
      "colorVariants": [
        {
          "color": "#7aeeff",
          "conditions": [
            {
              "type": "state.timed-data-equals",
              "stateKey": "sherbet-overcool-window",
              "key": "result",
              "value": "success"
            }
          ]
        },
        {
          "color": "#7aeeff",
          "conditions": [
            {
              "type": "state.timed-elapsed-between",
              "stateKey": "sherbet-overcool-window",
              "min": 250,
              "max": 300,
              "activeOnly": true
            },
            {
              "type": "state.timed-data-equals",
              "stateKey": "sherbet-overcool-window",
              "key": "decided",
              "value": false
            }
          ]
        }
      ],
      "lineWidth": 3,
      "maxChargeFlash": true,
      "showEmpty": true,
      "conditions": [
        {
          "type": "state.exists",
          "stateKey": "sherbet-overcool-window"
        }
      ]
    }
  ],
  "tooltipSkills": [
    {
      "key": "LMB",
      "name": "과냉각",
      "attack": "lmb",
      "costAttack": "lmbWindup", "linkedAttack": "lmbFrozen",
      "text": "선딜레이 후 냉기 공격. 선딜레이 도중 다시 클릭하면 즉시 공격하며, 타이밍을 맞추면 적을 빙결", "effects": [{"label":"일반","values":[{"type":"damage","text":"피해 {damage}"}]},{"label":"타이밍 성공","values":[{"type":"damage","text":"피해 {linkedDamage}"},{"type":"freeze","text":"빙결 {v:attacks.lmbFrozen.modules.1.duration|seconds}초"}]}]
    },
    {
      "key": "RMB",
      "name": "분쇄",
      "attack": "rmb",
      "text": "날카로운 냉기 방출. 빙결된 적을 맞히면 빙결을 깨고 강화 피해", "effects": [{"values": [{"type": "damage", "text": "피해 {damage}, 빙결된 적에게 {v:attacks.rmb.frozenDamageMultiplier}배"}]}]
    },
    {
      "key": "L-Shift",
      "name": "냉기",
      "attack": "counter",
      "text": "전방에 냉기 발사", "effects": [{"values": [{"type": "damage", "text": "피해 {damage}"}, {"type": "freeze", "text": "빙결 {v:attacks.counter.freezeDuration|seconds}초"}]}]
    }
  ],
  "attacks": {
    "lmbWindup": {
      "id": "attack.sherbet.lmb-windup",
      "damageRatio": 0,
      "cost": 150,
      "cd": 500,
      "attackDelayGroup": "sherbet-lmb",
      "attackDelay": 500,
      "range": 294,
      "effectsOnly": true,
      "modules": [
        {
          "type": "state.window",
          "when": "after-attack",
          "stateKey": "sherbet-overcool-window",
          "duration": 300,
          "retainCompleteMs": 500,
          "data": {
            "choice": "normal",
            "result": "failed",
            "decided": false
          },
          "captureAngle": true,
          "resolveDataKey": "choice",
          "previewAttackIds": {
            "normal": "attack.sherbet.lmb",
            "success": "attack.sherbet.lmb-frozen"
          },
          "resolveAimMode": "live-source",
          "resolveAttackIds": {
            "normal": "attack.sherbet.lmb",
            "success": "attack.sherbet.lmb-frozen"
          }
        }
      ],
      "tags": [
        "평타",
        "선딜레이"
      ]
    },
    "lmb": {
      "id": "attack.sherbet.lmb",
      "damageRatio": 1,
      "cost": 0,
      "cd": 0,
      "range": 294,
      "halfWidth": 52,
      "travelSpeed": 3000,
      "previewGeometry": {
        "shape": "rect",
        "range": {
          "$ref": "attacks.lmb.range"
        },
        "halfWidth": {
          "$ref": "attacks.lmb.halfWidth"
        },
        "wallPolicy": "block"
      },
      "modules": [
        {
          "type": "effect.spawn",
          "when": "after-attack",
          "renderType": "progressRect",
          "position": "source",
          "range": {
            "$ref": "attacks.lmb.range"
          },
          "halfWidth": {
            "$ref": "attacks.lmb.halfWidth"
          },
          "growthSpeed": 1,
          "travelSpeed": {
            "$ref": "attacks.lmb.travelSpeed"
          },
          "animation": true,
          "clipToAttackArea": true,
          "color": {
            "$ref": "color"
          },
          "strokeColor": {
            "$ref": "color"
          },
          "fillAlpha": 0.18,
          "strokeAlpha": 0.9,
          "lineWidth": 2.5,
          "endCap": true,
          "duration": 220,
          "damage": {
            "attackId": "attack.sherbet.lmb",
            "hitMode": "progressive-rect",
            "guardAdvancingFront": true,
            "module": {
              "type": "delivery.area",
              "contactType": "melee",
              "shape": "rect",
              "range": 294,
              "halfWidth": 52,
              "wallPolicy": "block"
            }
          }
        },
        {
          "type": "mode.toggle",
          "when": "after-attack",
          "stateKey": "sherbet-crystal-motion",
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
    "lmbFrozen": {
      "id": "attack.sherbet.lmb-frozen",
      "damageRatio": 2,
      "cost": 0,
      "cd": 0,
      "range": 294,
      "halfWidth": 52,
      "travelSpeed": 3000,
      "previewGeometry": {
        "shape": "rect",
        "range": {
          "$ref": "attacks.lmbFrozen.range"
        },
        "halfWidth": {
          "$ref": "attacks.lmbFrozen.halfWidth"
        },
        "wallPolicy": "block"
      },
      "modules": [
        {
          "type": "effect.spawn",
          "when": "after-attack",
          "renderType": "progressRect",
          "position": "source",
          "range": {
            "$ref": "attacks.lmbFrozen.range"
          },
          "halfWidth": {
            "$ref": "attacks.lmbFrozen.halfWidth"
          },
          "growthSpeed": 1,
          "travelSpeed": {
            "$ref": "attacks.lmbFrozen.travelSpeed"
          },
          "animation": true,
          "clipToAttackArea": true,
          "color": "#7aeeff",
          "strokeColor": "#7aeeff",
          "fillAlpha": 0.2,
          "strokeAlpha": 0.98,
          "lineWidth": 2.7,
          "endCap": true,
          "duration": 220,
          "damage": {
            "attackId": "attack.sherbet.lmb-frozen",
            "hitMode": "progressive-rect",
            "guardAdvancingFront": true,
            "module": {
              "type": "delivery.area",
              "contactType": "melee",
              "shape": "rect",
              "range": 294,
              "halfWidth": 52,
              "wallPolicy": "block"
            }
          }
        },
        {
          "type": "status.apply",
          "status": "freeze",
          "duration": 500,
          "data": {
            "stackMode": "replace-source",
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
              "expansion": 0.55
            }
          ]
        },
        {
          "type": "mode.toggle",
          "when": "after-attack",
          "stateKey": "sherbet-crystal-motion",
          "values": [
            "a",
            "b"
          ]
        }
      ],
      "tags": [
        "평타"
      ],
      "presentation": {
        "suppressHitImpactRing": true
      }
    },
    "rmb": {
      "id": "attack.sherbet.rmb",
      "damageRatio": 1,
      "frozenDamageMultiplier": 4,
      "cost": 300,
      "cd": 900,
      "range": 500,
      "halfWidth": 52,
      "travelSpeed": 4500,
      "previewGeometry": {
        "shape": "rect",
        "range": {
          "$ref": "attacks.rmb.range"
        },
        "halfWidth": {
          "$ref": "attacks.rmb.halfWidth"
        },
        "wallPolicy": "block"
      },
      "modules": [
        {
          "type": "effect.spawn",
          "when": "after-attack",
          "renderType": "progressRect",
          "position": "source",
          "range": {
            "$ref": "attacks.rmb.range"
          },
          "halfWidth": {
            "$ref": "attacks.rmb.halfWidth"
          },
          "growthSpeed": 1,
          "travelSpeed": {
            "$ref": "attacks.rmb.travelSpeed"
          },
          "animation": true,
          "clipToAttackArea": true,
          "color": {
            "$ref": "color"
          },
          "strokeColor": {
            "$ref": "color"
          },
          "fillAlpha": 0.18,
          "strokeAlpha": 0.9,
          "lineWidth": 2.5,
          "endCap": true,
          "duration": 240,
          "damage": {
            "attackId": "attack.sherbet.rmb",
            "hitMode": "progressive-rect",
            "guardAdvancingFront": true,
            "module": {
              "type": "delivery.area",
              "shape": "rect",
              "range": {
                "$ref": "attacks.rmb.range"
              },
              "halfWidth": {
                "$ref": "attacks.rmb.halfWidth"
              },
              "wallPolicy": "block"
            }
          }
        },
        {
          "type": "effect.spawn",
          "when": "on-hit",
          "renderType": "hitImpactRing",
          "position": "hit-target",
          "r": 10,
          "maxR": 62,
          "color": "#7aeeff",
          "strokeAlpha": 0.95,
          "lineWidth": 3,
          "duration": 300,
          "animation": true,
          "oncePerExecution": true,
          "conditions": [
            {
              "type": "target.status-active-before-hit",
              "status": "freeze"
            }
          ],
          "presentationAuthority": "target"
        },
        {
          "type": "damage.target-status-multiplier",
          "status": "freeze",
          "multiplier": {
            "$ref": "attacks.rmb.frozenDamageMultiplier"
          }
        },
        {
          "type": "status.clear",
          "status": "freeze",
          "triggerRelease": true,
          "oncePerExecution": true,
          "conditions": [
            {
              "type": "target.status-active-before-hit",
              "status": "freeze"
            }
          ]
        },
        {
          "type": "effect.spawn",
          "when": "on-hit",
          "presentationAuthority": "target",
          "renderType": "hitImpactRing",
          "position": "hit-target",
          "r": 5,
          "maxR": 48,
          "color": "#fff3c2",
          "strokeAlpha": 0.95,
          "lineWidth": 3,
          "duration": 300,
          "animation": true,
          "conditions": [
            {
              "type": "target.status-active-before-hit",
              "status": "freeze"
            }
          ]
        },
        {
          "type": "mode.toggle",
          "when": "after-attack",
          "stateKey": "sherbet-crystal-motion",
          "values": [
            "a",
            "b"
          ]
        },
        {
          "type": "effect.spawn",
          "renderType": "weaponImageEcho",
          "position": "source",
          "target": "source",
          "duration": 650,
          "when": "on-hit",
          "presentationAuthority": "target",
          "conditions": [
            {
              "type": "target.status-active-before-hit",
              "status": "freeze"
            }
          ],
          "expansion": 0.55
        }
      ],
      "tags": [
        "스킬"
      ]
    },
    "counter": {
      "id": "attack.sherbet.counter",
      "damageRatio": 1,
      "cost": 0,
      "cd": 300,
      "range": 720,
      "projectileRadius": 18,
      "projectileSpeed": 16,
      "freezeDuration": 1000,
      "previewGeometry": {
        "shape": "rect",
        "range": {
          "$ref": "attacks.counter.range"
        },
        "halfWidth": 140,
        "wallPolicy": "ignore"
      },
      "modules": [
        {
          "type": "pattern.scatter",
          "count": 13,
          "spread": 0
        },
        {
          "type": "delivery.projectile",
          "radius": {
            "$ref": "attacks.counter.projectileRadius"
          },
          "hitRadius": {
            "$ref": "attacks.counter.projectileRadius"
          },
          "speed": {
            "$ref": "attacks.counter.projectileSpeed"
          },
          "applyHitEffects": true
        },
        {
          "type": "delivery.delayed-projectile-volley",
          "count": 1,
          "interval": 0,
          "aimMode": "locked",
          "perVolleyPellets": true,
          "perpendicularOffset": 120
        },
        {
          "type": "projectile.pierce",
          "targets": false,
          "walls": false
        },
        {
          "type": "projectile.presentation",
          "kind": "diamond",
          "style": {
            "radius": {
              "$ref": "attacks.counter.projectileRadius"
            },
            "color": "255,248,196",
            "innerColor": {
              "$ref": "color"
            }
          }
        },
        {
          "type": "hit.once-per-execution"
        },
        {
          "type": "mode.toggle",
          "when": "on-delivery",
          "stateKey": "sherbet-crystal-motion",
          "values": [
            "a",
            "b"
          ]
        }
      ],
      "tags": [
        "반격"
      ],
      "presentation": {
        "suppressHitImpactRing": true
      }
    }
  },
  "abilities": {
    "lmb": {
      "id": "ability.sherbet.lmb",
      "input": "lmb",
      "attackId": "attack.sherbet.lmb-windup",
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
            "type": "state.window",
            "operation": "select",
            "stateKey": "sherbet-overcool-window",
            "data": {
              "choice": "success",
              "result": "success",
              "decided": true
            },
            "stopOnHandled": true,
            "conditions": [
              {
                "type": "state.timed-elapsed-between",
                "stateKey": "sherbet-overcool-window",
                "min": 250,
                "max": 300,
                "activeOnly": true
              },
              {
                "type": "state.timed-data-equals",
                "stateKey": "sherbet-overcool-window",
                "key": "decided",
                "value": false
              }
            ]
          },
          {
            "type": "state.window",
            "operation": "select",
            "stateKey": "sherbet-overcool-window",
            "stopOnHandled": true,
            "conditions": [
              {
                "type": "state.exists",
                "stateKey": "sherbet-overcool-window",
                "activeOnly": true
              },
              {
                "type": "state.timed-data-equals",
                "stateKey": "sherbet-overcool-window",
                "key": "decided",
                "value": false
              }
            ],
            "data": {
              "choice": "normal",
              "result": "failed",
              "decided": true
            },
            "resolveImmediately": true
          },
          {
            "type": "state.window",
            "operation": "select",
            "stateKey": "sherbet-overcool-window",
            "stopOnHandled": true,
            "conditions": [
              {
                "type": "state.exists",
                "stateKey": "sherbet-overcool-window",
                "activeOnly": true
              }
            ]
          },
          {
            "type": "action.attack"
          }
        ]
      }
    },
    "rmb": {
      "id": "ability.sherbet.rmb",
      "input": "rmb",
      "attackId": "attack.sherbet.rmb",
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
      "id": "ability.sherbet.counter",
      "input": "counter",
      "attackId": "attack.sherbet.counter",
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
              "duration": {
                "$ref": "attacks.counter.freezeDuration"
              },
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
                  "expansion": 0.55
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
  },
  "worldEffectModules": [
    {
      "type": "effect.spawn",
      "renderType": "weaponImage",
      "style": "snow-crystal",
      "color": "#8cddff",
      "scale": 1.9549999999999998,
      "angle": 0.5235987755982988,
      "rotationStateKey": "sherbet-crystal-motion",
      "rotationMs": 420,
      "rotationRadians": 1.0471975511965976,
      "idleAlpha": 0.4,
      "useHoldMs": 150,
      "useFadeMs": 350,
      "glow": 2
    }
  ]
}
