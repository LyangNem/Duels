{
  "worldEffectModules": [
    {"type":"effect.spawn","renderType":"weaponImage","style":"caged-ember-focus","scale":1.42,"angle":0,"x":0,"y":0,"alpha":0.66,"motionStateKey":"kines-weapon-action","motionMs":380,"motion":{"rotation":0.62,"travelX":0.34},"rotationStateKey":"kines-weapon-spin","rotationMs":450}
  ],
    id: "kines",
    name: "키네스",
    englishName: "Kines",
    title: "화염 술사",
    color: "#910101",
    classification: {style: 3, range: 0, role: 1},
    stats: {maxHealth: 1100, speed: 4, radius: 20, baseDamage: 100, difficulty: 4},
    desc: "스킬의 사용 방향에 따라 여러가지 마법진을 구사하는 화염 술사 캐릭터",
    tooltipSkills: [
      {key: "ALWAYS", name: "타오르는 불꽃", attack: "lmbExplosion", showCost: false, text: "지속시간 내에 다시 맞히면 화염 피해 중첩"},
      {
        key: "LMB",
        name: "화염구",
        attack: "lmbExplosion",
        costAttack: "lmb",
        text: "착탄 지점에서 폭발하는 화염구 발사", "effects": [{"values": [{"type": "damage", "text": "피해 {damage}"}, {"type": "burn", "text": "화염 {burnRate}/초 {burnSeconds}초"}]}]
      },
      {
        key: "RMB DRAG",
        condition: "위 방향 / 화염구 비행 중",
        name: "조작의 화염",
        attack: "controlExplosion",
        costAttack: "control",
        text: "날아가는 화염구 즉시 폭발. 폭발 범위와 피해 증가", "effects": [{"values": [{"type": "damage", "text": "피해 {damage}"}, {"type":"burn","text":"화염 {burnRate}/초 {burnSeconds}초"}]}]
      },
      {
        key: "RMB DRAG",
        condition: "왼쪽 방향",
        name: "기동의 화염",
        attack: "mobility",
        costAttack: "mobility",
        text: "이동 입력 방향으로 순간이동. 출발점과 도착점에서 폭발", "effects": [{"values": [{"type": "damage", "text": "피해 {damage}/타"}, {"type": "burn", "text": "화염 {burnRate}/초 {burnSeconds}초"}]}]
      },
      {
        key: "RMB DRAG",
        condition: "아래 방향",
        name: "방출의 화염",
        attack: "release",
        costAttack: "release",
        text: "주변에 화염 방출", "effects": [{"values": [{"type": "damage", "text": "피해 {damage}"}, {"type": "burn", "text": "화염 {burnRate}/초 {burnSeconds}초"}]}]
      },
      {
        key: "RMB DRAG",
        condition: "오른쪽 방향",
        name: "보호의 화염",
        attack: "protection",
        costAttack: "protection",
        text: "보호막을 얻으며 주변에 화염 방출", "effects": [{"values": [{"type": "neutral", "text": "보호막 최대 체력 {restoreMaxResourcePercent}%"}, {"type": "burn", "text": "화염 {burnRate}/초 {burnSeconds}초"}, {"type": "neutral", "text": "넉백(강)"}]}]
      },
      {key: "L-Shift", name: "작열의 화염", attack: "counter", text: "벽과 적을 관통하는 넓은 화염 방출", "effects": [{"values": [{"type": "burn", "text": "화염 {burnRate}/초 {burnSeconds}초"}]}]}
    ],
    attacks: {
      lmb: {
        id: "attack.kines.lmb",
        damageRatio: 0,
        cost: 200,
        cd: 450,
        range: 800,
        presentation: {color: "#910101"},
        modules: [
          {
            type: "delivery.projectile",
            speed: 18,
            radius: 14,
            damageOnTravel: false,
            collisionTargets: true,
            stateKey: "kines-fireball"
          },
          {type: "projectile.pierce", targets: false, walls: false},
          {type: "projectile.impact", authoritativeTerminal: true, attackIds: ["attack.kines.lmb-explosion"]},
        {"type": "mode.toggle","when": "on-delivery","stateKey": "kines-weapon-action","values": ["a","b"]}
        ],
        tags: ["평타"]
      },
      lmbExplosion: {
        id: "attack.kines.lmb-explosion",
        damageRatio: 1,
        cost: 0,
        cd: 0,
        range: 100,
        presentation: {color: "#910101"},
        modules: [
          {
            type: "delivery.area",
            shape: "circle",
            range: characterValue("attacks.lmbExplosion.range"),
            wallPolicy: "block",
            color: "145,1,1",
            renderType: "areaCircle"
          },
          {
            type: "status.apply",
            status: "burn",
            duration: 2000,
            data: {
              flat: 25,
              interval: characterValue("statusDefaults.burn.interval"),
              tickAtEnd: true,
              stackMode: "stack-count-source"
            },
            oncePerExecution: true
          }
        ],
        tags: ["평타"]
      },
      rmb: {id: "attack.kines.rmb", damageRatio: 0, cost: 0, cd: 0, range: 0, effectsOnly: true, modules: [], tags: ["스킬"]},
      control: {
        id: "attack.kines.control",
        damageRatio: 0,
        cost: 300,
        cd: 900,
        range: 0,
        effectsOnly: true,
        modules: [
        {"type": "mode.toggle","when": "after-attack","stateKey": "kines-weapon-action","values": ["a","b"]},{"type":"mode.toggle","stateKey":"kines-weapon-spin","when":"after-attack","values":["a","b"]}],
        tags: ["스킬"]
      },
      controlExplosion: {
        id: "attack.kines.control-explosion",
        damageRatio: 1.5,
        cost: 0,
        cd: 0,
        range: 150,
        presentation: {color: "#ff2d16"},
        modules: [
          {
            type: "delivery.area",
            shape: "circle",
            range: characterValue("attacks.controlExplosion.range"),
            wallPolicy: "block",
            color: "255,45,22",
            renderType: "areaCircle"
          },
          {
            type: "status.apply",
            status: "burn",
            duration: 2000,
            data: {
              flat: 25,
              interval: characterValue("statusDefaults.burn.interval"),
              tickAtEnd: true,
              stackMode: "stack-count-source"
            },
            oncePerExecution: true
          }
        ],
        tags: ["스킬"]
      },
      mobility: {
        id: "attack.kines.mobility",
        damageRatio: 0.5,
        cost: 600,
        cd: 900,
        range: 110,
        presentation: {color: "#b71313"},
        modules: [
          {
            type: "delivery.area",
            shape: "circle",
            range: characterValue("attacks.mobility.range"),
            wallPolicy: "block",
            color: "183,19,19",
            renderType: "areaCircle"
          },
          {
            type: "status.apply",
            status: "burn",
            duration: 2000,
            data: {
              flat: 25,
              interval: characterValue("statusDefaults.burn.interval"),
              tickAtEnd: true,
              stackMode: "stack-count-source"
            },
            oncePerExecution: true
          },
          {
            type: "movement.move",
            when: "after-attack",
            stateKey: "movement:kines-mobility",
            control: "input",
            distance: 280,
            duration: 1,
            replaceActive: true,
            collision: {passWalls: true, passEnemies: true},
            resolveOverlapOnEnd: true,
            onEndAttackIds: ["attack.kines.mobility-arrival"],
            tags: ["이동기"],
            presentation: {type: "dash-line", color: "255,60,30", width: 7, alpha: 0.5, duration: 120}
          },
        {"type": "mode.toggle","when": "after-attack","stateKey": "kines-weapon-action","values": ["a","b"]},{"type":"mode.toggle","stateKey":"kines-weapon-spin","when":"after-attack","values":["a","b"]}
        ],
        tags: ["스킬"]
      },
      mobilityArrival: {
        id: "attack.kines.mobility-arrival",
        damageRatio: 0.5,
        cost: 0,
        cd: 0,
        range: 110,
        presentation: {color: "#b71313"},
        modules: [
          {
            type: "delivery.area",
            shape: "circle",
            range: characterValue("attacks.mobilityArrival.range"),
            wallPolicy: "block",
            color: "183,19,19",
            renderType: "areaCircle"
          },
          {
            type: "status.apply",
            status: "burn",
            duration: 2000,
            data: {
              flat: 25,
              interval: characterValue("statusDefaults.burn.interval"),
              tickAtEnd: true,
              stackMode: "stack-count-source"
            },
            oncePerExecution: true
          }
        ],
        tags: ["스킬"]
      },
      release: {
        id: "attack.kines.release",
        damageRatio: 1.5,
        cost: 500,
        cd: 900,
        range: 190,
        presentation: {color: "#cf1717"},
        modules: [
          {
            type: "delivery.area",
            shape: "circle",
            range: characterValue("attacks.release.range"),
            wallPolicy: "block",
            color: "207,23,23",
            renderType: "areaCircle"
          },
          {
            type: "status.apply",
            status: "burn",
            duration: 2000,
            data: {
              flat: 25,
              interval: characterValue("statusDefaults.burn.interval"),
              tickAtEnd: true,
              stackMode: "stack-count-source"
            },
            oncePerExecution: true
          },
        {"type": "mode.toggle","when": "on-delivery","stateKey": "kines-weapon-action","values": ["a","b"]},{"type":"mode.toggle","stateKey":"kines-weapon-spin","when":"on-delivery","values":["a","b"]}
        ],
        tags: ["스킬"]
      },
      protection: {
        id: "attack.kines.protection",
        damageRatio: 0,
        cost: 1200,
        cd: 900,
        range: 95,
        effectsOnly: true,
        presentation: {color: "#ff3520"},
        modules: [
          {
            type: "delivery.area",
            shape: "circle",
            range: characterValue("attacks.protection.range"),
            wallPolicy: "block",
            targetRelations: ["enemy"],
            applyHitEffects: true,
            color: "255,53,32",
            renderType: "areaCircle"
          },
          {
            type: "status.apply",
            status: "burn",
            duration: 2000,
            data: {
              flat: 25,
              interval: characterValue("statusDefaults.burn.interval"),
              tickAtEnd: true,
              stackMode: "stack-count-source"
            },
            oncePerExecution: true
          },
          {
            type: "movement.knockback",
            target: "hit-target",
            direction: "away-from-source",
            distance: 220,
            speed: 16,
            oncePerExecution: true
          },
        {"type": "mode.toggle","when": "on-delivery","stateKey": "kines-weapon-action","values": ["a","b"]},{"type":"mode.toggle","stateKey":"kines-weapon-spin","when":"on-delivery","values":["a","b"]}
        ],
        tags: ["스킬"]
      },
      counter: {
        id: "attack.kines.counter",
        damageRatio: 2,
        cost: 0,
        cd: 500,
        range: 270,
        presentation: {color: "#b80d0d"},
        modules: [
          {
            type: "effect.spawn",
            renderType: "hitImpactRing",
            position: "source",
            r: 0,
            maxR: characterValue("attacks.counter.range"),
            color: "#910101",
            strokeAlpha: 1,
            lineWidth: 5.5,
            duration: 600,
            animation: true,
            damage: {
              attackId: "attack.kines.counter",
              hitMode: "expanding-ring",
              suppressHitImpactRing: true,
              oncePerExecution: true,
              module: {type: "delivery.area", shape: "circle", range: characterValue("attacks.counter.range"), wallPolicy: "ignore"}
            }
          },
          {
            type: "status.apply",
            status: "burn",
            duration: 2000,
            data: {
              flat: 25,
              interval: characterValue("statusDefaults.burn.interval"),
              tickAtEnd: true,
              stackMode: "stack-count-source"
            },
            oncePerExecution: true
          },
          {
            type: "movement.neutralize-knockback",
            target: "hit-target",
            targetRelations: ["enemy"],
            direction: "away-from-source",
            distance: 84,
            speed: 10,
            oncePerExecution: true
          },
        {"type": "mode.toggle","when": "after-attack","stateKey": "kines-weapon-action","values": ["a","b"]},
        {"type": "mode.toggle","when": "after-attack","stateKey": "kines-weapon-spin","values": ["a","b"]}
        ],
        tags: ["반격"]
      }
    },
    abilities: {
      lmb: {
        id: "ability.kines.lmb",
        input: "lmb",
        attackId: "attack.kines.lmb",
        trigger: {
          type: "trigger",
          event: "input.press",
          conditions: [
            {type: "input.slot", slot: "lmb"},
            {type: "entity.alive"},
            {type: "ability.pending-ready"},
            {type: "combat.can-act"}
          ],
          modules: [{type: "action.attack"}]
        }
      },
      rmb: {
        id: "ability.kines.rmb",
        input: "rmb",
        attackId: "attack.kines.protection",
        inputPolicy: {repeatWhileHeld: false, cardinalDragThreshold: 12},
        trigger: {
          type: "trigger",
          event: "input.press",
          conditions: [
            {type: "input.slot", slot: "rmb"},
            {type: "entity.alive"},
            {type: "ability.pending-ready"},
            {type: "combat.can-act"}
          ],
          modules: [
            {
              type: "action.attack",
              alternates: [
                {
                  attackId: "attack.kines.control",
                  conditions: [
                    {type: "aim.cardinal-is", direction: "up"},
                    {type: "projectile.attack-id-is", stateKey: "kines-fireball", attackId: "attack.kines.lmb"}
                  ]
                },
                {
                  attackId: "attack.kines.mobility",
                  conditions: [{type: "aim.cardinal-is", direction: "left"}]
                },
                {
                  attackId: "attack.kines.release",
                  conditions: [{type: "aim.cardinal-is", direction: "down"}]
                }
              ],
              fallbackConditions: [{type: "aim.cardinal-is", direction: "right"}]
            },
            {
              type: "projectile.detonate",
              requireExecuted: true,
              requireAttackId: "attack.kines.control",
              stateKey: "kines-fireball",
              attackId: "attack.kines.control-explosion",
              reason: "manual"
            },
            {
              type: "resource.restore",
              requireExecuted: true,
              requireAttackId: "attack.kines.protection",
              resource: "shield",
              recipient: "source",
              maxResourceRatio: 0.5,
              decayStartDelay: 1000,
              decayInterval: 1000,
              decayMaxHealthRatio: 0.1
            }
          ]
        }
      },
      counter: {
        id: "ability.kines.counter",
        input: "counter",
        attackId: "attack.kines.counter",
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
              ccRefAttackId: "attack.kines.counter"
            }
          ]
        }
      }
    },
    statusDefaults: {burn: {flat: 50, interval: 500}}
  }
