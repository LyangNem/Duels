{
  "id": "airi",
  "name": "아이리",
  "englishName": "Airi",
  "title": "정의의 집행자",
  "color": "#39758f",
  "classification": {
    "style": 9,
    "range": 0,
    "role": 1
  },
  "stats": {
    "maxHealth": 1200,
    "speed": 3.75,
    "radius": 20,
    "baseDamage": 100,
    "difficulty": 3
  },
  "desc": "권총 연사와 침묵으로 적을 제압하는 캐릭터",
  "tooltipSkills": [
    {
      "key": "LMB",
      "name": "정의의 권총",
      "attack": "lmb",
      "text": "권총 {burstCount}발 연사", "effects": [{"values": [{"type": "damage", "text": "피해 {damage}/발"}]}]
    },
    {
      "key": "RMB",
      "name": "전자식 수갑",
      "attack": "rmb",
      "text": "벽을 관통하는 전자식 수갑 투척", "effects": [{"values": [{"type": "neutral", "text": "넉백(중)"}, {"type": "silence", "text": "침묵 {v:attacks.rmb.modules.3.duration|seconds}초"}]}]
    },
    {
      "key": "L-Shift",
      "name": "테이저건",
      "attack": "counter",
      "text": "전방에 테이저건 발사", "effects": [{"values": [{"type": "damage", "text": "피해 {damage}"}, {"type": "silence", "text": "침묵 {v:attacks.counter.modules.1.duration|seconds}초"}]}]
    }
  ],
  "attacks": {
    "lmb": {
      "id": "attack.airi.lmb",
      "damageRatio": 1.5,
      "cost": 150,
      "cd": 360,
      "range": 850,
      "modules": [
        {
          "type": "delivery.projectile",
          "speed": 32,
          "radius": 13.5
        },
        {
          "type": "delivery.delayed-projectile-volley",
          "count": 2,
          "interval": 120,
          "aimMode": "live-source",
          "phaseKey": "airi-pistol-burst"
        },
        {
          "type": "mode.toggle",
          "when": "on-delivery",
          "stateKey": "airi-weapon-motion",
          "values": [
            "a",
            "b"
          ]
        },
        {"type":"mode.set","when":"on-delivery","stateKey":"airi-equipped-image","value":"service-pistol"}
      ],
      "tags": [
        "평타"
      ]
    },
    "rmb": {
      "id": "attack.airi.rmb",
      "damageRatio": 0,
      "effectsOnly": true,
      "cost": 400,
      "cd": 700,
      "range": 700,
      "modules": [
        {
          "type": "delivery.projectile",
          "speed": 26,
          "radius": 25,
          "applyHitEffects": true
        },
        {
          "type": "projectile.pierce",
          "targets": false,
          "walls": true
        },
        {
          "type": "movement.knockback",
          "target": "hit-target",
          "direction": "attack",
          "distance": 100,
          "speed": 14,
          "oncePerExecution": true
        },
        {
          "type": "status.apply",
          "status": "silence",
          "duration": 1000,
          "data": {
            "stackMode": "refresh-type"
          },
          "oncePerExecution": true,
          "onAppliedEffects": [{"type":"effect.spawn","renderType":"weaponImageEcho","position":"source","target":"source","duration":650,"presentationAuthority":"target","expansion":0.45,"imageAlpha":0.9,"imageConfig":{"renderType":"weaponImage","style":"airi-electronic-cuffs","scale":1.4,"color":"#39758f","angle":0.32}}]
        },
        {
          "type": "mode.toggle",
          "when": "on-delivery",
          "stateKey": "airi-weapon-motion",
          "values": [
            "a",
            "b"
          ]
        },
        {"type":"mode.set","when":"on-delivery","stateKey":"airi-equipped-image","value":"airi-electronic-cuffs"}
      ],
      "tags": [
        "스킬"
      ]
    },
    "counter": {
      "id": "attack.airi.counter",
      "damageRatio": 2,
      "cost": 0,
      "cd": 300,
      "range": 750,
      "modules": [
        {
          "type": "delivery.projectile",
          "speed": 36,
          "radius": 14
        },
        {
          "type": "status.apply",
          "status": "silence",
          "duration": 1500,
          "data": {
            "stackMode": "refresh-type"
          },
          "oncePerExecution": true,
          "onAppliedEffects": [{"type":"effect.spawn","renderType":"weaponImageEcho","position":"source","target":"source","duration":650,"presentationAuthority":"target","expansion":0.45,"imageAlpha":0.9,"imageConfig":{"renderType":"weaponImage","style":"airi-stun-device","scale":1.4,"color":"#39758f","angle":-0.35}}]
        },
        {
          "type": "movement.neutralize-knockback",
          "target": "hit-target",
          "direction": "attack",
          "distance": 84,
          "speed": 10,
          "oncePerExecution": true
        },
        {
          "type": "mode.toggle",
          "when": "on-delivery",
          "stateKey": "airi-weapon-motion",
          "values": [
            "a",
            "b"
          ]
        },
        {"type":"mode.set","when":"on-delivery","stateKey":"airi-equipped-image","value":"airi-stun-device"}
      ],
      "tags": [
        "반격"
      ]
    }
  },
  "abilities": {
    "lmb": {
      "id": "ability.airi.lmb",
      "input": "lmb",
      "attackId": "attack.airi.lmb",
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
      "id": "ability.airi.rmb",
      "input": "rmb",
      "attackId": "attack.airi.rmb",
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
      },
      "inputPolicy": {
        "repeatWhileHeld": false
      }
    },
    "counter": {
      "id": "ability.airi.counter",
      "input": "counter",
      "attackId": "attack.airi.counter",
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
            "ccRefAttackId": "attack.airi.counter"
          }
        ]
      },
      "inputPolicy": {
        "repeatWhileHeld": false
      }
    }
  },
  "worldEffectModules": [
    {"type":"effect.spawn","renderType":"weaponImage","style":"service-pistol","color":"#39758f","scale":1.4,"angle":-0.6,"motionStateKey":"airi-weapon-motion","motionMs":400,"motion":{"rotation":-0.7,"travelX":-0.25},"conditions":[{"type":"state.mode-is","stateKey":"airi-equipped-image","initial":"service-pistol","value":"service-pistol","expiresAfterMs":650,"expiredValue":"service-pistol","ageStateKey":"airi-weapon-motion"}]},
    {"type":"effect.spawn","renderType":"weaponImage","style":"airi-electronic-cuffs","color":"#39758f","scale":1.4,"angle":0.32,"motionStateKey":"airi-weapon-motion","motionMs":400,"motion":{"rotation":0.8,"travelX":0.49},"conditions":[{"type":"state.mode-is","stateKey":"airi-equipped-image","initial":"service-pistol","value":"airi-electronic-cuffs","expiresAfterMs":650,"expiredValue":"service-pistol","ageStateKey":"airi-weapon-motion"}]},
    {"type":"effect.spawn","renderType":"weaponImage","style":"airi-stun-device","color":"#39758f","scale":1.4,"angle":-0.35,"motionStateKey":"airi-weapon-motion","motionMs":400,"motion":{"rotation":-0.28,"travelX":-0.55},"conditions":[{"type":"state.mode-is","stateKey":"airi-equipped-image","initial":"service-pistol","value":"airi-stun-device","expiresAfterMs":650,"expiredValue":"service-pistol","ageStateKey":"airi-weapon-motion"}]}
  ]
}
