{
  "worldEffectModules": [
    {"type":"effect.spawn","renderType":"weaponImage","style":"moon-seam-pillow","scale":1.42,"angle":-0.45,"x":0,"y":0,"alpha":0.66,"motionStateKey":"nanamnang-weapon-action","motionMs":380,"motion":{},"alphaVariants":[{"alpha":0.48,"conditions":[{"type":"state.exists","stateKey":"nanamnang-sleep-heal","activeOnly":true}]}],"rotationStateKey":"nanamnang-weapon-action","rotationMs":410}
  ],
    id: "nanamnang",
    name: "나남낭",
    englishName: "Nanamnang",
    title: "졸린 아이",
    color: "#fbc7ff",
    classification: {style: 3, range: 0, role: 3},
    stats: {maxHealth: 1500, speed: 3.75, radius: 20, baseDamage: 200, difficulty: 1},
    desc: "자는것이 좋은 소녀 캐릭터",
    tooltipSkills: [
      {key: "LMB", name: "베개 휘두르기", attack: "lmb", text: "베개 휘두르기", "effects": [{"values": [{"type": "damage", "text": "피해 {damage}"}, {"type": "heal", "text": "적중 시 잃은 체력 {healPercent}% 회복"}]}]},
      {
        key: "LMB HOLD",
        name: "베개 투척",
        attack: "lmb",
        costText: "스테미나 {fullCost}",
        text: "베개 투척", "condition": "차징 최대", "effects": [{"values": [{"type": "damage", "text": "피해 {fullDamage}"}, {"type": "heal", "text": "적중 시 잃은 체력 {healPercent}% 회복"}]}]
      },
      {
        key: "RMB",
        name: "잘 자요",
        attack: "rmb",
        healAttack: "sleepHeal",
        text: "수면을 끝까지 유지하면 회복. 피격 시 회복 취소", "effects": [{"values": [{"type": "sleep", "text": "자체 수면 {sleepSeconds}초"}, {"type": "heal", "text": "잃은 체력 {healPercent}% 회복"}]}]
      },
      {key: "L-Shift", name: "깊은 잠", attack: "counter", text: "가까운 적에게 베개 내려치기", "effects": [{"values": [{"type": "damage", "text": "피해 {damage}"}, {"type": "sleep", "text": "수면 {sleepSeconds}초"}]}]}
    ],
    attacks: {
      lmb: {
        id: "attack.nanamnang.lmb",
        damageRatio: 0.75,
        cost: 200,
        cd: 384.6153846153846,
        range: 110,
        presentation: {color: "#fbc7ff"},
        charge: {
          duration: 300,
          gauge: true,
          previewAtFull: true,
          costMin: 200,
          costMax: 200,
          fullCost: 250,
          costTiming: "release",
          fullSpec: {
            damageRatio: 1,
            cd: 692.3076923076923,
            range: 600,
            modules: [
              {type: "delivery.projectile", speed: 31, radius: 14},
              {
                type: "projectile.presentation",
                kind: "projectile-style",
                style: {
                  type: "orb",
                  radius: characterValue("attacks.lmb.charge.fullSpec.modules.0.radius"),
                  strokeColor: "251,199,255",
                  fillColor: "255,232,255"
                }
              },
              {
                type: "resource.restore",
                when: "on-hit",
                resource: "health",
                recipient: "source",
                missingResourceRatio: 0.15,
                presentation: "none"
              },
              {type: "mode.toggle", when: "on-delivery", stateKey: "nanamnang-weapon-action", values: ["a", "b"]}
            ]
          }
        },
        modules: [
          {
            type: "delivery.area",
            shape: "sector",
            range: characterValue("attacks.lmb.range"),
            halfAngle: 1.1,
            wallPolicy: "block",
            contactType: "melee"
          },
          {
            type: "resource.restore",
            when: "on-hit",
            resource: "health",
            recipient: "source",
            missingResourceRatio: 0.15,
            presentation: "none"
          },
        {"type": "mode.toggle","when": "on-delivery","stateKey": "nanamnang-weapon-action","values": ["a","b"]}
        ],
        tags: ["평타"]
      },
      rmb: {
        id: "attack.nanamnang.rmb",
        damageRatio: 0,
        cost: 500,
        cd: 1000,
        range: 0,
        effectsOnly: true,
        modules: [
          {
            type: "state.window",
            when: "after-attack",
            stateKey: "nanamnang-sleep-heal",
            duration: 800,
            retainCompleteMs: 50,
            cancelOnDamage: true,
            data: {choice: "complete"},
            resolveDataKey: "choice",
            resolveAttackIds: {complete: "attack.nanamnang.sleep-heal"}
          },
          {
            type: "effect.spawn",
            when: "after-attack",
            renderType: "areaCircle",
            position: "source",
            range: 36,
            r: 36,
            maxR: 36,
            color: "251,199,255",
            fillAlpha: 0.08,
            strokeAlpha: 0.86,
            lineWidth: 2.5,
            durationFrames: 18,
            animation: true
          },
        {"type": "mode.toggle","when": "after-attack","stateKey": "nanamnang-weapon-action","values": ["a","b"]}
        ],
        tags: ["스킬"]
      },
      sleepHeal: {
        id: "attack.nanamnang.sleep-heal",
        damageRatio: 0,
        cost: 0,
        cd: 0,
        range: 0,
        effectsOnly: true,
        modules: [
          {
            type: "resource.restore",
            resource: "health",
            recipient: "source",
            missingResourceRatio: 0.7,
            presentation: "none"
          },
          {
            type: "effect.spawn",
            when: "after-attack",
            renderType: "healPulse",
            position: "source",
            r: 0,
            maxR: 50,
            color: "251,199,255",
            strokeColor: "251,199,255",
            fillColor: "251,199,255",
            durationFrames: 18,
            animation: true
          }
        ],
        tags: ["스킬"]
      },
      counter: {
        id: "attack.nanamnang.counter",
        damageRatio: 0.75,
        cost: 0,
        cd: 700,
        range: 130,
        modules: [
          {
            type: "delivery.area",
            shape: "sector",
            range: characterValue("attacks.counter.range"),
            halfAngle: 0.9,
            wallPolicy: "block",
            contactType: "melee"
          },
        {"type": "mode.toggle","when": "on-delivery","stateKey": "nanamnang-weapon-action","values": ["a","b"]}
        ],
        tags: ["반격"]
      }
    },
    abilities: {
      lmb: {
        id: "ability.nanamnang.lmb",
        input: "lmb",
        attackId: "attack.nanamnang.lmb",
        trigger: {
          type: "trigger",
          event: "input.press",
          conditions: [
            {type: "input.slot", slot: "lmb"},
            {type: "entity.alive"},
            {type: "ability.pending-ready"},
            {type: "combat.can-act"},
            {type: "state.absent", stateKey: "charge:primary"}
          ],
          modules: [{type: "charge.attack.start", stateKey: "charge:primary"}]
        },
        releaseTrigger: {
          type: "trigger",
          event: "input.release",
          conditions: [
            {type: "input.slot", slot: "lmb"},
            {type: "entity.alive"},
            {type: "state.exists", stateKey: "charge:primary"}
          ],
          modules: [{type: "charge.attack.release", stateKey: "charge:primary"}]
        }
      },
      rmb: {
        id: "ability.nanamnang.rmb",
        input: "rmb",
        attackId: "attack.nanamnang.rmb",
        trigger: {
          type: "trigger",
          event: "input.press",
          conditions: [
            {type: "input.slot", slot: "rmb"},
            {type: "entity.alive"},
            {type: "ability.pending-ready"},
            {type: "combat.can-act"}
          ],
          modules: [{type: "action.attack"}, {type: "status.apply", status: "sleep", duration: 800, requireExecuted: true, onAppliedEffects: [{"type":"effect.spawn","renderType":"weaponImageEcho","position":"source","target":"source","duration":560,"expansion":0.48,"imageAlpha":0.88}]}]
        }
      },
      counter: {
        id: "ability.nanamnang.counter",
        input: "counter",
        attackId: "attack.nanamnang.counter",
        trigger: {
          type: "trigger",
          event: "input.press",
          conditions: [
            {type: "input.slot", slot: "counter"},
            {type: "entity.alive"},
            {type: "ability.pending-ready"},
            {type: "combat.can-act"},
            {type: "source.property.falsy", property: "counterWindup"},
            {type: "counter.ready"}
          ],
          modules: [
            {
              type: "counter.execute",
              windup: 300,
              consumeState: "counter-ready",
              preview: {type: "preview.create", shape: "attack-shape"},
              cc: {type: "status.apply", status: "sleep", duration: 1200, oncePerExecution: true, onAppliedEffects: [{"type":"effect.spawn","renderType":"weaponImageEcho","presentationAuthority":"target","position":"source","target":"source","duration":560,"expansion":0.48,"imageAlpha":0.88}]}
            }
          ]
        }
      }
    }
  }
