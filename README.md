# DUELS 3.0 README — 작업 전 반드시 전체 정독

## 벨 반격기 대상 지정 — 3.0.0-character.426 (2026-11-30)

스킬과 같은 대상 주변 클릭 반경 80 및 아군 우선 판정으로 반격 대상을 지정. 기존 점선 원을 공유하고 선딜 중 대상을 잠근 뒤 유도탄 발사. 기존 피해·회복·CC 면역·벽 충돌 유지. 훈련장 로직과 기존 점선 원 및 선딜 회귀 검사. 실제 온라인 경기 미검증.

## 체리티 연막 은신 복구 — 3.0.0-character.425 (2026-11-29)

공용 장판 버프가 null 지속시간을 0ms로 변환해 체리티 연막 은신이 즉시 만료되던 문제 수정. 지속시간 미지정 장판 버프는 장판이 제거할 때까지 유지. 두 연막의 진입·은신·이탈·재진입·만료와 루네트 장판 회귀 확인. 실제 온라인 경기 미검증.

## 이동 중 회피 시간 표기 생략 — 3.0.0-character.424 (2026-11-29)

메인마드·페이즈·라임·시로의 이동기 지속 중 회피 5건을 ‘이동 중 회피’로 표시. 이동과 별개인 메라 모나와 가에의 무적 시간, 다른 효과 시간 및 전투 동작 유지. 전체 호버 렌더와 배포 구조 검사.

## 캐릭터 호버 설명 전수 출력 검수 — 3.0.0-character.423 (2026-11-29)

출시 순서의 69명 설명을 출력해 본문·조건·피해·회복·상태·비용·파생 단계·소환수 문구를 확인. 티냐 발동/그리기 구분, 레이카 투척/강하/검기 수치와 중복, 샤베트 일반/성공 조건, 루네트 지대/독/재생 및 착탄 회복, 프릴 반격 피해, 카논 외 공용 단계 분류, 로온 발당 표시, 자동 효과의 중복 비용을 보완했다. 소환수 체력/이동속도와 행동 설명을 분리하고 재생/CC 면역에는 공용 상태 색상 사용. 전투 데이터 변경 없음. 전체 호버 생성·단계/입력/소환수 검증, 대표 수치 및 색상 회귀, 전투 데이터 비교와 빌드 검증 시행. 브라우저 실행 파일 누락으로 실제 화면 확인은 미실시.

## 시안 기준 기술 효과 행 보완 — 3.0.0-character.422 (2026-11-29)

캐릭터 호버 설명에 직접 적용되는 상태이상 지속시간 및 넉백 강도 표시를 보완. 명시된 조건부 효과는 우선하고 단순 직접 효과는 실제 모듈에서 가져옴. 피해 → 무력화 넉백 → 기타 효과 → 회복 → 비용 순서를 적용. 대상: CharacterDescriptionService.js. 69명 설명 및 대표 상태/단계 검사, 빌드 및 배포 검증. 브라우저 검증 미실시.

## 기술 단계 묶음과 상태이상 설명 검수 — 3.0.0-character.421 (2026-11-29)

부모 LMB/RMB가 있는 inlineStages를 그 기술 아래 1·2·3단계 효과로 표시. 기절 등 시간 누락, 조건/대상, 감속 적용 방식, 넉백 강도, 회복량 보완. 실제 수치 참조 및 시안 효과행 사용. 대상: CharacterDescriptionService 및 캐릭터 tooltipSkills. 69명 렌더, 단계 그룹, 상태이상 수치 표본, 전투 데이터 동등성, 빌드/배포 검증. 브라우저 검증 미실시.

## 시안 13 기술 표기와 고유 효과 색상 — 3.0.0-character.420 (2026-11-29)

기존 UI 배치 유지. 시안 캐릭터의 조건 및 효과 묶음 보완, 시안과 수치가 다른 경우 최신 게임 데이터 참조 유지. tooltipKeywords로 고유 효과에 캐릭터 색상, 일반 CC는 StatusPresentation 색상 사용. 대상: CharacterDescriptionService 및 캐릭터 설명 데이터. 69명 렌더링, 고유 효과 표시, 전투 데이터 동등성, 배포 구조 검증. 브라우저 시각 검증 미실시.

## 나머지 캐릭터 호버 설명 통일 — 3.0.0-character.419 (2026-11-29)

시안 미적용 59명의 기술 설명을 행동 중심 본문, 필요한 조건, 별도 효과로 재작성. 기존 수치 참조, 입력, 기술명, 전투 데이터 및 설명 본문 밝기 유지. 대상: src/data/characters 내 59개 tooltipSkills. 69명 설명 렌더 및 전투 데이터 비교, 구조 검사. 브라우저 시각 검증 미실시.

## 호버 설명 작성 방식과 밝기 — 3.0.0-character.418 (2026-11-29)

시안 13의 10명 기술을 행동 중심 본문·조건·효과·비용으로 작성. 실제 참조 사용 및 전투 변경 없음. 호버 공통 렌더러에서 중복 피해 표현과 가운데 점 정리, CSS에서 기술명보다 본문을 밝게 표시. 대상: 10명 tooltipSkills, CharacterDescriptionService.js, game.css. 69명 설명 생성 및 참조, 구조, 디라 회귀 검사. 시안 밖 개별 문구 전수 재작성 및 브라우저 시각 검증 미실시.

## 루네트 장판 외곽선 팀 색상 — 3.0.0-character.417 (2026-11-29)

평타·스킬 장판의 고정 외곽선 색을 공용 팀 색상 모드로 전환. 채움색과 전투 판정 유지. 대상: lunet.js. 루네트·온라인 장판 회귀 및 빌드 검사. 브라우저 시각 검수 미실시.

## 캐릭터 카드 호버 설명 정리 — 3.0.0-character.416 (2026-11-29)

기존 카드 호버를 유지하며 기술·조건·효과·스테미나를 분리하고 좁은 화면에서 1열 적용. 소환수 정보는 별도 영역, 긴 설명은 카드 위 휠로 스크롤. 기존 참조·분류 유지, 디라 구조화 효과 적용, 전투 변경 없음. 대상: CharacterDescriptionService.js, CharacterTooltip.js, game.css, dira.js. 69명 렌더링·구조 및 빌드 검사, 실제 브라우저 화면 미검증.

## 디라 식재료 소모량 변경 — 3.0.0-character.415 (2026-11-29)

식재료 투사체 적중 시 소모량 0.5개 → 1개. 평타 획득량, 보관 한도, 조리 시간, 회복 배율 유지. 대상: dira.js, test-dira411.cjs. 적중·조리·회복 회귀 및 빌드 검사. 브라우저 대전 미실시.

## 나남낭 수면 회복 기준 변경 — 3.0.0-character.414 (2026-11-29)

나남낭 스킬 수면 종료 회복을 최대 체력의 70%에서 잃은 체력의 70%로 변경. 설명도 같은 기준으로 수정. 대상: nanamnang.js, test-balance404.cjs. 빌드·문서 및 밸런스 회귀 검사. 브라우저 대전 미실시.

## 증강 공용 동작과 버터 빙수지대 포획 수정 — 3.0.0-character.413 (2026-11-29)

독의 재적용 시 피해 주기 유지, 진행형 평타 벽관통과 사거리 동기화, 부활/최후의 발악은 치명타당 하나만(발악 우선). 등가교환·분산 투자 비용을 클릭/드래그/모드 유지 비용과 예산에 반영하고 스테미나 부족분만 체력으로 대납. 표적별 발사 및 단계별 탄속·크기와 판정 보정. 마법진은 시전 확정 피해 배율 전달.
온라인 피해 확정 시 소환수를 포함한 실제 공격 주체와 연결 공격 실행 기록 사용. 흡혈의 상태 피해는 로컬/온라인 동일, 피해 0인 확정 적중에는 공격방어 적용. 독은 양의 체력 피해 필요. 평타에서 이어진 적중에 스턴샷의 평타 출처 보존. 힐링은 획득 이전을 소급하지 않고 기본 자연회복이 없는 소환수에도 적용. 부활 시 빈사 증강 재평가. 가시갑옷은 치명타에도 반사.
버터 경로 사전 계산이 지오핀의 식별자를 사용해 로온 장판에 실제 지오핀을 미리 포획하던 문제 수정. 실제 탑승자 이동은 장판과의 판정을 유지.
검증: 생성 runtime 회귀, 독 재적용·발악 우선·가시갑옷 치명타·등가교환·체력 차징·관통·범위·힐링·스턴샷 연결타·빙수지대. 독립 2 runtime의 공격 스텝, 소환수 적중, 피해 0 공격방어, 화염 흡혈, 티냐 마법진 피해 검증. 실제 브라우저/WebRTC 미실시.


## 디라 재료 게이지10칸 수정 — 3.0.0-character.412 (2026-11-29)

411에서0.5개 단위를 표시하려고20칸을 유지한 UI 불일치 수정. segmented segments를1~10의10칸으로 변경. 보관량10·획득량1·소모0.5·회복효율/조리효과 유지. 기존test-dira408의칸수 기대값10으로 갱신. 실제조리/투척/독립2runtime 온라인 회귀 및 test-dira411 반개소모/조리검사 통과. 실제브라우저 플레이 미실시.


## 디라 식재료 수량 절반·개당 효율 두배 — 3.0.0-character.411 (2026-11-29)

재료보관20→10, 평타적중획득2→1, 반격획득2→1, 식재료투척 적중소모1→0.5, 조리최대10→5, 음식합산최대10→5. 식재료 아군회복10→20%, 조리음식의 재료당 체력10→20%·스테미나20→40%. 스테미나비용/공격피해/기절시간/공간크기/투사체속도는 유지. 재료게이지는20개의반칸단위(0.5~10)로 남은 반개도 표시.
반개 재료/반단계 음식이 로컬상태·대상선택·Ability/Attack execution·duel-action·온라인수신·스냅샷·호게이지에서 Math.floor로 손실되지 않도록 Cooking 수치만 소수유지. 소비모듈 하한1 제거·기본소비값1은 보존하고 디라데이터가0.5를 명시. 새캐릭터ID예외 없음.
검증: 실제평타획득1·식재료아군적중200회복/0.5소모·스냅샷반개유지·반개조리500ms·자기투척0.5메타유지/최대체력10%·스테미나20%회복·용량상한 확인. 기존조리408회귀 기대값을반으로갱신하고 독립2runtime의1.5개음식 투척/회복·넉백 확인. test-dira408/test-dira411/test-weapon-updates 통과. 실제브라우저 플레이 미실시.


## 인투 반격 저격탄 크기 누락 수정 — 3.0.0-character.410 (2026-11-29)

407에서 sniper만14.7로 키우고 별도 sniperCounter는10으로 남긴 누락 수정. 반격기 delivery.projectile.radius를 attacks.sniper.modules.0.radius의 공용 $ref로 연결해 첫 발과 이후 전환 저격탄이 동일14.7을 사용. 피해/소모/탄속/효과 유지.
검증: 실제 반격 입력→300ms선딜→첫발의 render/collision radius 및 hitRadius14.7, 이후 sniper 발사도14.7 확인. 신규test-intu410 및 기존test-balance407 검사 통과. 실제 브라우저 플레이 미실시.


## 셰리나 평타/반격 진행형 직선 공격·아이리 권총 재디자인 — 3.0.0-character.409 (2026-11-29)

셰리나 LMB/반격 delivery.projectile·projectile.impact를 제거하고 샤베트와 동일한 effect.spawn progressRect + progressive-rect 실제타격 사용. 평타1개/반격3방향(±27도와중앙). 반폭10·최대798·250피해·평타차징700ms/159.6~798/비용100~200 유지. 진행속도3000(샤베트 평타와동일), 벽관통 유지. 잔향은 독립 field.area attack-path로 생성하여 방패의 첫타격 방어와 별개로2500ms 유지·폭18·500ms당150 및 반격잔향 CC 유지. 최근3경로 더블링·폭45/3800ms 유지. 과거 투사체 guard접촉점 단축 경로를 새공격에 사용하지 않으며, 직선 잔향은 공격범위 전체에 남는다.
공용 effect.spawn.syncRangeFromAttack: 차징으로 확정된 공격사거리에 진행효과·판정·지속시간·클리핑범위를 맞춤. 공용 preview는 중첩delivery.area의 효과 각도오프셋과 사거리동기화 반영. 공용 field.area anchorMode:attack-path는 공격 확정사거리/각도로 기존 point 필드 생성·위임AttackSpec·최근경로 보존·네트워크 프레젠테이션 재사용. 별도 캐릭터서비스/ID분기 없음.
아이리 service-pistol은 인투의 슬라이드/하부프레임/방아쇠울 레이어를 참고해 짧은총몸·더곧은그립·상단각진캡/그립홈으로 독립정의. 캐릭터색 계열 레이어와 밝은외곽 유지, 인투형상 자체는 변경없음. 임시벡터 래스터 비교에서 그립밖으로나간 선을 안쪽으로 보정. 실제 브라우저 플레이 미실시.
검증: 실제 진행타격 도달전피해0/도달후250·벽관통·차징0/50/100% 효과와미리보기 동일·리안방패 첫타격0피해/잔향생존/방어종료뒤잔향150·RMB더블링·반격3방향효과/미리보기각도 동일. 독립2runtime 실제차징입력/릴리스·투사체0/잔향복제/피격자권위250피해 확인. 기존 투사체 guard공용검사는 합성fixture로 보존하고 셰리나전용 옛투사체검사 대체. 전체84개 회귀 스크립트 통과.


## 디라 스토브 제거·직접 조리 리워크 — 3.0.0-character.408 (2026-11-29)

평타 프라이팬 판정반경16→40·표시18→45, 식재료 판정반경12→30(+150%, 기존의2.5배). 식재료만 벽관통. 적중 식재료1→2, 재료보관5→20. 완성요리는 기존10단계 최대 유지, 1회 최대10개·남은 단계만큼 재료를 조리. 기존 스토브 데이터·소환수설명·투입/회수 처리·미사용 등록 제거.
RMB: 자신/아군 조준 시 기존음식 투척(비용100 유지), 빈곳 조준 시 스테미나0·500ms 자기기절 후 조리. LMB는 음식보유와 관계없이 프라이팬. 기존음식이 있으면 합산하고10단계에서는 조리 입력 차단·재료/기절/비용 소모 없음. 요리 단계당 최대체력10% 유지, 최대스테미나10→20%. 음식섭취는 실제받는 플레이어를 source로 공용 delivery.area+movement.knockback/TriggeredAttackService 조합 실행: 반경190·거리240·속도20·벽차단(강한넉백 미지정 초기값). 아군섭취도 해당아군 주위의 적에게 넉백, 자신/아군 피해없음.
공용 CookingService에 canCook/startCooking/finishCooking/mealCapacity 및 pending 조리개수 추가; 기존 Ability의 status.apply·timing.delay로 기절/완료 구성, 자기기절이 스스로 조리예약을 취소하지 않도록 interruptOnForcedMovement:false 사용. 송신확정 target/count를 기존 패킷으로 재생하고 음식회복/섭취넉백은 받는대상 권위에서1회 적용. 사망 시 pending 조리 정리.
검증: 실제입력→적중식재료2·20개상한·스테0 조리/자기CC면역중500ms기절·499ms미완료/500ms완료·합산3+4=7·잔여3개만사용/최대10차단·음식보유LMB프라이팬·RMB자기520ms상승낙하/회복·벽너머아군투척/회복/받는대상중심넉백. 독립2runtime 온라인 패킷교환으로 stale 음식개수에서도 투척재생·회복1회·상대권위 넉백·조리기절/완료 확인. 실제 브라우저 플레이 미실시.


## 밸런스·폭약 최소대기·아이리 권총·방패 벽 판정 — 3.0.0-character.407 (2026-11-29)

메인마드 평타반폭40→56(+40%). 인투 sniper반경10.5→14.7(+40%). 레테 평타비용350→250. 루네트 평타250→350·스킬500→600. 아이리 평타cd500→240ms(2발 사이120ms 유지)·탄반경10→13.5(+35%)·스킬비용500→400. 독립service-pistol 벡터 실루엣: 각진 짧은 슬라이드·경사진 그립·방아쇠울/슬라이드홈으로 인투pistol과 구분. 게레타 미적중 자기기절400~1200→200~800ms, 스킬반폭48→72(+50%). 하푸푸 초당소모400→300. 델트루브 스킬비용400→500.
테르디온3공격 fuse.arrivalDelay=500 설정. 기존 비행 잔여도화선에500ms 추가하며 최대사거리에서도500ms 대기; 지근거리 스킬 약963ms. 지연취소·착탄게이지·폭발 예약은 기존 remainingFuse 참조 유지. 설명에0.5초 추가대기 참조.
리안 guard.wallPolicy block 명시. 공용 AttackGuardService.blockingGuard의 방향성 hitscan/direct 분기 전 방패→공격발생점 벽가시성 검사 추가: block 방패가 벽너머 공격을 방향만으로 막던 원인 보완. 투사체는 발사자가 아닌 실제접촉점을 검사. 사이엔·셸로 기존block정책과 공통 처리. 새캐릭터별 서비스 없음.
검증: 모든수치·게레타0/중간/최대기절·테르디온3종근/중/최대사거리 실제예약+500ms·3방패 열린경로방어/벽사이방어실패·권총정의검사. 기존 밸런스 기대값 및 분리VM의 빈벽목록 fixture 갱신. 실제 브라우저 플레이 미실시.


## 벨 스킬 선택 점선원의 은신 노출 — 3.0.0-character.406 (2026-11-29)

AbilityTargetRangePresentationService.draw가 target.hidden만 확인해 stealth 버프의 적 위치를 원으로 노출. 기존 ConditionalTargetLinkPresentationService와 같은 StealthPresentationService.state(source,target).hideWorldUi를 사용해 숨겨진 대상의 점선원 생략. 아군 은신/발각·임시노출 상태는 기존 공용 판정 유지. 선택 우선순위/스킬 수치·실행 변경 없음.
검증: 실제 점선원 렌더 호출로 일반적1개→적은신/페이드중0개→아군은신1개→은신해제1개 확인. 실제 브라우저 플레이 미실시.


## 아이리 무피해 수갑 저스트 회피 침묵 — 3.0.0-character.405 (2026-11-28)

원인: effectsOnly+applyHitEffects인 적 투사체가 아군지원 onHit 직접호출 분기에 진입해 JustDodgeService/피격자 권위 판정 전 침묵·넉백 적용. 지원분기는 비적대만 사용하고, 적 무피해 투사체는 기존 hitTarget→AttackHitTriggerService→DamagePipeline의 contactOnly/confirmContact를 사용. 피해0 유지하며 저회/무적/방어·권위 접촉 확정 후 onHit 실행. 아이리 별도 예외분기 없음.
검증: 실제 수갑 정상적중 피해0·침묵/넉백, 저회성공·무적중 침묵/넉백0, 반격기 정상피해200·침묵 및 저회시 모두0. 수정전404runtime에서 동일검사 실패 재현. 실제 브라우저 플레이 미실시.


## 밸런스12항목·벨 우선선택/티냐 줌/하푸푸 벽내 공격 — 3.0.0-character.404 (2026-11-26)

메라모나 평타비용300→250. 슈비 LMB탄반경8→10.4·RMB/반격9→11.7(+30%). 리안 반격사거리172.9→242.06·반폭45→63(+40%,표시참조동일). 나남낭 평타/완충 잃은체력회복15→20%, 스킬 잃은체력60%→최대체력70%. 헤브 최대스테미나 회복50→35%. 후리 반격5타 각100→75. 라티스 평타225→180. 레나 일반/강화스킬비용300→400.
벨 target.select relationPriorityFirst 옵션: 클릭반경에 포함된 적보다 아군의 관계순위를 거리보다 먼저 적용; 동일관계는 최근거리 유지. 티냐 카메라 템플릿 편집/발동 스케일에 baseScale을 보정해 zoom0.8에서51이63.75로 커지던 현상 수정; 화면고정위치 변환은 유지. 하푸푸 벽통과버프 활성 중 회피→벽겹침 공격이 출구까지 대기하던 공용큐를 우회(이동기 자체 defer계약은 유지).
검증: 실제벨 더멀리있는 아군 우선유도, 하푸푸 벽내+회피 공격 즉시100/대기큐0, 티냐 기본마법진 발동반경51 검증. 수치·크기·회복기준 참조 검사. 실제 브라우저 플레이 미실시.


## 난이도·루네트 반격 아군 착탄 회복/자기 투척 — 3.0.0-character.403 (2026-11-25)

아이리 난이도2→4·게레타3→5. 루네트 칵테일 착탄 시 아군/자신 즉시50회복 추가(적착탄50·독50·기존재생100 유지). target-volley의 명시적self관계 허용 및 targetEntityId 전달. delivery.projectile.selfArc 설정은 자기 위치 투척에서 기존 ScriptedProjectileMotionService anchored-arc(디라 음식과 동일)를 사용해520ms/높이96으로 상승낙하. finishReason 선택옵션으로 일반 target-point 착탄 파이프라인 실행. 공격 재생으로 원격도 같은 설정 생성, 신규 캐릭터ID 예외 없음.
검증: 반격 대상에 자신 추가·투사체 중간 높이96·착탄 전회복0·520ms착탄50회복/재생100 확인. 아군도착50회복·적피해/독 유지 검사. 실제 브라우저 플레이 미실시.


## 루네트 독 피해/소모 조정·반격 착탄 피해 — 3.0.0-character.402 (2026-11-25)

평타·스킬·반격의 고정 독100→50(-50%), 재생100 및 지속시간 유지. 평타비용350→250·스킬600→500. 반격 cocktailBurst에 damageRatio0→0.5 및 effectsOnly=false로 착탄 적 피해50 추가. 기존 공용 범위의 비적대 applyHitEffects 분기로 아군/자신 피해 없이 재생·취기 유지. 설명에 피해/회복 별도 참조 및 반격 착탄50 표시. 새로운 전용 실행코드 없음.
검증: 실제 칵테일 투척→착탄 적50·독50, 아군 착탄 피해0·재생100 및 회복동작 유지, 공용 설명 참조 확인. 평타/스킬 독50·재생100과 독립3runtime 독50·재생100 회귀 확인. 실제 브라우저 플레이 미실시.


## 키 스킬 발동 클릭의 평타 중복 — 3.0.0-character.401 (2026-11-20)

예고장 발동으로 field가 지워진 뒤 같은 좌클릭 홀드가 평타 fallback으로 재실행되는 원인 수정. 키 LMB에 기존 blockRepeatWhen(ki-rmb-followup-lock) 정책 추가. PointerHoldInputService.update에서도 눌림 이후 생긴 차단 상태를 감지해 버튼 해제까지 latch. 일반 평타 홀드 연사는 유지하며 새 클릭은 정상 작동. 기존 공용 입력 정책 재사용, 키 전용 서비스 없음.
검증: 실제RMB→500ms준비 후LMB홀드→선딜/차단상태 만료 후까지 평타 추가발사0, 해제후 새클릭 평타 발사 확인. 수정 전runtime 동일 검사 실패 재현. 실제 브라우저 플레이 미실시.


## 게레타 온라인 차징 스킬 피해 누락 — 3.0.0-character.400 (2026-11-07)

원인: ChargedAttackService.release가 실제 AttackService.execute의 attackResult를 런타임 context에 연결하지 않아 ability-release.executionSequence가null. 수신측은0번 공격 복제본의 선딜을 대기하고, 발신측은 실제N번 공격의 delivery windup commit을 송신해 키 불일치·피격자 권위 타격 미실행. 일반 훈련장에서는 발생하지 않아 기존 단일runtime검사로 누락.
수정: charge release에 attackResult:context·executionSequence·networkAttackAdjustments·abilityUseId 전달. 기존 공용 공격 결과/복제 계약 사용. 차징 수치/소모/미스기절/다른 입력 변경 없음. 같은 차징 릴리스의 번호 누락도 공용 경로에서 보완.
검증: 독립2runtime 실제온라인 입력→릴리스패킷→선딜commit→피격자 체력 경로에서 탭200·완충800 확인. 수정 전399runtime로 같은 검사가 실제 번호 누락 재현, 수정 후 통과. 실제 브라우저 플레이 미실시.


## 루네트·게레타·아이리 조정 — 3.0.0-character.399 (2026-11-06)

루네트 평타 투척650→422.5·스킬700→455(-35%), 장판 반경/전체 대상 반격 유지. 게레타 스킬 최대피해600→800(50단위 유지), 최소피해200/최소비용200 유지·최대비용350→650. 기존 메인마드 charge.costTiming=during-charge와 staminaRegenDuringCharge=false 재사용: 시작200 소모 후1.5초간 추가450 실시간소모, 릴리스 중복소모 없음. 일반RMB 설명 제거하고 RMB HOLD만 유지. 아이리 평타 탄당100→150, 스킬비용400→500·침묵750→1000ms.
검증: 실제 게레타 포인터 누름/중간/완충200·425·650누적소모 및 release 추가소모0, 실제 최소200/최대800 피해·50단위, 아이리2발 각150/침묵1초, 설명/루네트 투척거리 확인. 기존검사 기대값 갱신. 실제 브라우저 플레이 미실시.


## 가변 피해50단위 — 3.0.0-character.398 (2026-11-06)

최종 사용자 정정에 따라 게레타 최대500 변경 취소, 기존200~600 유지. 게레타 스킬200~600·메인마드 평타200~600·하츠하츠 평타150~450을50단위 내림 계단으로 변경. charge.damageRatio.step 공용 설정 재사용, progressScale.damageRatio.step도 같은 계산 지원. 비용/사거리/차징시간/그외 수치 유지. 신규 검사에서101개 진행률별 실제 공용 계산과 모든50단위 단계/최소최대 보존 확인.


## 루네트 독 피해 주기 안정화 — 3.0.0-character.397 (2026-11-06)

겹친 highest 독이 출처별 nextTick을 갖고 있어 우선 효과 변경 시 피해 위상이 달라지는 원인 수정. CCService.add에서 동일 간격의 겹친 우선순위 DOT는 기존 피해 시계에 합류. 신규 효과 적용 전 과거 틱은 지급하지 않으며 refresh-source의 기존 주기 보존과 최고 피해 우선 선택은 유지. 독이 완전히 끝난 뒤 새로 부여되면 새 주기 시작. 루네트 수치/재생/장판 지속시간 변경 없음.
검증: 서로 다른 시점의 독 부여, 강한 독 전환·만료, 반복 접촉 갱신, 다중 신규 출처에서 1초 간격과 중복 피해 없음 확인. 기존 루네트384/385 및 독립3runtime 네트워크 검사 통과. 실제 브라우저 플레이 미실시.


## 밸런스17항목·피해/비용 표시 — 3.0.0-character.396 (2026-11-06)

최신 사용자첨부 계열395를 기준으로 반영. 루네트 체력1300→1100, 평타 장판/독/재생 및 취기3→2초, 스킬 장판/독/재생 및 취기5→3초·틱당150→100. 스킬 범위 감소 미지정값은 반경220→176(-20%)으로 설정; 투척거리700 유지. 반격 효과는 유지.
게레타 rmb 비용400~600→200~350, 피해200~500→200~600. 일반RMB는 costText로 실제costMin200만 표시, RMB HOLD는 기존 공용 범위 비용200~350 표기 유지. 회색#bcbcbc/차징·사거리·미스기절 유지.
아이리 평타비용250→150, 수갑반경18→25·침묵500→750ms. 라티스 평타비용150→200·체력1300→1200. 테르디온 스킬비용800→650·폭발 중심600/중간400/외곽200→450/300/150(직격200 유지). 모든 테르디온 공격 설명은 직격/폭발최소~최대 공용 참조로 변경:평타150/100~300·스킬200/150~450·반격150/100~300. 지오핀 버터 이동속도1200→1800(+50%).
검증: 실제 아이리/게레타/루네트·라티스 적중·회복·독/재생 지속, 테르디온 공용파이프라인3단계 실제피해, 공용설명 비용·피해렌더 확인. 버터 경로/벽관통/운반·네트워크 복제 기존검사. 이동좌표 검증은 새속도의 부동소수점 오차에 대해1e-6 허용오차 적용(게임코드 변경 없음). 전체72개 회귀 검사에서 남아 있던 버터1200 기대값을1800으로 갱신 후 재통과. build/docs/check/verify/구문/최종ZIP의 소스·runtime·회색/CRC·저장 후 동일성 확인. 실제 브라우저 플레이 미실시.
대상: lunet/gereta/airi/latis/terdion/geopin/회귀/README/PATCH LOG/관련설계문서/project.json/DIVIDE TASKS/생성runtime.


## 게레타 스킬 피해200~500 — 3.0.0-character.395 (2026-11-06)

사용자 재첨부389를 회색으로 수정한394를 기준으로 작업. 엑슬래시·롱 엑슬래시 피해300~750→200~500. 기본피해150은 유지하고 rmb damageRatio 및 차징 from/to만4/3~10/3으로 변경. 평타150·반격300·회색#bcbcbc·차징시간/범위/소모/자기기절/미리보기 유지. 설명은 기존 min/max 피해 참조로 자동 반영.
검증: 실제 스킬 최소200/최대500 적중 회귀, 기존 차징·미스 기절·선딜 미리보기·반격 판정 유지. build/docs/check/verify/구문 및 최종ZIP의 소스·runtime·회색/CRC 확인.
대상: gereta/test-gereta388/docs GERETA/README/PATCH LOG/project.json/DIVIDE TASKS/생성runtime.


## 첨부389 원본의 게레타 회색 직접 수정 — 3.0.0-character.394 (2026-11-05)

사용자가 재첨부한 Duels (2).zip 검사 결과389버전이며 소스와runtime 모두#526b3f로 확인. 이 첨부파일 자체를 기준으로 게레타를#bcbcbc로 변경하고runtime 재조립. 다른 캐시 보완·단일HTML 변경은 포함하지 않음. 전투 수치/입력/미리보기 유지.
검증: 배포ZIP의 gereta.js와runtime.js에 회색 존재·옛초록색 없음·생성runtime 일치·69명등록·문서·구문·ZIP CRC/저장후동일성 확인.
대상: gereta/생성runtime/README/PATCH LOG/project.json/DIVIDE TASKS.


## 게레타 차징·선딜 미리보기/도끼 크기 — 3.0.0-character.389 (2026-11-05)

우클릭 charge.preview 활성화로 차징 중180→325 실제 범위 미리보기. 기존 delayed delivery.area에 previewDuringDelay 선택옵션을 추가해 릴리스 시 확정 차징 AttackSpec으로 공용 AttackPreviewService를 만들고350ms 선딜동안 유지. preparedAttack/liveTracking으로 차징값·위치·실시간 조준을 보존하고 해당 delivery 실행 또는 기존 선딜 취소 경로에서 제거. 선택옵션을 사용하지 않는 다른 공격 변화 없음. 반격 투사체 반경18→36, 표시 반경은 같은 값 참조로 통일. 새 캐릭터 전용 모듈 없음.
검증: 실제 포인터 차징 시작/절반/완충 미리보기180/252.5/325, release 이후350ms 유지·이동/조준 추적·타격시 제거·기절 취소시 제거. 반격 판정/표시 반경36 일치. 기존388 공격·차징/미스 자기기절, 아이리·벨·사거리 회귀와 build/docs/check/verify/구문/ZIP CRC 검사. 실제 브라우저 시각검수 미실시.
대상: gereta/AttackModuleService/test-gereta389/docs GERETA/README/PATCH LOG/project.json/DIVIDE TASKS/생성runtime.


## 게레타 추가·벨 홀드1초 — 3.0.0-character.388 (2026-11-05)

벨 평타 charge.duration1500→1000ms. 게레타 gereta/Gereta: 단련된 나무꾼, 체력1200/보통4/차징형 근거리 딜러. 색·난이도 미정 초기값 올리브#526b3f·3. 평타150/사거리225/스테미나200/쿨500ms 부채꼴. 엑슬래시350ms 선딜 후 전방 직사각 타격. 최대1.5초 홀드로 피해300→750/사거리180→325/스테미나400→600/미적중 자기 기절400→1200ms 선형 증가. 스킬 쿨800ms. 반격 도끼300피해/사거리700/탄속28/반경18/공용300ms선딜·무력화넉백84. 미지정 수치는 초기값으로 기록. 기존 공용 벡터 경로 형식으로 woodcutter-axe 무기 형상 추가·공용 회전.
공용 확장: 기존 after-delivery 훅에 recipient source인 status.apply 허용, AreaAttackService가 해당 전달의 hits와 원격예측 접촉수를 전달해 delivery.hit-count-lte 조건 제공. 원격 미러는 자기CC를 중복 적용하지 않음. 빗나감은 전달 시점 적중 결과로 판정하며 원격예측 접촉도 적중으로 인정(피격자 권위의 뒤늦은 저회 확정에 따른 자기기절 재판정은 없음). 기존 ChargedAttackService에 charge.moduleValues 수치 보간을 추가해 같은 데이터로 실패 기절 시간을 차징비례 조절. 새 전용 모듈·캐릭터ID 분기 없음. 범위공격 적중결과 조건과 모듈 수치 보간은 다른 차징·실패 패널티 공격도 재사용 가능.
검증: 실제 포인터 press/release 즉시/절반/풀홀드·350ms선딜·피해300/750·명중 시 자기기절 없음·미스400/800/1200ms·벽차단 미스·원격예측 적중시 잘못된 자기기절 없음·반격300/기본무력화·벨1000ms 확인. 전체70개 회귀 중 벨의 옛 완충시간 기대값1건을999/1000ms 경계로 갱신 후 재통과. build/docs/check/verify/구문/ZIP CRC 검사. 실제 브라우저 시각검수 미실시.
대상: gereta/bell/ChargedAttackService/AreaAttackService/AttackModuleService/TriggerConditionService/WEAPON_IMAGE_DEFS/등록·규칙·검증·문서/생성runtime.


## 아이리 — 정의의 집행자 추가 — 3.0.0-character.387 (2026-11-05)

68번째 아이리 airi/Airi 등록. 체력1200/느림3.75/어두운 하늘색#39758f/파워형 원거리 딜러. 사용자 지정: 권총2연사, 벽관통 전자식 수갑 넉백 및0.5초침묵, 테이저건 피해 및1.5초침묵.
미지정 초기값: 난이도2, 평타 탄당100/2발120ms간격/사거리850/탄속32/반경10/스테미나250/쿨500ms. 스킬 피해0/넉백100·속도14/사거리700/탄속26/반경18/스테미나400/쿨700ms. 수갑은 벽만 관통·적1명에 적중 후 종료. 테이저200/사거리750/탄속36/반경14/공용300ms반격선딜·기본무력화넉백84. 기존 pistol 무기이미지/반시계 소폭모션 사용.
구조: 기존 delivery.delayed-projectile-volley/projectile.pierce/status.apply silence/movement.knockback/counter.execute와 권총 무기이미지 모듈 조합. 수갑은 effectsOnly+applyHitEffects로 피해 없이 온힛 효과 적용. 전용 실행코드·새모듈 없음. 공용 침묵은 이동을 허용하고 나머지 행동 제한.
검증: 실제runtime 등록/체력/이속/사거리·색중복 없음/120ms 2연사 각100·스테미나250/벽너머 수갑 피해0·침묵500ms·넉백/테이저200·침묵1500ms·무력화넉백. 등록수 회귀 기대값68로 갱신. 전체69개 회귀 검사 통과. build/docs/check/verify/구문/ZIP CRC 검사. 실제 브라우저 시각검수 미실시.
대상: airi/캐릭터index/CHARACTER_RULES/회귀·docs AIRI/README/PATCH LOG/project.json/DIVIDE TASKS/생성runtime.


## 반격기 기본 무력화 설명 생략 — 3.0.0-character.386 (2026-11-04)

라티스·레나 반격기의 기본 무력화 넉백 문구 제거. 후리 반격기의 무력화 언급 제거, 자기 기절·연속 공격·마지막 강한 넉백 설명은 유지. 전 캐릭터 설명 검색 결과 해당3명이며 전투 모듈·수치 변경 없음. 공용 도움말·효과 태그는 그대로 유지.
검증: 변경 전후 JSON에서 tooltipSkills.text 제외 전체 동일 확인. 전체 캐릭터 설명에서 무력화 문구 잔존0, build/docs/check/verify/구문/ZIP CRC 검사.
대상: latis/lena/huri/README/PATCH LOG/project.json/DIVIDE TASKS/생성runtime.


## 루네트 독 라벨의 강한 효과 선택 — 3.0.0-character.385 (2026-11-03)

원인:384는 CCService.active와 독 피해 우선순위를 수정했지만 실제 그리기는 StatusPresentation.selected가 모든 상태를 순회해 최신 부여 인스턴스를 선택하므로 새 평타 독100으로 라벨이 교체됨. 수정: 상태 종류 선택 chronology는 유지하되 선택된 종류가 우선순위 독이면 실제 강한 활성 독 인스턴스를 표시. 강한 독 종료 전150 유지, 종료 후 남은100 표시. 캐릭터별 예외 없음.
검증: 실제 StatusPresentation.selected→formatCc 경로로 독150→새100→100접촉갱신→동일프레임 캐시→강한 독 만료 후100 확인. 실제 독 피해150 유지·루네트384 및 독립3runtime 온라인 회귀 통과. build/docs/check/verify/구문/ZIP CRC 검사. 실제 브라우저 플레이 미실시.
대상: StatusPresentation/test-lunet385/README/PATCH LOG/docs LUNET/project.json/DIVIDE TASKS/생성runtime.


## 루네트 수치·독 우선순위·벽 판정 — 3.0.0-character.384 (2026-11-03)

평타 스테미나350/탄속16/독·재생 초당100·3초, 스킬 투사체20/장판5초/독·재생 초당150·5초, XYZ 독·재생 초당100·3초. 취기 지속시간도 각 재생과 동일. 투사체 벽관통 유지, 장판과 XYZ 착탄 범위는 벽 차단. XYZ는 소환수·훈련봇 포함 살아있는 모든 아군/적에게 투척하며 장판은 남기지 않음. 설명을 공용 참조 형식으로 정리.
고정 독은 최대체력 비율로 변환하지 않고 고정값으로 저장·계산·표시. 접촉 갱신은 출처별 틱 주기와 만료를 보존하고, highest 우선순위 독은 같은 시간에 가장 강한 효과만 피해 적용. 강한 효과 종료 후 살아있는 약한 독으로 복귀하며 누락 틱 몰아주기 없음. 표시 역시 강한 독의 초당 고정 수치 선택.
검증: 실제 runtime 평타/스킬 독·재생 수치/지속, 벽 차단, 강한 독 유지·만료 후 복귀, XYZ 독·재생·소환수/봇 투척, 독립3runtime 온라인 회귀. build/docs/check/verify/구문/ZIP CRC 검사. 실제 브라우저 플레이 미실시.
추가 검수: 장판 onTrigger의 독·화염·출혈도 사거리 계산에 포함하도록 CharacterSortService 보완. 루네트 평타는650+120=770으로 계산. 전체67개 회귀 중 사거리 검사1건 실패를 수정 후 해당 검사와 루네트 회귀 재통과.
대상: lunet/CCService/CombatStatusApplicationService/StatusPresentation/루네트 회귀·문서/README/PATCH LOG/project.json/DIVIDE TASKS/생성runtime.


## CC면역의 자기 스킬 CC 보존 — 3.0.0-character.383 (2026-11-03)

원인: CCService.add는 자기출처를 면역차단에서 제외했으나 BuffService add/set/refresh가 clearAdverse 전체정화를 호출해 이미 걸린 자기 기절·속박도 삭제. CCService.clearAdverse preserveSelf 옵션을 추가하고 CC면역 획득·갱신 경로만 활성화. 상태 인스턴스의 실제 sourceEntityId/data.sourceEntityId/sourceId를 사용해 자신이 자신에게 건 상태를 그대로 보존. 외부출처만 제거, 동종상태가 섞여 있어도 자체 상태의 원래end/인스턴스 유지. 자기출처 neutralize 강제이동 completion도 보존. 기존 명시적 전체정화(status.clear all)는 기존 계약 유지. 캐릭터 예외분기 없음.
검증: 실제 체리티 LMB차징 속박/프릴 RMB채널 속박/후리 반격회복 기절을 면역보유전·후 각각 사용. 자체CC 적용·면역set/refresh/add 후 인스턴스/만료시각 유지·같은종류 외부CC만제거·외부빙결 신규차단 확인. 기존 벨 실제runtime/독립3runtime 온라인 회복·면역 정화 회귀 통과. build/docs/check/verify/runtime구문/ZIP CRC 확인. 실제 브라우저 플레이 미실시.
대상: CCService/BuffService/test-self-cc383·README/PATCH LOG/project.json/DIVIDE TASKS/생성runtime.


## 루네트 독·재생/벽관통/내부 Lunet 통일 — 3.0.0-character.382 (2026-11-03)

평타/스킬 적 피해 모두 공용 poison만 사용, 화염 제거. 기존 flat독(value50/80)을 사용. replace-source가 접촉갱신 때 nextTick을 뒤로 미뤄 계속 밟는 동안 독피해가 누락될 수 있어 기존 refresh-type으로 변경, 피해주기는 보존하고 종료시각만 갱신. 장판 접촉 중 및 이탈 후3초간 독 유지.
평타/스킬 아군효과 regenFlat→공용 regeneration(1000ms마다50/80,3초)으로 전환, refresh 시 nextTick 보존. 장판 대상에 self도 포함해 루네트 본인도 회복. XYZ도 단발 직접회복70→3초간초당70재생, 적은 기존단발70피해·무력화넉백/장판없음. 평타·스킬·XYZ 투사체에 기존 projectile.pierce walls true, 장판/착탄 범위 wallPolicy ignore로 벽 너머까지 적용.
사용자 요청에 따라 표시명뿐 아니라 캐릭터ID/공격·능력ID/상태·버프출처/파일명/등록/이속라벨/회귀·설계문서를 lunet으로 통일. 원본 src/data/characters/lunet.js, docs/LUNET.md. 실행 src/tools/project.json에서 runet 문자열0개 확인. README/PATCH LOG의 과거 변경이력은 당시 표기 유지. 외부서버 기존 runet 레코드 마이그레이션은 수행하지 않음.
검증: 실제runtime 벽너머 투척·장판 생성, 장판 안에서1000ms/2000ms 연속 독50/80·재생50/80(틱 재설정 누락 없음), 이탈 후에도독/재생 지속, 본인 재생50, XYZ 단발피해/재생70/장판0. 독립3runtime에서 실제 피해/재생 대상권위 적용과 이탈후지속 확인. 내부 lunet 등록·runet 부재/공격참조/파일경로 확인, build/docs/check/verify/runtime구문/ZIP CRC 통과. 실제 브라우저 플레이 미실시.
대상: lunet.js/캐릭터등록·규칙/루네트회귀·docs/LUNET/README/PATCH LOG/project.json/DIVIDE TASKS/생성runtime. 공용 코드 변경 없음.


## 루네트 접촉잔류 효과/단발 XYZ/장판·회전 — 3.0.0-character.381 (2026-11-03)

사용자 정정 반영: 장판 자체의 반복 직접 피해·치유를 없애고, 접촉한 적/아군에게3초 지속효과 부여. 장판은 기존3초 유지, 접촉 틱1000ms마다 같은 출처 효과 갱신하므로 이탈 후 마지막 접촉 기준 잔여시간 유지. 평타는 공용 poison의 기존 mode flat/value50 입력을 사용(대상 최대체력으로 정규화되어 초당50,3회). 스킬은 공용 burn flat80/3초 사용. 아군은 공용 regenFlat50/80·3초로 지속회복, 이탈시 제거하지 않음. 취기25%2초 유지. 피해·회복 수치 자체는 유지.
XYZ의 cocktail.impact.field 제거, 착탄 시 cocktailBurst 원형150 범위 단발70피해/아군70회복과 공통 반격 무력화넉백. 지대·독·재생 잔류 없음. 같은 대상이 여러 칵테일 범위에 겹치면 각 독립 공격 적중 가능.
장판은 에즈레일 공용 areaCircle 이중원/남은시간 호게이지/동일선두께·알파, 루네트 본색#8f183b로 통일. 무기 motion.rotation pulse는0→한바퀴→0복귀로 역회전이 보여 rotationStateKey 기반 누적각도 -2π/420ms로 교체. 일반 투척1회마다 한방향1바퀴.
검증: 실제runtime 장판 직접피해 없음/접촉후 이탈 상태에서 평타독50×3·스킬화염80×3/아군재생 이탈후작동·3초만료/에즈레일이중원·본색/한방향2π/XYZ단발70양쪽·장판0 확인. 독립3runtime 실제투사체/field패킷 대상권위로 이탈후독·회복 지속 확인. build/docs/check/verify/runtime구문/ZIP CRC 확인. 실제 브라우저 시각검수 미실시.
대상: runet.js/루네트회귀·docs/RUNET/README/PATCH LOG/project.json/DIVIDE TASKS/생성runtime. 공용 코드 변경 없음(기존 flat독 변환 모듈 재사용).


## 루네트 영문 표기 변경 — 3.0.0-character.380 (2026-11-03)

englishName Runet→Lunet. 기존 내부ID/runet 파일명·계정 레코드키·전투 수치 유지. 생성runtime 표기 확인 및 build/docs/check/verify/구문/ZIP CRC 통과.
대상: runet.js·README/PATCH LOG/project.json/DIVIDE TASKS/생성runtime.


## 미니맵·사망 관전 시야 프레임 줌 반영 — 3.0.0-character.379 (2026-11-03)

원인: 미니맵 시야 사각형은 cam.x/y와 캔버스 width/height를 직접 사용했고, 사망관전 흰색선도 고정 캔버스 크기라80%시야 확대를 반영하지 않았다.
수정: 미니맵은 WorldViewportVisibilityService.bounds의 실제 FOV×관전줌·흔들림 역변환 사각형 사용. 사망 후 관전대상 흰색선은 followedBounds로 정상 플레이어 시야(width/FOV,height/FOV)와 맵경계 overscan 계산. 관찰자의 관전줌은 흰색선의 월드 크기를 바꾸지 않음. 실제 렌더 호출은 TrainingWorldDrawService의 공용 프레임 함수로 분리.1200×800/기본80%면 실제1500×1000. 네트워크/캐릭터 전투 변경 없음.
검증: 실제 Training.draw의 strokeRect 호출을 수집해 미니맵80%×관전.5/1/1.5 배율과 흰색1500×1000 확인. 관전줌 변경시 관전대상 월드시야 크기 유지·월드모서리 overscan clamp·기존 줌포인터 회귀 통과. build/docs/check/verify/runtime구문/ZIP CRC 확인. 실제 브라우저 시각검수 미실시.
대상: Training/TrainingWorldDrawService/WorldViewportVisibilityService/test-viewport379·README/PATCH LOG/project.json/DIVIDE TASKS/생성runtime.


## 루네트 — 술의 정령 추가 — 3.0.0-character.378 (2026-11-02)

루네트 runet 등록67번째. 체력1300/보통4/진한빨강#8f183b. 역할·난이도 미지정으로 범위장악형 중거리 서포터/난이도3 초기분류. 취기는 치유 직전 최대체력인 아군에게 이동속도25%2초(같은출처 갱신). 미지정 초기 수치이며 대상에게 부여하는 것으로 해석.
블루 큐라소:650사거리/150스테/500ms쿨·탄속22/반경14 술 투척. 적이나 아군 몸체에 비행피해 없이 지정지점/벽/외곽 착탄 시 반경120 장판. 스킬 스피릭터스 렉티피코와니:700사거리/600스테/1000ms쿨/반경220. 두 장판은3초 유지, 진입시 즉시/이후1000ms마다 적50·80피해, 아군50·80회복. 지대를 벗어나면 틱 없음. 사용자 표현은 우선 '3초 지속 장판 내 피해·회복'으로 해석, 벗어난 뒤3초 DOT가 남는 형태 아님.
XYZ: 기존 반격300ms 선딜 후 시전순간 자신을 제외한 살아있는 모든 아군/적(player/dummy/bot/summon) 위치에 각1개 칵테일 투척. 반경150/3초/초당70피해·70회복. 여러 장판 공존. 반격 피해에는 기존 규칙에 맞는 무력화넉백84/속도10 부여. 반경·피해·치유·비용·쿨·지속시간·이속버프는 미지정 초기값. 공용 spirit-bottle 벡터/회전 모션.
모듈: 기존 targetPoint projectile/trajectory.arc/projectile.impact/InstalledAreaFieldService/BuffService/ResourceRestoreEffectService 조합. field onTrigger가 관계필터·conditions를 지원하도록 공용 확장, field 공격 피해는 적에만 적용하고 아군은 onTrigger 회복 실행. target.health-ratio-gte 범용조건 추가. 기존에 전체대상 각각 투척 모듈이 없어 delivery.target-volley를 공용으로 추가: 시전자 권위에서 대상목록 스냅샷 후 기존 TriggeredAttackService로 각 발사·기존 패킷 전송. 전용 캐릭터ID 분기/새패킷 없음.
검증: 실제runtime 발사전 무회복/착탄 생성·적50/80 및 아군50/80·아군무피해/적치유없음·같은프레임 중복없음/초당간격/3초만료·완전체력만25%속도2초/XYZ 대상별 발사와다중장판 유지 확인. 독립3runtime 실제투사체→field-point패킷에서 아군50회복/적50피해가 각각 대상권위에서 한 번 적용. 전체회귀 및 build/docs/check/verify/runtime구문/ZIP CRC 확인. 실제 브라우저 플레이·시각검수 미실시.
대상: runet/캐릭터등록·규칙·무기/AttackModuleService/InstalledAreaFieldService/TriggerConditionService/관련회귀·docs/RUNET/README/PATCH LOG/project.json/DIVIDE TASKS/생성runtime.


## 벨 완충 아군 효과를 실제 판정에 직접 포함 — 3.0.0-character.377 (2026-11-02)

사용자 재보고: 완충 평타 아군 효과 미적용.376 단독 입력/기존 독립runtime 테스트는 통과하여 사용자 환경의 정확한 누락 경로는 확정하지 못함. 이전 검증은 직접 applyProgressiveDamage 호출과 차징 단계 복원 메타데이터가 있는 경로에 치우쳤음.
수정: 완충 progressRect.damage.extraModules에 아군전용 최대체력10%회복/500ms CC면역 모듈을 직접 담고, stage.spec의 별도 온힛 모듈은 제거. 실제 이펙트 판정 실행이 이 모듈을 소유·스냅샷 전달하므로 원격에서 baseAttack만 복원되더라도 지원효과가 보존됨. 기존 resolvedChargeProgress 복원도 유지. 공용 spawnAttackEffect는 선언한 damage.extraModules를 실행 증강 extraModules로 덮어쓰지 않고 병합. 새 전용 모듈/캐릭터ID 예외/패킷 종류 없음. 설명 참조 경로 갱신.
검증: 기존 벨 실제runtime·독립3runtime 온라인 통과. 추가 독립3runtime에서는 effect패킷의 chargeProgress 메타데이터를 의도적으로 제거하고 실제16ms compact/update 수명주기로 두 아군에게 각각10%회복+500ms면역·중복회복없음·시전자 미회복 확인. 기존 벽/줌 판정 회귀 및 build/docs/check/verify/runtime구문/ZIP CRC 통과. 실제 사용자 브라우저 환경 재현은 미완료.
대상: bell.js/AttackModuleService/test-bell-network375·docs/BELL/README/PATCH LOG/project.json/DIVIDE TASKS/생성runtime.


## 줌 좌표/벨 온라인 완충·적 이동/직선 벽판정 수정 — 3.0.0-character.376 (2026-11-02)

원인1: draw는 CameraFovService.scale를 곱했지만 mouseWorld는 spectatorZoom만 역변환했다.375에서 마우스도 반영됐다고 기록한 것은 잘못된 검증이었다. 기본배율.9→.8, mouseWorld가 같은 FOV·관전배율·화면흔들림 역변환. 티냐 pointerFor의 별도FOV나눗셈 제거, viewport가시성/가장자리클램프/화면HUD겹침/카메라경계도 확대된 실제 시야에 맞춤.
원인2: effect-spawn 스냅샷은 순환참조 방지를 위해 attack 자체를 제외하므로 상대 화면은 base LMB만 복원해 완충 아군회복·면역 모듈이 사라졌다. damage.resolvedChargeProgress 스칼라 전달 후 기존 ChargedAttackService.dynamicSpec로 단계 복원. 실제 대상권위 10%회복·500ms면역 확인.
원인3: 원격 적중 ACK의 source 효과 후처리가 module.targetRelations를 검사하지 않아 적에게 적중해도 ally전용movement가 실행됐다. 공용 ACK 루프에 같은 관계필터 추가. 아군구조는 유지, 적100피해 후 미이동.
원인4: 벽에 잘린 progressRect의 effect.range는150이지만 damage.module.range는450이라 피해가 시각보다 빠르거나 더 멀리 적용됐다. 또 대상 중심까지의 벽검사로 실제 그림에 걸친 몸체 적중이 무효화되고 축별박스 확장으로 끝모서리 허위적중이 났다. 진행형 피해는 실제 effect.range와 동일한 길이/진행률의 사각형-대상원 최소거리로 판정. 대상중심 추가벽검사는 제거, 렌더의 기존 벽클립 geometry 재사용. 월드0좌표를 falsy로 잃는 원점도 보정. 공용 progressive-rect 사용자 모두 적용.
무기: 둥근 울림통+길고 직선인 취구+상단 공기구멍+고리의 공용 호루라기 실루엣으로 새로 구성. 색/공통 투명도/모션 유지.
검증: 60개 회귀 중59개 최초통과, 티냐 격리fixture에 카메라/흔들림 의존성을 추가해 남은1개도통과. 실제runtime3배율 마우스 왕복·확대뷰경계, 벽너머 비가시미적중/벽끝 몸체 적중/모서리 허위적중 방지/공격도달 전 무피해, 독립3runtime 완충 effect패킷 회복·면역 및 적스킬 실제피해 ACK 미이동 확인. build/docs/check/verify/runtime구문/ZIP CRC 확인. 실제 두 브라우저 시각 검수 미실시.
대상: Training/TrainingWorldDrawService/WorldViewportVisibilityService/CircleFormationService/GAME_DATA/AttackModuleService/EffectSpawnService/NetworkHitAuthorityService/WEAPON_IMAGE_DEFS/관련회귀·docs/BELL/README/PATCH LOG/project.json/DIVIDE TASKS/생성runtime.


## 벨 구조 투사체·회복 개편/CC면역/시야 — 3.0.0-character.375 (2026-11-02)

벨 평타650→450(미지정 축소값), 기본 비용100·완충150 표기 분리. 완충1.5초 후 빨간 진행형 직선타격은 유지하며 아군에게 최대체력10% 회복+0.5초 CC면역. CC면역 획득 즉시 기존 상태 제거. 공용 미리보기 색 유지.
긴급 구조: 비용1000,650내 조준 대상에게 속도32/반경16 강유도 투사체 발사. 벽을 통과하며 지정 대상만 충돌. 아군·적을 모두 선택 가능, 포인터 거리 동률이면 아군 우선. 적에게100피해(미지정 초기값)만 주고 이동없음. 아군 적중 시300ms 벽통과 이동, 도착 시 선택 아군 최대체력40% 회복·2초 CC면역 및180반경 적100거리 일반넉백(미지정 초기값). 반격 회복은 시전자/적중아군 각각 본인 최대체력20%. 공용 호루라기 실루엣 재정리.
CC면역: COMBAT_BUFF_DEFS 선언형 clearAdverseOnApply로 BuffService add/set/refresh 때 기존CC/DOT·강제넉백 정리(부활 lifecycle 제외), 피해무적은 없음. CC IMMUNITY 명칭·캐릭터 왼쪽 평상시 compact 버프 표시. 기본 카메라 배율.9(미지정 초기값)로10%줌아웃; 공용 scale로 렌더/마우스좌표 함께 반영.
공용 target.select 관계우선순위 옵션 추가, 아군 투사체 온힛의 로컬 시전자 movement.move 허용 및 이동완료 대상ID 전달. 기존 대상권위 회복·네트워크 triggered-attack 재사용. 캐릭터ID 분기/새패킷 없음.
검증: 실제runtime 비용1000/발사직후 미이동/아군적중 이동/도착40%·면역/적100·미이동/동률아군/벽통과/도착넉백/완충10%·500ms종료/기존CC제거·상시라벨/기본scale.9/반격각각20% 통과. 독립3runtime 실제 패킷으로 도착40% 및 반격양쪽20% 중복없음 확인. 파비벽/지오핀후속탄/벨진행형 회귀·build/docs/check/verify/runtime구문/ZIP CRC 확인. 실제 브라우저 시각검수 미실시.
대상: bell/공용 선택·온힛·버프·표시·카메라·무기데이터/벨회귀·docs/BELL/README/PATCH LOG/project.json/DIVIDE TASKS/생성runtime.


## 벨 완충 평타 미리보기 — 3.0.0-character.374 (2026-11-02)

벨 LMB charge.preview false/previewAtFull true로 공용 완충 미리보기 정책 사용. 홀드1500ms 전까지 미리보기 없음, 완료 즉시 빨간 직선 공격 미리보기. 차징 호게이지·실제 공격·정화·비용 유지. 공용 코드 변경 없음.
검증: 실제 입력0/1499ms 미리보기 없음·1500ms 생성·완충 빨강 spec·해제 후 제거 확인. 벨 진행형 평타 회귀와 build/docs/check/verify/runtime구문/ZIP CRC 통과. 실제 브라우저 시각검수 미실시.
대상: bell.js·docs/BELL/README/PATCH LOG/project.json/DIVIDE TASKS/생성runtime.


## 벨 우클릭 아군 선택 범위 점선 — 3.0.0-character.373 (2026-11-02)

긴급 구조의 target.select에 showTargetRange 선언. 본인 화면에서 실제 지정 가능한 살아있는 아군 주변에 디라 음식과 같은 색상알파.55/선1.8/점선7·6 원 표시. 선택반경80+대상 몸체반경(기본100)을 그대로 사용하며 시전자 자신/적/사망/650밖/벽 차단 대상 제외.
기존 AbilityModuleService의 target.select 유효성·선택반경 계산을 공통 메서드로 추출해 입력/렌더가 같은 기준 사용. 공용 AbilityTargetRangePresentationService는 선언한 선택 모듈만 렌더. 캐릭터 전용 분기·네트워크 패킷 없음. 디라 기존 음식 표시는 유지.
검증: 실제runtime 유효아군 원1개/반경100, 사거리밖·사망·적·벽차단·원격시전자 원0개 확인. 벨 기존/독립3runtime 온라인/진행형 평타 회귀 및 build/docs/check/verify/runtime구문/ZIP CRC 통과. 실제 브라우저 시각검수 미실시.
대상: bell.js/AbilityModuleService/AbilityTargetRangePresentationService/Training·docs/BELL/README/PATCH LOG/project.json/DIVIDE TASKS/생성runtime.


## 벨 직선 진행형 평타·완충 빨강 — 3.0.0-character.372 (2026-11-02)

벨 부채꼴 즉시평타를 샤베트의 공용 progressRect/effect.spawn 조합으로 변경. 사거리650/반너비52/전개속도3000, 실제 도달 시100피해. 차징1500ms/비용100·완충150/쿨400ms 유지. 완충 공격 채움·윤곽·미리보기는 빨강#ff6565, 일반/미완충은 벨 색. 아군 정화도 같은 직선 진행 도달 시 적용.
공용 progressive-rect의 명시적 targetRelations/applyHitEffects로 아군 무피해 온힛 지원. 기존 enemy 타격/권위 경로 유지, 아군 효과는 대상 권위에서만 적용. 새 캐릭터 전용 분기 없음. 기존 모듈은 적만 순회해 아군 도달 정화를 표현하지 못했으므로 기존 관계/온힛 정책을 재사용해 확장.
검증: 기본/1499ms/1500ms 실제 입력과 progressRect 도달 전 무피해·미정화/도달 후100 한 번/완충 아군 무피해 정화/벽 차단/채움·윤곽색 확인. 벨 기존/독립3runtime 온라인·파비 벽·지오핀 후속탄 회귀 통과. build/docs/check/verify/runtime구문/ZIP CRC 확인. 실제 브라우저 시각 검수 미실시.
대상: bell.js/EffectSpawnService/test-bell370/test-bell-whistle372/docs/BELL·README/PATCH LOG/project.json/DIVIDE TASKS/생성runtime.


## 파비 반격 벽 차단 — 3.0.0-character.371 (2026-11-01)

원인: 앞쪽 부채꼴과200ms 뒤 뒤쪽 부채꼴 모두 wallPolicy ignore로 선언되어 벽 너머 피해/무력화 넉백/이펙트가 발생. 두 delivery.area를 기존 공용 block 정책으로 수정. 실제 판정·미리보기·이펙트는 같은 벽 차단 geometry 사용. 스킬 파비 레이저의 관통과 기존 반격 피해240/범위/간격 유지. 전용 분기/새 모듈 없음.
검증: 수정 전 실제 counter 선딜 후 벽 뒤240피해 재현. 수정 후 앞/뒤 벽 뒤 무피해·무넉백, 벽 없으면 각각240 및 넉백, 앞뒤 실제 이펙트 polygon 차단 확인. 기존 파비 회귀 및 build/docs/check/verify/runtime구문/ZIP CRC 통과. 실제 온라인 브라우저 플레이 미실시.
대상: erapabi.js/test-erapabi-wall371/docs/ERAPABI·README/PATCH LOG/project.json/DIVIDE TASKS/생성runtime.


## 신규 벨 — 구조 대원 — 3.0.0-character.370 (2026-11-01)

벨(Bell) 등록. 체력900/빠름4.25/따뜻한 흰색#e8e6d9, 지속전투형 중거리 서포터, 난이도2 임시. 설명은 설산 구조 임무 족제비 수인. 공용 순수 벡터 호루라기 이미지·기존 무기 모션/차징 호게이지/공용 공격 이펙트 사용.
평타 삐이이!: 전방 중거리650 음파 부채꼴100피해/스테미나100/쿨400ms. 정신 차려요!: 기존 ChargedAttackService로1500ms 완충 후 같은 공격에 아군 전용 무피해 delivery+status.clear all 조합, 비용150.1499ms는 일반 평타. 벽/범위 준수, 부활 라이프사이클은 정화에서 제외, 빙결 제거 시 추가 파쇄피해 없음. 강제이동 완료 후 잔여 무력화까지 제거.
긴급 구조: 마우스 근처 아군 플레이어/훈련 더미를 지정(사거리650/선택반경80+몸체). 적/자신/사망/범위밖/벽 막힘은 이동·비용 없음. 기존 movement.move300ms로 지정 위치까지 이동, 완료 시 선택 아군만200회복 및2초 상태 면역. 비용400/쿨1500ms. 대상 ID를 공용 이동 완료→기존 triggered-attack 패킷으로 전달해 주변 다른 아군에 번지지 않음. 이동 중에 회복하지 않음.
마약성 진통제: 추가 답변 없이 진행 요청되어 일회성 약물 투사체형으로 구현(자기 투약 후 지속 강화형 아님). 기존 반격300ms 선딜·발사 사거리650/속도30/반경16. 적중한 대상이 적이면150피해·공통 무력화 넉백, 자신400회복+2초 면역. 아군이면 피해/CC 없이 자신과 해당 아군 각각400회복+2초 면역. 빗나가면 보상 없음. 피해/회복/비용/사거리/난이도는 미지정 수치의 초기 조정값.

공용 확장: target.select 선언형 아군 지정, 이동 완료의 targetEntityId 보존, delivery.area.onlyExecutionTarget, status.clear all, COMBAT_BUFF_DEFS.statusImmunity 및 CCService 차단. 면역은 피해 무적을 주지 않으며 적대 상태/DOT 신규 적용·피격 넉백/끌기/무력화/투사체 속박/음수 디버프를 막는다. 기존에 걸린 효과 제거는 차징 정화가 담당. 자기 스킬의 자체 제한/부활은 유지. source/target 회복은 각 권위 클라이언트에서만 처리하고 아군 투사체 적중의 시전자 보상은 공용 소스 효과 경로를 확장해 누락/원격 예측 HP 변조를 막음. 모든 캐릭터 로직은 데이터 모듈 조합, 캐릭터ID 분기 없음.

검증: 전체55회귀 스크립트 통과. 신규 실제runtime 기본/1499/1500차징, 정화의 빙결 무피해·부활 보존·넉백 후 무력화 잔여 제거, 대상없음/적/죽음/범위/벽 무소모, 이동 완료 시 대상1명200/중복완료 방지,12상태 면역/2초 정확 만료/피해 정상, 실제 반격 아군 무피해·무CC/적150·무력화/자신회복/미적중 무보상, 실제 렌더 확인. 독립3runtime 실제 패킷에서 도착 회복200/면역, 아군 반격 양쪽400/중복회복없음, 적중 확정 ACK로 시전자400/면역 확인. build/docs/check/verify/runtime구문/ZIP CRC 확인. 실제 두 브라우저 WebRTC 플레이·시각 스크린샷 검수는 미실시.
대상: bell 및 공용 대상/이동/범위/자원/상태/무기 모듈·신규회귀/설계문서·README/PATCH LOG/project.json/DIVIDE TASKS/생성runtime.


## 지오핀 근거리·후속탄 역순 중복 적중 차단 — 3.0.0-character.369 (2026-11-01)

재현: 본인x500·더미x780에서 근거리 미적중 후 끝점 고무탄 생성, 실제 ProjectileService.update로150피해. 더미를x735(근거리 끝220+몸체반경20 중첩)로 이동 후 같은 progressRect 후반 업데이트에서 추가150, 총300 확인. 원인: 끝까지 뻗은 압력은 previousLength/currentLength가 모두 끝점에 고정된 채220ms 시각효과 수명 동안 판정을 계속했고, followup 생성의 deliveryFollowupResolved는 다음 생성만 막아 압력 피해를 끝내지 않았다.
수정: 공용 progressive-rect는 deliveryFollowupResolved 이후 피해 처리를 종료. 남은 시각효과는 정상 유지. 근거리 선적중 시 후속탄 없음·고무탄 생성 뒤 뒤늦게 끝점 진입한 대상은 근거리 미피격·다음 별개 공격은 정상. 이미 쓰는 완료 상태 재사용, 캐릭터ID 분기/추가 상태/패킷 없음.
검증: 신규 실제runtime 고무탄150→근거리 진입 총150 유지/탄환 적중 전 진입도 압력피해 없음/근거리 먼저150 및 후속탄0/다음 공격 정상/시각효과 유지. 전체 지오핀·구조·기존 게임플레이 수정·룰리 타이밍 회귀 통과. build/docs/check/verify/구문/ZIP CRC 확인. 실기기 온라인 플레이 미검증.
대상: EffectSpawnService/test-geopin-followup369·README/PATCH LOG/project.json/DIVIDE TASKS/생성runtime.


## 카샤 캐릭터 완전 제거 — 3.0.0-character.368 (2026-10-29)

카샤 본체 데이터·characters/index 등록·이속 라벨·전용 execution-sword 이미지·전용 설계 문서와 캐릭터 전용 회귀를 제거. 공용 입력/공격/자원/무게비례/온라인 모듈은 다른 캐릭터와 향후 재사용을 위해 유지. 공유 회귀의 카샤 의존 구간 제거 및65명 구조 계약 갱신. 과거 PATCH LOG와 README의 변경 이력은 보존. 계정 서버에 저장된 과거 레코드 삭제는 수행하지 않음.
검증: 등록65명·카샤 데이터 없음·모든 정렬/선택/금지/무작위 제외·삭제된 선택값으로 시작 거부. 공용 홀드/큐리 원 경계·렌더 페이드·구조 회귀 통과. build/docs/check/verify/구문/ZIP CRC 확인. 실제 브라우저 플레이 미검증.
대상: 캐릭터 등록/규칙/무기 데이터 및 관련 회귀·README/PATCH LOG/project.json/DIVIDE TASKS/생성runtime.


## 카샤 스킬 시전 시작 스테미나 선결제 — 3.0.0-character.367 (2026-10-22)

카샤 RMB 첫 모듈에 기존 resource.spend의 선택형 prepayAttack 선언. 현재 증강 반영 비용을 시전 시작에 실제 소모하며 해당 attackId를 문맥에 보존, AbilityAttackExecutionService가 동일 공격의 resourcePrepaid를 전달해700ms 뒤 자원 재검사/이중소모를 막는다. 다른 공격으로 전환되면 선결제 적용 안됨. 원격재생/무료공격은 기존 자원소모 제외. 기절 취소 시 비용 환불 없음. 실제 소모500은 기존 항시로 무게.5 충전되고 발동 시 함께 소모되어 피해에 반영.
검증: 정확500으로 즉시0/699ms 준비유지/700ms 자원0에서 실행·중복소모없음. 기존 카샤18그룹/339의13그룹/독립2runtime 반격과 선결제 회귀 통과. 선결제 항시충전 반영 기대값 갱신. build/docs/check/verify/구문/ZIP CRC 통과. 실기기 플레이 미검증.
대상: kasha.js/AbilityModuleService/AbilityAttackExecutionService/관련회귀·README/PATCH LOG/project.json/DIVIDE TASKS/생성runtime.


## 지오핀 근거리 끝점 벽 반사 누락 — 3.0.0-character.366 (2026-10-22)

원인: 근거리 압력의 벽 접촉은 반경0 중심선으로 찾고, 미적중 후속탄 생성은 탄환 반경15를 포함해 벽 막힘을 검사했다. 벽이 사거리 끝보다 최대 탄환반경만큼 뒤에 있으면 중심선 접촉 없음/후속탄 생성 차단으로 탄환이 사라졌다.
수정: 기존 중심선 접촉이 없을 때 공용 pressureContact가 후속탄 실제 radius로 추가 벽 접촉 검사. 실제 wall 반사/안전 원점/첫 벽50%감속/벽뒤전달/로컬권위 경로 재사용. 캐릭터ID 분기·새 공격 없음. 반경 밖 벽에는 기존 전방 후속탄 유지.
검증: 기존 코드에서 신규 끝점 회귀 실패 확인 후 수정 코드 전체 지오핀 회귀 통과. 끝점 및+5/+14/+15 벽 반사·+16 전방탄·기존 적 우선/원격/외곽4변/추가벽 감속없음 검사. build/docs/check/verify/구문/ZIP CRC 통과. 실제 온라인 플레이 미검증.
대상: ProjectileRedirectService/test-geopin·README/PATCH LOG/project.json/DIVIDE TASKS/생성runtime.


## 헤르쟝 대포 탄속·스킬 감속 제거 — 3.0.0-character.365 (2026-10-22)

본체 미니대포 평타20→24, 설치대포 자동평타19.2→23.04, 스킬 명령점사21.6→25.92로 탄속20% 증가. cannonBurst의 slow 적용 모듈과 미사용 statusDefaults.slow 제거, 설명의 슬로우 문구 삭제. 반격 탄속28 및 기존 피해·비용·사거리·점사수/간격은 유지.
검증: 생성runtime3공격 탄속/실제 발사체, 스킬 슬로우 부재 및 기존 구조 회귀 확인. build/docs/check/verify/구문/ZIP CRC 통과. 실기기 플레이 미검증.
대상: herjang.js·README/PATCH LOG/project.json/DIVIDE TASKS/생성runtime.


## 다즈빈 평타·스킬 조정 — 3.0.0-character.364 (2026-10-22)

평타 투사체 radius10→25, 스테미나350→250. 스킬 범위 투사체 radius180→216(+20%), 스테미나700→500. 스킬 비행 사거리820·탄속·피해·적중주기는 유지. 설명/미리보기/실제 판정은 동일 AttackSpec 참조.
검증: 생성runtime 실제 평타 발사 크기25/소모250, 스킬 범위216 확인. 기존 밸런스 회귀 및 build/docs/check/verify/구문/ZIP CRC 통과. 실기기 플레이 미검증.
대상: dazbin.js/test-balance347·README/PATCH LOG/project.json/DIVIDE TASKS/생성runtime.


## 큐리 원 안 평타 홀드 반복 차단 — 3.0.0-character.363 (2026-10-22)

큐리 LMB inputPolicy.blockRepeatWithinFormulaRange 선언. 공용 PointerHold의 동적 반복 조건이 기존 FormulaSequenceService.withinActivation과 동일한 포인터/실제 activationRange를 사용한다. 원 경계 포함 내부에서 홀드 자동입력만 차단, 새 클릭 공식 입력과 원 밖 평타 연사는 유지. 홀드 중 포인터가 경계를 넘으면 즉시 해당 조건 적용. 캐릭터ID 분기 없음.
검증: 실제 입력 루프에서 내부/경계 반복 차단·외부 반복·재진입 차단·새 클릭 허용 및 기존 평타 홀드 회귀 확인. build/docs/check/verify/구문/ZIP CRC 확인. 실기기 플레이 미검증.
대상: quri.js/PointerHoldInputService/test-primary-hold342·README/PATCH LOG/project.json/DIVIDE TASKS/생성runtime.


## 카샤 스킬500·반격 착탄100 — 3.0.0-character.362 (2026-10-21)

카샤 RMB 스테미나0→500. 반격 counterImpact damageRatio1→2/3(기본피해150 기준 각100),3발 합계300. 기존 비행중 무충돌·착탄만피해·무력화/방향/탄속/간격/중복방지 유지. 설명은 실제 AttackSpec 참조로 자동 반영.
검증: 실제499스테미나 입력거부/정확500에서시전 및실행후0·착탄피해100 확인. 카샤 관련7개 회귀(독립2runtime 반격 중복과 착탄 확정 포함) 최신수치 기대값으로 통과. build/docs/check/verify/구문/ZIP CRC 확인. 실기기 플레이 미검증.
대상: kasha.js/관련카샤 회귀·README/PATCH LOG/docs/KASHA/project.json/DIVIDE TASKS/생성runtime.


## 레이즈 평타 홀드 반복 금지 — 3.0.0-character.361 (2026-10-20)

레이즈 LMB inputPolicy.repeatWhileHeld:false. 누르고 있어도 공용 PointerHold 반복 입력이 추가 클릭을 만들지 않으며 새로 눌렀을 때만 기존 multi-click 공격이 입력됨. 수동 클릭 누적/기존 공격 발동 조건·스킬/반격·다른 캐릭터 입력은 유지.
검증: 전체66명 평타 반복 허용 목록은 클레아/레이즈만 false. 실제 레이즈1초 홀드 동안 누적1 유지, 놓고 새로 클릭 시2 확인. 기존 카샤 반복/시로 차징/티냐 홀드 검사 통과. build/docs/check/verify/구문/ZIP CRC 확인.
대상: raise.js/test-primary-hold342·README/PATCH LOG/project.json/DIVIDE TASKS/생성runtime.


## 카샤 원격 반격 투사체 중복 수정·스킬 비용0 — 3.0.0-character.360 (2026-10-20)

원인: 상대의 실제 duel-action 반격 입력이 CounterModuleService의300ms 선딜을 만들었으나 선딜 상태에 networkReplay 표시가 보존되지 않았다. 종료 시 일반 로컬 AttackService 실행으로 취급되어 live-target-point 연속발사3탄을 자체 예약했고, 이후 소유자의 실제 탄별 확정 패킷3탄도 수신하여 원격에6개가 생성되었다. 기존 네트워크 검사는 AttackModule.deliver에 replay를 직접 넣어 실제 Counter 선딜 종료 경로의 손실을 놓쳤다.
수정: 공용 CounterModuleService.execute가 context.network를 windup.networkReplay로 보존하고 finish의 AttackService.execute에 그대로 전달. 원격 실시간 조준형 연속발사는 기존 '탄별 소유자 패킷만 생성' 정책을 정상 사용. 기존 탄별 패킷 중복키·회전/준비 표시·착탄150/CC/3발 간격은 유지. 캐릭터ID 분기 없음. 카샤 RMB cost600→0, 기존 설명 비용 참조 및 입력 자원조건도 자동0. 게이지0 사용불가/충전량 비례피해/게이지 전량 소모는 유지.
검증: 신규360 독립2runtime 실제 Ability.activate/duel-action→Counter.update→선딜종료→3개 실제발사 패킷을 연결하여 수정 전 원격6개를 재현, 수정 후 양쪽3개와 중복패킷 미증가 확인. 스테미나0에서도 게이지가 있으면 실제스킬 발동/스테미나0 유지/게이지 소모 확인. 기존 스킬비용 기대값 갱신. 전체59개 회귀 스크립트 통과. build/docs/check/verify/구문/ZIP CRC 확인. 실기기 두 브라우저 WebRTC 플레이 미검증.
대상: CounterModuleService/kasha.js/test-counter-replay360/test-kasha·README/PATCH LOG/docs/KASHA/project.json/DIVIDE TASKS/생성runtime.


## 레나 원격 무기 이동방향 동기화 — 3.0.0-character.359 (2026-10-20)

원인: movement-facing 무기가 상대 화면의 위치 차이/이전 movementFacing 캐시를 우선 사용하고, lastMovementInputAngle은 최초 캐시 초기화에만 읽었다. 이미 캐시가 있거나 위치 보간/반복 렌더로 이동 차이가 사라지면 새 이동 방향을 반영하지 못하는 경로가 있었다.
수정: 공용 ModeGearPresentationService.synchronizedMovementAngle에서 소유자 화면의 실제 movement-facing 무기 방향을 표본화하고 기존 duel-state에 optional weaponMovementAngle 전달. 수신 측은 검증된 원격 각도를 원격 movement-facing 무기의 우선 기준으로 사용하므로 렌더 위치 보간에 의해 방향이 달라지지 않음. 원격 각도가 없는 구버전 패킷은 활성 이동기 각도/매번 갱신된 lastMovementInputAngle을 사용. 로컬 실제 이동 방향 계산·정지 시 마지막 방향 유지·무기 회전/사망 표본·다른 facing모드는 유지. 캐릭터ID 분기 없음.
검증: 신규359 독립2runtime에서 실제 statePacket→receive 후4방향·정지·즉시 스킬 돌진 방향 일치. 원격 좌표를 렌더 사이마다 바꾸거나 sampleImage 반복해도 소유자 방향 유지. 오래된 패킷 거부·원격 각도 없는 입력방향 fallback도 통과. 전체58개 회귀 스크립트 통과, build/docs/check/verify/구문/ZIP CRC 확인. 실제 두 기기 브라우저/WebRTC 플레이 미검증.
대상: ModeGearPresentationService/OnlineDuelService·test-lena-network359·README/PATCH LOG/docs/LENA/project.json/DIVIDE TASKS/생성runtime.


## 카샤 상대 소모 시 연결선 실선 점멸 — 3.0.0-character.358 (2026-10-20)

가장 가까운 적이 실제 스테미나를 소모하는 사건에 본인 연결선이 밝은 실선으로1회 강조되고350ms 동안 페이드 아웃. 기존 점선은 남아 자연스럽게 점선 상태로 복귀. 자기 소모/먼 적 소모는 점멸하지 않음. 연속 소모 시 최신 사건으로 강조 갱신. 게이지가 최대여도 실제 소모 사건이면 연출.
공용 conditionalTargetLinks.eventPulse 선언과 CharacterTriggerEffectService 이벤트 전달을 사용. 본인 전용 WeakMap 표시 타이머이며 별도 효과 복제 패킷 없음. 원격 소모는 기존 누적 소모 증가분 사건에서 동일 표시. 기존 대상조건·은신 비노출·충전량/최대10000 유지.
검증: 실제runtime 상대100소모 직후 점선+실선2stroke·175ms 실선 불투명도절반·350ms 점선1stroke 복귀·자기소모 미점멸 확인. 카샤356/독립2runtime온라인/타깃링 회귀 및 build/docs/check/verify/구문/ZIP CRC 통과. 실기기 플레이 미검증.
대상: kasha.js/ConditionalTargetLinkPresentationService/CharacterTriggerEffectService·README/PATCH LOG/docs/KASHA/project.json/DIVIDE TASKS/생성runtime.


## 카샤 완충10000·가장 가까운 적 점선 연결 — 3.0.0-character.357 (2026-10-20)

총 실제 스테미나 소모5000→10000에 호게이지 완충. 내부 진행도 최대10은 유지하고 소모량 배율.002→.001로 조정하여500당 게이지5% 충전. 스킬 최대체력비례 최대80% 유지. 가장 가까운 적 플레이어/훈련 더미와 본인 전용 점선 연결 추가. 충전 트리거와 동일 target.nearest-enemy 조건을 사용하므로 거리 변화·사망·동률 처리와 대상종류 기준 일치. 공용 ConditionalTargetLinkPresentationService 재사용. 감지되지 않은 은신 대상의 위치를 점선으로 노출하지 않는 기존 정책 유지.
검증: 실제 총10000 완충·최대80% 유지·가까운 대상만1개 선 렌더·대상 이동 시 전환 확인. 카샤356/기존18/339/독립2runtime온라인/타깃링 회귀 통과. 새 충전배율에 기대값 갱신. build/docs/check/verify/구문/ZIP CRC 확인. 실기기 다인 플레이 미검증.
대상: kasha.js/관련카샤 회귀·README/PATCH LOG/docs/KASHA/project.json/DIVIDE TASKS/생성runtime.


## 카샤 스테미나 소모 비례 심판·호게이지 — 3.0.0-character.356 (2026-10-20)

저스트 회피 트리거2개를 제거하고 자신/가장 가까운 적 플레이어의 실제 스테미나 소모량에 비례해 심판의 무게 충전. 실제500소모당1, 최대10(총5000) 유지. 소수 진행도 허용하여 호게이지가 연속 충전되며 칸수 표시는 제거. 원래 최대10무게의 스킬 최대체력비례 최대80%는 유지하고 게이지 양에 비례. 정수 칸수가 없어져 스킬 사용 조건은 무게>0으로 조정(0사용불가 유지). 기존700ms 준비·최종 게이지 전량소모·스윙/반격/색/무기 유지. 이전 저회 빛 회수와 지연 지급은 더이상 실행하지 않음. 캐릭터 설명 갱신. 선택 가능66명 유지.

소모 집계: StaminaService의 성공한 실제 spend에서 before-after 차이만 집계. 할인은 할인 후 실제값, 회복/set/실패/무한 스테미나는 제외. 자기 소모 trigger와 적 소모 observe는 기존 CharacterTriggerEffectService amountFrom/amountScale 조합 사용. 공용 target.nearest-enemy 조건은 매 사건의 살아있는 적 player/dummy 중 거리 최솟값 판별(동률은id순), 소환수/봇은 후보 및 기여에서 제외. 훈련장 더미는 검증용 대상으로 허용. 아군 소모 미포함. 캐릭터ID 분기 없음.

온라인: 별도 소모 패킷을 매 프레임 보내지 않고 기존 duel-state에 라운드별 누적 staminaSpentTotal을 동기화. 원격은 수신한 누적값의 증가분만 소유자 카샤에게 적 소모 사건으로 전달. 같은 값/중복·역순 패킷 재집계 없음. 라운드 토큰별 기준 초기화로 이전 라운드의 소모량 재지급 방지. 원격 action 재생은 로컬 권위가 아니므로 집계하지 않음. 가장 가까운 적 판정은 각 화면이 보유한 최신 Entity 위치를 기준으로 함.

검증: 전체57개 회귀 스크립트 통과. 신규356 실제runtime 자기125=.25/가까운적375=.75 합산1·먼적제외/이동으로가까운적변경·회복/set/실패/무한 제외·할인 실제소모·총5000 완충/최대10·저회/빛 제거·소환수 제외. 기존카샤 스킬/스윙/벽/입력/반격/이동무적 검수 유지. 독립2runtime 온라인은 적500소모=1·중복 state 미재지급·새 라운드100소모=.2 확인, 기존3검 착탄/피해/CC 및 표시 중복방지도 통과. 추가 실제부분충전 스킬 사용/설명 최대80% 확인. build/docs/check/verify/구문/ZIP CRC 통과. 실제 브라우저/실기기 다인 플레이는 미검증.
대상: kasha 데이터·StaminaService·TriggerConditionService·OnlineDuelService·카샤 기존/신규 회귀·README/PATCH LOG/docs/KASHA/project.json/DIVIDE TASKS/생성runtime.


## 카샤 선택창 복구 — 3.0.0-character.355 (2026-10-20)

카샤 selectable:false→true. 기존 구현/수치/무기/기록 유지. 공용 카탈로그를 통해 일반/훈련장 선택·모든 정렬·금지 목록·라운드 추첨·무작위 후보에 다시 노출. 등록66명/선택66명.
검증: 기존 캐릭터 노출 회귀를 복구 계약으로 갱신하고 전체 정렬/금지/추첨 목록·훈련장 직접 실행 확인. build/docs/check/verify/구문/ZIP CRC 확인.
대상: kasha.js/test-character-availability344·README/PATCH LOG/project.json/DIVIDE TASKS/생성runtime.


## 도움말 게임 진행 순서 갱신 — 3.0.0-character.354 (2026-10-19)

실제 RoomService의 모드/준비/라운드 흐름을 확인하고 도움말의 오래된 '캐릭터와 시작 증강 선택' 공통 안내를 교체. 방 참가·설정/준비→캐릭터 선택→일반전 즉시 카운트다운 또는 증강전 시작 증강→전투/관전→라운드 사이 캐릭터 교체·유지/증강전 패배자 추가 증강→선승 수 달성의6단계로 안내. 카운트다운 전 준비취소/시작 후 취소불가 명시. 스테미나·저스트 회피 설명은 별도 전투 기본 항목으로 정리. 증강은 증강전에서만 선택하고 매치 동안 유지됨을 명시. 실제 게임 로직 변경 없음.
검증: RoomService.receiveCharacterReady/beginStartAugments/receiveStartAugment/beginBetween/receiveBetweenReady와 취소 phase 조건 대조. HTML 구조·리소스/문서 최신화/ZIP CRC 확인.
대상: Duels.html/README/PATCH LOG/project.json/DIVIDE TASKS.


## 스야 은신 지속시간 호게이지 — 3.0.0-character.353 (2026-10-19)

은신 상태의 실제 startedAt/expiresAt를 읽어 남은4초를 본인 공용 호게이지에 표시. 시전 즉시100%에서 감소하며 재사용/감지/스테미나 고갈/시간 종료로 은신 상태가 사라지면 호도 제거. 공용 링 배치를 사용하여 상태/반격 활성 링과 같은 슬롯 정책 적용. 기존 점선 감지 원과 공격 강화 칸수는 유지. optional 범용 값참조 state-duration-remaining을 추가하며 캐릭터ID 분기 없음.
검증: 실제 은신 입력 후1/.75/.5/0 진행과 해제 시 표시조건 false 확인. 스야350 회귀·build/docs/check/verify/구문/ZIP CRC 통과. 실기기 플레이 미검증.
대상: sya.js/RuntimeValueReferenceService·README/PATCH LOG/project.json/DIVIDE TASKS/생성runtime.


## 은신 전환 중 발각 표시 — 3.0.0-character.352 (2026-10-19)

은신 사용 직후 투명해지는 중(fadeRatio<1)에도 본인 버프의 빨간 STEALTH 발각 표시를 노출. 완전히 투명해지면 기존 근접감지/공격·피격 임시노출 조건을 따름. 공용 BuffStatusPresentation 표시 조건만 변경하며 실제 은신·감지·상대 화면 불투명도·전투 판정은 유지.
검증: 실제runtime 전환0/250/499ms 빨강·실제 표시 전환완료500ms 단독 조건 해제·근접감지 시 빨강 유지(기존 행동 노출 타이머를 분리한 전환 단위 검증). 관전자 은신 회귀 및 build/docs/check/verify/구문/ZIP CRC 통과.
대상: BuffStatusPresentation/README/PATCH LOG/project.json/DIVIDE TASKS/생성runtime.


## 스야 색상 소폭 밝게 — 3.0.0-character.351 (2026-10-19)

스야 기본 파랑 #0000ad→#2424c2. 파랑 계열을 유지하며 밝기 증가. 전용 칸수게이지 색/테두리도 같은 색으로 동기화. 기존 밝은 무기/공격 이펙트와 은신 수치 유지.
검증: 조립runtime 기본색·게이지 일치 및 기존 캐릭터와 동일 색 없음. build/docs/check/verify/구문/ZIP CRC 통과.
대상: sya.js/README/PATCH LOG/project.json/DIVIDE TASKS/생성runtime.


## 스야 은신 설명·감지 링·비용 및 반격 — 3.0.0-character.350 (2026-10-19)

은신 설명의 실제로 제공하지 않는 벽 통과 문구를 은신으로 교정. 감지 후 빙결 시간 설명도 실제 모듈의 지속시간을 직접 참조하여 누락 토큰을 제거. 은신 중 본인에게만 공용 점선 범위 원 표시. 반경은 detectRange80+자신 몸체반경20=100을 참조하며 적 몸체가 원에 닿으면 기존 감지 판정과 일치한다. 은신 종료 시 원 제거. 최초 비용400→0, 초당 지속 소모100→150. 최대4초/감지 지연400ms/이속30%/해제 후 빙결·공속 효과 유지. 소모 설명은 하푸푸와 같은 '초당 스테미나 150' 형식으로 실제 drainPerSecond를 참조. 반격300→250.
검증: 신규350 실제runtime 입력 시 초기소모0·1초150소모·반격250·점선원과 적 몸체 접촉 경계·은신 상태에 따른 표시조건·스테미나 고갈 해제 확인. 구조/무기 회귀와 build/docs/check/verify/구문/ZIP CRC 통과. 실기기 플레이 미검증.
대상: sya.js/test-sya350·README/PATCH LOG/project.json/DIVIDE TASKS/생성runtime.


## 장판 투사체 외곽 설치 복구 — 3.0.0-character.349 (2026-10-19)

원인: .347 벽 관통 투사체 외곽 통과 정책으로 타다타/소르/뉴 등의 설치용 투사체까지 맵 밖에서 사거리 종료되어 장판을 생성했다. 외곽 접촉 좌표가 경계/외곽 벽에 걸리면 벽 차단 장판의 중심도 막힐 수 있었다.
수정: 공용 ProjectileImpactService.boundaryFieldReason에서 point 장판의 기존 impact/field reasons가 boundary 또는 range 설치를 허용하는지 판별. 해당 설치용 투사체는 관통 여부와 무관하게 외곽에서 실제 이동 경로를 잘라 장판 설치를 완료한다. 경계점은 맵 안쪽으로 제한하고 nearestOpenPoint로 외곽 벽 밖의 공터에 보정. 일반 벽 충돌 장판도 동일 공터 보정. 뉴처럼 투사체에 묶인 장판은 기존 잔류 수명을 보존. 경로 잔향/적중 전용 장판/일반 관통탄/무한 및 나레 스킬 정리 정책은 유지. 캐릭터ID 분기 없음.
검증: 신규349 실제 runtime 회귀에서 타다타/소르/뉴/체리티/베르5종×상하좌우/모서리25조합 설치·중심 맵 내부·뉴 잔류 확인. 실제 외곽벽40두께에서도 소르 장판 중심 공터 확인. 로온 적중전용 장판은 경계에서 미생성. 전체55개 회귀 스크립트 통과(분리 충돌검사의 기존 stub에 새 helper 계약 반영). build/docs/check/verify/구문/ZIP CRC 확인. 실기기 다인 플레이 미검증.
대상: ProjectileService/ProjectileImpactService·test-field-boundary349/test-geopin/test-hab-projectile·README/PATCH LOG/project.json/DIVIDE TASKS/생성runtime.


## 사이엔 절격 적중 격50% — 3.0.0-character.348 (2026-10-19)

절격(rmbCharged) 적중 격 충전량 고정4→최대격50% 참조. 현재 최대12 기준6 충전. 평타3타4·절격 요구량12 및 나머지 동작 유지. 최대격 변경 시 절격 충전량도 같은 참조로 자동 반영.
검증: 실제runtime onHit에서6 충전/평타3타4 유지, 사이엔 회귀4그룹과347 회귀 통과. build/docs/check/verify/구문/ZIP CRC 확인. 실기기 플레이 미검증.
대상: cyien.js 및 README/PATCH LOG/project.json/DIVIDE TASKS/생성runtime.


## 밸런스 19항목·비행 도화선·관통탄 외곽 처리 — 3.0.0-character.347 (2026-10-19)

- 펠루나: 반격기 일반/3단계 모두 적중 여부와 관계없이 발동 후 즉시 3단계 강화. 기존 set-max 모듈을 after-attack으로 이동.
- 테르디온: 착탄 후 고정500ms 제거. 각 공격의 최대 사거리/탄속으로 산출한 비행 시간을 도화선 전체 시간으로 사용. 발사부터 경과 시간을 차감하며 가까이 착탄하면 남은 시간 대기, 최대 사거리에서는 즉시 폭발. 평타 약681ms/스킬463ms/반격417ms의 총 도화선. 반격의 짧게 지정한 착탄 거리도 최대350 기준 도화선 사용. 착탄 호/잔류/피해 예약은 같은 남은 시간을 공유. 남은 시간0에서도 반격 착탄 직격150 유지. 방패 등으로 폭약 제거 시 예약 폭발/호 취소 유지. 온라인 착탄 확정에 남은 도화선 전달.
- 키: 평타3타 코인 및 그에 따른 체력/스테미나 회복/설명 제거. 반격·예고장 보상 유지. 예고장 반경347→399.05(+15%), 설치 거리270 유지.
- 메라 모나: 모든 평타 단계 비용200→300, 변신 스킬600→0. 기존 적중 조건 유지.
- 헤브: 스킬200→150.
- 클레아: 일반/달그림자 평타 거리별 피해90/75/60/45→90/70/50/30. 최대90 유지.
- 사이엔: 평타2타150→100, 절격 최대격8→12, 평타3타 격2→4. 관련 조건/호·설명은 기존 참조 사용.
- 유이: 평타 비용200→250. 하푸푸: 체력1100→1000.
- 메이실: 중앙 치명타 부채꼴 각도40% 감소(halfAngle .1675516082→.1005309649). 일반 공격의 전체 부채꼴/사거리 유지.
- 라티스: 평타150→200.
- 큐리: 평타 전 단계 각각 범위20% 증가. 초기150→180/최종300→360, 중간 단계도 선형180/225/270/315/360으로 확대. 성장마다 복리 적용하지 않음. 초기 사거리 정렬/스타일은 공용 계산에 따라 근거리로 변경.
- 벽 관통 투사체: 실제 벽 관통 collisionPolicy.passWalls만 적용. 맵 외곽을 충돌/귀환/후속 기믹의 원인으로 사용하지 않고 유한 사거리까지 계속 비행. 맵 밖 귀환 시작 시 외곽으로 좌표를 강제 이동하지 않음. 무한 유효 사거리(expireAtRange:false 포함)와 boundaryMode:remove를 명시한 나레 스킬은 외곽에서 충돌 공격 없이 정리. 공중 투척만 임시로 벽을 넘는 투사체는 기존 외곽 처리를 유지.
- 반: 스패너 복구5→4타.
- 메인마드: 최대 차징이 이미1000ms이므로1초 유지 확인.
- 셸로: 스킬 비용300→200, 방어 및 연결 표시200→300ms.
- 다즈빈: 스킬 범위 투사체 반경150→180(+20%), 비행 사거리820 유지.

구조: 캐릭터 고유 수치는 데이터/기존 모듈을 사용. 공용 optional impact.fuse 및 delayFromProjectileFuse/durationFromProjectileFuse, projectile.boundaryMode만 추가. 캐릭터ID 분기 없음. 카샤 임시 숨김/지오핀 난이도2/후리 직전 패치 유지.
검증: 신규347 실제 runtime 회귀(미적중 강화·비용/피해/범위·단계별20%·격4/최대12·3종9거리 도화선/즉발/착탄 직격·삭제 취소·관통 외곽/무한/나레 정리). 기존 수치 기대값과 합성 도화선 테스트를 새 계약에 맞춤. 전체54개 회귀 스크립트·build/docs/check/verify/runtime 구문·ZIP CRC 확인. 실제 브라우저/실기기 WebRTC 플레이 미검증.
대상:16명 캐릭터 데이터·공용 ProjectileImpact/Module/Service/TargetPoint/AttackModule·OnlineDuel·관련 회귀·README/PATCH LOG/docs/project.json/DIVIDE TASKS/생성runtime.


## 지오핀 난이도2 — 3.0.0-character.346 (2026-10-19)

지오핀 stats.difficulty 4→2. 공용 난이도 목록/카드/정렬은 기존 단일 데이터 참조 사용. 다른 수치/입력/디자인 변경 없음.
검증: 조립runtime의 원본stats·카드stats·GAME_DATA.characterDifficulties 모두2 확인. build/docs/check/verify/runtime구문/ZIP무결성.
대상: geopin.js, README/PATCH LOG/project.json/DIVIDE TASKS/생성runtime.


## 후리 포식자 소모감소50%·타격회복5% — 3.0.0-character.345 (2026-10-19)

후리 포식자 staminaCostScale .6→.5(스테미나 소모40→50%감소). 자연활성 passiveBuff와 스킬강제활성 modifier를 동일 변경. 타격 회복은 최대체력8→5%(1000체력 기준80→50). 설명도50%감소와 실제 회복비율 참조에 일치. 스킬 기본600 유지, 이미 포식자 활성 시300 소비. 기존 봇/소환수/DOT/피해0 회복제외와 더미허용, 지속시간/색/공격수치 유지.

검증: 후리 실제runtime27개 회귀·독립3runtime 온라인2그룹·기존335밸런스 회귀 통과. 실제 평타150→75소모, 스킬강제활성 및 자연활성50% 일치, 타격50회복/원격확정50회복/금지대상회복없음. build/docs/check/verify/runtime구문/ZIP무결성. 실제 브라우저/다기기 플레이 미검증.

대상: huri데이터/설명·test-huri/test-huri-network/test-balance335·README/PATCH LOG/project.json/DIVIDE TASKS/생성runtime.


## 카샤 선택창 임시 숨김 — 3.0.0-character.344 (2026-10-19)

사용자 후속 지시에 따라 삭제하지 않고 구현/데이터/무기 이미지/기록을 모두 보존. kasha.selectable:false로 임시 숨김. 공용 CharacterCardDataService.all은 명시 selectable:false 캐릭터만 제외한다. 같은 카탈로그를 사용하는 메인/훈련 캐릭터 선택·금지창·라운드/최초 캐릭터 추첨·무작위 선택에서 카샤 미노출. 등록66명 유지/선택 가능65명. ProfileCharacterService와 직접get/전투데이터 접근은 보존하여 기존 기록이나 개발 검수에 영향 없이 나중에 selectable을 true로 변경하거나 필드를 제거하면 재노출 가능. 캐릭터명 분기 없음. 이전 공용 페이드·평타 홀드 복구·피해확정 중복방지 등 유지.

검증: 신규344검사에서 모든 정렬모드/금지목록/전체추첨65명에서 미노출, 원본/검 이미지/직접실행 보존 확인. 전체53개 회귀 스크립트 통과. build/docs/check/verify/runtime구문/ZIP무결성 확인. 실제 브라우저/다기기 WebRTC 미검증.

대상: src/data/characters/kasha.js, src/ui/CharacterCardDataService.js, tools/test-character-availability344.cjs, README/PATCH LOG/docs/KASHA/project.json/DIVIDE TASKS/생성runtime.


## 카샤 빛 회수형 심판·피해 숫자 정리 — 3.0.0-character.343 (2026-10-18)

카샤 색 #B8AA28→#FFFF7D. 밝은 노랑 후보(hue48~64, value100, saturation35~99)를 기존65명과 Lab 비교해 선택한 레몬색. 가장 가까운 기존색과 ΔE76 약21.1. 캐릭터/칸수게이지/평타/보상 빛에 같은 색 사용, 스킬의 명시적 빨강은 유지. 잘못 남은 스킬 설명150도도 실제220도로 교정.

상대가 카샤(소유 소환수 포함)의 공격을 저회할 때만 회피자 위치→카샤로 빛 이동. 다른 공격자의 공격 저회는 제외. 카샤가 직접 저회하면 자기 위치에서60높이로 올라갔다 내려오는 빛. 두 경우 기존 키 코인의 travelToken/areaCircle 이동·대상추적·333ms 타임라인을 공유하고 새 tokenStyle:light는 글자 없는4갈래 빛/중앙 밝은 점을 그림. 자기 회수는 followSource로 이동 중에도 함께 따라오며 상대 회수는 회피 지점에서 카샤 최신 위치로 이동. 실제 심판의 무게+1은333ms 뒤 지급. 표준 SimulationScheduleService source수명/사망·라운드초기화 취소 경로 사용. 최대10 유지.

공용 CharacterTriggerEffectService에 기존 state.progress의 선택적 delay를 지원하고 effect.spawn은 module.attackId로 무피해 utility AttackSpec을 참조할 수 있게 확장. 원래 shared.attack 경로는 유지. cause.source-is-self 조건은 소유자 관계로 원인 공격자를 비교. JustDodge 이벤트와 기존 duel-just-dodge-confirmed에 cause sourcePid/attackId를 보존하여 온라인에서도 다른 공격을 저회한 사건을 오인하지 않음. 캐릭터ID 분기나 새 패킷 타입 없음.

피해 숫자 원인1: 같은80ms창의 서로 다른150착탄이300으로 합산될 수 있었음. counterImpact presentation.damageNumberGroup:'execution'으로 실제 각 착탄 실행번호별로 분리. Presentation.damageNumber의 선택적 context를 로컬 damage-applied와 원격확정에 동일 전달. 다른 공격 합산 정책은 유지. 원인2: 같은 duel-hit-confirmed가 재수신되면 숫자/일부후속효과가 다시 처리됨. 라운드/송신자/공격자/대상/공격/실행번호/hitSequence의 공용 중복키로 재처리 차단(최대1024, reset정리, 번호없는 구버전은 기존처리). 실제 반격 피해는 탄당150 유지.

검증: 전체52개 회귀 스크립트 통과. 신규343회귀5그룹: 상대저회 빛/333ms전0·도착+1·무관한공격제외·자기저회 상승하강/글자없음·사망source정리·동시2착탄 실제합계300과 별개150+150표시·기존공격 합산유지. 카샤 이전검사에 도착지연 반영. 독립2runtime온라인6그룹: 원인공격 전달/중복저회1회·빛효과 복제·snapshot·탄별좌표/착탄피해·같은확정패킷을 각2번 전달해도3개의150표시. build/docs/check/verify/runtime구문/ZIP무결성. 실제 브라우저/다기기 WebRTC 플레이 미검증.

대상: kasha선언데이터·공용Trigger조건/효과·저회이벤트/확정패킷·travelToken렌더·피해숫자/온라인확정·회귀/문서/역할목록/생성runtime.


## 평타 홀드 연사 복구 — 3.0.0-character.342 (2026-10-18)

원인: 평타 Ability에 repeatWhileHeld:false가 설정되어 공용 PointerHoldInputService의 반복 입력을 차단. 클레아만 명시 금지를 유지하고, 메인마드/메후구/체리티/하츠하츠/셰리나 비아/나남낭/레이즈/레비나/키/티냐/큐리/사이엔/델트루브/시로/카샤15명의 LMB 불필요 금지 설정 제거. 기본값인 평타 홀드 반복을 재사용. 스킬/RMB/반격의 입력 정책은 변경하지 않는다. 차징 평타의 charge.start 상태 중복 방지/릴리스 발사, 실제 쿨다운/공격 간격/스테미나/상태 제한도 유지.

티냐의 formation activation LMB는 입력 특수 경로가 update 전체를 건너뛰어 정책만 제거해도 반복되지 않았다. 공용 PointerHoldInputService에서 formation activation의 lmb 슬롯만 기존 평타 반복 루프로 연결. 편집 입력/RMB는 기존 formation 전용 처리 유지. 새 캐릭터 ID 분기 없음.

검증: 전체51개 회귀 스크립트 통과. 신규342검사: 전체66명 repeat eligibility에서 클레아만 false/모든RMB false, 실제 카샤500ms 홀드3회 피해450·비용450·릴리스후 중단, 시로 홀드 중 차징 시작시각 유지/놓을 때 발사, 티냐 실제 반복 활성·비용 소비. build/docs/check/verify/runtime구문/ZIP무결성 확인. 실제 브라우저/다기기 플레이 미검증.

대상:15명 캐릭터 LMB입력데이터·PointerHoldInputService·test-primary-hold342.cjs·README/PATCH LOG/DIVIDE TASKS/project.json/생성runtime.


## 카샤 무게 조건·공터 착탄·공용 공격 페이드 — 3.0.0-character.341 (2026-10-18)

카샤 RMB trigger에 공용 state.progress-gte(심판의 무게1) 조건 추가. 무게0에서는 입력 거절하며 스테미나/속박/준비 상태/미리보기/이펙트를 만들지 않는다. 기존700ms 준비 후 무게 전량 소모와 공격 snapshot 유지.

원인: .340 실시간 live-target-point 예약 발사가 raw 마우스 좌표를 직접 spawn에 전달해 기존 지정점 공터 보정 경로를 건너뛰었다. AttackService.resolveAimTargetPoint 공용 helper에서 원본 target-point projectile의 사거리 제한과 기존 resolveTargetPoint→WorldGeometryService.nearestOpenPoint를 조합. 매 발의 실시간 조준과 반격 목표 원형 미리보기가 같은 보정을 사용. 루네프 번개와 동일한 공터 함수/기본 clearance2. 기존 탄별 발사 패킷에는 보정 완료 착탄점을 전송. 비행 중 탄의 목표는 고정 유지.

AttackVisualStyle.fadeOpacity 공용 정책: 기존 잔여 불투명도0~1을 .35~1로 변환해 사라지기 직전에도 원래 선명도의35% 유지. 기본 투사체 사거리말단·정지투사체 수명·공격 잔상·원형/부채꼴/직선/회전/범위/지대 등 공격 FX와 무기 잔향에 공유. 실제 공격 지속시간/피해 시각/스윙·확장·축소 geometry/호게이지 감소는 유지. 공격 수명 종료 시 기존 제거 경로로 사라진다. 은신/무기 사망 페이드/피해 숫자/설정 UI에는 적용하지 않는다. fadeOut:false로 유지되던 효과도 그대로 유지한다.

검증: 전체50개 회귀 스크립트 통과. 신규341검사: 무게0 입력 부작용 없음·무게1 시전/소모·벽 중앙 지정의 실제 공터 착탄·준비 미리보기와 일치·다음 탄 실시간 벽 좌표도 재보정·공용35%종료/67.5%중간 페이드 및 실제 원형 렌더/Training.draw. 기존340 검사는 공터 보정에 맞춰 맵 내부 좌표로 교정하고, 분리 서비스 테스트는 새 공용 시각 토큰을 실제로 로드하도록 의존성 보완. build/docs/check/verify/runtime구문/ZIP무결성 확인. 실제 브라우저·다기기 WebRTC는 미검증.

대상: kasha데이터·AttackService/CounterModuleService/SimulationScheduleService·AttackVisualStyle/Training/원형/회전/정지탄/무기잔향 렌더·관련검사·문서/역할목록/생성runtime.


## 카샤 220도 심판·실시간 착탄 조준 — 3.0.0-character.340 (2026-10-18)

무기 회전을 반대 방향(-2π)으로 변경. 색 #8C8C46→#B8AA28로 노란색 강화. 스킬 사거리900/선딜700ms/스윙400ms/무게소모·체력비례피해·벽관통은 유지하며 전체 각도150→220도(halfAngle110도)를 미리보기/준비/실제스윙/피해geometry에 동일 적용. 미리보기와 준비/공격 이펙트는 빨강 #FF4646 계열. 실제 적중에 공용 movement.knockback 거리350·속도22 추가. 카샤 전용 판정/CC 경로 없음.

반격은 각 발사 순간의 마우스 지점을 읽는 공용 live-target-point 조준으로 변경. 이미 비행 중인 탄은 확정 착탄점을 유지. 원격 행동 재생은 중복 탄을 예약하지 않고 기존 실제 탄별 패킷의 발사 원점/각도/착탄점을 사용. 준비 중 뒤편 검 weaponImage3개는 제거하고 같은 위치/수명의 공용 weaponProjectile 프레젠테이션으로 표시. 대기와 비행 모두 같은 anchor-cross 원형+밝은 중앙+ 형상 렌더를 공유. 전투 투사체는 실제 발사 때 생성하므로 준비 중 충돌/피해 없음. 비행 중 무충돌·착탄150/원형100·180ms간격·뒤편출발 유지.

검증: 전체49개 회귀 스크립트 통과. 신규340검사에서 실제 ±100도 적중/±125도 제외, 붉은 미리보기/준비/스윙, 실제 넉백350/속도22, 매 탄 최신 지점 및 기존 탄 지점 유지 확인. 독립2runtime 온라인 검사도 세 탄의 서로 다른 착탄점 동기화/중복패킷 차단/착탄피해 통과. build/docs/check/verify/runtime구문/ZIP무결성 확인. 실제 브라우저·두 기기 WebRTC 플레이는 미검증.

대상: kasha 데이터, 공용 예약/연속발사/온라인 탄별 수신, 공용 무기투사체 렌더와 월드준비표시, 카샤회귀/문서/역할목록/생성runtime.


## 카샤 소모형 심판·후방 착탄검 및 레이카 이동 무적 — 3.0.0-character.339 (2026-10-18)

카샤14항목 반영. 색 #8d9156→#8C8C46: hue60도의 탁한 황색으로 조정, 기존 팔레트와 최소 ΔE76 약24.5로 유사색을 피함. 기본 집행검은 위/아래/좌/우 끝이 뾰족한 십자 검 실루엣으로 재설계. 스킬 준비/공격에 사용하던 거대한 검 이미지와 관련 미사용 bladeImage 렌더·weapon-image 투사체 렌더 경로 제거. 기본 무기 이미지는 유지하며 실제 공격 때 공용 mode 회전. 평타/스킬은 실제 발동 시1회전, 반격은 각 투사체 생성 시1회전.

심판 무게는 적이 저회하거나 자신이 저회할 때1, 최대10. 회피 중 피격 조건 제거. 스킬은700ms 선딜 종료 후 실제 발동할 때 현재 무게로 피해 snapshot을 먼저 확정한 뒤 전량 소모. 선딜 중 취소되면 소모하지 않는다. 발동 후 새로 획득한 무게는 기존 스윙 피해에 섞이지 않는다. 스킬 사거리500→900(+80%), 전체150도, 벽 관통, 스윙700→400ms. 속박은 준비700+스윙400=1100ms. 미리보기/공개 준비 연출/실제 스윙 geometry 일치. 비용600/쿨1800/무게당 최대체력8% 유지.

반격은 공용 anchor-cross 무기투사체(반경18)로 변경. 마지막 이동 방향의 뒤편3위치(전방좌표 -95/-130/-95, 좌우좌표 -70/0/70)에서180ms 간격 투척. 미이동 시 기본 방향0. 배경의 준비 검도 같은 좌표 회전을 쓰고 이동방향이 바뀌면 다음 탄의 실제 출발 위치도 최신 방향으로 갱신. 비행 중 적/벽/방어영역 충돌·피해 없음, 지정 착탄 지점의100원형 범위에 탄당150 및 공용 무력화넉백. 미리보기는 같은 위치100원형만 표시하며 비행 경로 미표시. 기존850투척거리/탄속25 유지. landing-only는 선택적 공용 충돌 정책이며 다른 투사체 동작은 유지. 착탄 후속 AttackSpec은 oncePerProjectile로 중복 피해 차단.

레이카 가호 스킬의 상승/강하 이동에 evasionUntargetable을 명시하여 이동 상태 자체가 회피 무적을 보장. 기존 이동시간 evasionInvulnerable 버프도 유지. sourceRelocate부터 movement.start/serialize/remote-state와 공용 대상 정책까지 같은 플래그 전달. 이동 종료/정리 시 함께 해제되며 반격/다른 캐릭터에는 변경 없음.

공용 확장: 마지막 이동각 helper·탄별 원점 방향 옵션·무기 이미지 상대좌표 및 사망표본 각도 snapshot, 기존 duel-state의 마지막 이동각 전달. 조건 없는 on-projectile-shot mode.toggle은 매 발에 적용하고 명시 perpendicularSide가 있으면 기존 좌우 선택 유지. 캐릭터ID 분기·새 패킷 타입 없음.

검증: 기존 카샤18그룹을 변경된 계약으로 갱신, 추가339회귀13그룹(900/150/400/벽관통/이미지제거·소모와 snapshot/취소/새스택·자신저회/피격제외·5방향 출발/이미지 일치·연속탄 방향 갱신·공격별회전·실제 비행 적/벽/방어 무충돌과 착탄150/CC/중복차단·착탄원만 미리보기·레이카 상승/강하 로컬/원격 무적 수명), 독립2runtime온라인5그룹(저회중복·소모된비율 snapshot·3탄좌표/목표·마지막이동각/이미지·원격3착탄 총450/CC 중복없음). 전체48개 회귀 스크립트 통과, 최종 색 변경 후 카샤36그룹 재확인. build/docs/check/verify/runtime 구문/ZIP 무결성. 실제 브라우저/두 기기 WebRTC 플레이 미검증.

대상: kasha/reika 데이터·공용 무기벡터/표시/이동방향/예약/공격/방어/이동무적/온라인 상태·관련 회귀·문서와 생성runtime.


## 카샤 — 심판의 집행자 추가 — 3.0.0-character.338 (2026-10-18)

66번째 공식 캐릭터 카샤(kasha). 체력1300/느림3.75/반격형 근거리 딜러, 탁한 황색 #8d9156. 기존65명 팔레트를 Lab 공간에서 비교하여 황색 후보 중 최소 색차가 큰 색을 선택(가장 가까운 기존색과 ΔE76 약29). 새 캐릭터의 입력/공격/상태/진행도는 순수 데이터로 기존 모듈을 조합하며 사용자 캐릭터 편집기는 추가하지 않았다.

심판의 저울: 적의 실제 저스트 회피 확정 또는 자신이 회피 도중 직접 피해를 받으면 무게1, 최대10. 적의 저회는 카샤 자신의 공격으로 한정하지 않으며 거리 제한 없음. 자신/아군의 저회 및 DOT 제외. 기존 progress/segmented-gauge로10칸 표시, 무게는 사용 시 소모하지 않는다. 로컬 확정 이벤트와 기존 duel-just-dodge-confirmed를 공용 관찰 트리거로 연결하고 소유자 권위·라운드/대상/시작시각 토큰으로 중복 방지.

집행검:275 부채꼴150피해/스테150/쿨500ms. 죄의 무게:700ms 선딜·사거리500/전체각도 약160도·700ms 우→좌 스윙·준비와 공격 중1400ms속박·스테600/발동 후 쿨1800ms. 1무게당 대상 최대체력8%(0~80%)를 실제 스윙이 지나갈 때 대상별1회 적용. 조준은 시작시 고정, 준비 범위/검과 실제 피해가 벽을 공유. 기절/빙결/무력화/수면은 선딜 중단, 일반 밀어내기는 기존 공용 규칙 유지. 삼중 집행:공용300ms반격 선딜 후 주변3위치에서0/180/360ms 순차 검 발사. 탄당150/탄속25/반경18/최대거리850, 지정 지점 고정, 무력화넉백100·속도14. 반격 이름·난이도4·미지정 피해/비용/거리/쿨은 임시 기본값이며 사용자 요청 시 조정. 검 무기 형상은 공용 벡터 기반의 직선 집행검·저울 양각으로 구현.

공용 확장: CharacterTriggerEffectService.observe는 적 이벤트 관찰·소유자 권위/중복검사만 담당, combat.dodging 조건의 target 선택 허용. delayed volley originOffsets/target-point 조준은 기존 예약·발사 패킷으로 실제 발사위치/각/목표 동기화, 원격 중복 예약 제외. effect.spawn.presentationOnly/angleMode는 선딜 연출이 공격 성공으로 오인되지 않게 분리. arcSweep.bladeImage와 weapon-projectile weapon-image는 기존 무기 벡터/팔레트로 렌더, blade는 동일 벽 clip 사용. opt-in snapshotAttackScalars가 애니메이션 공격의 준비된 damageRatio/최대체력 피해비율을 기존 effect-spawn에 보존하여 원격 progress가 늦어도 피해 일치. 캐릭터ID분기/새 네트워크 패킷 없음.

검증: 카샤18그룹(스펙/색/사거리·저회조건/중복/최대10·회피중실제피격/서있음/DOT·0/1/5/10무게·700ms선딜/방향/속박/스테/대상별1회·벽·자원/쿨·4종중단·평타·실제반격3위치/시간/목표/CC상속·유한벡터렌더·실제Training.draw의선딜/스윕/검투사체), 독립2runtime온라인3그룹(적저회확정1회·원격스택지연중40%피해1회·3검 실제 위치/각/목표 동일 및 중복패킷무시). 전체47회귀 스크립트 통과. 신규등록에 맞춰 기존 수량 기대값66 갱신, 중앙 무기 검사는 반격 중에만 나타나는 주변 소환검 배치를 별도로 검증. build/docs/check/verify/runtime구문/ZIP무결성 확인. 실제 브라우저/두 기기 WebRTC 플레이 미검증.

대상: kasha데이터·출시순서·공용표시/조건/관찰/예약/투사체/공격/효과/벡터렌더, 관련 회귀 및 docs/KASHA.md/README/PATCH LOG/project.json/DIVIDE TASKS/생성runtime.


## 투사체 설정 변환 누락 전수 수정 — 3.0.0-character.337 (2026-10-18)

원인: ProjectileModuleService.config가 projectile.impact를 명시 필드로 재구성하면서 requireSuccessfulHit/resolveOnGuard/reasons/previewAttackIds를 누락했다. 이전 로온 검사는 변환 완료 behavior를 직접 만들어 실제 변환 누락을 통과시켰다. 전체65명 실제 컴파일 AttackSpec의 impact/return/collision/waypoint 설정 키를 대조해 실제 전달 경로에서 빠지는 옵션을 확인했다. Ability 입력용 waypoint 명령은 별도 원본 모듈 경로이므로 투사체 behavior 변환 대상과 구분한다. 미리보기 전용 previewAttackIds는 기존 원본 참조라 시로의 현재 미리보기 오류로 판정하지 않되 변환 결과에도 보존한다.

수정: requireSuccessfulHit/resolveOnGuard/reasons/previewAttackIds 전달. 공용 ProjectileImpactService.allowsReason에서 reasons가 지정된 경우에만 종료 사유를 제한하며 target-point/arrival은 같은 도착 사유로 취급한다. 거절된 사유는 impactResolved/후속 공격/장판/이동을 변경하지 않는다. 이유 미지정 공격은 기존 동작 유지. 로온 스킬 저회/무적에서는 지대·이동·적중착탄 전송 차단, 정상 적중 지대 유지. 셰리나 평타/반격 방어 시 live 잔향을 실제 정지 경로로 마감. 제리 평타·라임 반격·큐리 반격·뉴 스킬의 기존 reasons 조건을 실제 후속 공격·필드 실행에 반영. 캐릭터 수치/설명/디자인/모듈 구성 변경 없음. 추가 캐릭터 전용 분기 없음.

대상: src/projectiles/ProjectileModuleService.js, ProjectileImpactService.js, tools/test-projectile-config337.cjs, project.json, README/PATCH LOG/DIVIDE TASKS, 생성 runtime.js.
검증: 실제 조립 runtime에서65명 설정 변환 누락0; 로온 실제 발사→저회/무적→지대0·정상적중지대1 및 허위착탄 전송0; 셰리나 두 공격 실제 방어제거 경로 잔향300→150 마감·live해제; 제리/라임/큐리/뉴 허용/거절 사유 및 arrival별칭; 시로 빈미리보기목록/미지정사유 유지. 전체45개 회귀 스크립트 통과. build/docs/check/verify/runtime구문/ZIP 무결성 검사. 실제 브라우저/두 기기 온라인 플레이 미검증.


## 셰리나 반격 피해 평타 통일 — 3.0.0-character.336 (2026-10-18)

반격기 직격 damageRatio를 평타와 동일하게 변경. 반격 잔향 피해도 평타 잔향과 동일함을 확인해 유지. 범위/발사수/넉백/기타 수치 유지. 검증: 직격·잔향 배율 동일 및 build/docs/check/verify/runtime 구문 검사.

## 전투 수치·인투 저격 쿨다운·셰리나 잔향 방향 — 3.0.0-character.335 (2026-10-18)

후리 적중 회복 최대체력8%, 포식자 소모감소40%(scale0.6), 스킬 기본600(이미 포식자 활성 시360). 메이실 체력1200. 미아루키 근/원거리 평타 비용150, 피해150/100. 메라모나 변신600, 아츠테오 스킬300. 카논 적중 스테미나60. 인투 sniperCounter에 기존 sniper의 intu-primary 공유 지연600ms를 적용해 반격 첫 저격탄 후 평타 즉시 발사 방지. 셰리나 counterEchoTick에 공용 away-from-impact-axis 방향을 적용해 잔향 중심선 양옆으로 수직 넉백. 장판 실제 중심/각도를 실행에 보존해 소유자가 이동해도 방향 유지. 기존 잔향 피해/거리/속도 유지. 검증: 비용/피해/회복 회귀, 인투600ms, 잔향 수평/수직/대각 양쪽 방향 및 전체 회귀/build/docs/check/verify/구문 검사. 실제 다기기 브라우저 검수는 미실시.

## 후리·레나·라티스 난이도 — 3.0.0-character.334 (2026-10-18)

후리3/레나1/라티스3으로 난이도 설정. 후리와 라티스는 기존3 유지, 레나3→1. 공식 stats.difficulty를 카드·설명·정렬에서 공용 참조. 검증: 데이터3/1/3 및 build/docs/check/verify/runtime 구문 검사.

## 참가자 카드 TOP-PLAYER 소유자 판정 — 3.0.0-character.333 (2026-10-18)

카운트다운/라운드 준비 카드의 TOP-PLAYER를 로컬 계정이 아닌 카드 소유 PID의 프로필 UID로 판정. 상대 프로필이 없으면 표시하지 않으며 로컬 계정 대체 제거. 일반 선택 카드는 기존 계정 판정 유지. 프로필 snapshot에 firebaseUid 보존. 카드 스타일 적용 직후와 랭킹 비동기 갱신 모두 동일 판정 사용. 검증: 소유자별 배지·누락/게스트·UID 우선순위·비동기 갱신 회귀, build/docs/check/verify/구문 검사.

## 라티스 지속전투형 분류 — 3.0.0-character.332 (2026-10-16)

라티스 classification.style을 행동제약형(9)에서 지속전투형(3)으로 변경. 공용 스타일 설명·필터·정렬에 같은 데이터 적용. 체력1300 및 전투 수치 유지. 검증: 라티스 회귀, build/docs/check/verify/runtime 구문 검사.

## 라티스 표기/체력·키3타 코인·후리 이속 제거 — 3.0.0-character.331 (2026-10-16)

라티스 월척 키 표기를 RMB RECAST→RMB/RMB, 체력1200→1300. 후리 포식자의 speed 패시브와 우클릭 speed modifier.set,설명에서 이동속도30% 증가 제거. 자연 활성/잔여/스킬 활성 동안에도 기본 이동속도 유지. 평타250ms/210도/150사거리 및 다른 포식자 효과 유지.

키 평타3타(lmbFinal) 실제 적중 시 기존 반격기의 코인과 동일하게 주황 travelToken 연출 및333ms 후 최대체력/최대스테미나20% 회복. 기존 resource.restore/effect.spawn 조합을 그대로 사용하고 oncePerExecution으로 여러 적을 맞혀도3타1회당 코인1개 효과만 발생. 1·2타/미적중/무적·회피한3타에는 지급하지 않는다. 설명에3타 적중 보상과 실제 비율 참조 추가.

검증: 실제 runtime 키3타 지연회복/다중적중1회/1·2타없음/빗나감·회피없음,후리 자연/잔여/스킬 이동속도1.0,라티스체력1300/기존끌기·피해·연출 회귀. 전체42개 회귀/build/docs/check/verify/runtime구문/ZIP 무결성.


## 채팅 ESC 설정 동시 열림 수정 — 3.0.0-character.330 (2026-10-16)

원인: window capture 단계의 PanelController가 OnlineChatService/CharacterCommandInputService보다 먼저 ESC를 소비하며 채팅을 닫은 뒤 설정도 토글했다. 활성 채팅/명령 입력이 있으면 기존 close 동작만 실행하고 즉시 종료하도록 입력 우선순위를 수정. 일반 채팅은 기존 selectDraftOnReopen 옵션을 유지하고 가에 명령은 기존 buffer 정리 경로 사용. 채팅을 닫은 ESC의 키반복으로 설정을 열지 않는다. 다음 별도 ESC부터 기존 설정 열기/닫기 유지. 준비 화면과 실제 게임 모두 같은 입력 경로 사용.

검증: 실제 runtime 채팅 ESC→채팅만닫힘/설정닫힘,누르고있음 무효,명령ESC도 입력만닫힘,다음 별도ESC 설정열기/닫기,준비화면 동일 동작. 전체41개 회귀/build/docs/check/verify/runtime구문/ZIP 검사.


## 후리 연사·포식자 이동속도·평타 각도 — 3.0.0-character.329 (2026-10-16)

평타 쿨350→250ms(0.25초), 부채꼴 전체180→210도(halfAngle105도). 사거리150 유지. 포식자 활성 중 speed+0.3(이동속도30% 증가) 추가. 기존 staminaCostScale 포식자 버프의 활성 여부를 공용 passiveBuffs 조건으로 참조해 자연 조건 유지·조건 이탈 후 잔여2초와 함께 동기화하고 비활성 시 즉시 제거. 스킬 강제 포식자도 같은 sourceId의 공용 modifier.set로 즉시 속도 증가를 부여. 동일 sourceId라 프레임 갱신/자연조건/스킬 간 중첩되지 않는다. 설명에 실제 속도 증가량 참조 추가. 피해/회복/자원 비용 등 다른 수치 유지.

검증: 실제 runtime 평타250ms/210도/150,자연 포식자 및 잔여시간 speedMult1.3·갱신 중첩없음·종료1.0,스킬 즉시1.3·2초뒤1.0,후리 기존회귀와 독립3runtime 네트워크회귀/build/docs/check/verify/runtime구문/ZIP 무결성.


## 카운트다운 준비 취소 차단·어두운 버튼 — 3.0.0-character.328 (2026-10-16)

게임/라운드의 모든 참가자가 준비해 카운트다운이 시작된 이후에는 준비 취소를 거부한다. 이전 준비 취소 허용은 선택/상대 대기 단계에만 유지. 로컬 요청/버튼 클릭 및 호스트 승인 모두 단계 검사하고 카운트다운 버튼은 비활성 “N초 후 시작...”로 복구. 이미 시작한 카운트다운을 취소 패킷으로 중단할 수 없다.

사용 가능한 준비 취소 버튼은 ready-cancel 공통 클래스로 어두운 배경/글자/테두리,글로우없음/어두운hover를 사용한다. 비활성 처리로 가장하지 않아 대기 단계에서는 클릭 가능. 최초 캐릭터 준비/게임 준비/라운드 준비의 준비/취소 상태에 따라 클래스를 동기화하며 새 선택 화면에서 이전 스타일 제거. 기존 증강 실제시작1회 지급 유지.

검증: 실제 runtime 대기중 취소 허용/카운트다운 로컬·호스트취소 거절/카운트다운 진행과 증강1회 지급/버튼 비활성·라벨/취소 어두운 클래스/관전자 잠금, 전체40개 회귀/build/docs/check/verify/runtime구문/ZIP 검사. 실제 브라우저 화면/다기기 플레이는 별도 확인 필요.


## 후리 스킬 기본 소모량400 — 3.0.0-character.327 (2026-10-16)

후리 아드레날린 포션 기본 스테미나800→400. 기존800이400 소모되던 경우는 포식자 소모량50% 감소 적용에 따른 정상 공용 비용 계산이었다. 기본400 변경 후 비활성 시400, 이미 포식자 활성 시200(추가 가산 버프 없을 때). 다른 공격의50% 감소 규칙은 유지. 검증: 실제 runtime 기본소비400·기존버프중200·자원부족 미발동·평타75 및 후리 전체회귀/build/docs/check/verify/runtime구문/ZIP 무결성.


## 라티스 미끼·월척 피해 조정 — 3.0.0-character.326 (2026-10-16)

미끼 적중 피해150→100, 월척 재사용 피해0→100. 재사용의 contactOnly/confirmContact/effectsOnly를 제거해 일반 delivery.target 피해와 끌기200을 함께 적용. 설명은 실제 피해 참조를 다시 표시. 사거리/속도/비용/2초 기회/본인 점선/일반 투사체/적중 잔향 없음/재사용 회전 유지. 검증: 실제 runtime 미끼 단독100·재사용100 합계200 및 기존 라티스 회귀, build/docs/check/verify/runtime 구문/ZIP 무결성.


## 후리 회복·평타 범위 조정 — 3.0.0-character.325 (2026-10-16)

포식자 적중 회복을 최대체력5→10%(체력1000 기준100)로 상향. 기존 더미 허용/봇·소환수·DOT 제외 규칙 유지. 평타 전체각도180도(halfAngle π/2), 사거리130→150. 판정 사거리는 공격 사거리 단일 참조로 연결해 공용 미리보기/판정/설명/사거리 정렬이 일치한다. 회복 설명도 실제 maxResourceRatio 참조로 변경. 반격 범위 및 다른 수치 변경 없음. 검증: 실제 runtime 후리 전체 회귀와 독립3runtime 네트워크 회복, 평타 각도/사거리 및 build/docs/check/verify/ZIP 검사.


## 메이실·시아넬리 난이도 조정 — 3.0.0-character.324 (2026-10-16)

메이실 난이도4→1, 시아넬리3→5. 공식 캐릭터 stats.difficulty만 수정해 카드/설명/정렬의 공통 참조로 반영. 전투 수치 변경 없음. 검증: 실제 runtime 컴파일 후 난이도1/5 확인, build/docs/check/verify/runtime 구문 및 ZIP 무결성.


## 정상 레코드 정산의 잘못된 서버 정정 수정 — 3.0.0-character.323 (2026-10-16)

확인한 원인1: FFA 중립 순위(3팀2위/4팀2·3위)에 ffaScore.kind가 neutral이어도 예상 점수 계산이 win 분기로 들어가100~200을 먼저 부여했다. 문서 규칙대로 중립 예상 획득량0으로 수정. 승리/패배/불균형 배율은 유지.

원인2: applyServerProgress가 개별 result.after 대신 응답 progress.characterRecords의 누적 현재 점수를 해당 라운드 after로 기록했다. 예:1라운드 확정100과 누적300을 비교하며 정상 응답도 정정 처리. result.after를 라운드 결과로 사용하고, 계정 누적 점수는별도로 progress에서 반영한다. before/after 기준점 이동만으로 서버 정정을 띄우지 않고 해당 라운드 delta 차이만 비교. 실제 획득량 차이는 정상 레코드 확정 획득량 토스트와 개발자 진단 로그로 표시하며, 서버가 명시적으로 거절한 정산 오류/회수 경로는 유지한다.

원인3 재현: 최신 확정 plays3/300 이후 지연된 plays2/200 응답이 오면 기존에는200으로 덮었다. 라운드 응답 반영 시 기존 서버 확정 캐릭터별 plays가 더 큰 스냅샷을 보존한다. 점수 최대값을 고르는 방식이 아니므로 새plays6의 정상감점500 등은 수용. 낙관적 점수는 비교 기준으로 쓰지 않는다. 정상 동기화/오류 구분을 위한 실제 서버정산 검증을 우회하지 않는다.

검증: 순수 실제 서비스 로딩 재현에서 FFA 중립0/승리배율 유지,누적300와 라운드100 분리,역순응답 최신점수 보존,동일delta 기준점이동 무알림,실제차이 확정값 표시,새 감점수용 확인. 기존 로그인/캐시 정산 동기화 회귀 포함 전체40개 스크립트/build/docs/check/verify/ZIP 무결성. 운영 서버 응답 로그와 다기기 실전은 직접 확인하지 않았으므로 실제 발생건 전체가 같은 원인이라고 단정하지 않는다.


## 준비 취소·지오핀 난이도·월척 무피해 — 3.0.0-character.322 (2026-10-16)

지오핀 난이도4. 라티스 월척 피해0/설명 피해 문구 제거,끌기200/비용100/재사용2초 유지. delivery.target에 기존 contactOnly/confirmContact 영향값 전달 옵션을 추가해 피해0이어도 회피·무적 검사를 거친 접촉/끌기를 유지하며 피해·회복/흡혈 이벤트를 만들지 않는다. 후리에서 사용하던 공용 피해0 접촉 경로 재사용.

캐릭터 선택 준비·게임 준비/증강 선택·라운드 준비에서 준비 완료 버튼을 준비 취소로 전환. 게임/라운드 카운트다운 중에도 취소 가능. 취소 요청은 duplex ready-cancel(stage) 패킷으로 호스트만 적용하며 활성 참가자/단계/준비 여부를 검증하고 관전자/진행중 요청은 거부. 호스트가 기존 ready-state 패킷에 phase/cancelledPid를 담아 전체에 동기화. 선택값은 UI에 유지하며 취소한 본인의 카드 잠금/결과뷰/버튼을 복원한다. 타인의 준비는 유지. 일반전 최초 자동 카운트다운은 유지하되 취소 후에는 명시적 재준비 필요.

취소 시 타이머를 지우고 세대 번호를 증가시켜 이전 카운트다운 콜백이 재준비한 새 단계에 개입하지 못한다. 라운드 증강은 준비 클릭에서 지급하던 것을 실제 다음 라운드 시작 직전으로 옮겨 취소·재준비 중복 지급을 방지. 캐릭터 변경도 기존대로 실제 시작 직전에만 적용.

검증: 실제 runtime 호스트 게임카운트다운 취소/재준비/이전콜백 무효,라운드 준비/카운트다운 취소,증강 최종1회 지급,부적격요청 거부,UI 버튼·선택잠금 복원·관전자 잠금,월척 무피해/끌기200. 전체39개 회귀/build/docs/check/verify/ZIP 검사. 실제 다기기 브라우저 플레이는 별도 확인 필요.


## 라티스 일반 투사체·적중 잔향 제거 — 3.0.0-character.321 (2026-10-15)

라티스 미끼를 weapon-projectile anchor-cross에서 기본 원형 projectile-style로 변경. 적중 시 weaponImageEcho 제거. 기존 본인 전용 투사체 점선과 적중 대상 점선/2초 재사용/벽 관통/수치/월척 회전은 유지한다.

일반 투사체의 선택적 showLink를 공용 TrainingWorldDrawService.drawProjectileOwnerLink로 렌더하도록 연결했다. 명시적으로 요청한 일반 투사체만 연결하며, 기존 무기 투사체 분기는 그대로 둔다. 소유자와 현재 플레이어가 같을 때만 렌더하고 캐릭터 전용 분기 없음.

검증: 일반 투사체 형상·소유자 전용 점선·적중 잔향없음·대상 연결/끌기/회전 유지 및 전체38개 회귀/build/docs/check/verify/ZIP 검사. 실제 다기기 브라우저 플레이는 별도 확인 필요.


## 라티스 연결선·무기 연출·수치 및 지오핀 근거리 조건 수정 — 3.0.0-character.320 (2026-10-15)

라티스 평타225/월척 끌기200/반격150. 낚시찌는 기존 공용 weapon-projectile anchor-cross의 소유자 전용 점선 연결을 사용한다. 적중 후에는 captureHitTarget 시간창과 공용 conditionalTargetLinks로 원래 맞은 적에 점선 연결(본인만, 재사용/2초만료/사망 시 종료). target.matches-state-target 공용 조건을 추가해 시간창에 기록된 ID만 표시하며, 기존 은신/관전자 숨김 규칙을 따른다. 연결선의 벽 통과는 미끼와 동일하며 실제 끌기 이동은 기존 충돌을 따른다.

미끼 실제 적중 시 공용 weaponImageEcho로 낚싯대 잔향. 월척은 delivery.target에 on-delivery 모션이 발생하지 않아 회전이 빠졌으므로 after-attack으로 모션 시점을 수정했다. 스킬 재사용 비용/기회 처리 및 대상 ID 네트워크 전달 유지.

지오핀 점선 원/아이디어 범위350과 근거리 모듈 조건220이 달랐다. ideaModules.closeDistance와 점선 원 범위를 ideaModules.range 단일 참조로 연결해350이하 근거리,350초과 원거리로 통일했다. 실제 근거리 공격 사거리220/넉백60 등은 유지.

검증: 실제 runtime 끌기200/평타225/반격150/미끼 적중 잔향/재사용 회전/맞은 대상만 연결·소유자만 표시·소비 후 종료/지오핀350 경계 판정. 전체38개 회귀/build/docs/check/verify/ZIP 무결성. 실제 다기기 브라우저 플레이는 별도 확인 필요.


## 라티스 추가 — 3.0.0-character.319 (2026-10-15)

라티스/능숙한 낚시꾼: 체력1200, 빠름4.25, 행동제약형 근거리 딜러, 파란계열 #358fb8(중복없음), 난이도3. 미지정 수치: 평타150/사거리300/부채꼴 약155도/소모150/쿨450ms. 미끼150/사거리600/탄속30/크기14/소모300/쿨1500ms. 월척150/끌기80·속도8/소모100/적중 후2초 이내 한번. 반격250/전방직사각300·반폭65/무력화넉백100·속도12/공통선딜300ms.

스킬 미끼는 projectile.pierce의 벽만 관통하며 첫 적에게 실제 적중하면 captureHitTarget으로2초 시간창에 적 ID를 기억한다. 공용 action.attack alternates에 선택적 targetStateKey를 추가해 해당 시간창의 대상 ID를 실행의 targetEntityId로 전달하며, 기존 delivery.target과 movement.pull로 월척을 처리한다. 새 캐릭터 전용 분기 없음. 대상 ID는 기존 duel-action 결과에 포함되므로 원격에서 재조준/새 대상 선택을 하지 않는다. 재사용 성공 시 consume으로 기회 소비. 죽은/잘못된 대상은 비용 없이 기록 제거, 비용 부족은 기록 유지. 빗나감은 기록 없음. 끌어당김 이동은 기존 지형 충돌 준수.

보드 등과 같은 공용 벡터 무기 시스템에 낚싯대·릴·줄·낚시찌 형상을 등록하고 공격 시 회전. 재사용 가능한2초는 공용 호게이지 표시. 반격은 기존 공용 내려치기 직사각 판정 및 무력화 넉백. 평타 사거리 분류는300(근거리).

검증: 실제 runtime 스펙/중복없는색/평타150/벽관통 적중150/원래 대상만 재사용150·끌기/빗나감/2초만료/대상사망/비용부족/반격250·넉백/네트워크결과 대상ID. 전체38개 회귀/build/docs/check/verify/ZIP 무결성. 실제 다기기 브라우저 실전 검증은 별도 필요.


## 샤베트 이른 두 번째 클릭 즉시 공격 — 3.0.0-character.318 (2026-10-15)

두 번째 클릭이250ms보다 이르면 해당 클릭 시점에 일반 평타를 즉시 발사한다. 타이밍 성공 입력(250~300ms)은 기존대로300ms 종료 시 강화 공격. 두 번째 클릭 없는 일반 공격도300ms 종료 유지. 연사간격500ms/소모150/일반100·성공200/빙결500ms 등 나머지 수치 유지.

공용 state.window select에 선택적 resolveImmediately를 추가하고, 기존 창의 resolveNow continuation을 호출하도록 연결했다. 원래 예약과 즉시 완료가 동일한 continuation을 사용하며 completionPending 선점으로 중복 발사를 막는다. 즉시 종료 시 expiresAt/completedAt을 실제 시각으로 갱신해 미리보기/게이지가 계속 진행하지 않는다. 기존 windup commit을 즉시 전송해 원격 화면도 동일한 일반 공격을 실행하며 원래 예약 시간에는 commit/공격을 다시 발생시키지 않는다. 캐릭터 ID 분기 없음.

검증: 이른 입력1/100/249ms 즉시 일반공격 생성,100ms 입력 후200ms에100피해(원래300ms 이전),원래 예약 이후에도 총100피해 유지,성공/연타실패확정/다음공격초기화 유지. 전체37개 회귀 및 build/docs/check/verify/ZIP 무결성. 실제 다기기 브라우저 플레이는 별도 검증 필요.


## 샤베트 두 번째 클릭 판정 확정 — 3.0.0-character.317 (2026-10-15)

과냉각의 두 번째 클릭 한 번으로 성공/실패를 확정한다. 첫 클릭 후250~300ms 사이면 강화200피해/빙결500ms, 일찍 누르면 일반100피해로 고정된다. 이후 같은 선딜 안에서 연타해도 결과를 바꾸지 못한다. 두 번째 클릭 없이 선딜이 끝나면 일반 공격. 새 공격은 decided:false로 다시 시작. 기존 선딜300ms/연사간격500ms/소모150/사거리294 유지.

기존 공용 state.window select와 state.timed-data-equals만 조합해 캐릭터 데이터에 decided 플래그를 추가했다. 확정 이후의 클릭은 선택을 변경하지 않고 기존 활성 창 소비 모듈로 처리한다. 실패 확정 후 성공 구간에 진입해도 게이지가 성공색으로 바뀌지 않으며 실제 성공한 경우는 기존 성공색 유지. 선택 data는 기존 stateWindowSelection 네트워크 전달 경로를 이용한다. 전용 모듈/캐릭터 ID 분기 없음. 설명에 두 번째 클릭과 이른 입력의 실패 확정을 표시.

검증: 실제 runtime에서1/100/249ms 이른 두 번째 클릭 이후 성공 구간 연타→일반 피해100/빙결없음,250/275/299ms 성공→200/빙결,무입력 일반,다음 공격에서 판정 초기화/성공. 전체37개 회귀/build/docs/check/verify/ZIP 무결성. 다기기 브라우저 실전은 별도 검증 필요.


## 레나 설명·후리/레나 완충 점선 링 수정 — 3.0.0-character.316 (2026-10-15)

레나 스킬 설명을 “적 또는 벽에 적중 시 주변에 피해 ({linkedDamage})”로 변경. 후리와 레나의 호게이지에서 부분 진행 외곽 점선 옵션 outlineRing 및 flashWhilePartial을 제거하고 공용 maxChargeFlash만 사용한다. 이제 점선 링은 완충일 때만 표시하고 감소 중에는 실선 호게이지만 표시한다. 후리 호게이지의 밝은색 강조는 유지하며 시간/판정/전투 수치는 변경하지 않는다. 공용 렌더 코드는 변경하지 않음.

검증: 실제 공용 렌더 호출을 기록해 두 캐릭터 모두 완충 점선 표시/50% 점선 미표시 및 설명 확인. 전체36개 회귀/build/docs/check/verify/ZIP 무결성 검사. 아래 과거 버전의 감소 중 점선 설명은 폐기된 이력이다.


## 레나 보드 방향·연계 게이지·중복 충돌 수정 — 3.0.0-character.315 (2026-10-15)

레나 피해량 평타100/스킬150/반격150, 스테미나 평타100/스킬300. 일반/강화 양쪽과 스킬 후속 광역에 동일하게 반영. 연계500ms는 공용 timed-action-remaining/gauge.arc로 표시하고 공용 링 배치 사용. 보드는 이동 방향을 향하며 스킬도 after-attack에서 기존 회전 상태를 갱신한다(이동만 하는 스킬에는 on-delivery가 없어 회전이 누락됐음).

공용 weaponImage의 선택적 facing:movement와 facingMovementStateKey를 추가. 실제 위치 변화 방향과 활성 이동기 방향을 사용하고 정지하면 마지막 방향 유지. 원격 위치 변화에도 동일하게 적용하며 잔향/사망 스냅샷은 방향을 저장해 이후 움직임에 끌려가지 않는다. 기존 무기는 옵션이 없어 영향 없음.

초근거리 중복 원인: applyPathDamage에서 접촉 온힛이 movement.stop→finish를 호출한 뒤 외부 이동 루프가 같은 state를 다시 finish해 onEndAttackIds를 두 번 실행. 공용 finish 시작에서 finished를 선점해 재호출을 막았다. 같은 상태의 후속 공격/종료 부수효과는 한번만 실행. 접촉0~120거리에서 단일 광역/피해150 확인. 피해 선행 방지 및 벽 차단/허공 종료 미폭발 유지.

검증: 레나 실제 runtime 연계·감전5초·일반/강화 수치·스킬 회전·0.5초 호게이지·이동 방향/정지/스냅샷·초근거리 단일 광역, 전체36개 회귀/build/docs/check/verify/ZIP 검사. 실제 다기기 브라우저 플레이는 별도 확인 필요. 아래 버전 기록은 이력이다.


## 레나 추가 — 3.0.0-character.314 (2026-10-15)

레나(샹큼한 레몬): 체력1200/빠름4.25/지속전투형 근거리 컨트롤러/노랑 #e4ed36/난이도3. 미지정 기본 수치는 평타150피해·사거리240·스테미나150·쿨350ms, 스킬200피해·이동360/180ms·폭발180·스테미나400·쿨1200ms, 반격200피해·반경280·공통선딜300ms.

공격 사용 후500ms 안에 다음 공격을 사용하면 강넉백180 및 감전5000ms 추가. 첫 공격/500ms 초과는 일반 공격이며, 강화 공격도 다음 연계를 연다. inputAttackAlternates로 입력 시 강화 여부를 고정하므로 나중에 적중하거나 반격 선딜 중 시간이 지나도 판정이 변하지 않는다. 실패 입력은 창을 갱신하지 않으며 ability.lock으로 일반/강화 공격 간 쿨 우회 방지. 스킬 내부 광역은 연계 창을 추가로 열지 않는다.

스킬은 실제 이동 접촉과 movement.stop, onEndAttackIds의 공용 경로를 조합한다. 피해0 접촉 뒤 종료 위치에서 한 번 광역 피해. 이동 최대거리 미도달 종료에만 후속 공격을 실행하는 선택 옵션 onEndBeforeMaxDistance를 공용 이동 서비스에 추가해 허공 최대거리 종료는 폭발하지 않는다. 벽을 넘지 않고 공격/연출은 벽에 차단. 반격은 공용 무력화 넉백 및 annularDoubleSweep. 보드 형상은 공용 순수 벡터 정의와 weaponImage 회전 사용. 캐릭터 ID 분기 없음.

검증: 실제 runtime 첫 공격/연계 감전/5초 종료/500ms 창 종료/쿨다운/돌진 선행피해 없음/충돌 광역1회/원형 반격. 전체 회귀 및 build/docs/check/verify/ZIP 무결성. 다기기 브라우저 실전 검증은 수행하지 않음.


## 후리 스킬 중 자연 포식자 조건 유지 수정 — 3.0.0-character.313 (2026-10-15)

우클릭 강제 활성화 상태가 자연 포식자의 동기화를 막던 조건을 제거했다. 스킬 사용 여부와 관계없이 기존 자연 조건(500범위, 자신보다 낮은 체력비율, 벽 없이 연결)이 충족되면 지속시간을 계속 갱신하며 호게이지는 완충으로 유지된다. 조건이 끊기면 마지막 충족 시점부터2초 감소하고, 다시 충족되면 완충된다. 자연 조건 없는 우클릭은 기존대로 즉시2초 감소한다. 기존 자연 패시브/값 참조 공용 경로를 사용하며 다른 캐릭터나 공용 코드는 변경하지 않는다.

검증: 실제 runtime에서 스킬 지속시간 이후까지 조건 유지, 이탈 시 감소, 재진입 시 완충, 자연 조건 없는 스킬 감소를 확인. 전체 회귀와 build/docs/check/verify 및 ZIP 무결성 검사. 아래 이전 버전의 강제 활성화 중 자연 갱신 차단 설명은 폐기된 이력이다.


## 후리 회복·스킬 연출·호게이지·색상 조정 — 3.0.0-character.312 (2026-10-15)

포식자 직접 적중 회복은 최대체력5%(체력1000 기준50)로 감소. 더미 허용, 봇/소환수/DOT 제외는 유지. 우클릭에 베르 스킬 재사용과 동일한 공용 areaCircle(반경72,150ms,fillAlpha0.04,strokeAlpha0.78,lineWidth2)을 밝은 파랑으로 추가하며 포션 잔향을 유지한다. 후리 기본색은 #2d6de0으로 변경하고 기본 공격/이동/적중 색을 동기화했다.

포식자 호게이지는 감소 중에도 밝은색 #b5d9ff와 점선 점멸 강조를 유지한다. 공용 gauge.arc에 선택 옵션 flashWhilePartial을 추가해 같은 점멸 연출을 재사용하며, 부분 진행의 정적 외곽 링과 중복되지 않도록 했다. 링 공간 예약은 기존 방식 유지. 다른 캐릭터에는 옵션을 적용하지 않는다.

검증: 기존 후리 회복/네트워크 확정 회귀와 감소 중 강조 렌더 검사, 전체 회귀 스크립트, build/docs/check/verify/runtime 구문 및 ZIP CRC. 실제 다기기 브라우저 플레이는 별도 확인 필요. 아래 이전 버전 기록은 역사이며 현재 수치는 이 항목을 우선한다.


## 후리 포식자 자원/회복·강제 활성화·무피해 접촉 개편 — 3.0.0-character.311 (2026-10-15)

후리 반격기 이동거리는 사이엔 절격(rmbCharged)과 같은 400. 돌진 접촉 자체의 기존100 피해는 제거하고, 적중 감지/무력화/정지와 후속5회 범위 공격(각100)을 유지한다. 무피해 접촉은 회피/무적/방어 검사를 통과한 뒤 기존 contactOnly 경로에서 처리하고, 선택적 confirmContact로 피격 확정만 전송한다. 피해 이벤트/흡혈/피해 숫자는 접촉에서 발생하지 않는다. 온라인 공격자 권위 연속 공격과 주변 적의 각자 피격 권위는 유지.

포식자 효과 변경 해석: 기존 스테미나 회복속도+70%와 피해50% 회복을 스테미나 소모량50% 감소 및 **포식자 중 직접 적중 시 최대체력10% 회복**으로 정리했다. 최대체력1000이면 타격마다100 회복. 기존에 더미(dummy)까지 봇으로 함께 제외했으나 이제 훈련 더미는 회복을 허용한다. 실제 훈련봇(trainingBot)/소환수 및 DOT/피해0은 계속 제외. 피해를 줘 새로 피식자가 되는 첫 타격과 온라인 확정 체력 스냅샷 판정도 유지.

스킬 기본 스테미나800. 사용하면 모든 적을 상대로 즉시2초 포식자를 적용하고 호게이지는 바로 감소한다. 적 존재·거리·벽·체력 조건을 검사하지 않는다. 강제 활성화 중 자연 조건이 충족돼도 지속시간을 갱신하지 않으며 추가 잔여2초를 붙이지 않는다. 강제 활성화가 끝난 뒤 자연 조건이 따로 충족되면 자연 포식자는 다시 발동할 수 있다. 자연 포식자의 기존 체력비율/500범위/시야 조건과 조건 이탈 후 잔여2초는 유지. 강제 모드 중 피식자 표식·연결선 및 평타 잔향의 조건도 완화하며 은신 UI 감지 규칙은 유지.

호게이지는 완충일 때만 밝은색 #b5d9ff, 감소 중 기본색 #427dcc. 점선 외곽 링은 감소 중에도 보이고 완충 시에는 기존 공용 점멸 링을 사용한다. 자연 조건 유지 중 프레임 간 시간차로 값이0.9999가 되어 완충 표시가 누락되지 않도록 fullWhen 조건을 값 참조에 추가했다. 외곽 링 공간은 EntityRingLayoutService에서 예약해 상태/반격 링과 겹치지 않는다.

레이카/후리 반격기 경로 선은 기존부터 같은 movement.move/dash-line 공용 모듈을 사용했고, 서로 다른 매개값이 원인이었다. 사이엔/클레아와 같은 width7/alpha0.45/duration200으로 통일했다. 기존 실제 이동 구간만 따라가는 trail:true, 레이카 상태별색/후리 포식자색, 공격 판정 범위와 벽 통과는 유지. 레이카 게임플레이 수치/공격 방식 변경 없음.

공용 확장 이유: 기존 staminaCost 가산 버프는40% 감소 한도가 있어50%를 그대로 적용할 수 없었다. 한도를 전역으로 바꾸지 않고 공용 BuffService의 staminaCostScale(0.5)을 별도 곱연산 계층으로 추가했다. 기존 일반 가산 감소40%는 유지하고 실제 StaminaService의 소비/예산/사용 가능 판정이 같은 배율을 사용한다. 버프 표시도 -50%로 표시한다. 추가 공용 옵션은 condition.any, buff-duration-remaining.fullWhen, gauge.arc.outlineRing/공용 링 공간, 선택적 접촉 확정. 캐릭터 ID 분기나 전용 피해/호게이지 모듈 없음.

검증: 후리22개 실제 runtime 회귀, 독립 runtime3개 패킷 전달(피해0 접촉 확정→범위5타·주변 적 실제 피해, 첫 타격 최대체력10% 회복). 전체35개 회귀 스크립트, build/docs/check/verify/runtime 구문 및 ZIP CRC. 기존 일반 소모감소40%와 포식자50% 별도 곱연산, 기본스킬800 소비, 즉시호게이지 감소, 자연조건 중 강제시간 연장 없음, 더미/봇/소환수 구분, 완충/감소 색·점선, 경로선 공용 설정 확인. 실제 두 기기 브라우저/WebRTC 실전 플레이는 별도 확인 필요.

## 후리 호게이지·잔향·벽 차단·첫 흡혈 수정 — 3.0.0-character.310 (2026-10-15)

포식자의 잔여 2초를 공용 gauge.arc로 표시. 조건 유지 중에는 가득 차고, 조건이 끊기면 2초 동안 감소한다. 스킬의 2초 강제 활성화 뒤에도 동일한 잔여 2초를 표시한다. 별도 수동 링을 그리지 않아 공용 링 배치를 사용한다. 피식자에게 실제 평타 적중 시 발톱 무기 잔향, 스킬 사용 시 포션 무기 잔향을 고정 위치에서 확장/페이드한다. 평소 발톱 무기는 그대로 유지.

흡혈 누락 재현: 후리 800/1000, 상대 1300/1500 상태에서 평타 150을 맞히면 상대가 1150/1500이 되어 피식자 조건을 충족하지만, 이전 구현은 피해 전 버프 판정만 사용해 그 타격의 회복이 0이었다. 공용 damage-dealt 처리에서 피해 직후 패시브 조건을 먼저 갱신해 후리 체력이 875가 되는 것을 확인했다. 이미 포식자가 켜진 상태의 회복도 유지한다. 소환수/훈련 봇/더미 및 DOT는 계속 제외.

온라인: 피격 확정의 targetHealth/targetAlive와 선택적 targetMaxHealth를 일시 조건 스냅샷으로 전달한다. 원격 캐릭터의 실제 health 미러를 직접 덮어쓰지 않고 현재 체력 비율로 같은 타격의 포식자/흡혈/조건부 잔향을 판정한다. 피해 확정 전에 온힛 이펙트 조건을 빠뜨리던 공용 경로도 검사하도록 수정. 독립 runtime 3개에서 상대 체력 미러가 4100에 머물러 있어도 확정 체력 3950/5000으로 피식자를 판정해 후리가 800→875 회복하는 것을 확인.

반격기의 이동은 기존대로 벽을 통과하지만 5회 자동 범위 공격은 판정과 연출 모두 벽에 막힌다. 돌진 사거리 300/미리보기 폭44와 마지막 원형 반경300을 레이카 반격기와 맞추고 최종 회전 이펙트의 span/시작각/회전방향/지속시간/투명도/공통 클리핑 설정을 동일하게 사용한다. 빠른 돌진 시간120ms 유지. 나머지 부채꼴/일자/반대 부채꼴/원형 구성과 타당100 유지. 최종 넉백 거리180 유지, 속도14→20. 설명은 “빠르게 돌진해 기절. 적중 시 무력화 후 정지하며 5회 범위 공격. 마지막에 무력화 및 강한 넉백”으로 수정.

포식자 활성 시 공격·돌진 궤적·반격 선딜/발동·범위 공격 색을 무기 활성색 #b5d9ff로 통일한다. 범위 점선도 조건별 색상 옵션 사용. 회복 링과 포션도 같은 계열 색을 사용한다. 기존 회복 숫자의 공용 표시는 유지.

공용 확장: buff-duration-remaining 값 참조(stat/sourceId/duration), 패시브 조건의 이벤트 체력 스냅샷, 반격 프레젠테이션의 기존 colorVariants 참조, range.circle의 선택적 colorVariants, 선택적 character.healPresentation.color. 캐릭터 전용 전투/호게이지 모듈이나 캐릭터 ID 분기는 추가하지 않았다.

검증: 후리27개 실제 runtime 회귀(호게이지1→0.5→0, 첫 흡혈/제외 대상, 잔향의 조건·포션 스타일, 벽 뒤 피해/연출 차단, 레이카와 범위·연출 동일성, 색상/속도), 독립 runtime3개의 범위 반격 및 첫 흡혈 확정 패킷 검사, 전체35개 회귀 스크립트. build/docs/check/verify·runtime 구문·ZIP CRC 검사. 포션 벡터 및 잔향은 실제 Canvas 출력 확인. 실제 두 기기 브라우저/WebRTC 실전 플레이와 체감 밸런스는 별도 확인 필요.

## 후리 포식자·반격기·표식 개편 — 3.0.0-character.309 (2026-10-15)

후리 포식자의 기준을 절대 체력이 아닌 현재/최대 체력 비율로 변경. 후리 1000/1000과 상대 1799/1800이면 상대가 피식자다. 중심 거리 500의 감지 범위는 소유자 전용 점선 원으로 표시한다. 피식자는 레테 수신자 표식과 같은 체력바 옆 슬롯에 발톱 표식을 표시하고, 벽 없이 연결될 때만 소유자 화면에 점선을 그린다. 은신 감지 규칙 유지. 발톱 자국 무기 이미지는 평타로 움직이지 않으며, 포식자 적용 중에만 밝아진다.

포식자는 조건 유지 중 계속 갱신하고, 조건이 끊긴 뒤 2초 동안 효과가 남는다. 출혈은 제거하고 플레이어에게 실제로 준 직접 체력 피해의 50%를 회복한다. 소환수·훈련 봇·더미/DOT에는 회복 없음. 스킬은 피격 해제를 없애고 체력과 무관하게 2초 강제 활성화한 뒤 동일한 2초 잔여 효과를 남긴다. 자연/강제 활성화는 같은 출처 버프를 사용해 회복 속도 +70%가 중첩되지 않는다. 기존 평타/스킬 비용과 기본 스탯 유지.

반격기 선딜 0.3초는 공통 counterCharge와 경로 미리보기를 사용한다. 누락 원인은 기존 데이터의 비표준 반격기 태그로, 공통 반격 태그로 바로잡았다. 돌진은 레이카 반격기의 실제 이동 궤적 연출을 사용하며 벽을 통과한다. 발동 후 본인 기절 1초: 적중/미적중 모두 적용, 속박 제거. 적중 시 돌진 정지와 첫 대상 0.8초 무력화 후 부채꼴→일자→반대 방향 부채꼴→원형→큰 회전 원형을 차례로 발동한다. 반대 방향은 같은 전방 부채꼴을 반대 회전 방향으로 베는 연출이다. 각각 실제 범위 공격이며 주변 적도 맞고, 최초 표적 사망 후에도 나머지 범위 공격은 계속된다. 돌진 접촉 및 각 범위 공격의 피해는 모두 100. 자동 공격 첫 네 타는 공통 반격 CC 규칙의 무력화 0.2초, 마지막은 무력화 및 넉백 180. 최종 원형은 레이카와 같은 annularDoubleSweep. 반격 피해 범위도 벽을 무시한다. 자동 공격 단계 0/180/360/540/760ms.

공용화: target.health-ratio-lt-source 조건, resource.restore 이벤트 값 amountFrom/amountScale, 조건부 체력바 표식의 기존 무기 벡터 아이콘 재사용, 조건부 점선의 requireLineOfSight 옵션을 추가. 기존 hit.sequence에 선택적 authority:source/브로드캐스트/대상 사망 후 유지 옵션을 더했다. 적중 확정을 받은 공격자만 5연타를 예약하고 각 범위 공격을 복제해, 주변 다른 적도 각자의 피격 권위 화면에서 실제 피해를 받게 한다. 원격 피해 예측 미러에 직접 피해를 쓰지 않는다. 캐릭터 ID로 분기하는 전용 전투 모듈 없음.

검증: 후리 실제 runtime 20개 회귀와 독립 runtime 3개의 확정/트리거 공격 패킷 전달 검사. 전체 35개 회귀 스크립트, build/docs/check/verify, runtime JS 구문, ZIP CRC 확인. 발톱 비활성/활성 상태는 실제 Canvas 벡터 출력으로 확인. 실제 브라우저 두 기기 WebRTC 플레이와 체감 밸런스는 별도 확인 필요. 역할/문서/버전 갱신 완료.

## 후리 — 북극 늑대 추가 · 3.0.0-character.308 (2026-10-15)

기준 파일은 사용자가 지정한 Duels (2).zip / character.306. 보스전 구현은 포함하지 않는다. 후리(huri)를 63번째 공식 캐릭터로 등록. 체력 1000, 빠름(4.25), 파랑 #427dcc, 조건형 초근거리 암살자.

포식자는 중심 거리 500 안에서 자신보다 **현재 체력 수치**가 낮은 적을 감지한다. 소유자에게만 피식자 점선 표시. 은신 감지 규칙을 재사용하며 일직선 경로에 벽이 없으면 회복 속도 +70% 버프를 갱신한다. 마지막 조건 충족 뒤 2초 유지. 활성 상태의 모든 실제 공격 적중에 기존 공통 출혈 2초 적용. 아드레날린 포션은 2초 강제 활성화, 자연 발동과 중첩하지 않으며 실제 체력 피해를 받으면 강제 효과만 즉시 해제. 자연 조건이 여전히 충족되면 자연 포식자가 다시 발동할 수 있다.

지정되지 않은 초기 수치: 평타 피해 150, 사거리 130, 스테미나 150, 간격 0.35초. 스킬 스테미나 400, 쿨다운 2.5초. 반격기 공통 선딜레이 0.3초 뒤 450 돌진(120ms), 첫 타 50 피해와 0.8초 무력화. 접촉 후 정지하고 0.18/0.36/0.54초에 각각 50, 0.76초에 100 피해 및 무력화 넉백 180. 공격자는 연속 공격 동안 0.82초 속박으로 제자리를 유지한다. 적중 대상만 후속 공격, 대상 사망 또는 무력화 해제 이후 남은 타격은 취소. 벽 통과/이동 경로 선 없음.

새 캐릭터 전용 실행 분기 없이 기존 delivery.area/target, movement.move, effect.spawn 몸통 접촉, hit.sequence, status.apply/bleed, modifier.set, counter.execute를 조합했다. 기존 조건에 현재 체력 비교/범위 내 대상 검색/버프 출처 필터가 없어 TriggerConditionService에 범용 옵션을 추가했다. 기존 패시브는 조건 소실 즉시 제거여서 duration/retainOnConditionLost를 선택적으로 지원한다. 지연 연속 공격은 생존/단계 조건 검사 및 sourceModules를 지원한다. 온라인 피격 권위는 대상 연속 공격을 처리하고 피격 확정 통지를 받은 공격자 권위만 이동 정지/자가 속박을 한 번 적용한다. 기존 캐릭터는 이 옵션을 선언하지 않아 기존 경로 유지.

검증: 후리 12개 회귀(실제 조립 runtime 실행, 자원 소비, 포식자·출혈, 체력/거리/벽/은신 경계, 피격 해제, 돌진 정지/연속 타격/마지막 넉백, 회피·사망·무력화 해제, 확정 sourceModules 중복 방지) 및 전체 34개 회귀 스크립트. build/docs/check/verify와 JS 구문 검사, ZIP CRC 검사. DOM/시간 fixture에서 실제 runtime을 실행했으며 두 기기 WebRTC 및 실제 브라우저 화면 검수는 별도 필요.

직접 확인할 항목: 벽 뒤 피식자를 향해 걸어나오며 포식자 발동, 체력 역전 뒤 2초 유지, 스킬 사용 후 피격 해제, 반격기 첫 적중 정지와 마지막 밀어내기, 상대가 회피하거나 사망할 때 붙잡기 종료.

## 퇴장 통지/연결 생존검사·모든 게임단계 ESC 설정 — 3.0.0-character.306 (2026-10-14)

원인: pagehide는 입력만해제·명시적나가기도연결close에만의존. RoomService.leave 시작에 room-leave 제어통지(클라이언트→호스트/호스트→참가자)·pagehide에서silentleave. 수신은소켓자체에묶인현세대watchChannel에서기존호스트참가자정리 또는클라이언트hostmigration실행. 새제어패킷은gameplay/채팅디스패치와분리. close/error와중복실행없음·이전소켓/세대무효·reset/dispose타이머정리 유지.

공용watchChannel 5초ping/pong·데이터수신으로lastAt갱신·90초초과무응답이면기존disconnect경로. 급격한로컬타이머중단(15초이상poll지연)후에는응답검사를재시작해컴퓨터잠자기/호스트탭freeze뒤오탐을줄임. 신호서버끊김은기존대로liveDataChannel이탈로취급하지않음. 갑작스러운종료/네트워크유실은close/알림이없을시약90~95초후정리·즉시판별한다고주장하지않음.

PanelController.inGameContext는Training.active 또는방localPid 존재. ESC/입력차단/기존설정DOM body포털조건에공유. 방대기/선택/증강/라운드준비/전투/라운드결과/매치결과/관전에서메인설정동일패널을열수있음. 메인메뉴복귀/방퇴장 시 기존닫기복원 유지·설정값별도복제없음.

대상 RoomConnectionService/RoomService/pagehide초기화/PanelController·room/ESC회귀·project.json/README/PATCH/DIVIDE. 검증: 실제방hello승인→close없는room-leave로roster/connection삭제·ping/pong/장시간살아있는응답유지·90초무응답정리/중복/이전세대/타이머누수없음·실제공통DOM ESC 단계별열기/닫기·메인과원래위치복원. 전체33회귀·build/docs/check/verify/runtime구문·ZIP무결성. 실제브라우저탭종료/두기기WebRTC실전 미검증.

## 모든 이동기 도중 회피 무적 적용 — 3.0.0-character.305 (2026-10-14)

사용자정정: 타우전용예외/이동취소 없음. 모든 MovementAbilityService 이동기에서 회피를사용할수있고 기존이동경로/속도/시간을그대로유지·회피방향으로별도이동하지 않음. 원인 EntityDodgeService.activeMovement 일괄false반환. 해당차단제거·기존공용회피의 비용/주기/저회80ms/무적80ms/이벤트/증강연속회피/표시를그대로실행한뒤 별도회피MovementService.startMotion 이전에return. 이동기없으면기존방향회피이동 정상. 별도CC금지/채널금지/자원검사유지. 같은원격duel-action:dodge도실제이동기상태를보존하며회피무적적용·추가패킷/캐릭터ID분기없음.

타우만취소하는중간구현은삭제·tau.js와MovementAbilityService.js는원본byte동일. 대상 EntityDodgeService.js, tools/test-tau-hit-move.cjs, project.json/README/PATCH/DIVIDE. 검증: 실제타우적중/외곽/임의일반movement.start→회피성공·스테미나1회소모/공용80ms보호·movement state동일객체보존·실제update에서기존+X경로진행/회피+Y추가이동없음·부족한자원은실패후이동유지·원격스냅샷/회피재생경로유지·이동기없는일반회피방향이동유지. 전체33회귀와build/docs/check/verify/runtime구문·ZIP무결성. 실제두기기WebRTC/브라우저플레이 미검증.

## 선딜 취소 CC 한정 — 3.0.0-character.304 (2026-10-14)

사용자정정: 기절(stun)/빙결(freeze)/무력화(neutralize)/수면(sleep)에 선딜취소. 넉백/끌어당김/순수투사체운반에는 선딜유지. 속박/감속/침묵/방전은 이번취소목록에 추가하지 않음·기존새입력제한 유지. 지오핀근거리220/넉백60과체리티무제한 등 기존밸런스 유지.

공용 CCService.add의 양의지속시간 상태적용 순간에 AttackWindupService.interrupt 호출. 잠깐 걸린CC가 선딜끝전에 풀려도 이미취소됨. 예약취소/원격continuation/효과/시간게이지/채널준비/반격 제거·기존공용취소 이벤트/온라인패킷 사용. 사망/리셋/중복상태관리 유지. 기존태그없는 preattack timing.delay도 attackWindup 메타데이터로예약취소. 채널의 강제이동제외옵션은 네가지CC 면제가아님. 티냐 reveal도 네가지CC에서cancelActivation. ForcedMovementWindupInterruptService는네가지상태이유만전달·예전넉백패킷으로취소없음. completedWindup의행동제한우회는네가지활성CC에적용되지않음.

대상: CCService, AttackWindupService, ForcedMovementWindupInterruptService, SimulationScheduleService, AbilityModuleService, ChannelAttackService, AttackService, test-windup-continuation/test-tinya, project.json/README/PATCH/DIVIDE. 검증: 실제CC.add 네상태×가에/엔소냐태그여부에관계없이 스킬예약/반격/채널/게이지/FX/원격commit취소·1msCC뒤지연발사없음·순수강제이동과취소대상아닌상태유지·0msCC미취소·활성네CC완료우회차단. 실제티냐reveal네CC취소·밀기유지. 전체33회귀 및 build/docs/check/verify/runtime구문·ZIP무결성검사. 실제두기기WebRTC플레이 미검증.

## 지오핀 근거리220/넉백복구·시작된 선딜 유지 — 3.0.0-character.303 (2026-10-14)

지오핀 이중 충격 제작 근거리기준·실제압력·미리보기175→220. 제거 전 movement.knockback(distance60/speed12/direction:attack/when:on-hit)와 장착평타 참조를 복구. 실제150피해·동일 대상 중복없음·미적중 때만 끝에서 후속탄·모듈조합/은신실제적중10%/첫벽만감속 유지. 설명 넉백 복구.

공용 ForcedMovementWindupInterruptService.interrupt를 강제이동 취소없는 호환경로로 변경. 실제 넉백/끌어당김/투사체운반 및 이전duel-windup-interrupt 수신은 기존선딜 예약/효과/채널준비/시간상태/반격/원격commit을 삭제하지 않음. 기존 AttackWindupService 명시적취소API·사망/리셋정리 보존. 능력 timing.delay의 실제 선딜재개에서 completedWindup 컨텍스트를 전달하고 AbilityAttackExecutionService→AttackService.canUse에 연결. 완료된 선딜만 행동제한 검사를 건너뜀·새 입력/스테미나/쿨다운/사망검사 유지·무료시전도 사망검사 유지. Counter.finish도 같은완료플래그 사용. 티냐는 시작된activation을CC로삭제하지 않고 완료시같은플래그·선불소모를사용·새시전CC차단/사망취소유지. 파비채널준비는 강제취소경로에서보존·기존채널 실행경로 유지.

대상: geopin.js, ForcedMovementWindupInterruptService/AttackWindupService/AbilityModuleService/AbilityAttackExecutionService/AttackService/CounterModuleService/CircleFormationService, 지오핀/티냐회귀·신규test-windup-continuation.cjs, project.json/README/PATCH/DIVIDE/docs GEOPIN. 검증: 전체33회귀·근거리220경계/실제150피해·넉백60·원격넉백/벽반사유지. 실제 일반스킬delay→넉백·끌어당김→CC중종료1회·새공격차단·스테/쿨다운/사망검사유지. 실제반격finish·티냐activation 및 AttackService완료발사·사망취소. 원격continuation/선딜FX/반격/채널/시간게이지 보존. build/docs/check/verify/runtime 구문·ZIP CRC/바이트검사. 실제 두기기 WebRTC플레이 미검증.

## 지오핀 은신 적 실제타격 아이디어 누락 — 3.0.0-character.302 (2026-10-14)

원인: IdeaModuleService.hit 자체는 은신필터를 쓰지 않지만 damage-applied만 구독했음. 온라인 피해는 피격자권위에서 발생하므로 그 화면의 원격공격자 gain은 권위검사로 차단됨. 공격자에게돌아오는 확정패킷은 아이디어에 미연결. 보이는적은 별도 주변존재초당충전이 있어 누락이 가려질수있고, 감지불가은신적은 주변존재도제외되어 타격충전이 없는현상이명확히 나타남.

NetworkHitAuthorityService.receive의 기존 sourceConfirmedTriggers 중복방지 안에서 공용 source-damage-confirmed 이벤트 발행. initialization-equipment의 공통바인딩에서 기존 IdeaModuleService.hit으로 전달. 피해권위/은신감지/유도후보필터/주변존재·발명상황후보는 변경없음. 실제 양의 피해만10%·소환수제외·로컬권위·중복확정방지 유지. 캐릭터ID분기/새피해모듈/새패킷 없음.

대상: NetworkHitAuthorityService.js, initialization-equipment.js, tools/test-tau-hit-move.cjs, project.json/README/PATCH/DIVIDE. 검증: 실제 receive와 실제바인딩에서 감지불가은신/일반플레이어 각타격10%·원격damage-applied만으로는0 재현·같은패킷재수신/피해0/소환수/비로컬공격자0·다음별도타격20%·기존타우확정이동 유지. 전체32회귀 및 build/docs/check/verify/runtime구문·ZIP CRC/바이트검사. 실제 두기기 WebRTC플레이는 미검증.

## 체리티 무제한 평타·실제 발사점 조준선 잔광 — 3.0.0-character.301 (2026-10-14)

체리티 lmb.range를 기존 공용 데이터 표현 Infinity로 변경. 차징dynamicSpec/증강/공용투사체 사거리·카드정렬은 같은 무제한값 사용. 일반탄 벽차단/완충 벽관통·적1회타격·맵외곽제거는 기존판정 유지. Infinity 때문에 Canvas에 무한 좌표를 전달하지 않도록 조준선과 일반/산탄 공용 투사체 미리보기의 관통경로 표시만 WorldGeometryService.boundaryRayDistance로 현재맵 끝까지 유한화. 실제 공격 사거리에는 표시거리 적용하지 않음.

원인: drawChargeAimLine이 마지막 그리기 프레임의 source좌표/조준각만 보관하여 렌더사이 빠른이동·발사 후 300ms잔광이 이전위치에 남았음. 공용 TrainingPresentationBindings의 실제 projectile-fired 이벤트에서 ArcGaugePresentationService.captureChargeShot 실행. 실제투사체 생성 x/y/launchAngle과 발사시각으로 잔광을 갱신·반경오프셋0으로 실제출발점 표시. 원격과 로컬 모두 로컬효과음 조건 이전에 처리·이전렌더없어도 생성·발사후이동과조준변경은잔광위치/방향을바꾸지 않음. 다음차징은 기존실시간본체/조준각추적·팀색/은신숨김/사망삭제/300ms페이드 유지. 새로운패킷/캐릭터ID분기 없음.

대상: cherity.js, ArcGaugePresentationService.js, TrainingPresentationBindings.js, AttackPreviewService.js, test-update250/test-hab-projectile/test-character-range/test-geopin/test-siro, project.json/README/PATCH/DIVIDE. 검증: 실제 spawn→projectile-fired→잔광좌표가100/200에서900/600 발사후1400/700이동해도900/600·발사각0.7 유지, 이전그리기유무·로컬/원격·150ms반투명/300ms삭제·일반/완충유한맵미리보기·1400이후실제피해·벽차단/관통·외곽제거. 전체32회귀와 build/docs/check/verify/runtime 구문·ZIP 무결성검사. 실제 두기기 WebRTC 및 실제브라우저시각 미검증.

## 지오핀 근거리·탄속·첫 벽 감속·아이디어·버터 조정 — 3.0.0-character.300 (2026-10-14)

이중 충격 모듈의 제작 근거리 기준과 실제 압력/미리보기 범위175. 근거리 공격의 movement.knockback과 평타 장착옵션 참조 제거·피해150 및 미적중 시 끝에서 고무탄 발사 유지. 기본/후속탄과 정밀 모듈 탄속 모두 기존값×0.7(32.643→22.8501, 51.83421428571428→36.28395). 후속탄 고유 사거리400/정밀600은 유지. 이동속도3.75/느림 및 CHARACTER_RULES 표시 동기화. 버터 이동속도800→1200·HP400/벽통과/운반/실시간 거리0.7소모 유지.

발명은 타격/주변 공격 관측각10%, 범위350 내 적 한 명당초당20%·소환수제외 유지. 근거리175 밖은 정밀 상황 후보. 반격50%·세모듈완성100% 고정 유지.

공용 projectile.redirect의 선택적 wallSpeedOnce:true 선언: 첫 실제 벽/맵외곽 반사에서만 기존50% 감속. 이후 벽은 속력유지·적중 반사50% 감속은 기존대로. wallRedirectCount를 기존 온라인snapshot으로 복제. 근거리 압력이 벽에 닿아 생성하는 실제탄은 첫 감속이 소비된 redirect 모듈로 전달해 다음벽에서 중복감속없음. 옵션미지정 기존캐릭터·옛fixture는 매벽감속 유지.

대상: geopin.js, CHARACTER_RULES.js, ProjectileRedirectService.js, 지오핀/버터회귀, docs/GEOPIN.md, project.json, README/PATCH/DIVIDE. 검증: 전체32개 회귀·일반/정밀30%·175경계/미리보기/150피해·원격넉백없음·첫벽/4연속벽/원격복제/압력반사후추가벽감속없음·소환수0/적1~3명초당20/40/60%·실제버터1200운반·벽뒤150수신 유지. build/docs/check/verify/runtime 구문·ZIP CRC/파일바이트검사. 실제 두 기기 WebRTC 플레이는 미검증.

## 요오 캐릭터 삭제·지오핀 다수 적 충전/소환수 제외·벽뒤 피해 복제 — 3.0.0-character.299 (2026-10-14)

요오를 숨김이 아닌 삭제 처리: src/data/characters/yoo.js, 출시 index 항목, CHARACTER_RULES.moveLabels, docs/YOO.md, 요오 전용 회귀파일 제거. 공식등록62명·캐릭터 선택/금지/카드/출시 목록은 기존 동적 등록을 따름. 공용 선택/분열/반사 등 모듈은 보존·다른캐릭터 전투를 삭제하지 않음. 요오 검사에 함께 있던 미아루키 공구함 회귀는 독립 tools/test-miaruky-toolbox.cjs로 이관. 공통 반사이동 검사는 캐릭터와 무관한 reflection-attack fixture로 교체·공식캐릭터 데이터/등록에는 미포함. 과거 PATCH 기록은 역사로 보존.

geopin.ideaModules.presencePerEnemy:true/excludedEntityKinds:[summon] 선언. 공용 IdeaModuleService는 살아있고 유도감지 가능한 주변 적 각개체당 기존초당10%를 누적: 1명10%/2명20%/3명30%. 같은친구/자신/은신·범위밖 제외 유지. 소환수는 주변존재/상황발명 후보/타격20%/소환수공격·투사체·효과20%의 모든 충전에 기여하지 않음. 다른 데이터가 이 옵션을 생략하면 기존행동 유지. 설명도 주변 적 한명당10%로 갱신. 반격50%·모듈완성100%고정·범위350 유지.

벽뒤 피해 원인: OnlineDuelService의 duel-projectile-relay 수신 검증은 attacks.*.modules만 검사했음. 현재 지오핀은 충격전달을 attackFeatureTransform.options[].modules에 선언하므로 공격자 측 실제150 충격이 발생해도 피격자 화면의 패킷은 검증단계에서 거부·피해 미처리. 공용 ProjectileRedirectService.declaredRelay가 기본 모듈과 선언된 장착옵션 모두 검사하도록 확장하고 기존 수신경로에서 사용. 순간적인 원격모드 snapshot 지연과 무관하게 선언 검증·피격자 권위 fireRelay→AreaAttackService 경로 재사용. ownerPid/송신자/라운드/실행seq/공격ID/좌표/중복키 검증 유지·다른 공격ID나 위조owner 거부·피해150 유지·벽관통 직사각 원점/범위 변경없음.

검증: 전체32개 회귀 통과. 공식62명/요오파일·등록없음/구조·사거리/반격·미아루키회복 및 일반반사이동 유지. 지오핀 실제 update에서 적1/2/3명 1초 아이디어10/20/30%, 소환수존재/타격/공격/투사체/효과0%. 실제 현재Wall 모듈 준비→벽충돌→relay 패킷 생성(벽끝262)→OnlineDuelService.receive→HealthService로 피격자1000→850; 이전기본모듈검증false 재현·원격Wall 모드가 아직없어도 정상수신·중복패킷 추가피해없음·다른공격/owner위조 차단. build/docs/check/verify/runtime 구문 및 소스잔여등록 검사. 실제 두 기기 WebRTC 플레이는 미검증.

## 인게임 ESC 메인 설정 패널 — 3.0.0-character.298 (2026-10-14)

인게임 ESC를 capture 단계에서 처리해 채팅/가에 명령/디버그/관전/입력필드 상태와 무관하게 메인 설정을 열고 다시ESC로 닫음·길게누른 repeat는 재토글하지 않음. 기존 PanelController/duels-display-settings-panel 자체를 사용·새설정 복제/별도데이터 없음. 숨겨진 scr-lobby 자식이라 게임에서 보이지 않던 패널을 열 때만 document.body로 옮겨 고정 중앙 탭으로 표시·최대높이와 스크롤 적용. 닫을 때 원래 DOM 위치로 복원·기존설정/버튼 바인딩/값 유지. 열기 시 DisplaySettings.syncUi/ProfileSettingsUI.render 그대로 재사용·×닫기도 기존동작.

열 때 GameInputResetService.releaseAll로 이동/홀드/드래그 입력 해제·훈련 개별패널/디버그/채팅 닫음. 설정이 열려 있는 동안 전투 키다운/키업/외부클릭/휠을 공통 패널 입력차단으로 막고 패널 내부 네이티브 입력/슬라이더/버튼/Tab/스크롤은 유지. 게임 진행은 정지하지 않음. 훈련장 선택 화면/온라인 세션정지/나가기에도 설정 닫고 메인 위치로 복원. 훈련장 전용 설정은 별도HUD 버튼의 기존기능 유지. 기존 전투단계 ESC 중복분기는 삭제·메인화면 입력은 기존대로.

검증: 전체32개 회귀파일 통과. 실제 PanelController 및 capture/bubble 키보드 handlers에서 숨겨진로비의 동일DOM이body위로이동·ESC열기/입력필드ESC닫기/×호출/길게누름 재토글없음/온라인·관전/채팅닫기·이동/홀드해제·Space/Shift/외부클릭/휠 전투차단·설정내키/클릭/휠허용·닫힌후전투복귀·메인위치/값/노드순서 복원 검사. build/docs/check/verify/runtime 구문 검사. 실제 브라우저 시각과 두기기 온라인 플레이 미검증.

## 지오핀·버터 설명·속도·무제한 거리 비례 소모 — 3.0.0-character.297 (2026-10-14)

요청 문구 그대로: RMB DRAG 도우미 로봇 “버터의 이동경로를 지정”, 버터 ABILITY “경로를 이동하며 이동경로의 아군을 운반”. 버터 이동속도1200→800(초당 월드거리·약33% 감소). HP400/기본 소환수 몸체/벽통과·하차보정/단일비관통 투사체 보호/사망대기 없음 유지.

지오핀 input.drag-path.cost.perDistance를 하츠하츠 RMB와 동일한0.7로 설정. 기존 실시간 sample/spendSegment 경로 재사용·그린 월드 경로거리마다 스테미나0.7 소모·포인터정지 시 소모없음·소환실행 AttackSpec 비용0으로 놓을 때 이중소모없음. 설명 비용도 하츠하츠와 같은 costRef per-distance로 실제 입력 모듈을 참조하여 스테미나0.7/px 표기. 드래그 입력 maxDistance1000 및 경로 carrier maxDistance 참조를 둘다 제거·미지정 공용Infinity 처리로 길이제한 없음. 맵경계는 기존 물리한계 유지.

공용 DragPathInputService.capturePointer의 놓는 순간 마지막 미샘플 구간도 실시간 sample과 같은 spendSegment를 사용하도록 보정. 마지막 구간의 비용이 부족하면 남은스테미나만큼 거리만 추가하고 이미 지불한 경로는 실행 가능·스테미나0/frozen 경로는 추가비용 없음. 유한 maxDistance를 사용하는 기존 드래그는 남은유효거리까지만 기록. 캐릭터ID분기/새모듈/패킷 없음.

검증: 전체31회귀파일 통과·운반12그룹·실제 sample에서300거리/210소모→정지추가0→500거리/350소모→400거리/280소모·총1200거리/스테160 남음/Infinity·놓을 때 추가소모0. 마지막200거리 입력에 스테70만 있으면100거리까지만 기록/스테0/지불된경로로400HP 버터생성·800속도. 일반경로1200 전체수용·속도변경 후 물리도달시간/벽통과/운반/파괴/대리피격/원격보호 유지. 실제 설명HTML 두문구/스테미나0.7/px 참조·build/docs/check/verify/runtime 구문 검사. 실제 두 기기 WebRTC 플레이·브라우저 시각 미검증.

## 버터 기본 소환수 표시·벽 통과·탑승자 투사체 보호 — 3.0.0-character.296 (2026-10-14)

사용자지시로 helper-robot 전용 몸체 렌더와 butter.presentation을 제거. 다른 소환수와 동일한 SummonVisualPresentationService 기본 원/점선윤곽/체력 표시 사용. 버터HP400/독립 경로/파괴/사망 대기없음/설명 유지.

지오핀 movement.path-carrier.collision.passWalls:true 및 riderCollision을 같은 collision 데이터에 참조. 경로와 탑승자 이동 모두 공용 CollisionPolicyService/MovementService의 벽통과 정책 사용·맵외곽 제한 유지. 탑승자/버터에는 공용wallPass 버프를 이동 중 갱신하여 다른 위치보정/강제이동에서 벽 밖으로 튕기지 않게 처리. 하차/파괴/삭제/리셋 시 해당 버프 해제·탑승자가 벽 내부라면 공용 ensureValidPosition으로 정상 위치 복귀. 픽업의 실제경로/벽사이 감지 및 아군 운반 유지.

summons.butter.protectRidersFromProjectiles:true 선언. PathCarrierService.projectileTarget은 살아있는 같은 generation 버터에 탑승한 적을 향한 단일 비관통 projectile만 버터로 대상을 교체한다. ProjectileService.processTargets의 실제접촉후 대상선택을 피해/저회/무적/필터 처리보다 먼저 적용·실제접촉 geometry는 원래 탑승자 좌표를 유지하여 원격 버터 미러 위치차에도 대리피격 가능. hitTarget도 같은 공용 선택기를 적용하여 귀환/직접적중 호출을 포함. 피해/상태/적중이력/권위대상은 버터 한 대상만 사용. 아군지원/관통/범위투사체/반복틱/착탄범위 전용 투사체는 제외·범위 공격은 탑승자를 정상 타격. 버터사망/하차/옛generation은 보호하지 않음.

OnlineDuelService의 기존 duel-state에 pathCarrierRide {ownerId,stateKey,sequence}를 추가·각 플레이어가 자신의 탑승 상태만 전파. 원격 탑승자는 공용 PathCarrierService.carrierFor에서 실제 버터 생존/상태/generation을 확인해 동일 대리피격을 사용. 객체참조/새패킷/캐릭터ID분기 없음. 소환수 설명 ABILITY에 벽통과와 단일투사체 대신맞기를 추가.

검증: 전체31개 회귀파일(30개통과 후 신규 운반회귀의 누락 mock 보완 재통과)·운반10그룹. 기본 소환수body 실제렌더가 원을 그리고 로봇roundRect를 사용하지 않음·버터/탑승자 벽을 통과해700도달·맵외곽975제한·벽내부280에서 wallPass버프 유지/하차 후 해제 및 충돌없는 위치·실제 hitTarget/HealthService에서150피해는 버터에만/탑승자1100유지·원격 탑승 snapshot 동일 버터 연결·관통/범위투사체는 탑승자피해·실제 processTargets에서 원격몸체 오프셋/탑승자 무적분기 이전 대리피격·버터사망/하차후 보호해제. 이전400HP파괴/재소환/역순보호/타우확정이동 유지. build/docs/check/verify/runtime 구문 검사. 실제 두 기기 WebRTC 플레이·실제 브라우저 시각 미검증.

## 지오핀 독립 경로 버터 소환수·타우 예측 접촉 소비 수정 — 3.0.0-character.295 (2026-10-14)

사용자정정: 경로는 지오핀과 이어지지 않아도 됨. 버터는 타격·파괴 가능한 체력400 소환수·사망7초쿨다운 없음·DEATH 설명 없음. 기존 input.drag-path의 명시적 pathOrigin:pointer는 첫 포인터 좌표부터 경로 수집하도록 확장(기존 source/미지정 동작 유지). PathCarrierService도 pointer 첫 점에서 시작. 지오핀 RMB DRAG 도우미 로봇 설명 유지.

movement.path-carrier의 summonStateKey 옵션으로 실제 공용 SummonDeployService/Entity 생성·피해·체력표시·사망·상태복제를 조합. geopin.summons.butter는 maxHealth400/respawnDelay0/healthRegenfalse/공격AI없음·기존 이동속도1200 및 픽업반경45 유지. 경로 끝에서 하차하고 소환수 종료·파괴/소유자사망/삭제/리셋 시 운반해제. 재사용은 이전경로 종료 후 새버터400으로 소환·추가 사망대기 없음(스킬 자체300ms 쿨다운은 기존값). 각클라이언트는 자신의 아군 이동만 처리. 기존 pathCarrier FX는 경로와 공용소환스냅샷만 전파·몸체는 공용 소환수 렌더에 helper-robot style로 표시하여 중복그림 제거. summonSpecs에 HEALTH400/ABILITY 운반만 등록·DEATH/MOVE SPEED0 미표시.

공용 pathCarrier 소환수 generation/ended snapshot으로 오래된 경로·생존 패킷이 파괴되거나 교체된 버터를 다시 살리거나 새버터를 지우지 않도록 처리. 다른 소환수는 이 옵션과 메타데이터를 사용하지 않음. 캐릭터 ID 분기 없음.

타우 원인: 로컬 공격자 화면의 원격 적 접촉은 authoritative:false 예측이다. 기본 predictiveConsumeOnContact:true에서는 processTargets가 투사체만 즉시삭제·피해/onHit이동은 실행하지 않음. 같은방향 이동·화면별 위치차로 target권위 적중이 확정되지 않으면 이동도 오지 않는다. 타우 outbound delivery.projectile에 기존 공용 predictiveConsumeOnContact:false를 적용하여 실제 target 확정 전 예측소비를 차단. 다른캐릭터 공통예측/피해/저회·귀환·외곽 이동 변경없음. 실제지연 hit-confirmed는 이미 사라진 투사체여도 확정impact좌표로420ms 이동·중복패킷은 이동재시작없음을 검증.

검증: 전체31개 회귀파일 통과. 실제 DragPath start/release 경로 첫점600(본체100)→800; 실제 SummonDeploy 생성/HP400/경로 이동/아군운반·HealthService400피해 및 destroy→운반해제/즉시새소환400. 원격 FX→공용소환 생성/대상권위/죽은generation 재생차단/새generation 보호. 모듈회전8조합·외곽반사 유지·실제설명HTML 버터/400/소환수표시. 타우 실제 processTargets 예측소비 전후 및 실제 NetworkHitAuthorityService.receive의 지연/제거후478거리420ms 이동·중복확정 재시작없음·맵4변/모서리 이동/일반귀환 유지. build/docs/check/verify/runtime 구문 검사. 실제 두 기기 WebRTC 플레이·브라우저 시각 미검증.

## 지오핀 공격 회전·도우미 로봇·맵 외곽 반사 — 3.0.0-character.294 (2026-10-14)

근거리 모듈이 delivery.projectile을 제거하면 on-delivery 회전도 누락되던 원인 수정. geopin-shot-image의 mode.toggle을 after-attack으로 옮겨 실제 공격 후 본체와 장착된 모든 파츠가 같은 회전 상태를 사용. 기본·근거리·정밀·벽뒤 8조합 동일·기존 ModeState 원격 snapshot 재사용.

RMB 궤도변경을 RMB DRAG 도우미 로봇으로 교체. 설명: “버터가 경로를 빠르게 이동하며 이동 경로의 아군을 들고 이동합니다.” 기존 input.drag-path start/release/clear, action.attack, 공용 CollisionPolicyService/MovementService, effect-spawn 복제 재사용. 기존 summon.carry는 소환수가 주인을 따라가는 기능이라 경로를 이동하며 다른 아군을 태울 수 없어 공용 movement.path-carrier 및 PathCarrierService 추가. 캐릭터 ID 분기 없음·순수 데이터의 speed/radius/pickupRange/targetRelations/collision으로 조절. 지오핀부터 우클릭으로 최대1000 경로를 그린 뒤 놓으면 버터가 초당1200 이동·반경45+대상반경 이내 자신/아군 플레이어 운반. 벽과 외곽에서 경로 종료·종점에서 하차·적/소환수 제외·각 화면에서 자신의 권위 대상만 이동. 기존 스킬 비용0/쿨다운300ms 유지. 체력/공격/소환수 UI는 추가하지 않은 이동 로봇.

경로 각 선분의 연속 접촉 검사로 빠른 이동·긴 프레임·꺾인 경로에서도 픽업 누락 방지. 운반 대상은 기존 충돌 이동거리로 벽에 끼지 않게 처리·운반 중 일반이동 중복 방지. source/대상 사망, keyed 삭제, 종료, clearAll/훈련 리셋 시 운반 상태 해제. 기존 이펙트 상대 clock 복제·운반 대상의 실시간 참조는 snapshot에서 제외.

근거리 압력의 pressureContact가 일반 wall만 찾던 원인 수정. 출력 고무탄 반경으로 boundaryRayDistance 및 경계 법선을 검사하고, 기존 wall(carrier,true) 반사·안전 위치·탄속50%·유도를 재사용. 남은 사거리에서 접촉/이탈거리 차감·일반벽 충격전달 유지·외곽에서 가짜 벽뒤공격 없음·실제 반사탄 한 번만 생성.

검증: 전체31개 회귀파일 통과·실제 prepared AttackSpec afterAttack 8조합 회전/원격 ModeState·실제 FX→맵4변/모서리 반사탄1회/탄속절반/안전원점·일반사거리끝 반사없음·실제 드래그 입력/성공공격 조건/꺾인경로 아군2명 운반/벽·맵외곽/적·원격·소환수 제외/온라인FX 상대clock·대상권위/사망·삭제·리셋 정리/로봇 렌더 색상 유틸. build/docs/check/verify/runtime 구문 검사. 실제 두 기기 WebRTC 플레이와 실제 브라우저 시각은 미검증.

## 가에 FIX 매사용 첫 회복·주기 갱신 — 3.0.0-character.293 (2026-10-13)

runFix의 기존활성버프 첫회복 차단조건 제거·매사용 ResourceRestoreEffectService 즉시50회복. BuffService.refresh 데이터 nextTick=현재시점+tickInterval 전달하여 기존 재생버프도 다음회복시각을1초뒤로 재설정. 기간은기존처럼 재사용부터5초·동일 sourceKey 단일버프로 유지·회복속도중첩없음. 원격명령표시는 회복재실행하지 않음·설명 매사용 첫회복 및 주기갱신 추가. 공용BuffService/다른재생효과 변경없음.

검증: 가에12그룹/공개표시·재생회귀·초기50/활성중재사용50/동시4사용200·재사용7500시점 nextTick8500/기간12500·8000/8499미회복/8500에50회복·버프1개·만료/사망/리셋/원격중복회복없음·build/docs/check/verify/runtime구문. 실제두기기WebRTC 플레이 미검증.

## 지오핀 반사 장치 제거·즉시 궤도 변경 스킬 — 3.0.0-character.292 (2026-10-13)

사용자정정으로 회수소환수 체력표시 요청은 이번범위 제외·해당공용표시 변경없음. geopin.summons/summonSpecs 삭제·RMB summon.toggle→action.attack·회수설명 제거. RMB 이름궤도변경·효과는 이미날아가는 자신의rubber 패밀리 탄환 전부의 방향을 각탄환에서 가장가까운 유도가능 적으로 즉시변경. 빈타겟이면 기존궤도유지. 스테미나0/쿨다운300ms 유지·지점설치사거리 제거(range0).

기존 projectile.redirect를 after-attack 단계에서 실행하는 공용 처리 추가·ProjectileRedirectService.retargetOwned가 기존nearest/aim/broadcast 재사용. 현재탄속/남은사거리/travel/벽·적튕김횟수/적중이력 유지·탄속감소추가없음·다른소유자/다른패밀리/정지·종료탄 제외·벽/은신/이미맞힌적 유도 제외. 소유자권위·실행당1회·기존방향전환 패킷으로복제. 기존반사장치 공용서비스 회귀자료는 tools fixture에만 보관·공식런타임 미포함.

검증: 전체30회귀(새13그룹 포함)·실제afterAttack→자기2고무탄 즉시회전/다른주인·패밀리제외/재실행중복없음·속도32.643/8.16 및 travel120/maxRange900·적중이력 보존·snapshot 방향복원·벽/은신/이미적중/원격소유자 제외·실제설명HTML 궤도변경/반사장치·회수·소환수항목없음·build/docs/check/verify/runtime구문. 실제두기기WebRTC 플레이 미검증.

## 지오핀 반사 장치 소환수 설명 등록 — 3.0.0-character.291 (2026-10-13)

summons 데이터만 있고 공용설명 렌더용 summonSpecs 등록이 없어 반사장치 설명 누락. 기존다른소환수와 같은 summonSpecs/stateKey/stats 형식으로 HEALTH {maxHealth}/ABILITY 고무탄 적중 시 탄속감소없이 가장가까운적방향발사/DEATH 사망시{respawnSeconds}초재사용불가 추가. 체력900/대기7초 실제데이터 참조·MOVE SPEED0 미표시·전투변경없음.

검증: CharacterDescriptionService.interpolateSummon 및 실제html [SUMMON]반사장치 하단에900/능력/7초/이속0없음·공용무기회귀·build/docs/check/verify/runtime구문. 실제브라우저 시각 미검증.

## 지오핀 근거리 넉백60 — 3.0.0-character.290 (2026-10-13)

근거리 movement.knockback.distance90→60. 실제평타의 참조도 자동반영·속도12/공격방향/피해150/벽반사 유지.

검증: 실제FX생성→피해→MovementService에서 거리60/속도12/이동12px·원격snapshot복원/중복방지/벽반사회귀·build/docs/check/verify/runtime구문. 실제두기기WebRTC 플레이 미검증.

## 지오핀 근거리 넉백 절반·벽 접촉 반사탄 — 3.0.0-character.289 (2026-10-13)

동일요청 재전송은 추가절반으로 해석하지 않음. 근거리 movement.knockback.distance180→90(속도12 유지)·실제평타의 기존참조도 자동반영.

근거리 pressureContact는 충격전달 파츠뿐 아니라 벽튕김 설정이 있으면 벽접촉을 감지. 소유자 확정 접촉에서 실제 ProjectileRedirectService.wall을 재사용해 벽법선/이음새이탈/은신·벽차단유도/탄속50%를 적용한 후 실제 고무탄발사. 남은전체사거리에서 벽이탈량 차감·가상carrier redirect 패킷 억제·실제탄환은 기존공용 발사패킷. 벽뒤파츠 있으면 기존150충격전달도 동시에 사용. 근거리 압력은 접촉점 종료/끝탄 미발사/재프레임 중복없음·적 선적중 시 벽탄없음·원격은 접촉종료만 하고 소유자탄환사건 재생.

검증: 실제 spawnAttackEffect→progressive접촉→wall재사용에서 벽뒤파츠없는 반사탄1회/속도16.3215/원점203(벽220·탄반경15)/반사각/남은513·벽뒤파츠 충격150 1회+반사탄1회·적 선적중/원격 중복탄없음·실제 넉백90/원격복원·전체30회귀·build/docs/check/verify/runtime구문. 실제두기기WebRTC 플레이 미검증.

## 지오핀 근거리 모듈 실제 넉백 누락 수정 — 3.0.0-character.288 (2026-10-13)

원인: 실제 AttackModuleService.spawnAttackEffect는 effect.damage.attack에 준비된 원래평타(lmb)를 저장·initAnimation은 attackId:punch보다 저장된attack을 우선. 근거리옵션은 압력FX만 추가하고 넉백은 별도punch에만 있어 로컬 실제적중onHit에 넉백없음. 이전검사는 animationState.attack을punch로 직접주입하여 실제생성경로 누락을 놓침.

수정: 근거리옵션의 실제평타 모듈에 {$ref:attacks.punch.modules.1}로 기존강넉백180/12/공격방향 모듈을 추가. 수치복제/캐릭터ID분기/공용엔진변경없음. 파츠없음/미적중끝탄에는 넉백추가없음·압력150/후속중복방지/장치반사/벽전달/무기형상 유지.

검증: 실제spawnAttackEffect→initAnimation→progressive피해→MovementService 경로에서 수정전150피해/forcedMotion없음 재현·수정후150피해1회/거리180/속도12/공격방향·실제updateForced12px이동/재프레임재적용없음·presentation snapshot 원격온라인소스/로컬대상 복원도넉백180·전체30회귀·build/docs/check/verify/runtime구문. 피해권위패킷은VM검사·실제두기기WebRTC 플레이 미검증.

## 지오핀 근거리·벽뒤 모듈 재디자인 — 3.0.0-character.287 (2026-10-13)

근거리 압력총구는 길이/폭을 줄이고 앞면압력판/후방장착선/두짧은홈으로 새로 정리·기존총구 대체유지. 벽뒤는 본체에 붙는 사각슬라이드 장치/장착밴드/중앙부로 변경·후면중심과 접합x-1.48 유지. 공용계열색/모션/조건·정밀/본체/전투수치 유지.

검증: 근거리단독/벽뒤단독/전체파츠3상태형상·공용무기렌더/8파츠조합회귀·build/docs/check/verify/runtime구문. 실제게임브라우저플레이 미검증.

## 지오핀 네모 파츠 간결화 — 3.0.0-character.286 (2026-10-13)

충격전달 네모 부품 높이.7→.54·길이.7→.62로 축소·총뒤중심y-.205/접합x-1.48 유지. 뒤쪽 두모서리 작은모따기·내부테두리/여러고정선 제거·짧은패널선 하나만 남김. 공용계열색/모션/조건/전투수치 유지.

검증: 공용무기렌더/8파츠조합회귀·build/docs/check/verify/runtime구문. 실제게임브라우저플레이 미검증.

## 지오핀 네모 파츠 부착 정렬·패널 — 3.0.0-character.285 (2026-10-13)

충격전달 네모중심y-.11에서 총후면 직선접합면의 중심y-.205로 정렬·부품오른쪽 x-1.42→본체후면x-1.48로 밀착. 본체와 공용원점/회전 유지. 네모형태 보존·안쪽테두리/중앙패널선/짧은고정선 추가·전투변경없음.

검증: 단독/전체파츠2상태 형상 확인·공용무기렌더/8파츠조합회귀·build/docs/check/verify/runtime구문. 실제게임브라우저플레이 미검증.

## 지오핀 충격 전달 단순 네모 부품 — 3.0.0-character.284 (2026-10-13)

충격전달 후방 하우징을 단일 정사각형 부품으로 단순화. 내부선/별도끝판 제거·본체뒤에 직접부착·캐릭터계열색/공용조건/모션 유지·전투변경없음.

검증: 공용무기렌더/8파츠조합 회귀·build/docs/check/verify/runtime구문. 실제게임브라우저플레이 미검증.

## 지오핀 충격 전달 본체 밀착 하우징 — 3.0.0-character.283 (2026-10-13)

후방 두피스톤/노출 연결축을 본체 후면 폭에 맞춘 단일 하우징으로 교체. 짧은 모따기 외곽/내부압축부/후면마감판으로 구성·본체에 직접밀착해 떨어진장식처럼 보이는 형태 제거. 계열색/공용모션/조건 유지·다른무기/파츠/전투수치 변경없음.

검증: 충격전달 단독/전체파츠2상태형상·공용무기렌더 및 지오핀8파츠조합 회귀·build/docs/check/verify/runtime구문. 실제게임브라우저플레이 미검증.

## 지오핀 충격 전달 파츠 이중 피스톤 — 3.0.0-character.282 (2026-10-13)

후방 C형 프레임을 위아래 평행 이중 피스톤/짧은 연결축/장착클램프로 교체. 총뒤 부착자리/캐릭터계열색/공용모션/조건 유지·다른무기/파츠/전투수치 변경없음.

검증: 충격전달 단독/전체파츠2상태형상·공용무기렌더 및 지오핀8파츠조합 총구상호배제 회귀·build/docs/check/verify/runtime구문. 실제게임브라우저플레이 미검증.

## 지오핀 충격 전달 파츠 형상 변경 — 3.0.0-character.281 (2026-10-13)

후방 원반형 전달판을 제거·안쪽이 열린 각진 C형 전달프레임/연결축/보강선으로 교체. 총뒤 부착자리/캐릭터계열색/공용모션/조건 유지·다른무기/파츠/전투수치 변경없음.

검증: 충격전달 단독/전체파츠2상태형상·공용무기렌더 및 지오핀8파츠조합 총구상호배제 회귀·build/docs/check/verify/runtime구문. 실제게임브라우저플레이 미검증.

## 지오핀 파츠 재배치·근거리 총구 교체 — 3.0.0-character.280 (2026-10-13)

정밀 파츠는 연장총열/상부조준부 제거·하부 직선형 조준보정장치로 재설계. 충격전달은 후방 각진박스 대신 원반형 전달판/연결축으로 변경. 근거리 모듈은 기존총구 위에 덧붙이지 않도록 기본총구를 독립 rubber-muzzle 형상으로 분리·inactive 조건에서만 표시·장착 시 넓은 압력총구로 실제교체. 본체/같은팔레트/공용모션/전투수치 유지.

검증: 기본/근거리/정밀벽뒤/전체4상태 형상·실제공용 sampleWeapons8조합 기본총구/근거리총구 상호배제 및 두파츠독립·무기회귀/지오핀12그룹/구조회귀·build/docs/check/verify/runtime구문. 실제게임브라우저/두기기WebRTC 미검증.

## 지오핀 정밀·충격 전달 파츠 형상 변경 — 3.0.0-character.279 (2026-10-13)

정밀 파츠는 기존 긴 직선총열 대신 단계적으로 좁아지는 정밀총열/장착칼라/상부조준부로 변경. 충격전달은 하부카트리지 제거·총뒤 연결부와 각진 후방 전달장치/세로보강대로 재배치. 공용 기준점/계열팔레트/조건/모션 유지·전투변경없음.

검증: 기본/정밀/충격전달/전체파츠4상태형상·공용무기렌더회귀·지오핀12그룹·build/docs/check/verify/runtime구문. 실제브라우저플레이 미검증.

## 슈비 형상 참고 지오핀 무기 다듬기 — 3.0.0-character.278 (2026-10-13)

슈비 electronic-shotgun의 실제 넓은 각진 본체/사각총구/측면패널/3개홈을 참고해 지오핀 고무탄발사기를 조정. 손잡이/방아쇠틀을 위쪽으로 배치·본체와 파츠 공통기준점(.025,-.22). 근거리 사각압력칼라/정밀 연장총열/벽뒤하부 전달부도 같은 직선형 패널 디자인 적용. 공용 팔레트로 지오핀 계열색·모션/조건/전투수치 유지. 슈비 원본형상 유지.

검증: 슈비/지오핀기본/근거리/전체파츠4상태 비교·공용 무기렌더 회귀·지오핀12그룹·구조회귀·build/docs/check/verify/runtime구문. 실제게임브라우저/두기기WebRTC 미검증.

## 지오핀 무기·파츠 재디자인 및 반격·칸수색 — 3.0.0-character.277 (2026-10-13)

발사기 본체·위손잡이·약실·총구를 새 형태로 변경. 근거리 압력포크/원거리 연장총열 및 조준레일/벽뒤 하부 전달카트리지로 공용 형상 재디자인·파츠 조합에서 부착자리 구분·기존공용 팔레트/조건/모션 유지. 반격 damageRatio2.5→1.5로150피해. 칸수3색의 고정밝은색#fff5a3를 순수 {$ref:color}로 바꿔 본래 캐릭터색#e6ca3b와 일치.

검증: 실제컴파일 반격150/각칸색 캐릭터색 동일·무기4상태형상 확인·공용 무기렌더 및 전체30회귀·build/docs/check/verify/runtime구문. 기존 근거리 중복방지/넉백/반사장치/벽전달 유지. 실제두기기WebRTC 플레이 미검증.

## 미아루키·티냐 조정 및 근거리 모듈 전달 연동 — 3.0.0-character.276 (2026-10-13)

미아루키 반격 damageRatio2.5→2로200피해. 공구함 설치 movement.knockback 삭제·아군200회복/재사용회수/범위176/비용 유지·설명 넉백 제거. 티냐 difficulty6→5(일반5별).

지오핀 근거리 압력에 interactionAttackId로 기존 고무탄 후속 AttackSpec을 선언. 공용 진행형FX가 실제 진행 길이와 폭에서 가장 먼저 닿는 자기반사장치 또는 벽을 검사·적 선접촉 우선. 장치 접촉 시 기존 유도 가능 대상 검사/현재탄속/남은사거리/투사체 발사를 재사용하고 기어회전. 충격전달 파츠가 있으면 벽 접촉에서 기존 벽 반대편 위치/150피해/벽관통 히트스캔 및 복제 사건을 재사용. 상호작용 해결 뒤 압력 범위 제한·끝탄 미발사·재프레임 중복 방지. 원격은 같은 접촉에서 압력만 종료하고 탄환/벽전달은 소유자 확정 사건만 재생. 새캐릭터ID분기/새모듈 없음.

검증: 전체30회귀·미아루키200/설치넉백없음/아군200힐1회·티냐5·근거리압력 자체 장치접촉224에서 탄속보존/남은526/기어1회/끝탄중복없음·벽뒤150피해1회·가까운적 선접촉·원격 발사없음·기존 근거리끝경계 중복회귀·build/docs/check/verify/runtime구문. 실제 두기기WebRTC 플레이 미검증.

## 지오핀 파츠 평타·표시·반사 장치 보정 — 3.0.0-character.275 (2026-10-13)

지오핀/티냐 난이도6(빨간별). 지오핀 주변 아이디어감지 범위350 및 본인 점선링350·원거리 모듈 상황 판별650/설치650 유지. 기존기어 대신 슈비 계열 각진 고무탄발사기(위손잡이), 근거리총구/정밀연장총열/하부벽전달 파츠를 공용 조건/무기형상으로 합성. 아래 칸수게이지는 왼쪽부터 근거리/원거리/벽뒤의 독립습득 비트. 기존 우측 원UI 제거. 모든파츠습득 시 아이디어100% 고정.

원인: 근거리 옵션이 기본탄 delivery를 유지하고 압력FX를 추가하여 이중 공격. 이제 기본탄/튕김/벽전달 delivery를 제거하고 근거리압력으로 대체·미적중일 때만250 끝에서400 고무탄1회. 정밀습득 후 끝탄600 및 기존정밀탄속·벽전달습득 후 끝탄에도 벽전달 합성. 압력과 벽뒤피해 모두150, 실제압력적중 onHit 강넉백180/공격방향 사용. 끝경계 적중은 압력 접촉 먼저 기록하여 후속탄 미발사. 기본평타150/연사350ms/비용150 유지.

반사장치 뒤 기어·성공 반사마다 한바퀴350ms. 공용 ModeState를 투사체 반사확정 패킷 및 소환물 snapshot으로 복제·같은 revision 재수신은 회전재시작 없음. 이후 다른 반사에는 오래된장치회전 snapshot 전달하지 않음.

검증: 전체30회귀·현재근거리250끝경계4위치 각각150피해1회/강넉백1회/후속탄0·미적중 후속탄1회/정밀벽합성·12그룹아이디어/칸0~7/완성100%/반사회전 snapshot/중복제외·무기4상태형상 확인·build/docs/check/verify/runtime구문. 실제브라우저/두기기WebRTC 플레이 미검증.

## 지오핀 아이디어·영구 모듈·반사 장치 리메이크 — 3.0.0-character.274 (2026-10-13)

체력900·매우빠름/기존칭호/색상 유지·반격형 중거리 딜러. 기존8무기 전환을 아이디어 기반 영구3모듈 합성으로 교체. 적 실제타격20%, 범위 내 적 존재초당10%, 적 투사체/공격 관찰20%(같은 공격 반복프레임 중복제외). 사용자확인:100%마다 상황에 맞는 미습득 모듈1개 추가·아이디어 소모·모듈 중첩 유지. 근거리350/원거리350초과·감지/설치650. 벽뒤→근거리→원거리 우선순위로 미습득 조건 판정·조건없으면100% 보존.

고무탄150·650사거리·기존 전이의 적/벽튕김 병합·튕김 탄속50% 감소. 정밀 모듈850사거리/기존정밀탄속, 이중충격250근거리넉백/미적중끝150고무탄, 충격전달벽너머250을 공용 공격변환으로 합성. 반격기 기존주변250피해 및 아이디어50%. RMB 지정지점 반사장치 설치/재사용회수·체력900·자기고무탄을 가까운 적으로 현재탄속 유지 반사·공용 CCD 실제접촉/은신/벽차단유도·파괴 후7초 제한. 설치비용0 유지. 기존기어/아이디어호/3모듈습득표시·모듈디버깅·기존상태/투사체동기화 사용.

대상:geopin 데이터·IdeaModuleService·공용 공격변환/투사체반사/충돌/이펙트식별자/장비표시/디버깅/훈련갱신/이벤트연결·회귀 및 레거시fixture. 캐릭터ID 분기없음·runtime 생성·project 역할 및 DIVIDE TASKS 갱신. 이전8무기는 테스트fixture만 유지·게임목록에는 포함되지 않음.

검증: 전체30회귀 및 리메이크11그룹(누적/중복/제로dt/모듈합성/은신/권위/빠른투사체/실제장치충돌/재반사방지/회수/6999·7000ms경계/스냅샷/디버깅)·build/docs/check/verify/runtime구문. 실제 브라우저 게임 및 두 기기 WebRTC 플레이 미검증.

## 티냐 편집·발동 크기 일치 — 3.0.0-character.273 (2026-10-13)

editingScale 고정0.5를 circleFormation.castingScale 참조로 교체·현재0.75. 편집 원 반경/간격/포인터 역변환/화면 중심 제한/홀드호가 실제발동 크기와 동일해짐. 실제 공격 최소/최대 반경51/180 및 피해/쿨다운/빙결/원격/시전위치고정 유지. 순수 설정 참조 사용·공용 코드 변경 없음.

검증: 실제컴파일 두배율0.75동일·반경68/150/240×줌1/0.75/2에서 편집/발동 반경 및 간격 일치·홀드/화면경계/AMP·티냐19그룹/구조/무기회귀·build/docs/check/verify/runtime구문·ZIP573파일 대조·저장후 재다운로드 검증. 실제 두 기기 플레이 미검증.


## 나레 스킬 자원 조건 불일치 수정 — 3.0.0-character.272 (2026-10-13)

원인: attack.nare.rmb.cost400과 별개로 action.attack.fallbackConditions에 resource.gte stamina1200이 남아 일반 사용을 미리 차단. 이 중복조건을 제거하고 공용 AttackService의 증강/버프 적용 prepared.cost 자원검사 및1회소모만 사용. ride 없음/스킬 쿨다운 조건은 유지·재사용 탈출 cost0 및 비행기 잔존 유지. 비용할인에도 기본400조건으로 차단되지 않음·증가비용은 실제비용 부족시 차단. 캐릭터 데이터 한 조건 삭제·공용 실행 코드 변경 없음.

검증: 실제 입력모듈→AbilityAttackExecution→AttackService에서 과거조건은500스테에도 미발동 재현·수정후399차단/400·500·1199발동 및400차감·조정비용200/800 경계·쿨다운차단/발사후탑승/스테0 무료탈출·전체29회귀·build/docs/check/verify/runtime구문·비압축ZIP573파일 대조·저장후 재다운로드 검증. 투사체 전달/탑승 물리 mock·실제 두 기기 플레이 미검증.


## 티냐 난이도 조정 — 3.0.0-character.271 (2026-10-13)

stats.difficulty5→4. 전투수치/입력/연출 유지.

검증: 실제컴파일 난이도4·티냐18그룹/공개표시회귀·build/docs/check/verify/runtime구문·ZIP572파일 대조·저장후 재다운로드 검증. 실제 두 기기 플레이 미검증.


## 체리티 은신 중 레이저 숨김 — 3.0.0-character.270 (2026-10-13)

charge.aimLine.hideDuringStealth=true 선택형 순수설정. 공용 레이저 렌더는 StealthPresentationService.active의 실제 은신버프를 검사해 차징선/저장된 페이드잔선을 즉시 숨김·제거. entity.hidden만 보던 누락 수정. 자기/아군/적/관전 동일·은신 노출/근접 탐지 여부와 무관하게 은신버프가 유지되면 선 미표시. 은신 종료시 진행중 차징만 새로 표시하며 숨겨진 과거 잔선은 복구하지 않음. 전투/은신버프/팀색/평상시 페이드 유지·캐릭터 ID 분기 없음.

검증: 실제 BuffService 은신/entity.hidden=false 상태의4뷰 렌더0·차징선/종료페이드 모두 제거·버프 해제/만료 후 진행차징 복구/옛 잔선없음·공개레이저/FIX/티냐 회귀·무기회귀·build/docs/check/verify/runtime구문·ZIP572파일 대조·저장후 재다운로드 검증. 실제 두 기기 플레이 미검증.


## 티냐 평타 쿨다운 조정 — 3.0.0-character.269 (2026-10-13)

lmb.cd500→650ms. 선딜 종료 발동부터0.65초 쿨다운·나머지 수치/효과 유지.

검증: 발동후649ms차단/650ms허용·티냐18그룹·build/docs/check/verify/runtime구문·비압축ZIP572파일·저장후 재다운로드 대조. 실제 두 기기 플레이 미검증.


## 티냐 증폭 빙결·쿨다운 조정 — 3.0.0-character.268 (2026-10-13)

durationPerSource150→100ms로 증폭당0.1초빙결·포함 증폭2배는0.2초 유지. lmb.cd400→500ms·선딜 종료 발동부터0.5초 쿨다운. 스테50×원수/기본20/발동0.75/고정시전 등 유지.

검증: 실제증폭1원100/2원200/포함1원200/포함2원400ms·실제상태전달/중복제외·499ms차단/500ms허용·티냐18그룹·build/docs/check/verify/runtime구문·비압축 ZIP572파일 대조·저장후 재다운로드 검증. 실제 두 기기 플레이 미검증.


## 티냐 비용·빙결 증폭·피해·연사·발동 크기 — 3.0.0-character.267 (2026-10-13)

평타 formationCost.perCircle100→50·설명 기존 데이터참조 스테미나50×마법진수. 기본피해40→20·평타/반격 기존배율 적용·8배160. lmb.cd800→400ms로 선딜375ms 뒤 실제발동부터400ms 쿨다운·시전위치고정/스테 선소모 유지. 반격 기존스테0/쿨타임 유지.

castingScale0.75로 실제 평타/반격 발동 원 반경과 묶음 간격25%축소·편집0.5유지·최소AMP/연결/포함/교차 판정 templateScale 보존·원격/선딜/피해/효과 동일snapshot.

증폭 status freeze/durationPerSource150·포함된 증폭원 containedStageWeight2(300ms)·maxStage는 최대원수×2=12. 기존 감속/속박/3단계빙결을 증폭당150ms빙결로 교체. 고유 sourceContributionByCircle의 가중치 합을 사용해 같은 증폭원이 여러 연결/피해원에 걸려도 한 번 계산·포함 기여2배 보존. 개수별 duration150×가중치의 기존 StageStatusEffectService 경로 사용·실제적중/권위 조건 유지. AMP 설명 데이터참조0.15초/포함2배·표시는 실제 가중치.

검증: 실제원수비용1/3원50/150·선소모1회·쿨다운400·피해20/거리무관8배160·발동반경51/180/줌AMP·실제 graph 증폭1원150/2원300/포함1원300/포함2원600·같은source중복제외/실제 Weighted→StageStatus freeze600ms/미적중 제외·티냐18그룹·전체28회귀·build/docs/check/verify/runtime구문·비압축 ZIP572파일 추출/원본대조·저장 후 재다운로드 대조. 실제 두 기기 온라인 플레이 미검증.


## 티냐 선딜 마우스 추적 제거 — 3.0.0-character.266 (2026-10-13)

updateActivation에서 매 프레임 현재 마우스로 castTemplate 재계산하던 코드 제거. beginActivation의 시전 시작 위치/원모양/크기 snapshot을 선딜/실제 발동/원격에 그대로 사용. 고정375ms/쿨다운800ms/기존발동크기/증폭 단계 유지·다른 변경 없음.

검증: 선딜374ms 마우스 변경 후 최초600/600 유지/375ms 발동·티냐17그룹/공개표시회귀·build/docs/check/verify/runtime구문·ZIP 원본대조. 실제 두 기기 온라인 플레이 미검증.


## 루네프 빙결 범위 증가 취소 — 3.0.0-character.265 (2026-10-13)

사용자 정정: 현재값30%감소가 아니라 character.260의30%증가 취소. ice.range를 증가전189로 복구·character.264의171.99도 취소. 피해50/빙결1000ms/각도/벽차단 유지.

검증: 컴파일/판정/이펙트 range189/피해50·무기회귀·build/docs/check/verify/runtime구문·ZIP 원본대조. 실제 두 기기 온라인 플레이 미검증.


## 루네프 빙결 범위 감소 — 3.0.0-character.264 (2026-10-13)

현재 ice.range245.7에서30% 감소하여171.99로 변경. delivery.area와 arcSweep는 같은 range 참조로 판정/연출 일치. 피해50·빙결1000ms·각도/벽차단 유지. 다른 캐릭터/공용 실행 변경 없음.

검증: 실제 컴파일245.7×0.7/판정 및 연출 range171.99/피해50·무기회귀·build/docs/check/verify/runtime구문·ZIP 원본대조. 실제 두 기기 온라인 플레이 미검증.


## 티냐 거리 선딜 변경 전 복구 — 3.0.0-character.263 (2026-10-13)

사용자가 확인한 복구범위: character.261의 변경5개 및 character.262 최대시간 변경을 모두 취소. 평타 선딜 고정375ms·발동후쿨다운800ms·실제발동 반경/간격 기존 full-template 크기·증폭1단계 감속/2단계 속박/3단계 빙결(1000ms 및 포함증폭기여2)·선딜 중 마우스/카메라 추적 복구. 원수쿨다운 증가 문구 제거·AMP 설명 기존문구 복구.

기존 character.260까지의 기본피해40/난이도5·편집0.5·화면내중심·넉백없음·전체홀드호·선딜시 스테미나 선소모·원래 미리보기·공용 원채움 유지. 루네프 빙결245.7/50 및 디라비용/스토브회복100 유지. 미사용 activationDelay/증폭source합산/발동배율 설정 제거·캐릭터별 런타임 분기 없음.

검증: 실제고정375ms·374ms미발동/375ms발동·발동후800ms재사용·마우스 추적/원래반경·증폭3단계/포함2/기본40 난이도5 보존·티냐17그룹·전체28회귀·build/docs/check/verify/runtime구문·ZIP 원본대조. 실제 두 기기 온라인 플레이 미검증.


## 티냐 최대 선딜 조정 — 3.0.0-character.262 (2026-10-13)

평타 revealByDistance.maxDuration800→500ms. 거리0~500은100~500ms 선형보간·거리250은300ms·500이상500ms. 최소선딜/거리기준/고정시전/원수쿨다운/크기/빙결 유지.

검증: 실제 거리0/250/500/900×원수1/2/6의100/300/500 선딜 및 발동후 원수쿨다운·티냐18그룹·build/docs/check/verify/runtime구문·ZIP 원본대조. 실제 두 기기 온라인 플레이 미검증.


## 티냐 거리 선딜·원수 쿨다운·고정 시전·증폭 빙결 — 3.0.0-character.261 (2026-10-13)

평타 activation.revealByDistance {maxDistance500,minDuration100,maxDuration800}: 시전 시작 당시 티냐와 클릭한 마우스 월드위치(전체 테두리 중앙) 사이 거리로 선형 보간·500이상800ms 고정. 시전 시작에 원 모양/위치/크기 및 preparedAttack을 snapshot·선딜 중 마우스/카메라/캐릭터가 움직여도 위치/크기/선딜 불변. 시작 스테미나 선소모/취소 유지. cooldownPerCircle150으로 원수×150ms를 준비 공격의cd에 저장·기존 증강 attackRate 처리 적용·실제 발동 뒤 쿨다운 시작. 설명에 많은 마법진 사용 시 쿨다운 증가 추가.

castingScale0.5: 평타·반격의 실제 원 반경과 묶음 간격을 기존 발동의 절반으로 변경·편집 크기와 동일. 편집 설정0.5는 그대로·기존 minimum/templateScale·포함/교차/연결 배율은 보존. 선딜/판정/발동 이펙트/원격 동일snapshot을 사용.

증폭 설정 status freeze/durationPerSource200/maxStage6/containedStageWeight1. 기존 단계 감속/속박/빙결과 포함시2배 CC기여 제거. 실제 연결 원에 영향을 주는 고유 증폭 원을 원당1회 계산·직간접 연결 상속·겹친 여러 피해원의 고유 source 집합 합산·같은 증폭원 중복 계산 없음. 기존 StageStatusEffectService에 개수별 freeze200×개수 duration 단계로 전달·기존 적중 성공/권위/상태 적용 경로 유지. 설명은 데이터참조0.2초/개수·표시 수치는3단계 로마자 상한 대신 실제 개수.

검증: 거리0/250/500/900×원수1/2/6의 선딜100/450/800 및 발동후150×원수·마우스/카메라/이동/줌 후 위치크기 고정·반경34/120 및 줌AMP·1/2원 실제 graph/고유집합 중복제외/6단계200~1200ms·실제 Weighted 전달/StageStatus 빙결400/미적중 제외·본인/원격 같은선딜·전체28회귀·build/docs/check/verify/runtime구문·ZIP 원본대조. 실제 브라우저/두 기기 WebRTC 플레이 미검증.


## 루네프 빙결 범위·피해 — 3.0.0-character.260 (2026-10-13)

attack.runef.ice range189→245.7(+30%), damageRatio2→0.5로 기준100×0.5=피해50. delivery.area 및 arcSweep 효과는 기존 attacks.ice.range 참조로 실제 판정/연출 모두 같은 증가 적용. 부채꼴 각도0.9·벽차단·빙결1000ms·다른 마법/비용 유지. 공용 실행 코드 변경 없음.

검증: 컴파일 range189×1.3/피해50·실제 delivery 및 효과 참조245.7·각도/벽/빙결시간 보존·구조/무기회귀·build/docs/check/verify/runtime구문·ZIP 원본대조. 실제 브라우저/두 기기 WebRTC 플레이 미검증.


## 티냐 피해·난이도 조정 — 3.0.0-character.259 (2026-10-13)

티냐 stats.baseDamage50→40, difficulty6→5. 평타/반격은 기존damageRatio1과 마법진 배율을 그대로 사용해 기준40에서 계산·8배는320. 다른 수치/입력/연출/배율 유지·공용 코드 변경 없음.

검증: 실제 컴파일40/난이도5·티냐 근/원거리8배320·실제포함교차 배율/원격 전달320·티냐17그룹/구조회귀·build/docs/check/verify/runtime구문·ZIP 원본대조. 실제 브라우저/두 기기 WebRTC 플레이 미검증.


## 디라 평타 비용·스토브 회복 — 3.0.0-character.258 (2026-10-13)

평타 fryingPan 및 음식 전달 meal의 cost150→100. 식재료의 cooking.own-stove 조건 source stamina 회복 amount150→100. 기존 ingredient 후속 비용0/스토브 적중 실행당1회·아군소환수 제외·원격 중복회복 제외/최대스테미나 clamp 유지. 설명은 기존 공격 비용 참조 사용·공용 실행 코드 변경 없음.

검증: 실제 스토브 적중 회복100/실행당중복방지/다른소환수·원격 제외/최대치·평타 및 음식 비용100·구조/무기회귀·build/docs/check/verify/runtime구문·ZIP 원본대조. 실제 브라우저/두 기기 WebRTC 플레이 미검증.


## 티냐 드래그 미리보기 복구 — 3.0.0-character.257 (2026-10-12)

사용자 요청으로 character.255의 공용 공격 미리보기 변경만 복구. 드래그 원을 실제 편집 원 묶음과 합쳐 기존 CircleFormationService.drawSet alpha0.48로 한 번 표시·기존 팔레트/점선/채움/포함·교차·연결·AMP 표시 복원. 최대6개 초과 시 preview ID를 extraInvalidIds에 전달해 빨강 유지·초과 무기제외/400ms 빨강 잔여 표시 유지. 공용 AttackPreview 렌더 호출 제거. 선딜 공용 원채움/편집50%/중심 화면내 제한/전체홀드호/선소모/평타 발동후800ms/넉백없음은 유지.

검증: 실제 draw 경로 복합원1회/드래그 포함 및 초과 빨강 전달·본인/상대 무기제외·티냐17그룹/전체28회귀·build/docs/check/verify/runtime구문·ZIP 원본대조. 실제 브라우저/두 기기 WebRTC 플레이 미검증.


## 티냐 전체 홀드 호·화면 중심 제한·넉백/쿨다운 — 3.0.0-character.256 (2026-10-12)

홀드 중 캐릭터 호와 모든 편집 마법진의 주변 호를 표시·선택 원 하나만 그리던 문제 수정. constrainCentersToView 순수 설정으로 화면 크기/편집0.5 역변환 경계에 원 중심을 제한. 포인터/배치·연결묶음 이동/화면 크기 변화에서 적용·연결 이동은 공통 delta를 제한해 원간격 보존. 테두리는 화면 밖으로 나갈 수 있음·맵 경계와 독립·발동 월드 판정은 기존 위치/크기 유지.

평타/반격의 넉백 모듈 제거·반격 wrapper 추가 무력화넉백도 제거. 사용자 지정 예외로 counter.execute cc:null을 데이터에 명시·공용 validate는300ms+명시null을 허용하고 누락/allowNoCc 우회는 거부. finish 기존 nullable CC 처리 사용·다른 캐릭터 CC 유지·마법진 증폭 속박/빙결 유지. README/캐릭터 계약에 최신 예외 기록. lmb.cd100→800·발동 성공 시 기존 AttackService가 now+800 설정하므로375ms 선딜 제외 후800ms 재사용 대기·기존100ms 공격딜레이는 더 짧아서 중복 연장 없음.

검증: 전체 원호 개수/연결 이동/화면 네방향·중심만 제한/리사이즈/줌·선딜375ms 후 cooldown800ms/799ms차단·800ms허용·평타/반격 넉백없음/명시null/누락거부·다른반격 전수CC검수·전체28회귀·build/docs/check/verify/runtime구문·ZIP 원본대조. 실제 브라우저/두 기기 WebRTC 플레이 미검증.


## 티냐 공용 미리보기·원 채움·축소 편집 — 3.0.0-character.255 (2026-10-12)

설명 CIRCLE 키 RMB INCLUDE/LINK/CROSS/AMP에서 RMB 접두사 제거. 메라모나 등 기존 annularDoubleSweep 렌더를 AnnularSweepPresentationService로 그대로 추출·Training FX 호출. 티냐 선딜은 같은 단일 시계방향 원 채움/두께/알파/12시 시작/edgeLine false 스타일로 전체 선딜 진행률을 전달·본인/원격 동일. 기존 drawSet 부채꼴 clip/점선 채움 선딜은 사용 중지.

현재 드래그 원은 AttackPreviewService.fromTargetPoint→TrainingWorldDrawService.drawAttackPreview 공용 경로 사용·기본 흰 점선/약한 채움 동일. 최대6개 상태에서 초과 드래그는 빨강 미리보기·놓으면400ms 빨강 잔여 표시 후 소멸·생성 차단. weaponDefinition은 실제 원수 기준으로 초과 preview를 제외·복제 상대도 같은 계산.

circleFormation.editingScale0.5 선택형 데이터. 편집 마법진의 위치 간격/반경을 화면에 절반으로 투영·포인터는 역변환. 원본 템플릿은 기존 발동 크기68~240 기준으로 보존하여 선딜/실제 발동 시 원 크기/간격 모두 기존 크기. AMP 최소크기 판정 templateScale 보존·카메라/줌/연결 홀드·테두리 중앙 발동/비용 선소모 유지. 무기 미니어처는 기존 중앙/크기 유지.

검증: 화면 반경34/120·발동68/240·간격/포인터 역변환/줌AMP·실제 공용 미리보기 Canvas 경로 동일/초과빨강/6개보존/본인상대 무기preview 제외·실제 메라모나와 티냐 반진행 렌더 명령 동일/원격 동일·기존 렌더 회귀 포함28스크립트·build/docs/check/verify/runtime구문·ZIP 원본대조. 실제 브라우저/두 기기 WebRTC 플레이 미검증.


## 티냐 선딜 시작 비용·홀드 호 복구 — 3.0.0-character.254 (2026-10-12)

좌클릭 준비 성공 시 증강 적용 준비 공격의100×원수 비용을 즉시1회 소모·준비 공격을 저장. 공용 AttackService의 선택 resourcePrepaid 옵션으로 발동 때 자원 검사/재소모만 생략하며 행동/쿨타임/공격 이벤트/피해 전달 유지. 잔여0이어도 예정 공격 발동·선딜 취소 비용은 돌려주지 않음. 선딜 시작에 진행 중 원 편집 입력 종료하여 발동 중 원수 변경/비용 우회 방지. 반격 비용0/기존 사용 경로 유지.
RMB 홀드 pending/move에 선택한 마법진을 실제 화면 투영한 뒤 기존 drawHoldGauge 원주 호/완료 펄스 호출 복구. 본인 캐릭터 호도 기존 공용 위치 사용. entityHoldGaugeState가 pending뿐 아니라 move도 visible/full을 반환해 EntityRingLayoutService가 상태/반격링에 공간을 확보. 상대는 개인 홀드 게이지 미표시/링 배치 변화 없음·놓으면 슬롯 제거.

검증: 즉시1회 소모/자원0에도 발동/부족한 시작 차단/취소·실제 AttackService 재소모0 및 쿨타임·이벤트 유지/죽음차단·pending/move 원주호 투영/놓기/상대·실제 링 배치 바깥 간격 및 상대/종료복귀·전체28회귀·build/docs/check/verify/runtime구문·ZIP 원본대조. 실제 브라우저/두 기기 WebRTC 플레이 미검증.


## 티냐 발동 중앙·선딜 채움 복구 — 3.0.0-character.253 (2026-10-12)

발동 템플릿 기준을 각 원 중심 평균에서 전체 원 테두리의 minX/maxX/minY/maxY 중앙으로 변경. 원 크기 반영·한쪽 작은 원이 많아도 치우치지 않음. 단일 원은 원 중심·화면 줌 변환/배치 간격/원 크기 보존·같은 템플릿 발동을 사용하는 반격에도 동일 중앙.
좌클릭375ms 선딜 동안 기존 drawSet revealProgress 원호/부채꼴 clip 채움 재연결. 본인은 실제 activation 시작/종료시각, 상대는 기존 snapshot revealElapsed/revealRemaining을 사용해 동일 진행률 렌더. 마우스 추적·팀색 윤곽·발동 확정/잔상은 기존 경로 유지·선딜 종료에는 준비 표시 제거.

검증: 비대칭 원 크기/작은 원 중복/단일 원/줌 후 테두리 중앙·실제 로컬 입력/원격 serialize-applyRemote의1/3·2/3 진행 및 종료·실제 drawSet 반원 arc/clip/fill·전체28회귀·build/docs/check/verify/runtime구문·ZIP 원본대조. 실제 브라우저/두 기기 WebRTC 플레이 미검증.


## 티냐 거리 피해 제거·체리티 차징 조정 — 3.0.0-character.252 (2026-10-12)

티냐 distanceFalloff 설정/설명 삭제. 모든 거리에서 기준피해50×기존 마법진 배율 유지·화면 고정 템플릿/입력/비용/보존은 그대로.
체리티 speed3.5 및 표시 매우 느림. 평타 최소100/최대900·charge.damageRatio.step 선택형 공용 옵션으로100단위 증가. 최대 피해/차징 시간/스테미나 유지. charge.aimLine.fadeDuration300ms·차징 종료 후 마지막 월드 선 위치/색 고정 및 알파 감소. 자기/상대/관전 기존 표시 경로 공유·은신/사망시 즉시 정리·재차징 시 새 선으로 갱신.

검증: 실제 차징 피해801개 표본100~900/연속형 타 공격 대조·팀색/150ms중간 및300ms종료·티냐 근/원거리400/실제 교차배율8/원격전달·전체28회귀·build/docs/check/verify/runtime구문·ZIP 원본대조. 실제 브라우저/두 기기 WebRTC 플레이 미검증.


## 티냐 화면 고정 마법진 템플릿·입력 개편 — 3.0.0-character.251 (2026-10-12)

요청17항 반영. 거리 기준피해는50/40/30/20/10 계단식·기존거리2000 최소점 유지(0~499:50,500~999:40,1000~1499:30,1500~1999:20,2000이상10). 포함/교차 배율은 감소한 기준피해에 그대로 곱함. LMB 설명의 최소10 문구 삭제. AMP 설명을 사용자 지정 문장으로 교체.

RMB 클릭=선택한 가장 최근 원 삭제. 빈 곳 클릭은 생성 없음. RMB DRAG=무료 원 생성. RMB HOLD=선택한 원과 직간접 연결된 묶음 이동(기존 LMB HOLD 역할). 기존 한 원 이동용 RMB HOLD·LMB HOLD·LMB/LMB 주문서·LMB/RMB 제거 입력 삭제. 평타 클릭은 홀드/두번클릭 시간 창 없이 기존375ms 발동 선딜 사용. 마법진 편집은 스테미나/공격 쿨타임·공격 이벤트를 소모하지 않음.

편집 원은 시전자 카메라의 화면 중심 상대 좌표/크기로 저장·카메라 이동/확대 시 편집 표시의 화면 위치/크기 유지. 마법진 입력은 선택 unclamped mouseWorld로 맵 밖에 그릴 수 있고 다른 캐릭터는 기존 맵 경계 제한 유지. LMB 발동 시 현재 마법진 묶음 중심을 마우스 월드 위치로 옮겨 실제 판정/연출을 생성·편집 묶음은 보존. 선딜 중 현재 마우스를 추적. 평타 스테미나는100×발동 원 수이며 공용 증강 준비 단계에서도 같은 비용 계산. 반격도 현재 묶음을 같은 마우스 위치에서 발동·기존 반격 활성 상태 소비와 무력화 넉백/스테미나0 유지. 평타/반격 모두 빈 템플릿이면 발동 금지·빈 반격은 활성 상태 소비 전에 차단·최소 원 자동 생성/과거 발동 기록 fallback 제거.

공용 weaponImage의 formationKey 선택형 정의 공급으로 실제 편집 원 묶음을 캐릭터 중앙 뒤에100px 미니어처로 실시간 표시. 기존 공용 팔레트/반투명/은신·전환/사망 snapshot/페이드 경로 사용·이후 편집에도 사망 표본은 고정. 카메라 줌으로 투영한 원에는 templateScale을 보존하여 최소크기 AMP 판정 유지. 원격 템플릿/드래그 미리보기·월드 발동 선딜 범위·기존 최종 공격 snapshot 복제를 구분해 상대 카메라로 템플릿을 잘못 표시하지 않음. 사망 시 로컬/원격 편집 데이터 정리.

구조: CircleFormationService 기존 서비스의 입력/투영/생성/전달 개편·formation.remove 공용 핸들러/formation.nonempty 조건·AttackService 빈형성 방지·AugmentService formationCost 계산·ModeGear 선택형 동적 형상 정의/표본 보존. 캐릭터 ID 분기 없음. 설명/능력은 순수 캐릭터 데이터 유지.

검증: 실제 RMB클릭/무료드래그/연결묶음홀드·카메라 이동/줌 후 화면불변 및 최소AMP·마우스 발동중심·LMB 자원부족/원수비용/보존/중복입력·빈 평타/반격/반격상태소비전차단·실제 증강준비1/3원100/300·반격0·공용 실제 무기 렌더/원격/사망표본·실제 mouseWorld의 밖 입력/기존경계대조·피해 단계 경계499/500/999/1000/1500/2000·기존 회귀 포함28개 스크립트 및 build/docs/check/verify/runtime 구문·ZIP 원본 대조. 실제 브라우저/두 기기 WebRTC 플레이 미검증.


## 공개 차징 조준선·마법진 거리 피해·FIX 재생 — 3.0.0-character.250 (2026-10-12)

체리티 charge.aimLine 순수 표시설정 추가. 공용 ArcGaugePresentationService.drawChargeAimLine이 현재 차징 상태/로컬 조준 및 기존 원격 최신 조준을 읽고 발사자 팀 색상으로 사거리1400까지 실선 표시. Training 월드에 자기·아군·적·관전자 모두 볼 수 있게 렌더·차징 취소/발사/사망 후 제거. 개인 공격 미리보기와 독립·기존 hold/release/조준 패킷 사용·전투판정 변경 없음.

사용자 선택한 최대 감소거리2000. 티냐 circleFormation.damage.distanceFalloff에서 기본50→거리1000에서30→2000이상10 선형감소. 기존 마법진 포함/교차 배율은 그대로 유지한 뒤 감소한 기준피해에 곱함·8배 마법진은 최장거리80. 각 마법진 중심과 발동 당시 시전자 사이 거리 사용·원마다 감소한 최종 피해를 기존 최대피해 방식으로 비교. 교차 양측의 원 중 높은 기준피해와 동일 교차 배율 사용. 배율 표시·CC·다중피해 방지 유지. CircleFormation/WeightedCircleAttackDelivery 공용 선택 옵션으로 구현하며 옵션 없는 공격은 그대로. 기존 formation snapshot에 damageOrigin을 보존하여 발동 후 티냐가 움직여도 상대의 거리 피해 산정 일치·구 패킷은 현재 source 위치 fallback.

가에 FIX 잃은체력20% 즉시회복 삭제. 공용 regeneration 버프 value50/duration5000/tickInterval1000 사용. 새 효과는 즉시50·이후1초 간격(0/1/2/3/4초 총5틱250). 효과 중 재사용은 같은 source 키 하나를 refresh해5초 갱신·기존 nextTick 유지·중첩/반복 즉시회복 없음. 기존1초 녹색 표시 유지. 원격 명령은 표시만·HealthRegenService의 선택 localOnly 옵션으로 복제 버프가 원격에서 중복회복하지 않음. resetEntity는 해당 FIX 재생만 제거. 설명 수치 모두 데이터참조.

검증: 실제 차징취소/월드표시 경로 및 자기·아군·적·관전자 팀색/최신방향·실제 티냐8배 교차80/원본배율 보존/기본50·30·10/옵션 없는 피해400/원격 source 이동 후 발동원점 보존·실제 BuffService/HealthRegenService 첫틱/각1초/만료/5틱250/재사용 주기보존·1개버프/원격/사망/초기화·전체27 회귀 스크립트 및 build/docs/check/verify/runtime 구문·ZIP 원본 대조. 실제 브라우저/두 기기 WebRTC 플레이 미검증.


## 나레 스킬 비용/투사체·룰리 접이식 자 — 3.0.0-character.249 (2026-10-12)

나레 rmb.cost800→400, lmb/counter delivery.projectile radius18→15. 설명은 기존 attacks.rmb.cost 참조 사용. 탑승 스킬 투사체112·탄속/관통/유도/반격7발 및 모션은 유지.

룰리 무기 형상을 세 마디 접이식 눈금자로 새로 제작. 두 연결축과 세 평판의 Z형 실루엣·길고 짧은 눈금·기존 캐릭터 팔레트/반투명 및 거리조절260ms 모션 사용. 공용 WEAPON_IMAGE_DEFS의 tape-measure 형상만 교체하며 전용 렌더/실행 분기 없음.

검증: 형상 확대/게임 크기 시각 미리보기·공용 실제 렌더·나레 평타/반격15/탑승112 및 스킬400·기존 룰리 실제 입력/상대 모션 회귀·전체26 회귀 스크립트 통과·build/docs/check/verify/runtime 구문·ZIP 원본 대조. 실제 브라우저/두 기기 온라인 플레이 미검증.


## 가에만 벽 수정 유지·대물저격총/말린 자·투사체/기절 표시 — 3.0.0-character.248 (2026-10-12)

사용자 범위 정정에 따라 character.247의 공용 범위 이펙트 벽정책 상속·네모 벽마스크·Training FX 마스크·설치영역 변경·룰리 경로/끝 클리핑·시아넬리 순보 변경을 모두 character.246 원문으로 복구. 가에 반격의 원형 효과 clipToAttackArea/replaceAutoAreaEffect만 유지. 베르 연결 기절범위에 적용됐던 추가 clipping도 공용 코드 복구로 제거. 이전에 존재한 레비나 등 벽클립은 그대로 유지.

체리티 cherity-bolt-rifle을 대물저격총으로 재설계: 두꺼운 리시버/환기구·긴 중총열·2실 소염기·대형 조준경·스켈레톤 개머리판·별도 탄창/그립/방아쇠. 전체 실루엣 길이5.8→6.94·기존 캐릭터 팔레트/투명도·300ms 반시계 회전·연막탄 전환 유지. 룰리는 풀린 꼬리/케이스 없이 원형 테두리·안쪽 말린 띠·짧은 눈금만 표시·기존 조절 모션 유지.

나레 lmb radius12→18, counter radius11→18. 거대 비행기 rmb112·탄속/관통/유도/반격7발 및 전투값 유지. 베르 강화 바주카 기절 중심54 표시는 fillAlpha0.035→0.16, strokeAlpha0.95→1, 밝은 strokeColor#fff3a0, lineWidth2.5→3.5, duration180→450ms. 실제 폭발150/기절범위54/기절1250ms/120ms지연 유지·모든 수치는 기존 geometryFrom 참조.

검증: 복구 대상7개 소스 character.246 바이트 대조·나머지 캐릭터 데이터 보존·형상 확대/게임 크기 시각 미리보기·가에 실제 벽 polygon/빈공간·베르 실제 원 렌더/밝은 윤곽 및54반경·나레18/18/112·기존 모션/전환·전체26 회귀 및 build/docs/check/verify/runtime 구문·ZIP 원본 대조. 실제 브라우저/두 기기 온라인 플레이 미검증.


## 벽 차단 판정과 공격 연출 일치 — 3.0.0-character.247 (2026-10-12)

전63명 데이터와 공용 범위/이동/설치영역 연출 경로 검수. 가에 반격·시아넬리 순보 도착의 별도 원형 효과가 벽 차단 polygon을 누락한 문제 수정·공용 clipToAttackArea 및 replaceAutoAreaEffect로 중복 원 제거. 베르 강화 바주카의 중심 기절54 표시도 별도 반경으로 벽 차단하며 실제 폭발150 범위는 유지.

AttackModuleService의 범위 렌더러는 wallPolicy를 기본 상속하여 clipToAttackArea 누락에도 원/부채꼴/직선 연출 제한. geometryFrom의 연결 상태 반경과 impactWallPolicy를 독립 표시 geometry로 사용. 무기 잔향·적중 지점 장식·진짜 벽 관통 공격은 별도 표시 규칙 유지. 새 모듈/캐릭터별 실행 분기 없음.

공용 ProgressiveClippedAreaOutlinePresentationService.rectWallMask/beginWallMask로 직선 공격의 너비가 비스듬한 벽/모서리를 넘어 그려지는 부분 제한. 별도 effect.spawn·자동 네모 공격·설치형 직선 영역에 동일 mask snapshot 전달·Training FX 루프는 continue/조기 종료에도 Canvas 상태 복구. 룰리 줄자 경로와 끝 네모는 원점 가시영역으로 제한하여 중심 거리만 보정했을 때 남던 벽 뒤 끝부분 제거. 온라인 effect-spawn은 기존 JSON snapshot으로 polygon/mask 보존.

검증: 63명 전체 스캔·벽차단 공격 효과50개의 실제 생성/빈공간 대조·베르 표시54/피해150 분리·가에/시아넬리 원 중복 제거·관통/장식 대조·실제 Training FX 마스크 렌더/Canvas 복구·원격 snapshot 보존·동적 벽 목록 변경·전체26 회귀 스크립트 통과. build/docs/check/verify/runtime 구문 및 ZIP 원본 대조. 실제 브라우저/두 기기 온라인 플레이 검증은 미실시.

수동 확인 추천: 가에 반격, 베르 강화 바주카 중심, 시아넬리 순보 도착, 룰리 평타/반격, 코녕·샤베트·지오핀 직선 공격을 벽 바로 앞/비스듬한 방향/모서리에서 사용. 벽을 관통하는 공격은 기존처럼 관통.


## 단검·독립 저격총·레이저 파츠/넉백 — 3.0.0-character.246

시아넬리 긴 삼각형 날/고리 손잡이를 제거·평행 날몸과 짧은 가드/균형형 일반 그립의 투척단검으로 교체. 유이 일반 서양식 단검 비율·평행날/가드/정렬그립/둥근마감 재디자인. 기존 각 사용모션·회전방향 유지.

체리티 인투 sniper 공용 형상 사용을 해제하고 일체형 개머리판·별도 조준경·볼트/방아쇠 구조의 cherity-bolt-rifle 독립형상 등록·같은 실제길이/반시계회전/연막탄 전환 유지. 룰리 눈금띠를 작은 중심구멍/층겹침이 있는 연질테이프 코일과 풀린 끝으로 재디자인·조절모션 유지.

가에 본체와8파츠 scale1.7→2.125(+25%). PIERCE 압축집광부/3단내부판, WIDE 크게 벌어진 방출구, INSTANT 펄스 방전셀로 교체·다른기능/조합/FIX/회전/잔향 유지. 사용자 선택으로 /knockback on-hit distance160→80. 일반 투사체 및 INSTANT 실제 변환 모두80·RMB 스킬 자체 넉백160 및 반격은 유지.

검증: 형상미리보기·평행날/일반그립/원형끝없음·독립총/같은실길이·기존회전/복제·기능별파트/25%크기·실제명령/일반·즉시 넉백80·전체26회귀·build/docs/check/verify/runtime 구문·ZIP대조. 실제 브라우저/온라인 시각검증 미실시.


## 회전·차징 표시·기능별 레이저 파츠 — 3.0.0-character.245

시아넬리 스킬/반격 회전을 반시계→시계로 반전·평타 헤브식 투척 유지. 체리티는 별도 marksman-rifle 형상을 삭제하고 인투 실제 sniper 공용 형상/동일크기를 사용·평타 발사모션을300ms 반시계 한바퀴 회전으로 교체·연막탄 전환 유지. 시로 worldEffect chargeStateKey/chargeRotation 제거로 차징 중 활/시위 형상 고정·실제 차징/차징단계/평타 및 반격 발사모션 유지.

유이 단검 좌우정렬 칼날/곧은 중심선/수평가드/직선그립 재디자인·평타반격 반시계/역행스킬 시계. 룰리 줄자는 납작한 연질띠 코일/곡선 풀린 눈금띠로 변경·기존조절 흔들림 유지.

가에 팔방 판장식 형태를 길게 이어지는 광학레이저 본체로 교체. DUAL 2방출구, WIDE 넓은 방출구, RANGE 긴 집광레일, PIERCE 집중렌즈3층, INSTANT 방전축전기, KNOCKBACK 반동구동부, ACCELERATE 냉각핀, ELECTRIC 전극권선(노랑계열)로 실제기능과 형태 연결. 기능 조합에 따른 레이어 순서와 의도적 결합 겹침 사용·기계적으로 비겹침 강요 제거. 기존 기능조건/FIX녹색/평타회전/스킬반격잔향 유지. 전투수치/모듈 참조 유지·공용코드 변경없음.

검증: 형상미리보기·차징 중 실제 활 렌더 동형/발사모션·공용형상 동일성/실길이·회전방향/상대·8기능형상/변환공격/전체조합·전체26회귀·build/docs/check/verify/runtime 구문·ZIP대조. 실제 브라우저/온라인 시각검증 미실시.


## 무기 재디자인·파츠 직접 장착 — 3.0.0-character.244

키네스 worldEffectModules/표시전용모션·선택모드 및 전용불꽃 형상5개 제거. character.242의 동일 전투 데이터로 복구하여 마법·방향 선택·피해·참조 인덱스 유지.

체리티 저격총을 견착부/연속총몸/조준경/총열 연결이 자연스러운 디자인으로 변경·기존 인투 동일실길이·모션·연막탄 전환 유지. 유이 단검을 곡선 날/작은 가드/일체형 그립으로 재디자인·역행 반시계모션 유지. 룰리 케이스형 줄자를 삭제하고 가운데가 빈 말린 눈금띠와 풀린 띠 형상으로 교체·기존거리조절 흔들림 유지.

가에 주변에 분리되어 떠 있던 기능 그림을 삭제·렌즈 본체에 광학부/집광부/방열핀/코일/추진부 등의8파츠가 각각 고유 장착면으로 직접 연결되게 재디자인. 파츠간 영역분리와 본체 경계접촉을 모두 검사. 기존기능 조건/FIX/회전/잔향/상대 복제 유지·공용코드 변경없음.

검증: 형상미리보기·키네스표시 및 전투 보존·인투실길이/본체장착 경계/파츠간 간섭·기존실행모션/상대·전체26회귀·build/docs/check/verify/runtime 구문·ZIP대조. 실제 브라우저/온라인 시각검증 미실시.


## 무기 재디자인·불꽃/단검/줄자 — 3.0.0-character.243

체리티 저격총을 연속된 총몸/견착부/조준경/탄창/길어진 총열로 재디자인·인투 sniper와 실제 길이 동일5.8×scale1.5 및 동일각도. 가에 총 형상 삭제·중앙 광학 렌즈와8기능 장식을 개별 방향에 분산해 장식간 겹침 제거. 기존 평타회전/스킬반격잔향/기능조건/FIX색 유지.

키네스 기본 불꽃 및 실제 사용한 마법에 맞는 구슬(위)/날개(왼쪽)/화염방출(아래)/불꽃방패(오른쪽)를800ms 표시 후 기본 복귀·반격 화염방출형. 선택된 AttackSpec 모드조합이라 마우스가 이후 움직여도 사용한 형상 유지. 시아넬리 투척단검·평타 헤브와동일480ms 투척모션·스킬/반격 반시계회전. 유이 단검·평타반격 시계회전/역행실행 반시계회전.

룰리 줄자·큐리형260ms rotation0.12/travelY-0.06 모션. 기존 state.progress와 holdRepeatProgress에 onChangeModes 범용옵션 조합·실제 값변화시에만 ModeState 갱신·홀드200ms 감소에도 동일표현/한계무변화는 모션없음·상대 기존모드 복제. 전투수치/기존 모듈 인덱스 참조 유지·캐릭터 전용 실행 분기 없음.

검증: 형상 미리보기·실길이/레이저부품9개 bounding box 분리·키네스4종/반격799·800ms/상대·시아넬리 실제발사 모션/유이 역방향·룰리 실제홀드200ms/한계/상대·전체26회귀·build/docs/check/verify/runtime 구문·ZIP대조. 실제 브라우저/온라인 시각검증 미실시.


## 방어 성공 표시·가에/체리티/나레 무기 — 3.0.0-character.242

사이엔 방어 색상만250ms 변화하던 표현을650ms로 늘리고 idleAlpha0.45→방어성공1.0으로 선명하게 표시·120ms유지/530ms투명도 복귀·색상450ms fade. 실제 AttackGuard.activate→blockDamage→모드 갱신→렌더 색/알파 회귀 추가. 이전 방어 성공 mode/색 경로를 직접검수하며 시각대비 보완.

가에 기본 레이저 건+DUAL/WIDE/RANGE/PIERCE/INSTANT/KNOCKBACK/ACCELERATE/ELECTRIC 각각 별도 부품을 현재 command 모드로 표시·기능 조합만큼 겹쳐 강화. 평타 공용회전·스킬반격 현재조합650ms 잔향. FIX는 기존 _commandFixGlowUntil을 공용 activityColors untilProperty로 읽어1초내 초록색/마지막300ms fade. 원격 기존 기능 snapshot/command 이벤트 재사용.

체리티 인투를 참고한 저격총·평타 발사모션·스킬/반격 실제 사용후800ms 연막탄 이미지로 전환/복귀·재사용갱신/상대모드 동기화. 나레 종이비행기 이미지·평타/거대비행기/반격 실제발사 회전. 새캐릭터 런타임 분기 없이 순수형상·모드·조건·잔향 공용조합. 전투수치와 기존 모듈 인덱스 참조 유지.

검증: 형상 미리보기·실제guard차단/렌더 색/알파·가에8개별/모두조합/변환 AttackSpec 회전/FIX만료/상대·체리티799·800ms전환/상대·나레 발사회전·전체26회귀·build/docs/check/verify/runtime 구문·ZIP대조. 실제 브라우저/온라인 시각검증 미실시.


## 레비나 벽 연출·무기 장식 — 3.0.0-character.241

레비나 반격 출발/도착은 delivery.area wallPolicy:block이나 사용자 areaCircle 이펙트에 clipToAttackArea가 없어 온전한 원을 표시. 두 효과 모두 공용 실제 가시영역 polygon 클리핑/replaceAutoAreaEffect로 벽 차단 판정과 연출 동기화. 순간이동/피해/사거리 수치 유지.

메라모나 마지막단계 가시형 왕관/마름모를 곡선 장식/둥근 보석으로 교체. 사이엔 이미지 angle PI로 날이 좌하단·단검별 기존회전 유지. 패리 onBlock.modes로 cyien-dagger-block 갱신 및 리안과 동일 activityColors250ms/fade220ms에 accentColor 참조. 방어 성공에만 색변화·동일블록 중복 차단·상대 상태 복제 유지.

검증: 형상 미리보기·실제 방어성공/시간색상/상대/중복·레비나 출발·도착 실제벽 raycast polygon/원형효과 렌더·빈공간 대조·전체26회귀·build/docs/check/verify/runtime 구문·ZIP대조. 실제 브라우저/온라인 시각 검증 미실시.


## 무기 모션·메라모나 실행 오류 — 3.0.0-character.240

character.239에서 메라모나 빈 rmb.modules에 모션을 추가하는 과정에서 배열 빈 슬롯이 생김. AugmentService.prepareAttack의 module.type 접근 오류 원인. 빈 슬롯 제거·CharacterDataService 배열 누락 항목은 컴파일 시 경로 포함 오류로 검출. 전63명 공격 모듈 슬롯 대조 및 대상3명 실제 AugmentService.prepareAttack 회귀 추가.

사이엔 같은방향으로 포개진 외날 쌍단검 재디자인. 공용 partMotions rotationStateKey/rotationMs/rotationRadians로 단검별 완전회전·partSpins snapshot으로 잔향/사망 당시 자세 보존. 1타앞/2타뒤 반시계·3타회전없음/적중시650ms 잔향1회. 패리/절격/반격 발동 시 두 단검 반시계회전. 미아루키 기존 살짝 꺾임 모션 대신 완전회전·반격 공구함650ms 명시 잔향(설치/원거리전환과 무관하게 표시). 메라모나 모든 단계봉 scale1.65→2.0(+21.2%). 전투 수치/기존 참조 인덱스 유지.

검증: 형상 미리보기·실제 onDelivery/onHit/afterAttack 모션·3타 미적중/적중/중복·상대 독립회전 및 잔향 자세고정·설치중공구함잔향·63명 슬롯/대상 실제 증강 준비·전체26회귀·build/docs/check/verify/runtime 구문·ZIP대조. 실제 브라우저/온라인 시각검증 미실시.


## 사이엔·미아루키·메라모나 무기 이미지 — 3.0.0-character.239

공용 WEAPON_IMAGE_DEFS에 쌍단검·공구함·투척 스패너·마법소녀 별 마법봉과 단계별 리본/후광/날개/왕관 장식 등록. 사이엔 단검2자루는 실제 공격 전달 시 회전. 미아루키는 summon.inactive 조건으로 설치 중 본인 공구함 숨김·원거리 평타 전달 시800ms 스패너 전환 후 복구. mode.set 및 별도 ageStateKey의 mode.toggle로 재발사마다 갱신·상대 모드 snapshot 복제. 근접 평타는 공구함 모션. 메라모나 기본봉 위에 영구/임시 진행도 합산1~4단계 장식 누적·임시단계 소멸 시 장식 복구. 기존 기본 투명도/캐릭터 계열색/은신/사망/전환 연출 공용사용. 전투값과 기존 모듈 인덱스 참조 유지·캐릭터별 런타임 분기 없음.

검증: 형상 미리보기 시각 확인·공용 렌더 실행·설치/회수/799·800ms 경계/재발사/상대 snapshot·영구0~4×임시0/1 장식·전체26회귀·build/docs/check/verify/runtime 구문·ZIP 원본 대조. 실제 브라우저/온라인 시각 검증 미실시.


## 카논 적중 회복 조정 — 3.0.0-character.238

일반 평타·제자리 회피 후 연타1/2타의 resource.restore amount100→70. 두 타 모두 적중 시 총140. 실행당1회 및 소환수/훈련봇 제외 유지. 공용 코드 변경 없음.

검증: 세 공격 모듈 수치/제외 조건 대조·구조/무기 회귀·build/docs/check/verify/runtime 구문·ZIP 원본 대조. 실제 온라인 플레이 미검증.


## 요오 평타 중복 피해 방지 — 3.0.0-character.237

온라인 착탄 확정 패킷에 원탄 적중 대상 목록이 없어 피해 확정보다 먼저 도착하면 분열탄 제외 대상이 비었음. 동일 networkKey의 별도 피해/착탄 carrier도 다시 분열 가능. excludeHitTargets 사용 공격은 착탄 패킷에 hitTargetIds를 보존하고 기존 탄환/복원 execution에 반영. 요오 평타는 기존 oncePerProjectile 공용 옵션으로 동일 탄환 분열1회. 원탄150·분열탄100 수치와 다른 적의 두 분열탄 적중 허용 유지.

검증: 수정 전 실제 착탄 송수신 회귀의 원탄 대상 제외 실패 확인·수정 후 통과. 전체26회귀 및 build/docs/check/verify/runtime 구문·ZIP 대조. 실제 두 기기 온라인 플레이 미검증.


## 룰리 평타 도달 피해 — 3.0.0-character.236

원인: 즉시 delivery.area가 먼저 피해를 주고 animateOutline은300ms 중45% 시간 동안 뻗음. rulerPresentation strikeDuration300/travelFraction0.45를 평타 연출과 전달 지연에 공통참조·135ms 도달 후 끝 네모 판정. 공용 delivery.area travelDelay는 원격 skipWindup으로 생략하지 않는 비행시간·geometryOriginMode cast-source는 발사원점 snapshot을 AreaAttackService geometrySource로 전달. 시전 후 이동해도 판정이 따라 움직이지 않음·기존 적 위치는 도달 시 검사·사망 취소·반격/기타 기본 area 즉시전달 유지.

검증: 신규 룰리 실제 전달 스케줄1/4/7단계·134ms 미발동/135ms 전달·동일 시점 채움·발사원점·원격skipWindup·1회·사망·기본 area 즉시 유지. 전체26개 회귀 스크립트 통과 및 build/docs/check/verify/runtime 구문·ZIP 대조. 실제 브라우저/온라인 플레이 미검증.


## 미아루키 회복·범위 — 3.0.0-character.235

공구함 배치 넉백 AttackSpec에 self/ally applyHitEffects 전달 및 관계필터 resource.restore200 조합·넉백은 enemy만. 스킬 설명 적 넉백/아군200회복·지속 회복 수치는 소환수 설명에만 유지. 공구함 최대/복구 체력400·250ms 재생40·범위220→176(-20%). 근거리 평타 실제 사거리/근접전환 geometry 및 본인 점선 원 모두 동일 fieldArea.range 참조. 기존 반격 회복200 유지 위해 회복 참조 multiplier10→5. 배치 중심 기존 공구함 위치·추가 실행분기 없음.

검증: 미아루키 배치 실제 공용 전달·관계 필터/회복 중복·범위 참조·요오/구조 회귀·build/docs/check/verify/runtime 구문·ZIP 대조. 실제 온라인 플레이 미검증.


## 요오 딜러 검 좌우반전 — 3.0.0-character.234

공용 role-dealer paths의 x좌표만 반전. 딜러가 포함된5개 반격 조합의 해당 검 paths에도 동일 반전·배치 pivot/다른 역할/크기/색/잔향 유지.

검증: 요오·무기 회귀·build/docs/check/verify/runtime 구문·ZIP 대조. 실제 온라인 시각 검증 미실시.


## 요오 미리보기·캡슐 전환 제거 — 3.0.0-character.233

일반/홀드/반격 attack.select 컨트롤러 preview:false 제거·공용600 벽차단 원 미리보기 복구. 평타800ms capsule state.window 및 기본무기 교체조건/월드캡슐 제거. 기본 역할 아이콘 유지·평타 캡슐 잔향650ms 유지.

검증: 요오39그룹·구조 회귀·build/docs/check/verify/runtime 구문·ZIP 대조. 실제 온라인 시각 검증 미실시.


## 요오 캡슐 무기 전환 — 3.0.0-character.232

평타 발사 후 state.window800ms 동안 기본 역할 무기 이미지를 캡슐로 교체. 재발사 시800ms 갱신·만료 후 현재 역할 복구. 선딜/반격 선택 능력 표시는 기존 우선 유지. 캡슐 잔향은 공용650ms로 통일·확장페이드 유지. 기존 TimedActionState snapshot으로 상대도 동일 표시·전투 수치 변경 없음.

검증: 요오39그룹·build/docs/check/verify/runtime 구문·ZIP 대조. 실제 온라인 시각 검증 미실시.


## 요오 평타 캡슐 잔향 — 3.0.0-character.231

평타 weaponImageEcho의 지속800ms·imageConfig gacha-capsule. 공용 순수 형상에 중앙 결합선의 둥근 뽑기 캡슐 추가·요오 계열 팔레트/발동 위치 고정확장 페이드 사용. 평상시 역할 아이콘·스킬/홀드/반격 잔향650ms 유지·공격 수치 변경 없음.

검증: 요오·무기·구조 회귀·build/docs/check/verify/runtime 구문·ZIP 대조. 실제 온라인 시각 검증 미실시.


## 요오 사용 잔향 — 3.0.0-character.230

평타·일반/홀드 스킬·반격 발동 시 공용 weaponImageEcho650ms/확장0.55/imageAlpha1. wrapper after-attack에서 선택/무기 변경 전에 현재 사용 아이콘을 snapshot해 발동 위치 고정·확장 페이드. 회전 모듈/아이콘 rotationStateKey 제거. 분열탄/선택 후속에는 잔향 중복 없음·선딜에는 미발동. 반격은 선택 두 아이콘 snapshot. 컨트롤러 공격 회전 원 연출은 유지.

검증: 요오 회귀·build/docs/check/verify/runtime 구문·ZIP 대조. 실제 온라인 시각 검증 미실시.


## 요오 평타 회전 제거 — 3.0.0-character.229

평타 lmb의 yoo-icon-rotation mode.toggle만 제거. 일반/홀드 스킬·반격 실제 발동350ms 아이콘 회전 및 컨트롤러600 벽차단/회전 원 유지.

검증: 요오38그룹·build/docs/check/verify/runtime 구문·ZIP 대조. 실제 온라인 시각 검증 미실시.


## 요오 컨트롤러 범위 — 3.0.0-character.228

컨트롤러를 반경600·wallPolicy:block으로 변경. 하츠하츠 반격의 공용 annularDoubleSweep 시계방향1회300ms 회전 원 연출 사용·요오 색·실제 공격 범위로 벽 clipping. 일반/홀드/반격이 같은 AttackSpec 참조·속박1초 유지·반격 CC도 같은600 벽차단 범위. 기존 컨트롤러 선딜 미리보기 제외 유지.

검증: 요오 회귀·구조 회귀·build/docs/check/verify/runtime 구문·ZIP 대조. 실제 온라인 시각 검증 미실시.


## 요오 아이콘 회전 — 3.0.0-character.227

평타·일반/홀드 스킬·반격 실제 발동 시 공용 mode.toggle로 yoo-icon-rotation을1회 증가. 모든 기본/선딜/반격 조합 아이콘은 같은 rotationStateKey와350ms 한 바퀴 회전을 참조. 선딜 준비/분열탄/선택된 후속 능력은 추가 회전하지 않음. 기존 밝기·두 아이콘800ms·공격 수치 유지. 공용 모드 snapshot/무기 렌더 사용·전용 실행 분기 없음.

검증: 요오·무기·구조 회귀 및 build/docs/check/verify/runtime 구문·ZIP 무결성. 실제 온라인 시각 검증 미실시.


## 요오 반격 효과 범위·회복 주기 — 3.0.0-character.226

요오 일반/홀드 선딜 단일 아이콘 alpha0.85→0.55로 평소와 동일 유지. 반격의 공통 CC 방향은 away-from-impact로 실제 투사체 접촉점/범위 중심을 사용·enemy 관계만 허용. 반격 탱커/서포터 선택에 원래 효과 반경을 참조하는 적 전용 effectsOnly 전달을 조합하고 컨트롤러의 기존 전체 적 전달에도 CC 상속. 별도 반격 중심 범위 없음·일반 스킬에는 CC 추가 없음·자신/아군 제외. 공용 attack.select choice.modules는 선택된 AttackSpec에 전달 모듈을 합성·기존 triggered-attack snapshot 복제 유지. 서포터 100ms 반복 startNow가 자연 회복 틱을 초기화하던 오류를 lastNaturalHealthRegenTickAt 기반 최소 간격으로 수정. Entity 생성/리스폰에서 틱 기록 초기화. 겹친 영역/계속 공격·이동해도 기본 회복량·틱 주기 유지.

암살자 상호작용 검수: 델트루브 차막이는 DynamicWallService→DebugMapService.movementWalls의 실제 벽으로 일반 벽처럼 반사. 로온 빙수 영역은 벽 블록이 아닌 containEnteredTargets 원형 이탈 제한: 내부에 포획된 적은 암살자 이동으로 탈출 불가·경계에서 이동이 막혀 되돌아감. 외부에서는 별도 벽 충돌체가 아님. 반사/포획 동작 수치는 변경하지 않음.

검증: 요오36그룹(선딜 알파/원격 표시, 무피해3능력 실제 범위·관계·권위, 저격 접촉점 넉백, 로온 포획/동적 차막이, 실제 회복 영역 겹침·행동 중3초3틱)·전체25회귀·build/docs/check/verify/runtime 구문·ZIP 대조. 실제 브라우저/두 기기 온라인 플레이 미검증.

## 요오 암살자 반사 미리보기·재타격 — 3.0.0-character.225

요오 암살자 미리보기를 실제 이동 반경/벽·외곽 충돌과 반사각을 사용하는 구간별 경로로 표시. 반사 시 effect.damage.resetHitsOnWallReflection:true에 따라 새 AttackExecution 생성·동일 구간 중복 피해 방지·이전 적 재타격 허용. 일반/홀드/반격 선택 모두 같은 AttackSpec 사용. 원격 effect 이동 timeline에 reflectWalls 전달 및 실제 반사 경로 접촉 재생 추가. 경로/미리보기 객체 풀 재사용. 기존 movement.move/effect.spawn/AttackPreview 확장·캐릭터 ID 분기 및 새 모듈 타입 없음.

검증: 요오31그룹·이동 접촉10그룹 및 전체25회귀·build/docs/check/verify/runtime 구문·ZIP 압축 해제 대조. 실제 브라우저/두 기기 온라인 플레이 미검증.

## 요오 미리보기·회복 영역 / 사이엔 — 3.0.0-character.224

요오 일반/홀드 스킬 미리보기의 확정 선택 AttackSpec을 liveTracking에 유지해 모든 능력이 현재 캐릭터 위치·마우스 조준을 추적하고 실제 발동도 최종 조준 사용. 반격 기존 liveAim 유지. 컨트롤러 선택은 preview:false로 거대 영역 기하 생성 제외·아이콘/실제 속박과 다른 동시 능력 미리보기 유지. 탱커 visualState/effect stateKey를 리안과 같은 공용 방어 성공 교체 연출에 연결·현재 방어자 위치로 재생성·방어 종료 시간 유지. 서포터는 시전 위치 반경300의3초 고정 영역·안의 자신/아군 플레이어 자연회복 시작·적/원격 중복 제외. 사이엔 쌍도낙엽 적중 격2→1·oncePerExecution 유지.

검증: 요오30그룹·사이엔4그룹 및 전체25회귀·build/docs/check/verify/runtime 구문·ZIP 압축 해제 대조. 실제 브라우저/두 기기 온라인 플레이 미검증.


## 요오 선딜 능력 표시 — 3.0.0-character.223

요오 짧은 우클릭과 홀드 스킬에500ms 선딜·반격은 기존300ms 유지. 선딜 시작에 실제 사용할1종/2종 능력을 소유자만 확정하고 해당 역할 아이콘과 공용 공격 범위 미리보기 표시. 끝날 때 재추첨하지 않고 같은 효과 발동. 반격의2아이콘800ms 표시/이후 종류 변경 유지. 스테미나는 발동 시 소모·자원 부족은 준비 차단·사망/강제이동 시 선딜 취소. 원격은 기존 모드/시간 상태로 아이콘 동기화·공격 미리보기는 본인만 표시.

검증: 요오26그룹(6능력 실제 미리보기/499·500ms 경계/선택 고정/원격 아이콘/자원/사망/강제이동 취소)·전체25회귀·build/docs/check/verify/runtime 구문·ZIP 대조. 실제 브라우저/두 기기 온라인 플레이 미검증.


## 요오 반격 자기 무력화 수정 — 3.0.0-character.222

요오 반격 선택의 서포터 효과가 공통 무력화 넉백 모듈을 상속해 자신/아군 회복 대상까지 무력화하던 오류 수정. 기존 inheritExtraModules:false 선택 옵션으로 서포터의 공격 부가효과 상속만 차단. 딜러/저격수/암살자 적 적중의 반격 넉백 및 컨트롤러 속박 유지.

검증: 수정 전 자기/아군 무력화 재현·모든15조합 회귀·전체25회귀·build/docs/check/verify/runtime 구문·ZIP 대조. 실제 온라인 플레이 미검증.


## 요오 저격수 아이콘 단순화 — 3.0.0-character.221

저격수 역할 아이콘을 원형 테두리와 네 방향 조준선만 남긴 단순한 조준경으로 변경. 마운트·거리 눈금·중앙 장식 제거. 반격 두 역할 조합에도 같은 형상 적용. 기존 색상/크기/유도 및 전투 수치 유지.

검증: 요오/구조 회귀·build/docs/check/verify/runtime 구문·형상 미리보기·ZIP 압축 해제 대조. 실제 온라인 시각 검증 미실시.


## 가에 명령창 수명 — 3.0.0-character.220

가에 명령창은 ESC·창 포커스 이탈·탭 숨김·명령 자동/수동 제출·reset 등 모든 close 경로에서 입력 버퍼와 이전 결과 문구/타이머를 제거. 제출 결과를 닫힌 창에 다시 남기지 않음. 로컬 플레이어 사망 정리에서 즉시 닫고, 사망/관전/게임 종료 후 입력 및 명령 실행 차단. 다른 플레이어 사망은 자기 입력창을 닫지 않으며 활성 기능과 일반 온라인 채팅은 유지.

검증: 가에12그룹 및 전체25회귀·build/docs/check/verify/runtime 구문·ZIP 압축 해제/원본 대조. 실제 브라우저/두 기기 온라인 플레이 미검증.


## 요오 시작 피규어·장검 — 3.0.0-character.219

게임/라운드 및 훈련장 시작의 피규어를6종 중 균등 무작위로 선택. initialModes 데이터·ModeStateService 최초 조회/snapshot 생성에서 소유자만1회 초기화하고 원격은 동일 결과 수신. 재조회/동기화로 재추첨하지 않으며 시작 효과 발동/비용 없음. 딜러 아이콘은 긴 검신·중앙선·가드·손잡이·검끝 장식을 가진 장검으로 교체하고 반격 조합도 반영.

검증: 요오21그룹·전체25회귀·형상 미리보기·build/docs/check/verify/runtime 구문·ZIP 압축 해제/원본 대조. 실제 브라우저/두 기기 온라인 플레이 미검증.


## 요오 컨트롤러·저격수 아이콘 — 3.0.0-character.218

컨트롤러는 두께와 안쪽 빈 공간을 가진 곡선 고리·뒤쪽 가는 연결 고리로 사슬을 표현. 저격수는 모따기 조준경 테두리·마운트·분리된 십자선·중앙 표식·거리 눈금으로 재디자인. 일반과 반격 결과 조합에 같은 형상 반영. 기존 색·투명도·크기·강한 저격 유도/전투 유지.

검증: 요오19그룹·구조 회귀·큰 크기/게임 크기 형상 미리보기·build/docs/check/verify/runtime 구문·ZIP 압축 해제/원본 대조. 실제 브라우저/두 기기 온라인 플레이 미검증.


## 요오 저격 유도·아이콘 — 3.0.0-character.217

저격탄은 다즈빈 평타와 같은 startTravelRatio0.3/preserveTurnRadius 방식으로 유도. 기본 회전량은 다즈빈0.03의10배인0.3rad/frame. 다즈빈처럼 가장 가까운 적을 공용 유도 대상 선정으로 선택. 암살자는 기울어진 단검, 컨트롤러는 세 고리로 연결된 사슬 형상. 반격 결과 조합도 동일 형상 반영.

검증: 요오19그룹·구조 회귀·형상 미리보기·다즈빈 대비 유도 설정 대조·build/docs/check/verify/runtime 구문·ZIP 압축 해제/원본 대조. 실제 브라우저/두 기기 온라인 플레이 미검증.


## 요오 역할 아이콘 — 3.0.0-character.216

암살자는 후드와 가면, 컨트롤러는 서로 연결된 구속 사슬 형상으로 변경. 반격 결과 두 아이콘 조합에도 같은 형상 반영. 캐릭터 색·공용 투명도/크기/은신/모드 및 전투 수치 유지.

검증: 요오19그룹·구조 회귀·공용 렌더 미리보기 확인·build/docs/check/verify/runtime 구문·ZIP 압축 해제 및 원본 대조. 실제 브라우저/온라인 시각 검증 미실시.


## 요오 반복 반사·홀드 효과 — 3.0.0-character.215

여러 벽 후보에서 이동거리를 중복 축소하던 공용 충돌 계산 수정·반복 반사 안정화. 원탄 적중 대상은 분열 피해 제외, 다른 적은 두 분열탄 각각 피해 가능. 홀드는 무작위 피규어 효과1개 사용 후 피규어 변경·스테미나300. 딜러 부채꼴 사거리300→500. 공용 모듈과 순수 데이터 유지.

검증: 요오19그룹·전체25회귀, build/docs/check/verify/runtime 구문·ZIP 압축 해제 및 원본 대조. 실제 브라우저/두 기기 온라인 플레이 미검증.


## 요오 분열·반격 아이콘 — 3.0.0-character.214

분열 두 발은 전방 일반 투사체·원탄/두 분열탄의 중복 피해 허용. 반격 이름 두번 가챠·실제 선택된 두 아이콘을0.8초 표시한 뒤 새 피규어로 변경. 여섯 기본 역할 아이콘 약24% 확대·암살자/컨트롤러 재디자인. 암살자 돌진의 반사 방향은 실제 접촉면 법선으로 산정·비스듬한 입사/반사각 유지. 순수 데이터/공용 모듈 옵션 유지.

요오15그룹·전체25회귀, build/docs/check/verify/runtime 구문·ZIP 검사. 실제 온라인/브라우저 플레이 미검증.


## 요오 추가 — 3.0.0-character.213

요오(가챠 광인/체력1100/보통/지속전투형 중거리 딜러) 등록. 역방향 랜덤2갈래 캡슐·첫 적중 중복 차단, 6종 피규어 효과, 짧은 우클릭/300ms 홀드 뽑기 분리, 서로 다른2효과 반격. 현재 피규어는 요오 뒤의 역할 아이콘 하나로 표시. 기존 캐릭터 무기 형상 유지. 미지정 수치/기술명은 docs/YOO.md에 초안 기록. 공용 공격 선택·착탄 후속 복제·벽 반사·영역 가드·자연회복 시작 옵션 사용. 기존 캐릭터 전용 실행 분기 추가 없음.

요오12그룹/전체25회귀·build/docs/check/verify/runtime 구문·ZIP 무결성 검사. 실제 브라우저/두 기기 온라인/밸런스 검증 미실시.


## 디라 체력·탄속 — 3.0.0-character.212

디라 체력1000→1200. 평타계열 식재료/음식/프라이팬 투사체 탄속20→27(+35%). 스토브체력1000·사거리/비용/식재료 회복 유지.

디라스토브/구조 회귀·build/docs/check/verify/runtime 구문·ZIP 무결성 검사.

## 관전 은신·캐릭터 조정 — 3.0.0-character.211

사망 관전자 은신 캐릭터 완전숨김 분기를 페이드 중/일시노출/근접감지에는 표시하도록 수정. 사이엔 처치 충전/ALWAYS 처치문구 제거·격 최대치 절격 유지. 레이카 평타(일반/가호)/반격 돌진·회전275→300·피해충전0.04→0.06(50피해3%)·자동충전2.5→2.875(+15%). 엘린 평타탄속18→22.5(+25%). 로온 스킬 requireSuccessfulHit 공용옵션으로 회피/방어접촉의 장판/이동 차단·확정 적중 carrier복원 및 허위착탄 패킷 전송 제외. 룰리 평타 윤곽이 뻗고 끝의 기존 피해네모만 채움·판정/피해시점 유지·반격연출 유지.

전체24회귀·build/docs/check/verify/runtime 구문·ZIP 무결성 통과. 실제 온라인/브라우저 시각 검증 미실시.

## 사이엔 은신 연결선 — 3.0.0-character.210

사이엔 체력50%미만 대상 점선이 은신 적 위치를 노출하던 문제 수정. 공용 ConditionalTargetLinkPresentationService가 StealthPresentationService.state.hideWorldUi를 확인해 시야에 숨겨진 적 연결 제외. 근접감지/행동으로 실제노출된 대상은 공용시야대로 표시. 전투/피해/게이지변경없음.

대상연결/사이엔/구조 회귀·build/docs/check/verify/runtime 구문·ZIP 무결성 검사.

## 메라 모나 스테미나 — 3.0.0-character.209

메라 모나 모든 단계 평타 스테미나150→200. 스킬 변신 비용0→400. 후속 변신타격/반격 비용0 유지·피해/성장조건/연출 유지. 기존 공격 비용 참조로 설명/공용소비 동기화.

메라모나/구조 회귀·build/docs/check/verify/runtime 구문·ZIP 무결성 검사.

## 레코드 지연 조회 덮어쓰기·진단 — 3.0.0-character.208

로그인 캐시 진입 뒤 계정 조회 지연 응답이 그 사이 확정된 최신 레코드/전적을 덮어쓰는 경쟁 조건 수정. 조회 시작 시 authoritativeProgress 참조 기록·확정변화/미확정 투영 존재시 최신 점수 유지하면서 프로필 동기화. 서버 확정 진행도를 로그인 캐시에 저장·임시점수 캐시 저장 제외. 정산 차단/제출 snapshot 누락/첫 통신 실패/서버 확정 대기 진단 추가(토큰·개인식별정보 미출력). 207의 앞 라운드 재시도 막힘 수정 유지. 서버 정산 실응답은 확인하지 못했으며 실제 사용자 저장 실패 원인 확정/서버 저장 복구를 단정하지 않음.

전체22회귀·build/docs/check/verify/runtime 구문·ZIP 무결성 통과. 실제 서버 저장 미검증.

## 자동 전체화면 제거·레코드 제출 막힘 수정 — 3.0.0-character.207

자동 전체화면/실패 재요청/keyboard lock 제거. 기존 게임중 Ctrl+W preventDefault만 유지. 레코드 제출의 계정별 큐가 한 라운드 전체 무한 재시도를 기다려 뒤 라운드를 제출하지 못하던 구조 수정: HTTP 개별 요청만 직렬화하고 정산별 독립 재시도·동일 정산 중복 방지. 서버 승인/로그인/동일계정·기기 제한 및 점수 산정은 유지. 실제 사용자 저장 실패 원인과 서버 응답은 미확인이며 이 변경으로 실서비스 저장 복구를 단정하지 않음.

전체21회귀·build/docs/check/verify/runtime 구문·ZIP 무결성 통과. 실제 서버 저장/온라인 검증 미실시.

## 프릴 버프량 조정 — 3.0.0-character.206

프릴 스킬 청소 완료 구역의 피해 증가 및 반격 자신/아군 피해 증가50%→35%. modifier.set value 세곳0.35. 지속시간/범위/발동조건 유지·설명은 modifierPercent 공용참조로35 반영.

구조 회귀·build/docs/check/verify/runtime 구문·ZIP 무결성 검사.

## 엔소냐 주변 충전 수정 — 3.0.0-character.205

엔소냐 스킬 발동 범위 아군은 기존 5000ms(1칸)만 충전. 오라 버프 연장 계산의 프레임 now와 BuffService.set의 performance.now 차이가 매 프레임 추가 시간으로 누적되던 문제 수정. set 선택적 now 인자로 동일 기준시각 저장. 주변은 기존 순증가 초당1000ms(1칸에5초), 초기0에서 프레임마다 만료되어 충전되지 않던 경우 자연감소 보상 유지. 아군 오라 재전파 없음·적/원격 권위 제외·범위 이탈 정상감소. 다른 캐릭터/버프 set 기본시각 유지.

전체20회귀·build/docs/check/verify/runtime 구문·ZIP 무결성 검사. 실제 온라인 미검증.

## 체리티 평타 비용 — 3.0.0-character.204

체리티 평타 차징 스테미나100~600→100~750. 최소100 유지·최대750. 차징 중 소비/재생 제한/피해/사거리 유지. 설명은 기존 charge 비용 참조 사용.

구조 회귀·build/docs/check/verify/runtime 구문·ZIP 무결성 검사.

## 아츠테오 원석 피해 — 3.0.0-character.203

아츠테오 회전원석(oreHit) 피해150→120. baseDamage150×damageRatio0.8. 평타100·반격200 및 원석 수/회전/이동 판정 유지. ALWAYS 설명은 기존 피해 참조로 자동120 반영.

구조 회귀·build/docs/check/verify/runtime 구문·ZIP 무결성 검사.

## 캐릭터 조정·전체화면 — 3.0.0-character.202

가에 fix 잃은 체력20%. 레이카 일반/가호 평타·반격 돌진/회전275. 룰리 체력1100. 메라모나 단계별 평타 반경/반폭12→24. 파비 평타40/스킬 타당120/반격240. 훈련장·온라인 시작 시 공용 전체화면 요청, 거절 시 다음 신뢰 입력에서 재시도. 게임 중 Ctrl+W/Meta+W preventDefault 및 지원 시 KeyW keyboard lock 시도. 브라우저 예약 단축키의 완전 차단은 보장되지 않음. Esc 종료 후 강제 재진입 없음.

기존 캐릭터 공용 모듈과 값 참조 유지. 전체화면 책임은 GameplayBrowserService에 분리. 실제 브라우저/온라인 검증 미실시.

## 파비 레이저 조정 — 3.0.0-character.201

헤브 분류를 조건형 중거리 딜러로 변경(role6암살자→1딜러). 기존조건형style5/평타550중거리 기준 유지. 전투수치변경없음.

캐릭터 classification.role 데이터만 변경·공용카드/정렬 표시 참조.

헤브회귀/build/docs/check/verify/runtime구문/ZIP무결성 통과.

## 디라 스토브 조정 — 3.0.0-character.200

디라 평타 식재료가 자기 스토브에 적중하면 source 디라의 스테미나150 회복. 기존식재료투입/소비와 아군회복 유지. 타플레이어/타소환수/타인스토브에는 새스테미나회복없음·실행당1회·원격미러 중복제외.

기존 resource.restore on-hit/source/oncePerExecution과 공용 cooking.own-stove 조건 조합. 조건은 CookingService.isOwnStove 재사용. 새캐릭터ID분기없음.

디라스토브1그룹 및 전체18회귀 통과. 실제적중모듈경로에서150회복/중복제외/타인스토브와아군제외/최대치/원격미러제외 검증. build/docs/check/verify/runtime구문/ZIP무결성 통과. 실제온라인 플레이 미검증.

## 파비 레이저 조정 — 3.0.0-character.199

파비 레이저 설명 소모량2배를 저장된 아머 소모 속도2배로 변경. 실제전투값/레이카 등 기타변경 유지.

캐릭터 tooltipSkills 문구만 수정.

build/docs/check/verify/runtime구문/ZIP무결성 통과. 전투변경없음.

## 파비 레이저 조정 — 3.0.0-character.198

파비 ALWAYS 차지 타입 아머 설명을 사용자문구 받은 피해를 아머로 저장으로 변경(showCost:false 유지). 레이카 반격 정지점 원형회전 반경130→350. 실제원형타격/회전이펙트는 기존 counterSpin.range 참조로동기화. 돌진거리300/피해200/무력화넉백과 기타수치 유지.

캐릭터 설명/공격 range만 수정. 기존 공용범위와참조 사용.

전체17회귀/build/docs/check/verify/runtime구문/ZIP무결성 통과. 실제온라인 시각검수 미실시.

## 메라모나 조정 — 3.0.0-character.197

메라모나 체력1200→1000/기본피해200→150(전단계평타·변신타격·반격 모두150). 스킬필요평타적중3→2·단계별참조와설명동기화. 반격은 적중여부와무관하게 사용완료시4초간 임시1단계 상승. 미적중시에도 누적단계에맞는속도/공격속도 버프를 공용onFinishModules로 적용. 다른캐릭터 변경 유지.

순수캐릭터 수치와 기존 state.progress after-attack/CounterModuleService.onFinishModules/조건별 modifier.set 조합. 새공용코드/캐릭터ID분기 없음.

메라모나2그룹 및 전체17회귀 통과. 모든피해150/2회스킬조건·미적중 임시단계/영구단계합산속도와공격속도·적중중복상승없음 검증. build/docs/check/verify/runtime구문/ZIP무결성 통과. 실제온라인플레이 미검증.

## 파비 레이저 조정 — 3.0.0-character.196

파비 버티기/rmbBurst/방어버프 및 RMB CHARGE 행 제거. 파비 레이저를 일반RMB 스킬로 통합·아머조건없이 입력가능. 평타명 레이저 건 아머·탄당40→50(2발×2회/250비용/900거리 유지). 피격 저장 아머 최대치는 최대체력4배→2배:첫링100%는최대체력만큼 피격/전체200%는2배피격(1800체력=1800/3600). 일반레이저 시작시첫링100%미만이면틱당200·이상이면100소모로 고정. 선딜500ms/40ms틱/타당150/거리4000/기존앞뒤반격 유지. 아머0도 입력/선딜가능하되 아머가 없으면 피해없이종료. 레이카195 유지.

기존 damage-received 진행도/2층호게이지/조건별 channel.attack/레이저공격 조합. maxHealthRatio2와 공용 passive rate0으로 체력변화에도 용량동기화. TriggerConditionService에 기존비율gte와 같은해석의 ratio-lt 추가. ChannelAttackService는 소모자원이0이면틱 실행전에종료하여 무료피해방지. 캐릭터ID 분기/새패킷 없음.

파비4그룹 및 전체16회귀 통과. 탄당50·평타2×2,1800/3600체력별피격100/200% 상한,0/99/100/150/200% 실제입력/선딜/선택소모/고갈/쿨다운,체력버프100%비율경계 검증. build/docs/check/verify/runtime구문/ZIP무결성 통과. 실제브라우저/온라인 플레이 미검증.

## 레이카 가호 충전 제한 — 3.0.0-character.195

레이카 가호평타 스테미나 비용200→150. 일반평타와 동일150. 가호 검기/피해/사거리/발사간격/게이지 조건과 나머지 캐릭터 유지. 설명 비용은 기존 공격값 참조로150 반영.

캐릭터 공격 비용값만 변경·기존 공용 실행/설명참조 유지.

레이카 회귀 및 전체16스크립트 통과. build/docs/check/verify/runtime구문/ZIP무결성 통과. 실제온라인 미검증.

## 레이카 가호 충전 제한 — 3.0.0-character.194

레이카 가호는 첫호게이지100%/두번째까지200%의 2층 개념으로 정정. 내부200=표시200%, 스킬은100%이상 및 비활성 상태에서 허용. 일반/가호중50피해당2%(피해량×0.04) 충전. layers2/readyAtRatio0.5 복구. 초당 가호 감소량20→25%(25%증가);100%는 무충전4초/200%는8초. 파비 리메이크전 복구193 및 나머지수치 유지.

기존 공용 진행도/입력조건/시간소모 데이터 조정.

레이카12그룹 및 전체16회귀 통과.0/99/100/150/200×일반/가호10조합의100%경계,2층표시,50피해2%,초당25소모 검증. build/docs/check/verify/runtime구문/ZIP무결성 통과. 실제온라인 시각검수 미실시.

## 에라 파비 조정 — 3.0.0-character.193

사용자 확인에 따라 에라 파비 리메이크 전(character188) 캐릭터 원문을 바이트 동일하게 복구. 피격 피해 저장형 아머/기존 버티기(방어50%3초와 주변넉백)/아머50% 이상 조건부 파비레이저/앞뒤 회전반격 복구. 저회시간 기본80ms·반격 아머충전과 영구거리증가 없음. 레이카192 단일호게이지와 최신전투 변경 유지. 공용 확장옵션은 남아있지만 파비는 사용하지 않음.

에라파비 복구3그룹 및 전체16회귀 통과. 원문 바이트동일·피격저장/체력4배상한/저회충전없음/80ms·버티기/레이저분기50%·실제채널소모/고갈 검증. build/docs/check/verify/runtime구문/ZIP무결성 통과. 실제온라인 플레이 미검증.

## 레이카 가호 충전 제한 — 3.0.0-character.192

레이카 가호 표시를 단일 호게이지로 통일(layers1/readyAtRatio1). 한 링100%가 완충이며 스킬은100% 및 비활성 상태에서만 사용. 기존50피해2%충전/가호중충전/초당소모20과 공격수치 유지. 내부진행도200=화면100% 매핑 유지.

공용 진행도 호게이지 프레젠테이션만 수정. 실행조건과 전투수치는 유지.

레이카12그룹 및 전체16회귀 통과. 모든 가호 프레젠테이션 layers1/readyAtRatio1, 완충비활성만 스킬허용과50피해2%충전 검증. build/docs/check/verify/runtime구문/ZIP무결성 통과. 실제온라인 시각검수 미실시.

## 에라 파비 조정 — 3.0.0-character.191

에라 파비 완충/안정발사 기준을 첫 번째 호게이지로 정정(전체7200중3600·readyAtRatio0.5). 미만 시작시 소모200, 이상이면100 고정. 패시브는 저스트회피 판정80→120ms만 유지·성공충전 제거. 반격은 기존170원형250피해/무력화넉백 유지하며 사용완료마다 첫호게이지20%(720) 충전·5회첫링완충·10회전체상한. 영구회피거리 증가 및 erapabi-output 진행도 생성 제거. 레이카190 및 기타수치 유지.

에라파비5그룹과 전체16회귀 통과. 실제저회120ms/충전없음, 0/부분 스킬조건, 첫링 경계50% 및49%·80%·100% 실제채널소모, 반격11회충전상한/영구거리버프생성없음/기존타버프유지 검사. build/docs/check/verify/runtime구문/ZIP무결성 통과. 실제온라인 플레이 미검증.

## 레이카 가호 충전 제한 — 3.0.0-character.190

레이카 스킬 입력은 가호 완충(최대200/100%) 및 비활성(normal) 상태에서만 허용. 부분충전/가호활성 상태에서는 스킬 공격과 입력 미리보기 생성 차단. 가호 활성중 적중충전을 복구하고 일반/활성 모두50피해당2%(200중4, 피해량×0.08) 충전. 기존 소모속도20/검기875/스킬500/스테미나400 등 유지.

기존 입력 트리거에 공용 state.progress-full/state.mode-is 조건 조합. damage-dealt 모드 제한 제거와 amountScale 수정. 캐릭터 전용 실행코드 없음.

레이카12그룹 및 전체16회귀 통과. 게이지0/50/200×일반/가호6조합에서 완충일반만 스킬허용, 나머지5조합 공격·이동·미리보기 없음. 활성중100피해8충전·상한 및 일반50피해4충전 검증. build/docs/check/verify/runtime구문/ZIP무결성 통과. 실제 온라인 플레이 미검증.

## 에라 파비 리메이크 — 3.0.0-character.189

에라 파비 회피 타입 아머 리메이크. 칭호/색/1800체력/빠름4.25/반격형 원거리 탱커 유지. 저스트 회피 판정시간80→120ms(+50%), 성공마다 아머20% 충전·5회완충·피격충전 제거. 평타 레이저 건 아머는 기존2발×2회/40피해/250비용/900거리 유지. 우클릭은 아머가 조금이라도 있으면500ms후 파비 레이저(기존 타당150/4000거리/40ms틱). 시작시 완충이면틱당100, 미완충이면200 소모(최대7200·기존 완충지속2.88초 유지). 버티기/방어버프/조건부스킬 변경 제거. 반격 출력 증가는170반경 원형250피해/기존무력화넉백84·사용완료마다 기본회피거리10% 누적 영구증가.

기존 progress/채널/입력조건/원형공격/반격CC 모듈 조합. JustDodgeService.begin에 공용 character.dodge.justWindowMultiplier 옵션(생략시1) 추가. 기존 just-dodge 초기화 바인딩에서 로컬캐릭터 트리거도 전달. ProgressStateService thresholdModifiers의 valuePerProgress 옵션으로 누적 진행도에 비례한 버프 산정·고정value 기존동작 유지. 비안정 소모속도는 입력시조건에 맞는 채널을 생성해 시작시 고정. 캐릭터 이름분기/새 네트워크패킷 없음.

에라 파비 신규5그룹 및 전체16회귀 통과. 실제저회확정→트리거20%/중복차단/상한, 일반캐릭터80ms 유지, 실제 우클릭 모듈 및 채널선딜/완충·부분2배 소모/고갈종료/쿨다운, 반격 실제종료마다10% 누적/Infinity 지속/타버프보존 검증. build/docs/check/verify/runtime구문/ZIP무결성 통과. 실제 브라우저/온라인 플레이 미검증.

## 레이카 가호 충전 제한 — 3.0.0-character.188

레이카 가호 활성(blessed) 도중에는 모든 적중 피해의 가호 충전 차단. 비활성(normal)일 때만50피해당1% 충전. 시간 충전/가호 소모 및 다른 전투 수치는 유지.

기존 damage-dealt 트리거에 공용 state.mode-is normal 조건 추가. 캐릭터 전용 실행코드 없음.

레이카12그룹 및 전체15회귀 통과. 활성중100/5000피해에도 게이지 유지, 소진후50피해2충전 및200상한 검증. build/docs/check/verify/runtime구문/ZIP무결성 통과. 실제 온라인 플레이 미검증.

## 레이카 검기/반격 조정 — 3.0.0-character.187

레이카 검기를 공용 범위 투사체로 변경. 사거리350→875(2.5배), 반경104/탄속50/피해100/적 관통·벽 차단·화염 유지. 이동 중 지나온 위치에240ms 잔상(40ms 간격)을 남기고 페이드. 일반/가호 평타 좌우 스윕 제거. 가호 충전은50피해당 최대1%(최대200중2), 피해량×0.04. 반격 실제 이동 구간에250ms 잔선(폭12/알파0.65), 가호중 하늘색 및 온라인 이펙트 복제.

캐릭터 조건 분기 없이 기존 delivery.range-projectile 및 projectile.presentation 재사용. ProjectileVisualPositionService의 공용 WeakMap 이력과 Training 범위투사체 렌더로 잔상 생성. MovementAbilityService의 opt-in presentation.trail은 미래 경로 대신 실제 이동분을 공용 MovementPresentationService로 표시/복제. 기존 비trail 이동은 유지.

레이카12그룹(실제 잔상 렌더의 고정 위치/페이드/만료, 실제 반격 이동분/색/온라인 전송 포함) 및 전체15회귀 스크립트 통과. build/docs/check/verify/runtime구문/ZIP무결성 검사. 실제 브라우저 및 두 기기 온라인 시각 검수는 미실시.

## 레이카 후속 조정 — 3.0.0-character.186

레이카 스킬 최대 이동/투척거리500. 화염 검기는 샤베트 평타와 같은 공용 progressRect, 폭208(halfWidth104, 샤베트2배), 전방350. 일반/가호 평타 시계방향 좌→우 스윕. 가호 평타100/검기100. 낙하1타 반경90→180(+100%),2타도1타 참조180. 타격 충전은50피해당 최대게이지4%(200중8), 가호 소모 초당16→20(+25%). 가호중 모든 공격/이동/무기투사체 중앙표시 하늘색.

순수 캐릭터 수치·진행 직사각형/스윕 공용 모듈 재사용. AttackPresentationColorService에 조건부 presentation.colorVariants 팔레트 해석을 추가하고 명시적 effect.spawn·공용 자기이동·무기투사체 +표시도 같은 팔레트를 사용. 기본팔레트 없는 기존 공격은 원래 색/캐릭터 밝은색 유지. 캐릭터 이름 분기 없음. 공격 팔레트는 생성 시 이펙트 snapshot에 포함하여 기존 원격 복제 경로 사용.

레이카10그룹(실제 공중/강하·500목표제한·충전/소진·180동일낙하·100/100피해·넓은 공용형상·스윕·실제 생성 회전이펙트 팔레트/원본 보존) 및 전체15회귀 스크립트 통과. build/docs/check/verify/runtime구문/ZIP무결성 검사. 실제 브라우저·두 기기 온라인 시각검수는 미실시.

## 레이카 리메이크 — 3.0.0-character.185

레이카 리메이크: 기존 칭호/색·체력1300/느림 유지. 기본평타와 가호평타 검격/검기 사거리350, 스킬 투척거리350. 가호 게이지와 모드에 관계없이 공중 상승→대검 투척→강하 스킬 사용. 가호 전용 우클릭/반격/회피 불길 삭제, 가호 평타만 유지. 반격은 적 접촉 또는 사거리 끝의 정지점에서 회전 타격. 가호 활성 중 타격으로도 게이지 충전.

기존 공용 AttackSpec/Trigger/진행도/모드/투사체 착탄/자기 이동/원격 상태 조합. movement.move의 거리0+trajectory는 지속시간과 시간 진행률로 제자리 공중 상승 유지. projectile.impact.sourceRelocate가 replaceActive/blocksAction/trajectory/buffs를 공용 이동으로 전달해 상승을 강하로 교체. 캐릭터 이름 분기 없음. 게이지0에서 스킬 사용 가능, 가호 유지 시간은 남은 게이지 기준(사용자 확인), 스킬 타격으로 충전된 게이지는 착지 후 가호에 반영.

레이카 새7그룹: 0/50/200 게이지·일반/가호 6조합의 실제220ms발사/착탄/이동종료; 전방 검기/화염; 적 접촉 및 최대거리 정지점 회전; 활성중 충전/200상한/소진; 제자리 공중 시간·원격 동일높이·350목표제한 검사. 전체15개 회귀 스크립트 및 build/docs/check/verify/runtime구문/ZIP무결성 통과. 실제 브라우저·두 기기 온라인 플레이는 미검증.

## 가에 라운드 명령 입력 초기화 — 3.0.0-character.184

가에 이전 라운드의 작성 중인 명령이 다음 라운드에 남던 문제 수정. 새 세션 생성 전 입력창·버퍼·결과 표시를 모두 초기화.

CharacterCommandInputService.reset으로 입력 상태 초기화 책임 통합. Training.setupSession의 온라인 분기 전에 호출하여 라운드·훈련장 공통 적용, exit도 동일 reset 사용.

실제 setupSession 실행으로 미완성/완성 입력·결과 잔존·입력 잠금 제거 및 재열기 검증. 가에 10개 회귀 및 build/docs/check/verify/runtime 구문·ZIP 무결성 통과. 실제 온라인 플레이 미검증.

## 타우 맵 외곽 이동 수정 — 3.0.0-character.183

타우 스킬 맵 외곽 접촉 시 이동만 하도록 정정. 접촉점으로 이동하고 투사체는 제거하며 귀환하지 않는다.

projectile.return의 returnAtBoundary를 명시적으로 false 지정 가능하게 수정. 생략 시 기존 returnAtRange 정책 유지. 타우는 false로 지정하여 기존 벽 충돌 이동/제거 경로 사용. 일반 사거리 끝 귀환 유지.

실제 updateOutbound에서 상하좌우 경계 및 모서리의 접촉좌표·이동거리·이동 후 투사체 제거·귀환 없음, 기존 적중 후 이동 회귀 통과. build/docs/check/verify/runtime 구문 및 ZIP 무결성 검증. 실제 온라인 플레이 미검증.

## 타우 맵 외곽 이동 수정 — 3.0.0-character.182

타우 스킬이 맵 외곽에 닿았을 때 귀환만 하던 문제 수정. 경계 접촉점으로 이동한 뒤 투사체는 기존처럼 귀환한다.

공용 ProjectileService의 경계 귀환 분기에서 좌표 보정 후 onProjectileWallHit을 귀환 시작 전에 호출한다. 기존 movement.move 모듈 사용, 캐릭터 전용 분기 없음.

실제 updateOutbound에서 상하좌우 경계 및 모서리의 접촉좌표·이동거리·이동 후 귀환 순서, 기존 적중 후 이동 회귀 통과. build/docs/check/verify/runtime 구문 및 ZIP 무결성 검증. 실제 온라인 플레이 미검증.

## 화살비 장판 중심 넉백 — 3.0.0-character.181

헤브 스킬 넉백 모듈제거·설명 넉백문구제거. 평타스테미나300→250/스킬600→500. 피해·출혈·관통·탄속/크기 유지.

헤브 순수캐릭터 데이터 변경·공용모듈 조합 유지.

헤브 실제발사/출혈/회복 회귀 및 build/docs/check/verify/runtime구문/ZIP무결성 통과.

## 화살비 장판 중심 넉백 — 3.0.0-character.180

타우 스킬 적중후 투사체 참조가 정리된 경우 실제적중좌표로 이동대상 복원. 온라인 적중확인 이동시 시작실패에도 실행소비를 기록하던 문제 수정·성공한경우만 기록.

공용 AttackModuleService 투사체대상이 없을때 execution.projectileImpactPoint fallback. NetworkHitAuthorityService 기존 impactX/Y 복원 경로·이동시작 성공후만 markEffect. 타우 전용분기/새패킷없음.

타우 투사체제거후 실제 movement 상태생성·적중점거리 회귀 및 이동접촉/build/docs/check/verify/runtime구문/ZIP무결성 통과. 실제온라인 미검증.

## 화살비 장판 중심 넉백 — 3.0.0-character.179

시로 평타 발당60→80/스킬180→160/반격 화살비60→80. 생성타격은 rainTick 참조로 동일80. 차징평타/설명 공용참조 유지.

캐릭터순수데이터 damageRatio .4/.8/.4만 변경·화염틱/스테미나/모션 유지.

시로 실제차징/착탄/화살비/설명 회귀 및 build/docs/check/verify/runtime구문/ZIP무결성 통과.

## 화살비 장판 중심 넉백 — 3.0.0-character.178

지오핀 발명스택 복구. 각8조건3회발생 제작·이후자동장착·기존우측스택UI 진행표시 복원. 시로/헤브 최근수치 유지.

character175의 geopin/ReactiveEquipmentService/EquipmentGaugePresentationService 원문복구. initialOwned 즉시장착옵션 제거.

기존 지오핀 회귀 및 build/docs/check/verify/runtime구문/ZIP무결성 통과. 실제온라인 플레이 미검증.

## 화살비 장판 중심 넉백 — 3.0.0-character.177

지오핀 character175의8무기/8조건/기어/오른쪽UI/전이전용효과 복구·발명스택만제거하여 첫조건 즉시장착. 시로 평타60/스킬180/화살비60. 헤브 평타300·스킬600스테미나/반경15·20·반격재타격간격제거(적별1회).

지오핀 initialOwned 공용선택옵션 유지·기존스택 생성없음·UI보유상태완충표시. 헤브 범위탄환 기존 hitIds로 적별1회·관통/맵끝비행 유지.

지오핀복구/시로/헤브 실제투사체 회귀 및 build/docs/check/verify/runtime구문/ZIP무결성 검사. 실제온라인 미검증.

## 지오핀 시작보유 리메이크 — 3.0.0-character.176

지오핀 발명스택 폐기·모든무기 시작보유. 장판/방어차단/이동제한/급접근/소환수 조건 및 과반동/고회전/충격도약/전이/폭발형 제거. 남은 벽뒤 충격전달·근거리 이중충격·원거리 정밀 즉시장착. 전이고무탄 효과를 남은4탄종에 적용. 오른쪽게이지/후면기어를 장착별4총이미지로 교체·총열위 손잡이.

ReactiveEquipmentService 선택적 initialOwned는 스택 생성없이 즉시선택. 기본자료는 기존경로 유지. 기존 공용모드/무기이미지/튕김모듈 조합·기존 우클릭 이전/홀드기본/반격 마지막조건 유지.

새 리메이크5그룹·구조 회귀/build/docs/check/verify/runtime구문/ZIP무결성 통과. 기존8스택전용 test-geopin은 과거계약으로 현재리메이크검수에서 제외. 실제온라인 시각검증 미실시.

## 화살비 장판 중심 넉백 — 3.0.0-character.175

실제 장판 state.execution=null인 경우 중심좌표가 전달되지 않아 기본0rad 오른쪽넉백이 되던 원인 수정. 실행정보가 없으면 공용 AttackExecutionService.create로 생성 후 실제장판 중심 전달.

InstalledAreaFieldService.fieldTrigger에서 실제 area.center를 point impactOrigin으로 전달. away-from-impact 공용효과가 장판중심을 읽음. 생성타격의 기존 착탄중심 유지.

실제와 동일한 execution=null·시로이동후 상하좌우4방향 넉백 회귀 및 시로·무기 회귀 및 build/docs/check/verify/runtime구문/ZIP무결성 통과. 실제온라인 플레이 미검증.

## 화살비 장판 중심 넉백 — 3.0.0-character.174

시로 화살비 지속타격 넉백이 시로 위치를 기준으로 계산되던 문제 수정. 공용 장판 타격 실행의 impactOrigin을 실제 장판중심으로 설정하여 이동후에도 중심 반대방향으로 넉백.

InstalledAreaFieldService.fieldTrigger에서 실제 area.center를 point impactOrigin으로 전달. away-from-impact 공용효과가 장판중심을 읽음. 생성타격의 기존 착탄중심 유지.

시로·무기 회귀 및 build/docs/check/verify/runtime구문/ZIP무결성 통과. 실제온라인 플레이 미검증.

## 헤브·시로 능력치 및 설명 — 3.0.0-character.173

사용자 제공 헤브·시로 stats/desc/tooltipSkills 반영. 헤브체력1200/난이도4·한줄설명 및 반격설명 교체. 시로 다중사격2/3발·토끼뜀 설명 교체. 전투모듈 유지.

캐릭터 순수데이터 및 헤브 체력 회귀기대값 변경. tooltip 값참조 유지.

헤브·시로 회귀 및 build/docs/check/verify/runtime구문/ZIP무결성 통과. 실제온라인 플레이 미검증.

## 하푸푸 넉백 증가율 조정 — 3.0.0-character.172

하푸푸 평타넉백거리52.5→47.25. 기존35대비 증가율을50%에서35%로 조정. 레비나 무기크기 유지.

하푸푸 순수데이터 movement.knockback.distance만 수정. 기존 공용전투모듈 사용.

build/docs/check/verify/runtime구문/ZIP무결성 통과. 실제온라인 플레이 미검증.

## 레비나 크기·하푸푸 넉백 조정 — 3.0.0-character.171

레비나 삼지창 배율1.665→1.58175(현재대비5%추가축소). 하푸푸 평타넉백거리35→52.5(50%증가). 다른수치/모션/판정 유지.

캐릭터 순수데이터 weaponImage.scale 및 movement.knockback.distance만 수정. 기존 공용렌더·전투모듈 사용.

무기 회귀 및 build/docs/check/verify/runtime구문/ZIP무결성 통과. 실제온라인 플레이 미검증.

## 레비나 삼지창 크기 축소 — 3.0.0-character.170

레비나 삼지창 무기이미지 배율1.85→1.665(10%축소). 기울기/투척중숨김/모션/전투판정 유지.

레비나 순수데이터 weaponImage.scale만 수정. 공용렌더/은신/사망페이드 유지.

무기 회귀 및 build/docs/check/verify/runtime구문/ZIP무결성 통과. 실제온라인 시각검증 미실시.

## 시로·헤브 조정 및 레비나 넉백 — 3.0.0-character.169

시로 스킬600스테미나/넉백100/점프300ms·높이60/화염초당30. 헤브 평타25·스킬35반경/탄속30·37.5/사거리550/각400ms쿨/스킬넉백100/항시50%회복. 레비나 스킬 최초투척·재조작·귀환 넉백 반복허용.

캐릭터 순수데이터와 기존 공용모듈 조합. 시로500ms화염틱15로 초당30. 레비나 스킬3경로의 oncePerExecution=true 제거(false)하여 재사용된 투사체 실행의 넉백소비기록에 차단되지 않게 함. 타격중복 판정은 기존투사체가 담당.

전체13개 회귀와 build/docs/check/verify/runtime구문/ZIP무결성 통과. 시로 실제300ms점프·화염틱/헤브 실제탄반경·속도·회복·넉백 검사. 실제온라인 플레이 미검증.

## 헤브 이동속도·투사체 크기 — 3.0.0-character.168

헤브 이동속도 빠름4.25→느림3.75. 평타 투사체 반경14→20, 스킬18→25. 공용 무기투사체 시각크기는 기존 반경참조로 동기화.

헤브 순수데이터 및 공용 CHARACTER_RULES 이동속도 라벨 수정. 판정과 이미지크기 동일반경 참조 유지·탄속/피해/사거리/반격 변경없음.

전체13개 회귀스크립트 및 build/docs/check/verify/runtime구문/ZIP무결성 통과. 헤브 컴파일 이동속도3.75/느림·실제발사반경20/25 검수. 실제온라인 플레이 미검증.

## 키네스·타다타 전투 조정 — 3.0.0-character.167

키네스 반격 사거리450→270(40%감소), 타다타 스킬 투척사거리550→440(20%감소)/스테미나400→500. 타다타 장판반경180 유지.

캐릭터 순수데이터 수치만 수정. 키네스 확장링 실제피해 delivery.area.range도 attacks.counter.range 참조로 통일하여 시각/타격 일치. 타다타 기존 공용투척·설명·미리보기 참조 유지.

전체13개 회귀스크립트 및 build/docs/check/verify/runtime구문/ZIP무결성 통과. 키네스 실제피해범위 참조270 및 타다타 사거리440/비용500 검수. 실제온라인 플레이 미검증.

## 펠루나 소형 망치 리디자인 — 3.0.0-character.166

펠루나 작은망치 머리 두께40%/손잡이 폭25% 확대. 양끝 돌출 없는 균일한 머리 윤곽과 기존 길이·기울기·회전·강화색 유지.

WEAPON_IMAGE_DEFS forge-hammer-mirrored 순수형상과 기존parts 변환 사용·추가망치 형상만 교체. 전투/회전모드/네트워크 변경없음.

전체13개 회귀스크립트 통과(무기106그룹). 추가망치scaleX=-1/소형형상크기/추가기울임/반대회전 유지 검사. Canvas교차망치 시각확인·build/docs/check/verify/runtime구문/ZIP무결성 통과. 실제온라인 시각검증 미실시.

## 펠루나 소형 망치 리디자인 — 3.0.0-character.165

펠루나 작은망치의 돌출된 양끝 타격면을 제거하고 얇고 균일한 사각 머리로 정리. 머리폭1.64→1.4/높이0.75→0.47, 타격면 구분선은 얇게 유지. 기울기/크기/반대회전/강화색 유지.

WEAPON_IMAGE_DEFS forge-hammer-mirrored 순수형상과 기존parts 변환 사용·추가망치 형상만 교체. 전투/회전모드/네트워크 변경없음.

전체13개 회귀스크립트 통과(무기106그룹). 추가망치scaleX=-1/소형형상크기/추가기울임/반대회전 유지 검사. Canvas교차망치 시각확인·build/docs/check/verify/runtime구문/ZIP무결성 통과. 실제온라인 시각검증 미실시.

## 펠루나 소형 망치 리디자인 — 3.0.0-character.164

펠루나 작은망치를 양쪽 사각 타격면·단차형 머리·중앙 결합부·짧은 테이퍼 그립의 정비용 망치로 재디자인. 기울기 -0.85rad/좌우반전/크기/반대회전/강화색 유지.

WEAPON_IMAGE_DEFS forge-hammer-mirrored 순수형상과 기존parts 변환 사용·추가망치 형상만 교체. 전투/회전모드/네트워크 변경없음.

전체13개 회귀스크립트 통과(무기106그룹). 추가망치scaleX=-1/소형형상크기/추가기울임/반대회전 유지 검사. Canvas교차망치 시각확인·build/docs/check/verify/runtime구문/ZIP무결성 통과. 실제온라인 시각검증 미실시.

## 펠루나 소형 망치 리디자인 — 3.0.0-character.163

펠루나 소형망치를 좁은 목·분리된 사각 타격면·둥근 뒤머리의 공구형 망치로 재디자인. 소형망치 각도 -0.55→-0.85rad로 추가 기울임. 대형망치·좌우반전·크기·반대회전·강화색 유지.

WEAPON_IMAGE_DEFS forge-hammer-mirrored 순수형상과 기존parts 변환 사용·추가망치 형상 및 배치각만 교체. 전투/회전모드/네트워크 변경없음.

전체13개 회귀스크립트 통과(무기106그룹). 추가망치scaleX=-1/소형형상크기/추가기울임/반대회전 유지 검사. Canvas교차망치 시각확인·build/docs/check/verify/runtime구문/ZIP무결성 통과. 실제온라인 시각검증 미실시.

## 펠루나 소형 망치 리디자인 — 3.0.0-character.162

펠루나 추가망치를 짧은 손잡이·작은 사각 타격면·쐐기형 뒤끝의 소형 대장장이 망치로 재디자인. 기존 대형 망치와 크기 차이를 부여하고 좌우반전/교차 배치/반대 회전/3단계 색 유지.

WEAPON_IMAGE_DEFS forge-hammer-mirrored 순수형상과 기존parts 변환 사용·추가망치 형상만 교체. 전투/회전모드/네트워크 변경없음.

전체13개 회귀스크립트 통과(무기106그룹). 추가망치scaleX=-1/소형형상크기/반대회전 유지 검사. Canvas교차망치 시각확인·build/docs/check/verify/runtime구문/ZIP무결성 통과. 실제온라인 시각검증 미실시.

## 펠루나 추가망치 좌우반전 — 3.0.0-character.161

펠루나 추가망치를 공용parts.scaleX=-1로 좌우반전. 기존망치/추가망치 타격면과 쐐기끝이 대칭으로 배치. 교차각/크기1.7/공격시반대회전/3단계색 유지.

WEAPON_IMAGE_DEFS forge-hammer-mirrored 순수형상과 기존parts 변환 사용·추가망치style만 교체. 전투/회전모드/네트워크 변경없음.

전체13개 회귀스크립트 통과(무기106그룹). 추가망치scaleX=-1/기존형상일치/반대회전 유지 검사. Canvas교차망치 시각확인·build/docs/check/verify/runtime구문/ZIP무결성 통과. 실제온라인 시각검증 미실시.

## 펠루나 교차 쌍망치 — 3.0.0-character.160

펠루나 forge-hammer 두개를 손잡이중심에서±0.55rad로 교차 배치. 실제 평타/스킬/반격에서 기존망치는 시계(+2π), 추가망치는 반시계(-2π)로400ms회전. 두망치scale1.7/3단계 강화색참조 유지.

동일 공용weaponImage 형상 두개/공유rotationStateKey·부호반전 rotationRadians 데이터만 조합. 두망치는 동일 실제전달시각/원격모드 복원/은신/사망페이드/단계색 사용. 전투수치·실행모듈 변경없음.

전체13개 회귀스크립트 통과(무기105그룹). 실제스킬 전달의2망치100/200/400ms 반대회전·교차각/크기/단계색/원격일치. Canvas기본/회전표본 시각확인. build/docs/check/verify/runtime구문/ZIP무결성 통과. 실제온라인 시각검증 미실시.

## 펠루나 회전·단계색·코녕 선딜링 제거 — 3.0.0-character.159

펠루나 망치scale2→1.7(15%축소). 일반/강화4평타·모루투척스킬·일반/강화반격의 실제전달에서 공용400ms 시계한바퀴로 통일. 3단계(value>6000)에서는 기존 강화평타 hitColor 255,160,40 참조로 무기색 변화·해제시회색 복원. 코녕 스킬 발동전 반경42/300ms areaCircle 제거.

기존 weaponImage rotationStateKey/mode.toggle on-delivery/activityColors 상태조건·색상참조 조합. 펠루나 찌르기모션키 제거·선딜전회전 없음·스킬 실제발사1회. 코녕 preview/선딜300ms/실제타격/후면꼬치모션 유지·시작장식링만 삭제. 전투수치/새서비스/패킷 변경없음.

전체13개 회귀스크립트 통과(무기104그룹). 펠루나7공격실제전달7회/시계각/축소/6000·6001단계색경계 및 코녕장식링없음/선딜유지 검사. build/docs/check/verify/runtime구문/ZIP무결성 통과. 실제온라인 시각검증 미실시.

## 큐리 확대·펠루나 대장장이 망치 — 3.0.0-character.158

큐리5단계 후면큐브 scale1.6→2(25%확대)·단계별밝기/잔향/공식입력/반격모션 유지. 펠루나 대장장이 forge-hammer 추가: 쐐기형뒤끝/넓은평면 타격머리/중앙결합부/긴그립·캐릭터회색계열 밝은윤곽/손잡이중앙. 실제4평타 전달에서420ms망치질, 일반/강화반격에서400ms시계한바퀴.

WEAPON_IMAGE_DEFS 순수형상·기존 weaponImage motionStateKey/rotationStateKey/mode.toggle on-delivery 조합. 평타 선딜전에는 모션없음·실행당중복제외·기존원격모드복원/은신/사망페이드 유지. 펠루나 Infinity장판시간 유지·전투수치 변경없음·새서비스/패킷 없음.

전체13개 회귀스크립트 통과(무기103그룹). 큐리5단계scale2·펠루나4평타실제전달/중복제외/2반격회전/원격모션/모루Infinity 보존. Canvas20상태 큐브단계/망치기본·공격자세 시각확인. build/docs/check/verify/runtime구문/ZIP무결성 통과. 실제온라인 시각검증 미실시.

## 전체 반격 CC 전수검수 — 3.0.0-character.157

62명 반격의 기본·대체·연결 타격을 전수검수. 발동시 counter.execute cc를 주입하는 기존공용 경로와 실제 연결공격을 구분. 메이실 귀환가위 일반넉백→무력화넉백, 셰리나 반격잔향틱·라임 끈적장판틱·큐리 반격폭발·시아넬리 반격비도에 무력화넉백 추가. 타다타 비둔화 대상 첫타격에 조건부 무력화넉백 추가·둔화된 대상 기존속박 유지.

순수 캐릭터 데이터 공용 movement.neutralize-knockback 조합. 기존 기절/속박/빙결/수면 및 강제이동 끌어당김 반격 유지. 둔화만으로는 예외취급하지 않음. 별도실행 귀환/폭발/비도에 효과 명시, 장판/귀환 반복은 oncePerExecution=false. 타다타 기존모듈 참조 인덱스 보정·추가 CC는 enemy 관계필터. 새서비스/패킷 없음.

전체13개 회귀스크립트 통과(무기102그룹). 전체62명 반격태그 실제피해 공격의 직접효과/발동주입/대체바인딩 검사. 5연결반격 실제onHit 공용무력화넉백 호출·타다타 일반대상 넉백/둔화대상 속박/참조1000ms 검수. build/docs/check/verify/runtime구문/ZIP무결성 통과. 실제 두기기대전 미검증.

## 라임 반격 무력화넉백 복구 — 3.0.0-character.156

라임 반격 착탄 stickyField의 movement.knockback을 movement.neutralize-knockback으로 교체. 기존 착탄점 반대방향/거리55/속도8/실행당1회 유지. 피해/4초장판/1초틱/둔화 유지.

캐릭터 순수데이터 기존 공용무력화넉백 조합만 변경. 투사체 자체가 아닌 실제피해를 주는 착탄범위 공격에 적용·캐릭터전용 분기/새서비스/패킷 없음.

전체13개 회귀스크립트 통과(무기99그룹). 실제 stickyField onHit에서 NeutralizingKnockbackService 호출/대상/착탄점기준 방향/거리55/속도8 및 장판유지 검사. build/docs/check/verify/runtime구문/ZIP무결성 통과. 실제두기기대전 미검증.

## 시로 화살비 타격대상·매틱 무력화넉백 — 3.0.0-character.155

시로 화살비 생성 피해에서 player-only targetKinds 제거. 타다타/소르와 같은 공용 원형delivery로 범위내 적 더미/봇/소환수/플레이어를 타격. 지속 rainTick에도 무력화넉백84/속도10 추가·oncePerExecution=false로 매틱 적용. 생성100피해/화염/벽관통·첫지속틱500ms지연 유지.

캐릭터 순수 데이터의 공용 delivery.area 관계필터와 movement.neutralize-knockback 사용. 생성피해는1회, 지속피해는 대상별500ms마다 반복하며 같은 field execution에 묶여 넉백이 최초1회만 발동하지 않도록 반복허용. 장판 소환/시간/피해/화염수치 유지·새서비스/패킷 없음.

전체13개 회귀 스크립트 통과. 실제 fieldTrigger의 서로 다른2회 지속타격에서 무력화넉백2회 호출 및 화염 검사·생성delivery의 대상종류제한 없음/적관계필터/피해100·생성1회/첫틱지연 검사. build/docs/check/verify/runtime구문/ZIP무결성 통과. 실제 두기기대전 미검증.

## 시로 공용 점프·화살비 생성피해·장판 인식 — 3.0.0-character.154

시로 스킬 후방점프의 벽관통/이동중 evasionInvulnerable을 기존 공용점프와 통일. 화살비 triggerOnEnter=false로 첫지속틱 제거·진입후500ms부터 지속틱. 별도 rainArrival 원형100피해/4초화염/무력화넉백을 생성시 적플레이어에게1회·벽관통. 지오핀은 지속피해장판 생성에 함께 발생하는 광역피해 및 저회를 장판조건으로 인식.

기존 movement.move collision/buffs, projectile.impact attackIds 및 공용 delivery.area/targetKinds/neutralize-knockback 조합. 생성피해는 rainTick 피해/범위 참조·지속틱과 별도 실행. ReactiveEquipmentService.creationField가 area 공격의 field.area 또는 동일 impact에서 함께 실행되는 linked attack을 순수 모듈로 확인. interval>0/지속시간/피해장판만 인정·일반탄환 직격/비피해장판 제외·캐릭터ID/새패킷 없음.

전체13개 회귀스크립트 통과. 시로 생성1회/플레이어필터/무력화넉백/화염·벽관통/첫틱없음·대상별500ms지연과 스킬점프권위 설정 검사. 지오핀 직접/투사체연결 생성광역피해와 저회→장판누적/일반직격·비피해장판 제외 검사. build/docs/check/verify/runtime구문/ZIP무결성 통과. 두기기 실플레이 미검증.

## 시로·헤브 전투 조정 — 3.0.0-character.153

시로 지속전투형/평타·풀차징·스킬1200사거리. 반격 조준반대 점프/출발점화살비 벽관통. 스킬 발사와 동시에 후방240 낮은점프(높이30/180ms/벽차단/추가무적없음). 헤브 평타100피해/150스테미나, 스킬200피해/벽관통, 출혈공통2초. 평타탄속32→24·스킬40→30(25%감소), 선체반격3→12(4배).

캐릭터 데이터의 공용 movement.move opposite-aim/module.trajectory, field.wallPolicy ignore, projectile.pierce 및 기존 피해/자원 참조 사용. 스킬 projectile 생성 뒤 같은 after-attack에서 이동 시작·발사원점은 이동전. 반격 이동350/700ms·최고점발사/출발점 화살비/스테미나/피해 유지. 새서비스/패킷 없음.

전체13개 회귀 스크립트 통과. 시로 반대방향 점프/최고점 발사/출발점 화살비·관통 미리보기·일반/차징1200·스킬발사 동시 후방240/180ms/낮은궤적 실제실행 검사. 헤브 실제3공격탄속/벽관통/피해설명/2초출혈 검사. build/docs/check/verify/runtime구문/ZIP무결성 통과. 실제 온라인 시각검증 미실시.

## 엘린 재소환 체력·디라 원격 음식 연출 — 3.0.0-character.152

엘린 유령 재소환 체력의 오래된800 고정값을 최대체력1000 참조로 변경. 디라 음식 사용 후 투사체 크기/메타/자기섭취 anchored-arc520ms·높이96 설정을 로컬과 원격 모두 적용. 음식 소비/준비상태/dirty 갱신은 로컬 권위에서만 처리.

기존 summon respawnHealth 참조 및 cooking.meal-commit after-attack 공용 경로 사용. CookingService.commitMealThrow에서 시각적 투사체 구성과 로컬 자원변경의 권위 분리. 기존 duel-action targetEntityId/cookingMealCount와 scripted-projectile-arrived 로컬 회복 권위 재사용. 새패킷/캐릭터전용렌더 없음. 아군 음식투척은 기존 유도 경로 유지.

전체13개 회귀 스크립트 통과(무기98그룹). 엘린 최초/파괴7초후1000체력 복구·참조 검사. 디라 실제 afterAttack 로컬/원격 자기섭취 투사체 최고점/하강/이동추적/종료·원격 소비없음·아군투척 검사. build/docs/check/verify/runtime구문/ZIP무결성 통과. 두기기 실제 온라인 시각검증 미실시.

## 메이실 날카로운 절삭 모션 — 3.0.0-character.151

메이실 가위 모션420→360ms. 25ms 짧은 준비 뒤72ms까지 급가속 절삭,108ms까지 닫힌 자세 유지 후360ms까지 복원. 전체 회전량0.16→0.23rad/전방이동0.3→0.4로 절삭 강조.

공용 weaponPose에 선택적 motionKeyframes(at/value/easing) 추가. 몸체와 가위 관절이 동일 pulse를 사용하며 미지정 무기는 기존 곡선 유지. 실제전달/실행중복방지/원격모드/잔향표본 그대로 사용. 디자인·피해·스테미나·연사속도·반격회전 유지.

전체13개 회귀 스크립트 통과(무기96그룹). 메이실 급가속/닫힘유지/복원/실행중복/원격/표본고정 검사. Canvas 기본/절삭 렌더 확인. build/docs/check/verify/runtime구문/ZIP무결성 통과. 실제 브라우저 및 두기기 대전 미검증.

## 코녕 꼬치 재디자인 — 3.0.0-character.150

코녕 거대 꼬치 재디자인. 마시멜로 하나를 넓고 둥근 원통형 윤곽/윗면 곡선으로 표현하고 꼬치가 마시멜로 면을 관통해 비쳐보이던 선 제거. 손잡이를 폭이 있는 다각형 그립과 두 구분선으로 변경.

공용 WEAPON_IMAGE_DEFS의 marshmallow-skewer 순수 형상만 수정. 기존 캐릭터색/밝은 윤곽/투명도/손잡이 중앙/실제 공격 찌르기와 반격회전 유지. 전투 수치와 판정 변경 없음.

무기95회귀 통과. 공용 Canvas 기본/찌르기 시각 확인. build/docs/check/verify/runtime구문/ZIP무결성 검사 통과. 실제 브라우저 및 두기기 온라인대전 미검증.

## 코녕 마시멜로 꼬치 — 3.0.0-character.149

베르 개별권총 반동시간150→420ms로 인투권총과 통일. 코녕 후면무기에 마시멜로 하나가 꽂힌 거대한 꼬치 추가. 손잡이가 캐릭터중앙에 위치하고 기본 기울임0.5rad/배율1.9. 실제 평타/스킬 착탄범위 생성에서440ms 전방찌르기, 반격에서380ms시계한바퀴 휘두르기. 기존 캐릭터색/밝은윤곽/기본공용투명도 사용.

WEAPON_IMAGE_DEFS marshmallow-skewer 순수형상과 기존 weaponImage/motionStateKey/rotationStateKey. lmb/rmbImpact/counter on-delivery mode.toggle로 실제공격모션·실행중복방지·선딜전 모션없음. 캐릭터전용렌더/새서비스/패킷 없음·기존전투수치/판정 유지.

무기95회귀 및 전체13개 스크립트 통과. 코녕 실제평타/스킬전달2회/중복방지/찌르기/반격한바퀴/원격모드 복원, Canvas기본/찌르기 표본 시각확인. build/docs/check/verify/runtime구문/ZIP무결성. 실제 브라우저 조작·두기기 온라인대전 미검증.

## 베르 권총 반동 속도 완화 — 3.0.0-character.148

베르 평타 개별권총 반동시간75→150ms로2배 연장해 회복동작 완화. 실제발사 간격80ms/좌우발사순서/뒤앞매핑/회전각/이동량 유지. 두권총은 독립적으로 반동/회복하며 같은권총의 다음발사160ms 전 모션복원.

기존 config.partMotions.motionMs 데이터만150ms로 조정. 실제탄별모드/원격복원/표본고정과 전투수치 유지. 이전 권총 회복 중 다른 권총이 발사될 수 있어 급한 강제복원을 피함.

무기94회귀 및 전체13개 스크립트 통과. 뒤앞뒤/앞뒤앞 실제발사별 상태갱신/원격복원/150ms모션 표본고정. build/docs/check/verify/runtime구문/ZIP무결성. 실제 브라우저 조작·두기기 온라인대전 미검증.

## 권총별 탄별 모션·회피평타·빗자루 — 3.0.0-character.147

리안 회피연계 shieldDash 실제 실행에 시계완전회전 추가. 프릴 빗자루를 넓게 퍼지는 솔/묶음띠/구분된 솔끝으로 재디자인. 베르 평타는 실제 탄별 좌우 발사위치에 맞춰 뒤/앞 권총만 독립 반동·좌우좌=뒤앞뒤/우좌우=앞뒤앞·75ms복원으로80ms연사에서 모션겹침 방지.

공용 mode.toggle when:on-projectile-shot/perpendicularSide로 실제 spawn 후 해당측 상태만 갱신. 로컬 예약발사와 원격탄 재생이 기존 perpendicularOffset을 같은 공용spawn 입력으로 전달·새패킷 없음. 공용 weaponImage config.partMotions로 형상 parts별 모션 평가, sampleImage가 partPoses를 캡처하여 잔향/사망 표본에 고정. 베르 기존 공격당 전체권총모션 제거·공용 탄별실행과 모드원격복원 사용. 리안은 기존 after-attack mode.toggle 조합.

무기94회귀 및 전체13개 스크립트 통과. 리안 회피평타 회전, 뒤앞뒤/앞뒤앞 실제 side분기/단일권총 활성/75ms복원/원격모드/캡처표본고정. Canvas20상태 시각확인·build/docs/check/verify/runtime구문/ZIP무결성. 실제 브라우저 조작·두기기 온라인대전 미검증.

## 공격별 회전·프릴 빗자루 — 3.0.0-character.146

카논 평타/스킬/반격 실제 전달에서 회피이미지 시계 완전회전. 리안 기본 방패알파100%·평타/반격 시계/스킬 반시계 완전회전·방어 하늘색 유지. 레비나 삼지창 각도−0.3→−0.6rad. 베르 자동권총 프레임/그립/슬라이드/방아쇠울 다듬기. 프릴 빗자루 추가·평타1타시계/2타반시계/3타 헤브식 전방 찌르기·청소스킬 각 타격 생성 때 시계회전.

기존 weaponImage rotationStateKey/motionStateKey와 mode.toggle on-delivery/after-attack 조합. 공격 전달 모션은 기존 실행중복방지로 산탄/반복delivery1회. 프릴 청소 progressRect 생성과 동일 after-attack에서 각 rmbTick 별 spin증가·시작/종료 선택에서는 회전없음. 좌우회전은 같은 mode상태의 step±1, 찌르기는 별도 mode키. 새전용렌더/서비스/패킷없음.

무기92회귀 및 전체13개 스크립트 통과. 카논3공격시계/중복제외, 리안알파1/방향, 프릴1·2타 회전/3타찌르기/스킬4타 회전/원격복원, 기존회귀. Canvas20상태 시각확인·build/docs/check/verify/runtime구문/ZIP무결성. 실제 브라우저 조작·두기기 온라인대전 미검증.

## 유령모드 유지·자동권총·각진가위·삼지창 — 3.0.0-character.145

엘린 반격 summon.swap-pulse의 수호모드 강제reset 제거·기존 모드 유지. 카논 회피흔적 이미지 평소에도 공용60%알파로 표시·제자리회피800ms 고정확대잔향 유지. 베르 자동권총을 경사진 슬라이드/배출구/사선그립/방아쇠울로 재설계·리볼버 아님. 메이실 날/연결부/손잡이를 다각형으로 각지게 재설계·기존 절삭면 방향 유지. 레비나 악마삼지창 공용이미지 추가·levina-spear 투척/귀환/원격지연 중 숨김·회수복원.

전투 코드 변경 없이 기존 캐릭터 데이터 조합. 엘린 resetMode만 제거하여 모드/위치교환/주변폭발 유지. 카논 worldEffectModules에 dodge-slip 1개 등록하고 회피잔향 명시적 imageConfig 유지. 레비나는 기존 projectile.absent 조건으로 투척 상태를 읽어 별도 타이머/변수/패킷 없음. 자동권총/각진가위/삼지창은 WEAPON_IMAGE_DEFS 순수 형상.

무기89회귀 및 전체13개 스크립트 통과. 엘린 실제 교환/수호·탐사 유지/원격모드복원, 카논 평소1개/일반공격 추가잔향없음/제자리회피800ms잔향, 레비나 투척·귀환·원격지연숨김/회수복원, 가위121표본 비겹침. Canvas20상태 시각확인·build/docs/check/verify/runtime구문/ZIP무결성. 실제 브라우저 조작·두기기 온라인대전 미검증.

## 회피흔적·무기 위치·적중 유지 조건 — 3.0.0-character.144

카논 주먹/밑창 상시 무기와 공격 모션/표시창 제거·제자리회피에서만 단일 회피흔적800ms 고정위치 확대/페이드 잔향. 루뷰 망치 시계→반시계 회전. 베르 권총을 짧은 슬라이드/사선그립/빈 방아쇠울/가늠자 형태로 재설계하고 3무기 origin을 형상중앙으로 복원. 가위 날의 절삭면 방향만 반전·손잡이/축/개폐 유지. 클레아 적중 달그림자 유지가 소환수/훈련봇을 제외(게이지 충전 유지). 타우 낫scale1.55→1.85(약19%확대). 슈비 평타는 완전회전 대신 인투권총식 반시계 짧은반동·스킬/반격은 기존 완전회전.

기존 stoppedEffects.weaponImageEcho의 명시적 imageConfig로 카논 평소 worldEffectModules 없이 단일회피 형상표본 캡처. 기본 반투명 무기 없음·실제 제자리회피/이동회피 정지보정1회/원격중복방지 기존공용 경로. 클레아 state.window on-hit에 기존 target.kind-not-in 조건 추가·거절은 실행효과를 소비하지 않아 같은공격의 뒤따른 플레이어적중 갱신가능. 슈비 평타용 motionStateKey 분리·스킬/반격 rotationStateKey 유지. 캐릭터전용 실행서비스/새패킷 없음.

무기87회귀 및 전체13개 스크립트 통과. 카논 평소/일반공격 무기0개·제자리회피 단일표본/위치고정/800ms만료/원격 중복제외, 클레아 소환수/봇 후 같은실행 플레이어 갱신, 슈비 산탄1회/평타짧은반동/스킬반격회전/원격, 루뷰 반시계2회·가위121표본 비겹침·전체형상 좌표유한. Canvas20상태 시각확인·build/docs/check/verify/runtime구문/ZIP무결성. 실제 브라우저 조작·두기기 온라인대전 미검증.

## 무기 위치·디자인·표시시간 통일 — 3.0.0-character.143

타우/메이실 치명타 적중 무기 잔향 제거. 카논 강조 표시 총800ms(600ms선명+200ms페이드), 신발800ms; 베르 일시무기800ms 뒤 쌍권총 복귀와 공용 기준값으로 통일. 스야/타우 낫 origin을 손잡이 중앙으로 복원. 루뷰 망치를 비대칭 타격부/갈고리형 현대 망치로 재설계(못 유지). 베르 무기 기본알파100%, 권총/바주카 총구 우상단 및 반시계 반동, 겹친 쌍권총을 인투와 다른 단차 프레임/큰 총구/그립으로 재설계. 메이실 재단가위는 서로 다른 크기의 엄지/손가락 고리·연결부·곧은 절삭면·비대칭 기울임으로 재설계. 클레아는 원형외곽 안의 넓은 초승달날/안쪽 선/각인으로 재설계. 헤브 반격 피해350→100, 탄속2→3(50%상향).

CHARACTER_RULES.weaponPresentation.transientMs를800으로 단일정의하고 카논/베르 root참조와 $ref/$scale로 연결. 전투기절600ms는 변경하지 않고 표시창만800ms. 타우/메이실 on-hit effect.spawn weaponImageEcho만 삭제·치명피해/스파크 노랑/회전 유지. 기존 공용 형상·origin·관절·alpha·모드 선택·타임스탬프/원격복원만 사용. 베르 스킬재사용 노랑350ms 유지. 헤브 관통/매초 재타격/무력화넉백 유지.

무기86회귀 및 전체13개 스크립트 통과. 실제 치명타 적중의 잔향/FX 미생성, 공용800ms/신발799·800ms복귀/기존원격, 베르 불투명도/방향, 가위121표본 비겹침, 헤브 공용 투사체 탄속/100피해 확인. Canvas20상태 시각 확인. build/docs/check/verify/runtime구문/압축무결성 확인. 실제 브라우저 조작·두기기 온라인대전 미검증.

## 가위·베르 재설계·일시 무기 복귀 — 3.0.0-character.142

헤브 항시 설명에서 소환수·봇 제외 문구만 제거(효과 조건 유지). 클레아 원형 초승달 실루엣 유지·안쪽 곡선/작은 마름모 장식. 베르 쌍권총은 인투 권총 형상구조를 공유한 이중 배치, 바주카는 총구/후방 배기구/조준부/그립, 폭탄은 초콜릿 격자/포장지/심지로 재디자인. 실제 무기 사용800ms 뒤 쌍권총 복귀. 스킬 재사용 시350ms 노랑 반응(마지막250ms 페이드)·복귀 시간 재시작. 메이실 가위는 교차 날/중앙축/반대편 손잡이 연결 구조로 다시 설계·손잡이 비겹침.

기존 weaponImage/관절/형상/모드/activityColors 재사용. state.mode-is에 선택적인 expiresAfterMs/ageStateKey/expiredValue를 추가해 저장된 모드 타임스탬프를 기준으로 일시적인 표시조건 평가. 표시 만료는 상태를 변이하지 않으며 타이머/새 패킷/캐릭터 ID 분기 없음. 베르 rmbBoost 실제 after-attack에서 모드색/모션/표시시간 갱신. 기존 전투 수치와 헤브 회복 대상 제한 유지.

무기85 회귀 및 전체13개 회귀 스크립트 통과. 799/800ms 복귀 경계·재사용색/중간페이드/350ms복원·시간 재시작·원격 모드 직렬화 일치, 가위121표본 비겹침. Canvas20상태 시각 확인. build/docs/check/verify/runtime 구문/ZIP 무결성 확인. 실제 브라우저 플레이·두 기기 온라인 대전 미검증.

## 무기 색 동기화·베르 무기 — 3.0.0-character.141

루뷰 못은 정지 유지하고 실제 공격 때 망치만 회전. 망치를 양면 타격부·결합부·두꺼운 그립으로 재설계. 메이실 기본각도를 바로잡아 두 손잡이 높이와 연결 위치 정렬. 공용 무기 면색/윤곽을 현재 캐릭터 색과 동기화하고 명암 유지. 로온 과육 및 기존 특수 상태색 유지. 베르 쌍권총·바주카포·초콜릿 폭탄 추가: 실제 발사 시 해당 형상으로 전환하고 150ms 선명 유지 후 400ms 페이드, 평소20% 투명도·무기별 반동/회전.

기존 weaponImage 순수 형상과 모드상태 조합. on-delivery에서 mode.set도 기존 실행중복 방지 경로로 처리. 선딜레이 이전에는 무기 전환/모션하지 않음. 공용 pathFill로 면색 명도와 캐릭터색을 조합하고 캐시가 현재 색 변화에 갱신. preservePalette는 의도된 과육색 보존. 캐릭터 ID 분기/새 네트워크 패킷 없음.

무기84 회귀와 전체13개 스크립트, build/docs/check/verify/runtime 구문 및 ZIP 무결성 검사. Canvas 표본으로 손잡이/망치/베르3무기 확인. 실제 브라우저 조작과 두 기기 온라인 대전은 미검증.

## 완전회전·회전 복원·공식 오입력 색 — 3.0.0-character.140

루뷰 평타/반격의 실제 공격에서 망치/못 함께 한바퀴 회전·기존 스윙 제거. 하츠하츠 평타/반격/실제 스킬 실행에서 붓 시계방향 회전·이전 방향 반전. 메이실 손잡이 같은 높이/크기 대칭배치·짧은 연결부/날/열린 고리 재설계·전구간 비겹침 유지. 클레아 회전대기열 기능/데이터/직렬화 제거·기존 공용 ease-out 회전으로 복원. 큐리 실제 공식 오입력에서만 붉은 무기색100ms 유지/450ms 원래색으로 페이드·반복오입력 재시작·원격 동일.

공용 ModeStateService를138 상태로 복원하고 무기 renderer의 queued 분기 제거·139 origin 중심 정렬은 유지. 루뷰 on-delivery 기존모드로 완전회전, 하츠 스킬 effectsOnly after-attack 기존모드 조합. FormulaSequence 결과 wrong:true에서만 순수 inputErrorMotion 모드를 갱신·기존 activityColors 상태색/페이드 사용·회피차단/정상입력/원거리 클릭 제외·자연회복 타이머 보존. 캐릭터 ID 분기/새 패킷/전용렌더 없음·전투 수치/판정 유지.

무기82 회귀 및 전체13개 회귀 스크립트 통과. 루뷰 실제 전달2회/각무기2바퀴·하츠 스킬 실행 회전/시계방향·클레아 대기열 제거/이전각도/원격일치·큐리 실제 공식 정상/오입력 판정·빨강/중간페이드/550ms복원/반복/원격/회피차단 제외. 가위121표본 손잡이 비겹침·전체 중심/기존 잔향/치유/투척 유지. Canvas20상태 렌더·build/docs/check/verify/runtime 구문/압축무결성. 실제 브라우저 플레이 및 두 기기 WebRTC 미검증.

## 중앙 정렬·회전 완주·기계 망치와 붓 — 3.0.0-character.139

전체 공용 무기 형상의 순수 origin 중심값과 기본 weaponImage x/y=0으로 캐릭터 중심에 정렬·소환수/요리 선택잔향 포함·타우 두 낫은 상대간격을 유지하며 그룹 중심0. 메이실 재단가위 넓어진 곡선날/서로 분리된 비대칭 손잡이 재설계·여닫기/치명잔향 유지. 클레아 빠른 연타도 매 공격당 한바퀴를 연속 완주하도록 회전 대기열·원격 동일. 루뷰 각진 합성 망치헤드/양쪽 충격캡/중앙 체결판/직선 그립으로 현대적 재설계·못/망치 길이 및 scale2 통일·투척시 망치숨김 유지. 하츠하츠 큰 붓 이미지 추가·실제 평타/반격 공격당 반시계 회전1회·산탄 중복 제외.

형상 origin은 순수 좌표2개로 기본실루엣 경계 중심을 나타내고 drawImage가 회전 전 원점으로 보정·움직임/잔향/사망표본은 같은 공용 경로. ModeState module.queueRotationMs 및 config.rotationMode:queued는 기존 turns에 미완주 회전을 누적·회전 시작점/출발 turns/바퀴당 시간은 기존 modeStates snapshot으로 직렬화·원격 복원. 다른 무기의 기존 ease-out 회전 유지. 캐릭터 ID 분기/새 네트워크패킷/전용렌더 없이 데이터+공용서비스 조합. 하츠 드래그 시작/취소에는 모션 없고 실제 전달에 on-delivery 모드만 적용. 전투 수치/피해/사거리/스테미나/기존 은신·전환·사망페이드 유지.

무기79 회귀 및 전체13개 회귀 스크립트 통과. 클레아100ms 간격3공격 연속각도/3바퀴완주/다음공격/원격 동일, 전체 형상 중심값 및 모든 기본 weaponImage 위치/소환수/타우 상대배치 중심, 루뷰 같은배율/하츠6산탄1회회전·반격 추가1회. 가위 전구간 비겹침/기존 치유·잔향·투척 회귀. Canvas20상태 렌더 검수·build/docs/check/verify/runtime 구문/압축 무결성. 실제 브라우저 플레이 및 두 기기 WebRTC 미검증.

## 가위 간격·원형 달·루뷰 망치와 못 — 3.0.0-character.138

메이실 가위 양 손잡이 간격 확대/관절 기본각과 여닫기 방향 교정·모든 모션 구간 비겹침. 클레아 닫힌 원형 외곽 복원·오른쪽으로 치우친 열린 내부로 두꺼운 초승달 절삭면 유지. 루뷰 후면에 큰 망치/못 교차 배치·실제 못 발사/올려치기에 망치 모션·스킬 망치 투사체가 나가 있는 동안 망치 이미지 숨김·못 유지·회수/돌진소비/제거 이후 복원.

공용 WEAPON_IMAGE_DEFS 순수 경로/관절과 weaponImage 설정만 조합. 루뷰 실제 primary-weapon 투사체 상태를 공용 projectile.absent 조건으로 참조·귀환까지 존재하면 숨김·원격 pending networkKey도 포함해 투사체 수신 전 표시 깜빡임 예방. projectile.exists/absent는 ProjectileStateService.get 및 기존 원격 상태키를 조회하며 캐릭터 ID 분기/새 패킷/전용 렌더 없음. 공용 전환효과/은신/죽음 페이드/원격 ModeState 모션 유지. 클레아 스킬색/공격회전과 메이실 치명타 잔향/투척 유지. 전투 수치/피해/판정은 변경 없음.

무기76 회귀 및 전체13개 회귀 스크립트 통과. 루뷰 망치/못 교차·투척/귀환 숨김·회수 복원·원격 지연 연결 상태, 가위121개 모션 표본에서 손잡이 외곽 비겹침, 클레아 원형 외곽과 열린 내부 렌더 검수. Canvas20상태 렌더, build/docs/check/verify/runtime 구문/압축 무결성 확인. 실제 브라우저 플레이 및 두 기기 WebRTC 미검증.

## 무기 방향·단계 유지·치유 성공 잔향 — 3.0.0-character.137

타우 두 낫 동일 형상/방향/반시계 회전·사선 포개기 유지·실제 치명타 잔향은 노랑 고정. 큐리2단계 F2L에서도 십자가 밝기 유지 및 이후 단계의 완성 부분 유지. 메이실 가위 긴 재단날/엄지·손가락 비대칭 열린 손잡이/공통 관절 재설계·기존 여닫기/투척 유지. 리안 넓은 에너지방패 세로18% 연장. 카논 일반/제자리/후속 평타 실행 시 잔류 신발 상태 해제·주먹 복원. 클레아 단일 넓은 초승달 날로 재설계·기존 스킬색/회전 유지. 엘린 평타 실제 체력 회복 성공 시 본체 고정 무기 잔향, 유령은 모든 실제 체력 회복 성공 시 자기 고정 무기 잔향.

공용 echo imageColor는 캡처 표본의 색/혼합비만 고정하고 기본 무기 색은 바꾸지 않음·effect-spawn 기존 복제에 옵션 전달. 카논은 기존 state.window operation:clear를 평타 after-attack에 조합. ResourceRestoreEffectService가 순수 onRestoredEffects를 HealthService에 전달하며 HealthService는 실제 restored>0에서만 해당 목록과 summonSpec.onHealedEffects를 공용 spawnAttackEffect로 실행. 피치유자 권위 presentationAuthority:target·기존 effect-spawn 복제·대상 위치 고정·은신/사망/수명 정리 재사용. 체력최대/회복배율0/원격 미러에는 새 잔향 없음. 캐릭터 ID 분기나 별도 렌더/패킷 없이 데이터로 연결. 전투 피해/사거리/스테미나/회복량 변경 없음.

무기73 회귀 통과: 동일 낫방향·치명잔향 노랑/기본색 분리·큐브1~4단계 십자가/완성부분 유지·신발 잔류 중3평타 주먹복귀/원격복원·실제 엘린 평타→유령200치유→양쪽 잔향·체력최대/회복배율0/원격 미러 제외·유령의 다른 치유 수신/잔향 위치고정/복제. 공용 Canvas20상태 렌더 검수. 전체13개 회귀 스크립트 통과·build/docs/check/verify/runtime 구문 및 압축 무결성 확인. 실제 브라우저 플레이 및 두 기기 WebRTC 미검증.

## 무기 잔향·챠크람·백업 및 회복 대상 — 3.0.0-character.136

메이실 재단가위 재설계/실제 치명타 잔향, 타우 강화 치명타 잔향/사선 평행 두 낫 배치, 로온 빙결 성공과 헤브 출혈타격 무기 확장반응을 고정 잔향으로 변경. 슈비134 권총형 전자샷건 복원 후 총구/프레임 접합과 열린 트리거가드 중첩 정리. 리안 돌진백업 개수 제한 제거/6초 보관 유지/300ms 재사용, 넓은 네모 에너지방패/평소24%·공격100%·방어 성공 하늘색·스킬 한바퀴. 카논 타격 스테미나 회복은 소환수/훈련봇 제외. 디라 요리는 보유 이미지 제거/실제 사용 후650ms 고정 잔향만. 큐리는 전부 보라 계열/완성 부분 밝기 강조·평타 잔향/공식 입력 미세모션/반격 한바퀴. 클레아 실제 원형 챠크람, 엘린 고글·수호방패 재설계.

캐릭터 데이터와 공용 순수형상만 조합. 기존 weaponImageEcho/on-hit/onAppliedEffects/after-attack으로 적중·빙결·요리 사용에 연결하고 현재 위치 표본을 고정·확대/페이드·원격복제/은신/사망페이드 유지. PositionMemoryService는 maxCount:null만 무제한, 기존 유한 상한 및 시간만료 유지. 공용 방어 성공 onBlock.modes는 기존 ModeState만 변경·같은 공격 그룹 중복제외. 공식 inputMotion은 정상 처리된 입력에만 기존 ModeState 모션 연결·자연회복 타이머 보존·회피차단/원거리/네트워크재생 중복 제외. 카논 excludedTargetKinds 검사 후 실행당 회복표시로 봇 타격이 플레이어 회복을 소모하지 않음. 큐브 단계 조건/27칸 좌표는 유지하고 색상만 단일계열 밝기로 변경.

무기67 회귀 통과: 실제 치명타 적중/빙결 성공 및 거절/고정잔향과 원격복원/요리 소비 후 잔향·보유 이미지 없음/백업40개·역순소비·6초만료/카논 소환수·봇 다음 플레이어 적중/방어 성공 실제 훅·중복제외·원격색/공식 입력 허용·차단/큐브 단계표본. 공용 Canvas20상태 렌더 확인. 전체13개 회귀 스크립트 통과·build/docs/check/verify/runtime 구문 통과. 실제 브라우저 플레이 및 두 기기 WebRTC 미검증.

## 작업 절차와 기록 규칙
1. 어떤 작업이든 시작하기 전에 이 README를 처음부터 끝까지 정독한다. 이전 대화나 기억만으로 수정하지 않는다.
2. DIVIDE TASKS.md로 파일 역할을 확인하고 PATCH LOG.md에서 최신 버전·완료·미완료·검증 내용을 읽는다. 관련 소스를 확인한 뒤 수정한다.
3. 변경·추가·이동·삭제한 모든 파일의 담당 역할과 선언을 project.json 및 DIVIDE TASKS.md에 반영한다. 기능 책임이 달라졌다면 설명도 반드시 바꾼다. 단순 해시 자동 갱신만으로 책임 설명 갱신을 대체하지 않는다.
4. PATCH LOG.md에 버전, 날짜, 요청/이유, 변경 파일, 사용자에게 보이는 영향, 실제 검증, 미검증/잔여 작업을 기록한다. 과거 기록을 덮어쓰지 않는다. 게임 내 외부 PATCH NOTES와 이 개발 기록은 별개다.
5. `python tools/project.py docs`, `python tools/project.py check`를 실행한다. 수정 범위에 맞는 구문/실행 검증 후 제공한다.
6. 제공하는 압축 파일명은 항상 `Duels.zip`, HTML은 `Duels.html`이다. 이전 `3.1717.html` 파일명 규칙과 단일 HTML 제한은 이번 지시로 대체한다. 버전은 문서/메타데이터로 관리하고 파일명에 날짜·버전을 붙이지 않는다.
7. 유저 캐릭터의 향후 제작 방식은 모듈 선택·값 입력·조합이다. 현재는 그 기능을 추가하지 않는다. 기존 캐릭터 파일은 데이터만 담당하고 공통 실행 기능을 복제하지 않는다. docs/CHARACTER CONTRACT.md를 따른다.

## 실행
Python 3가 필요하다. Windows에서는 START.bat, Linux/macOS에서는 `sh START.sh`를 실행하고 http://localhost:8000/을 연다. 포트 변경은 `python tools/serve.py 8001`.
루트 `graphify-out/`의 분석 결과·캐시는 생성물이므로 역할 등록 검사에서 제외한다. 게임 소스의 등록 누락 및 등록 파일의 실제 누락 검사는 유지한다.
정적 서버/호스팅에서는 먼저 `python tools/project.py build`를 실행한다. runtime.js는 모든 서비스와 캐릭터 데이터를 원래 순서/같은 전역 문맥으로 조립한 생성 결과다. 소스를 고친 뒤 재생성해야 한다. 제공 서버는 요청마다 최신 소스를 조립한다.

## 분할 검수
`python tools/verify.py`는 초기 분할 기준의 HTML 구조, CSS/JS 원문, 실행 순서, 현재 66명 등록, 전체 규칙 이관 및 배포 runtime을 대조한다. 기능을 의도적으로 변경한 이후에는 원본 동일성 검사가 실패할 수 있으므로, 그 변경의 회귀 검사와 구분한다. 문서 최신화 검사(`project.py check`)는 개발용 엄격 검사로 유지한다. 서버 실행은 문서가 오래됐다는 이유만으로 중단하지 않고 안내를 출력한다. 실제 소스 파일 누락은 실행 전에 검사한다. SHA-256 목록은 UTF-8 텍스트의 LF/CRLF 차이를 정규화하므로 Windows 줄바꿈 변환만으로 오래된 문서로 판정하지 않는다. 문서는 개발 작업자가 역할과 변경 기록을 확인한 뒤 갱신하며 서버가 자동으로 덮어쓰지 않는다. 모든 한글 소스·메타데이터는 UTF-8로 읽고 쓴다.

## 상태별 색상·고정 무기·요리 잔향 — 3.0.0-character.135

슈비 권총형 전자샷건은 방향성을 유지하며 길게 모따기한 상부 프레임/집중된 총구/전원부로 변경. 카논 주먹은 기존 실루엣을 다듬고 분리된 위쪽 물결 선 제거. 카논 주먹/밑창은 이동/회전 모션 제거·실제 공격에서120ms100% 불투명 후280ms 동안20%로 복원·제자리 회피 고정 잔향 유지. 클레아는 옆으로 누운 초승달 날의 양 끝/외곽/내측부터 새 형상으로 설계·기존 스킬색/회전 유지. 리안은 곡선 윗면/테두리/중앙 보강대가 있는 단순 방패, 엘린 탐사 고글은 둥근 렌즈/연결대/짧은 밴드로 변경. 메이실 가위 기본각도−0.6rad·기존 여닫기/투척 유지. 디라 요리는 접시 테두리/구운 메인/잎 가니시의 플레이팅으로 재설계·보유 시 정지·실제 사용에서만650ms45% 확대 고정 잔향. 큐리는 실제0~4단계에 섞임/흰 십자가/F2L/OLL/PLL 색상 패턴27칸을 표시.

CFOP 단계별 큐브는54개 면 조각의 회전으로 물리적으로 유효한 색상을 만든 뒤 순수 WEAPON_IMAGE_DEFS 경로로 저장. 십자가는 흰 아래면을 보이도록 시점을 뒤집어 표시, F2L부터는 노란 윗면/초록 앞면/빨강 옆면. 기존 quri-cube-stage의 progress-gte/lt 조건으로 이미지 하나만 선택·원격 진행 상태 사용·사망/잔향은 선택 형상에 고정. imageAlpha의 activityStateKey는 기존 ModeState 전달 시점만 읽어 불투명도 복원. 공용 echo의 선택 imageConfig는 이미 소비한 요리 등 명시한 이미지 하나를 캡처하며 sampleImage로 일반무기 표본과 같은 경로 사용. effect-spawn은 imageConfig와 생성 좌표를 유지해 원격 수신 뒤 주인이 이동해도 원래 위치에 잔향을 생성. 음식 투사체/회복/식재료·스테미나/피해/CC/사거리/모듈 인덱스 및 다른 무기 형상 유지.

전체321 회귀(무기60·구조22) 통과. 공용 Canvas20상태 렌더 검수. 카논6공격20/100/페이드/20%·위치/각도 고정·원격 불투명도; 큐리5단계27칸/흰십자가/아래2층/OLL윗면/PLL옆면/원격/표본고정; 디라 실제 음식 소비 이후에도 요리 단일잔향/정지모션/생성위치/원격복원/만료; 기존 회귀. build/docs/check/verify/runtime 구문·배포 파일 무결성. 실제 브라우저 플레이와 두 기기 WebRTC 미검증.

## 무기 재설계·상태 이미지·가위 관절 — 3.0.0-character.134

슈비 전자식 권총형 샷건의 계단형 프레임/전원부/큰 총구로 재설계. 카논 정면 주먹과 운동화 밑창을 새 윤곽/접지패널로 재설계·타격/발차기 모션 구분·20% 기본알파/제자리회피 잔향 유지. 클레아 두꺼운 초승달을 길게 휘어진 날/중앙 마운트로 재설계·스킬색/회전 유지. 큐리 3면과 각 면3×3격자가 보이는 큐브·공격/투척 시90도 회전. 리안 단순 방패·실제 공격/돌진/귀환 때 스윙. 엘린 유령 없을 때 본체20%, 소환 시60%·수호 방패/탐사 고글을 본체와 유령 모두에 표시·양쪽 칸수 모드게이지 제거·추가 모션 없음. 디라 프라이팬/식재료 얹은 프라이팬/접시 요리 세 상태를 실제 보유 상태에 연동·요리 우선·공격 모션. 메이실 큰 재단가위·실제 공격에서 두 날 여닫기·반격 투척 회전.

무기 형상은 WEAPON_IMAGE_DEFS의 순수 데이터. 공용 parts의 angle/pulseAngle/scaleX/scaleY/pivot를 동일 pose.pulse로 렌더해 가위 관절 움직임을 조합. ModeGearPresentationService.configs는 소환수에는 summonSpec.worldEffectModules만 사용해 본체 이미지 중복 상속을 막으며 conditionTarget:owner로 주인 모드 조건을 읽는다. 엘린 summon.active/inactive와 state.mode-is, 디라 CookingService.syncReady의 기존 state.exists/absent를 사용하며 별도 모드/수치 복제 없음. 모션은 기존 mode.toggle on-delivery/after-attack 조합·선딜 전/실패/미전달 중복을 피한다. 기존 은신/원격 상태/전환효과/사망페이드 공용 경로 유지. 전투 수치/모듈 인덱스/판정 변경 없음.

전체318 회귀(무기57·구조22) 통과. 공용 Canvas24상태 렌더 검수. 큐브3면/경로유한·엘린 유령 유무20/60%/본체와유령 모드일치/원격/칸수제거/무모션·디라 식재료/요리/소비/원격·가위 양쪽 관절/실제공격1회/투척회전/원격·큐브/방패/프라이팬 실제전달 모션·기존 무기 회귀. build/docs/check/verify/runtime 구문·배포 압축 무결성. 실제 브라우저 플레이와 두 기기 WebRTC 미검증.

## 제자리 회피 잔향·각진 샷건·초승달 보강 — 3.0.0-character.133

카논 평타 설명의 넉백 문구 제거. 카논 기본 무기 불투명도20%, 제자리 회피 성립 시650ms 고정 위치 확장/페이드 잔향(캡처 불투명도80%). 이동회피 중 정지 보정도 한 번만 반응. 슈비 권총형 전자샷건 외곽/그립/트리거가드 각도 보강. 클레아 초승달 내측 곡선과 중앙 장착부 추가.

제자리 회피 공용 상태 서비스의 stoppedEffects 데이터로 연출을 생성하고 기존 effect-spawn 원격 복제 사용. 원격 소유자 중복 생성 방지. 잔향 imageAlpha 선택값은 캡처에만 적용하며 기본 무기와 기존 잔향 투명도 유지. 전투 수치 및 판정은 유지.

전체313 회귀(무기52·구조22) 통과. Canvas45상태 렌더 검수. 제자리회피/정지보정/중복방지/원격권한/고정위치/만료/기존잔향 회귀. build/docs/check/verify/runtime 구문 및 압축 무결성 검사. 실제 브라우저 플레이 및 두 기기 WebRTC 미검증.

## 권총형 전자샷건·카논 무기제거·원래 마검선 복원 — 3.0.0-character.132

슈비를 단일 넓은 총구·두꺼운 상부프레임·면 그립/열린 트리거가드·작은 전자패널의 권총형 전자식 샷건으로 변경. 두갈래 산탄포 형상 제거·기존 실제발사 회전 유지. 카논 worldEffectModules/6공격의 무기모션/신발600ms표시상태/잔향 및 미사용 주먹·밑창 공용형상 제거. 뉴 중앙선을131의 직선에서125 파일의 원래 꺾인 경로 M(0,-2.8)→(-.13,-1.7)→(.12,-1.05)→(0,.48)와 선설정으로 복원. 기존 전투 수치/모듈판정 변경 없음.

캐릭터 순수무기 데이터와 공용형상만 수정. 카논의 표시 전용 mode.toggle/state.window/weaponImageEcho만 제거하고 제자리회피/타격/기절/이동 모듈 유지. 뉴 선은 저장된125 배포 형상에서 직접 복원하며 새 좌표를 추정하지 않는다. 기존 무기 투명도/은신/원격/사망페이드 경로 유지.

무기51·구조22 회귀, 공용 Canvas45상태(카논 이미지 없음) 렌더 확인. 카논 표시모듈/형상/실제렌더 없음·원본 전투데이터 보존·뉴 원래선 동일 비교. build/docs/check/verify/runtime 구문·압축548항목 무결성. 실제 게임 브라우저/두 기기 WebRTC 미검증.

## 무기 실루엣 변경·마검선·차징링·클레아 초승달 — 3.0.0-character.131

슈비는 두 갈래 가속 총구/레일과 짧은 후방 프레임을 가진 전자식 산탄포로 실루엣 변경·발사 회전 유지. 카논은 정면 건틀릿과 굵은 접지 패널이 있는 전투화 밑창으로 새 설계·기존600ms신발/공격 고정잔향 유지. 뉴 마검 날 중앙 세로선 복원. 시로 flashAfterFirstLayer 옵션을 실제 게이지 렌더와 공용 링 공간계산에 연결해400ms 첫 단계부터 점선링·800ms 두번째 단계 색으로 전환. 클레아 후면에 두꺼운 단일면 초승달 추가·달 그림자 활성 중 하늘색 계열로 변화·만료/중도종료 즉시 복원·평타는 실제발사당 회전1회/쌍탄 중복제외·반격은 실제 이동공격 시작 시 회전·스킬은 색만 변화.

ChargedAttackService.flashReady/hasChargeFlash가 gauge.layers/flashAfterFirstLayer/maxChargeFlash를 기준으로 점선링 표시 임계값을 결정하며 EntityRingLayoutService가 동일 판정을 사용한다. 기존 isFull은 완전충전 의미 유지. 공용 weaponImage moon-crescent 형상과 state.exists activeOnly activityColors/기존ModeState 회전만 조합·클레아 스킬 지속시간을 복사하지 않고 실제 달 그림자 상태를 참조. 원격 상태/은신/사망페이드/60% 기본알파 재사용. 새로운 캐릭터 전용 렌더/전투모듈/네트워크패킷 없음·전투 수치 변경 없음.

전체313회귀(무기52), 공용 Canvas45상태 렌더 확인. 시로399/400/600/800ms 실제 점선그리기·첫단계 공간확보/완전충전판정 유지, 클레아 실제스킬 상태/5000ms 종료/중도해제/원격 색·평타/쌍탄1회 회전·공용형상, 기존 회귀. build/docs/check/verify/runtime 구문. 실제 게임 브라우저/두 기기 WebRTC 미검증.

## 각진 슈비·카논 재설계/잔향·낙뢰별 색 반응 — 3.0.0-character.130

슈비를 직선/모따기 위주의 계단형 총열·각진 두꺼운 총구/프레임·기울어진 면 그립·사각 전원부로 재설계·원형 패널/곡선 몸통 제거. 카논 정면 주먹은 높이가 다른4손가락 마디·접힌 손가락선·옆 엄지·좁은 손목으로 재설계, 밑창은 둥근 발끝/좁아지는 중간/뒤꿈치·지그재그 접지패턴으로 재설계. 모든 실제 공격에420ms/28% 확장의 작은 무기 잔향·스킬은 신발표본·생성점 고정/공용만료/기본 빨간 원 없음. 루네프 노랑색은 첫발만 반응하던 것을 실제 낙뢰3회 각각에서 다시 시작하며200ms 유지/400ms 색복원 페이드 유지. 스야 날의 기능적인 중앙 연결선 복원·무광 단일날 색/서리외곽/회전 유지.

mode.toggle when:on-delivery everyDelivery:true는 각 실제 범위/투사체 전달마다 해당 모드의 changedAt/turns를 갱신한다. 미지정은 기존 실행당1회·산탄/반복 중복 제외 동작 유지. 루네프 번개색 상태에만 적용하고 책 사용모션은1회 유지·기존 ModeState 원격복원/색페이드 재사용. 카논은 effect.spawn weaponImageEcho after-attack을 기존 공격 성공 경로에 조합·state.window600ms 후 신발/주먹과 해당표본 자동선택. 기존 무기 잔향 위치고정/은신/복제/만료/clearAll 경로 재사용·새 캐릭터 ID 분기/모듈/네트워크 패킷 없음. 전투 수치/판정 변경 없음.

전체311회귀(무기50), 공용 Canvas43상태 렌더 확인. 실제 공용 범위공격 스케줄로0/350/700ms 낙뢰 각각의 책색 재반응/모션1회/3전달/원격/페이드종료, 카논6공격 주먹/신발 잔향표본·생성점 고정/JSON복원·기본FX원없음, 스야 중앙선/단일면과 기존 회귀. build/docs/check/verify/runtime 구문. 실제 게임 브라우저/두 기기 WebRTC 미검증.

## 무기 재설계·기본 원 제거·책 페이드·카논 — 3.0.0-character.129

스야 서리대낫 날의 밝은 분할 면2개/연결선을 제거하고 단일 무광색 날로 변경·서리 외곽/축장식/회전 유지. 슈비는 짧고 넓은 전자총열·둥근 후면·원형 전원부·두꺼운 총구와 곡선 면 그립/열린 트리거가드로 새 거대권총 설계·기존 실제발사 반시계 회전 유지. 샤베트 빙결 시 빨간 확장 원의 실제 원인은 weaponImageEcho가 Training.fx 기본 fallback 빨간 원에 진입하는 경로였다. 전용 무기 renderer에서 이미 처리된 Echo/Pulse를 일반 FX그리기 루프에서 제외해 기본 원을 제거. 기존 피격 링 제외 옵션은 HitContactFeedbackService에도 연결하여 원격 contact 경로 일치. 타우3충전은 전기선/글로우 대신 두 낫을 노랑 계열로만 변경·소모 후 원래색 복원. 루네프4마법 책 색은200ms 유지 후400ms 면/윤곽 모두 원래색으로 페이드. 카논 정면 맨주먹 이미지 추가·두 RMB 스킬 실제 사용 후600ms 신발바닥으로 표시 후 주먹 복원·평타/반격 실제 전달에 공용 타격모션.

공용 activityTint는 state changedAt 기반 duration/fadeMs와 Trigger 조건 기반 지속색을 지원하며 mixColor로 기존 면색/마법 계열과 기본/활성 윤곽을 보간. 표본 tintAmount도 캡처해 잔향/사망 중간색 고정. 카논은 기존 mode.toggle on-delivery·state.window after-attack·state.exists/absent activeOnly:true·TimedActionState 원격복원 조합이며 캐릭터 전용 렌더/새 모듈/패킷 없음. 무기제어 Echo/Pulse는 일반 FX fallback을 사용하지 않고 기존 수명/복제/clearAll과 공용무기 렌더만 사용. 피해/CC/사거리/스테미나/탄속 변경 없음.

전체309회귀(무기48), 공용 Canvas41상태 렌더 확인. 실제 Training FX루프 Echo/Pulse 원 미출력/기존 피격 링 유지, 실제 피해 바인딩+contact 빙결 링제외, 책200/400/600ms 면·윤곽 페이드/중간 사망색 캡처, 타우 노랑/소모/원격/전기선없음, 카논 두스킬599/600ms/연속갱신/원격/실패/공용형상. build/docs/check/verify/runtime 구문. 실제 게임 브라우저/두 기기 WebRTC 미검증.

## 무기 색 변화·완충 스파크·잔향 고정 — 3.0.0-character.128

슈비를 각진 두꺼운 슬라이드/짧은 대형 총구·기울어진 면 그립·열린 트리거 가드·통합 전원 패널의 전자식 거대권총으로 재설계. 실제발사 반시계 회전 유지. 루네프는 실제 화염/얼음/번개/바람 실행 후600ms 책 전체를 해당 빨강/하늘색/노랑/초록 계열로 변경 후 복원. 선택 대기와 후속 폭발은 색 재발동 제외. 샤베트 빙결 평타/반격의 공통 피격 링 제거·스킬 분쇄의 기존 하늘색/밝은 링은 유지. 눈결정 잔향은 생성 위치·크기·각도·사용모션 표본에 고정되어 확대/페이드만 하며 이동/회전/크기 변경을 따라가지 않는다. 타우 스파크3충전 동안 양쪽 낫날에 짧은 전기선 점멸·소모 후 제거. 공용 기본 불투명도72→60%, 샤베트 평상시48→40%. 재장전 비율/사용 중 선명해지는 표시 유지.

공용 weaponImage activityColors는 mode.toggle on-delivery의 changedAt을 읽어 가장 최근 마법 색만 수명 내 적용. 기존 ModeState serialize/applyRemote 재사용·공용 tintedFill로 기존 명암을 유지해 해당 계열로 변환. sparkConditions는 기존 Trigger 조건 평가, WEAPON_IMAGE_DEFS.sparks는 순수 경로 목록. 사망/잔향 표본은 활성색/스파크까지 캡처. drawEchoes는 생성 좌표와 현재 좌표의 차이를 먼저 적용 후 표본 Entity/모션으로 렌더하여 생성점 고정. presentation.suppressHitImpactRing 옵션은 공통 피해 바인딩에서만 기본 피격 링을 제외·게임플레이 영향 없음. 캐릭터 ID 분기/새 전투 모듈/패킷 없음. 피해·CC·사거리·탄속·스테미나 변경 없음.

전체306회귀(무기45), 공용 Canvas38상태 렌더 확인. 잔향 이동/회전/크기 변경 후 위치·표본 고정, 루네프4마법색600ms/최신색/원격/사망 표본, 타우2충전/3충전/소모/원격, 실제 damage-applied 바인딩의 빙결 링 제외/기존 링 유지. build/docs/check/verify/runtime 구문. 실제 게임 브라우저/두 기기 WebRTC 미검증.

## 눈결정 잔향·책 이미지·중앙선 복원 — 3.0.0-character.127

슈비 전자식 거대권총을 둥근 후면/두꺼운 슬라이드·총구/곡선 그립/열린 트리거 가드/단순 전자 패널로 재설계. 기존 실제발사 반시계 회전 유지. 레이카 일반/가호 대검과 헤브 작살의 날 중앙선 복원: 이전 무광 정리에서 기능적인 중앙선까지 제거했던 것을 교정한다. 샤베트 눈결정 scale2.3→1.955(15% 축소), 빙결 성공/빙결된 적 분쇄 타격에서 기본 무기 확대 반응 대신 눈결정 표본이650ms 동안1→1.55배 퍼지고 알파가 줄어드는 잔향. 빙결 성공 contractingPullRing 점선 링 제거·분쇄의 기존 확산/해제 링은 유지. 루네프 후면 열린 spellbook 이미지·보라 계열 표지/페이지·중앙 책등·책갈피·글줄 추가. 실제 평타/연쇄/화염구/얼음/번개/반격 실행 시480ms 책이 떠오르고 기울어지며 공용 leaf 페이지가 넘어갔다 복원. 선택 윈도 대기와 후속 화염구 폭발은 책 모션 제외·반복 범위는 실행당1회.

weaponImageEcho는 기존 effect.spawn 순수 시각효과. EffectSpawnService 생성과 기존 effect-spawn 복원에서 owner targetEntityId로 실제 장착무기의 종류/각도/pose/알파 표본을 캡처한다. 공용 ModeGearPresentationService.drawEchoes가 본체 뒤에 확대/페이드하고 기본 무기 크기는 바꾸지 않는다. 같은 Entity 표시/은신 알파 적용·최대8잔향/수명만료/clearAll 정리. 별도 전투 모드나 캐릭터 ID 분기/새 네트워크 패킷 없음. 책 leaf는 순수 형상 옵션이며 공용 pose.pulse로만 페이지 경로를 움직인다. 전투 수치/판정/CC 지속시간 변경 없음.

전체302회귀(무기41), 공용 Canvas33상태, 실제 진행형 평타 빙결→잔향 생성/점선 링 없음·확대와 알파감소/기본무기 크기 유지·JSON 효과 복원 ownerID·만료/clearAll, 루네프6공격 실제전달1회/원격/페이지 렌더·선택대기/후속폭발 제외·15%축소. build/docs/check/verify/runtime 구문. 실제 게임 브라우저/두 기기 WebRTC 미검증.

## 무기 무광/투명도·타우/슈비 재설계·빙결/출혈 무기 반응 — 3.0.0-character.126

타우 손잡이 대각 사슬11개→5개로 간격 확대·낫날을 단일 면의 각진 후크날로 재설계·왼쪽 반시계/오른쪽 시계로 다시 반전. 슈비는 개머리판/긴 레일 샷건에서 큰 슬라이드/총구·두꺼운 그립·트리거 가드·전자 패널이 있는 거대 권총형으로 변경하고 인투 산탄총처럼 실제발사 시 반시계1회 회전350ms. 장착 무기 기본 알파85→72%, 기존 개별 반투명/재장전 비율은 유지. 검/마검/작살의 긴 베벨선을 제거·눈결정 면을 한 색으로 통일·타우 광택 면 제거. 스야 서리대낫 형상/색/빙면은 그대로 유지한다. 샤베트 빙결적 타격 연출은 분쇄에만 남기고 링190→300ms/최대반경34→48. 빙결성공 수축 링 반경48→68/300→420ms/선3으로 보강. 빙결 부여 및 빙결 적 스킬 타격에 자기 무기 이미지가16% 확대되고 선명해졌다가500ms 안에 복원되는 공용반응 추가. 로온은 빙수 게이지 완성/반격으로 실제 빙결시킨 경우 같은 무기 반응. 헤브는 기존 피의발자취 유효 출혈타격마다 작살 무기 반응·기존 대상 링/회복 및 소환수/봇/DOT 제외 유지.

weaponImagePulse는 effect.spawn의 순수 시각효과로 target:source를 사용해 공격자 무기 ID를 targetEntityId에 보존한다. EffectSpawnService 생성/기존 effect-spawn 복원에서 ModeGearPresentationService.react가 짧은 시각 상태만 갱신하고 렌더가 확대/알파반응을 읽는다. 별도 전투 모드/캐릭터 ID 분기/네트워크 패킷 없음. 피격자 권위로 보낸 효과도 원래 공격자 ID를 유지하여 해당 무기만 반응한다. 상태 성공 onAppliedEffects 공용 경로를 state.progress.onFull에도 연결해 실제 CC 성공에서만 실행하며 status.apply 성공도 같은 함수 사용. 거절/미적중에는 무기 반응 없음. 시간만료/clearAll에서 정리. 기존 전투 수치/모듈 판정/CC시간 변경 없음.

검증: 전체301회귀(무기40), 공용 Canvas31상태, 실제 EffectSpawnService 진행형 평타→빙결→링/무기반응 생성·JSON 효과 복원/원래 공격자ID·확대 렌더/시간 만료/clearAll, 로온 게이지 완성 성공/실패, 헤브 출혈당 반응과 제외조건, 샤베트 스킬만 빙결타격 연출, 슈비 반시계 발사1회/원격, build/docs/check/verify/runtime 구문. 실제 게임 브라우저/두 기기 WebRTC 미검증.

## 샤베트 눈결정/빙결 연출·슈비 전자식 샷건 — 3.0.0-character.125

샤베트 후면에6방향 눈결정 snow-crystal 추가. 평소 반투명48%, 실제 평타/분쇄/반격 공격 시60도 회전하며 선명해진 뒤 복원. 평타 윈도 시작에는 모션이 없고 실제 progressRect가 생성되는 normal/frozen 해결 시 after-attack으로 시작한다. 실제 빙결 부여 성공에는 기존 contractingPullRing 하늘색 수축 링300ms, 피격 직전 빙결된 적에게 매 타격 시 hitImpactRing 밝은 확산 링190ms. 기존 분쇄 빙결해제 링300ms는 유지하며 상대에게도 표시한다. 슈비 electronic-shotgun 형상은 각진 에너지 셀/상하 레일/두꺼운 총구/하부 전원부와 붉은 계열 면·밝은 윤곽. 실제 평타/반동샷/반격 발사 시 공통420ms 반동/복원·산탄은 공격당1회. 기존 무기와 같은 은신/원격 모드 복원/사망 페이드 경로를 사용한다. 피해/CC 지속시간/스테미나/사거리/탄속/판정 변경 없음.

공용 effect.spawn presentationAuthority:target은 피격자 시뮬레이션 권위에서만 생성하고 기존 effect-spawn 패킷을 피격자 ID로 복제한다. 기본 공격자 권위는 그대로다. status.apply onAppliedEffects는 실제 apply 성공 뒤 기존 effect.spawn만 실행하므로 거절된 CC/미적중/회피에서는 빙결 성공 연출이 없다. 공격자/관전자 미러는 중복 생성하지 않는다. target.status-active-before-hit 공용 조건으로 분쇄가 상태를 지운 뒤에도 해당 타격의 빙결 타격 연출을 유지한다. 캐릭터 ID 분기/새 모듈 type/전용 렌더/새 네트워크 패킷 없음.

검증: 전체299회귀(무기38), 실제 공용 Canvas28상태 렌더, 빙결 성공/실패·피격 전 상태·분쇄 후 해제·두 대상/매 타격·온라인 피격자 권위와 replay/공격자 효과 불변·산탄1회 모션/원격 복원·build/docs/check/verify/runtime 구문. 실제 게임 브라우저 및 두 기기 WebRTC 미검증.

## 타우 사슬낫/회전 반전·로온 멜론 색 — 3.0.0-character.124

타우의 왼쪽 낫은 시계방향(+2π), 오른쪽 낫은 반시계방향(-2π)으로 반전. 각 낫의 독립 기준점/실제 공격 시점/공유 모드 snapshot은 유지한다. 낫날을 연속 곡선의 초승달 절삭날과 안쪽 면으로 재설계하고, 손잡이 목 아래부터 끝마개까지11개의 대각선 사슬 링크를 감았다. 로온 조각 멜론의 껍질/과육/씨앗과 윤곽 기준색만 짙은 녹색/올리브 계열로 변경해 밝은 캐릭터 본체와 구별한다. 멜론 빙수 이미지·캐릭터 색·전투 수치·장판 전환·사망 페이드는 유지한다.
검증: 전체294회귀(무기33), 실제 공용 Canvas24상태 렌더, build/docs/check/verify/runtime 구문. 게임 브라우저 및 두 기기 WebRTC는 미검증. 아래는 이전 버전 기록이다.

## 서리 대낫/감긴 사슬·사망 무기 페이드·로온 멜론 — 3.0.0-character.123

타우의 늘어진 사슬/추를 제거하고 손잡이에5회 감긴 사슬 형태로 교체·각 낫 반대방향 독립회전 유지. 스야는 서리 결정이 솟은 각진 등선·큰 곡선 절삭날·청색 얼음 면/결정 축/끝장식으로 대낫 재설계·감긴 그립 없음·오른쪽 날/시계회전 유지. 반 작은스패너 scale1.5→2(33.3% 확대), 큰스패너2.73 유지. 로온 후면 melon-slice/melon-slush 공용형상 추가·field.exists activeOnly:true로 실제4초 빙수지대 중 빙수·없음/효과종료/afterlife/rewardOnly에서 조각멜론·기존5초 잔류 스킬차단 조건은 유지. 기존 mode.toggle on-delivery로 실제 평타/스킬/반격 투척 모션. 모든 장착무기는 죽기직전 종류/회전/차징/투명도를 캡처하고 사망점에160ms 유지 뒤1600ms 선형 페이드. HealthService는 실제 사망/상태리셋 전에 캡처·Presentation.deathLaunch의 실제사망/온라인confirmed에서만 표시·부활대체 연출 제외. 원격은 마지막 실제표시 샘플 사용·미노출 알파0 무기는 미표시. ModeGearPresentationService 공용 prepass가 죽은본체/UI 없이 무기만 그리고 만료삭제·중복확정 미재시작·새사망 교체·EffectSpawnService.clearAll에서 전체정리. 잔류샘플은 독립 최소 Entity/고정pose이며 게임상태/네트워크를 새로 만들지 않음. 페이드 시 글로우 알파도 감소해 그림자가 남는 문제 방지.
전체294회귀·Canvas24상태·build/docs/check/verify/runtime 구문 통과. 실제 게임 브라우저/두 기기 WebRTC 미검증.

### 공용 옵션 추가

- field.exists activeOnly:true : 실제 activeDuration 안의 장판만 참. 미지정 시 기존 endsAt까지의 존재 판정 유지. rewardOnly/afterlife 제외는 동일.
- 무기 사망 연출은 공통 ModeGearPresentationService의 표본/잔류 렌더를 사용한다. 캐릭터별 사망 이팩트나 별도 네트워크 패킷을 만들지 않는다.

## 낫 방향/독립 회전·파괴 후 작은 스패너 — 3.0.0-character.122

마지막 정정에 따라 스야 낫은121의 날/막대 형상을 좌우반전·기울기 반전(angle+.25)하고 시계방향2π로 회전. 낫의 별도 그립/감김선 제거. 타우 날을 각진 등선/안쪽 절삭곡선으로 새로 설계·막대는 감김없이 단순화·사슬은 더 큰6링크/추. 합쳐진 crossed-chain-scythes를 제거하고 chain-scythe-left/right의 별도 worldEffectModules로 분리. 같은 실제공격1회 모드snapshot을 왼쪽-2π/오른쪽+2π로 각각 해석·각 이미지의 기준점에서 독립 회전. 반은 내구도0에서 small-wrench 후면 이미지·내구도1이상 큰 wrench. 초기800 fallback으로 생성 직후 중복/작은 무기 오표시 방지. 작은 스패너는 큰 것보다 작은 scale1.5/한쪽 턱·둥근 끝이며 lmbThrown 실제발사에 기존 on-delivery 회전 추가. 기존 은신/전환효과/밝은윤곽/원격모드/내구도 복제를 그대로 사용. 새 실행서비스/렌더분기/모듈type 없음.
전체289회귀·Canvas19상태·build/docs/check/verify/runtime 구문 검사 통과. 실제 게임 브라우저/두 기기 WebRTC 미검증.

## 대검 형상 통일·작살 투사체·권총 반동·서리/사슬낫 — 3.0.0-character.121

레이카 가호 전후 대검의 좌표/경로/장식을 동일하게 맞추고 태양 장식을 원판과4개의 짧은 빛살로 단순화. 가호 하늘색 계열 면/밝은선/glow5 유지·가호 전용 큰 원/검날 마름모 장식 제거. 헤브 평타/스킬의 기존 weapon-projectile kind에 실제 공용 anchor-cross style을 연결해 일반 탄환 fallback을 수정. 반경14/18·피해/출혈/탄속/사거리/관통 유지·연결선 없음. 인투 권총은 기존 모드 상태를 motionStateKey로 읽어 시로와 동일한420ms 반동/복원 모션·산탄총/저격총 반시계 회전과 재장전 투명도 유지. 스야 서리 대낫과 타우 교차 사슬낫2개/체인/추의 순수 형상을 WEAPON_IMAGE_DEFS에 추가·공용 weaponImage로 후면 표시. 실제 공격 on-delivery의 mode.toggle로 스야 평타/반격 및 타우 일반/충전평타/스킬/반격 회전·선딜 대기 미발동. 기존 모듈/ModeState/은신/전환효과/원격snapshot 재사용·캐릭터 전용 실행/그리기/네트워크 코드 없음.
전체286회귀·Canvas16상태·build/docs/check/verify/runtime 구문 검사 통과. 실제 게임 브라우저/두 기기 WebRTC 미검증.

## 실제 공격 시점 무기 모션·윤곽/손잡이·오른쪽 변환탄 — 3.0.0-character.120
장착 무기의 mode.toggle을 선행 예약의 after-attack 대신 실제 투사체 생성/범위 실행의 on-delivery로 이전. 공통 AttackModuleService.onDelivery와 실행 effectKey로 첫 실제 전달에서1회 모션·산탄/반복 중복 제외·선딜 취소/사망은 미발동. AreaAttackService.execute/ProjectileService.spawn 실제 전달 경로가 실행하며 기존 Counter/Ability 선딜/원격 commit/ModeState snapshot 사용. 직접 전달 없는 시로 반격 점프 시작은 after-attack 유지·최고점 화살은 실제 생성 시 추가 모션. 레이카 확대 시 선도 배율 증가하던 문제를 공용 외곽1.8px/내부1.35px 상한으로 수정·가호 glow10→5. 모든 윤곽을 캐릭터/무기색+흰색65%의 밝은 계열로 통일. 뉴/레이카 손잡이를 면이 있는 그립·4줄 감김·끝마개로 교체·기존 작은 끝 장식 제거. 헤브 작살은 사용자가 선호한117 형상을 복원 후 날/축 비율과 면 그립/5줄 감김 정리. 인투 변환탄 강조를 남은 활성 탄창의 오른쪽부터 채움(highlightFrom:right), 개수/누적/소모/재장전 유지. 전체282회귀·build/docs/check/verify/runtime 구문 통과. Canvas12상태 확인. 실제 게임 브라우저/두 기기 WebRTC 미검증.

### 공용 실행 옵션 목록 추가

- mode.toggle when:on-delivery : 실제 투사체 생성/범위 공격 실행 시 Trigger event attack.delivery 조건을 평가하고 실행당 한 번 모드를 변경한다. 선딜 대기·취소에서는 변경하지 않는다.
- gauge.segmented highlightFrom:right : count 모드에서 남아 있는 활성 칸의 오른쪽부터 highlightCount 개수만 강조한다. 미지정 left 기존 동작 유지.

## 헤브 항시 대상 제한·사이엔 처치 충전 — 3.0.0-character.119
헤브 피의 발자취 Trigger에 target.kind-not-in kinds:[summon,trainingBot]를 추가하여 출혈 소환수/훈련 봇 직접 타격의 스테미나 회복과 hitImpactRing 모두 제외. 플레이어/더미 회복35%·DOT/피해0 제외 정책 유지, 항시 설명에 소환수·봇 제외 명시. 사이엔 killRewardProgress의 절격 전용 attackIds 제한 제거·모든 공격의 적 처치에서 격 최대8 충전/절격 활성화. ALWAYS 격의 차이 설명을 “적 처치 또는 격 최대치 시 절격 활성화”로 변경하고 절격 설명의 처치 최대 충전 중복 문구 제거. 기존 CharacterKillProgressService/처치·온라인 확정 이벤트/ProgressState snapshot 재사용. 아군/자신/소환수 처치 제외와 기존 사망방지 치명타 처리 유지. 새 실행 모듈/캐릭터ID 분기 없음. 전체279회귀·build/docs/check/verify/runtime 구문 통과. 실제 브라우저/두 기기 WebRTC 미검증.

### Trigger 사용 가능 목록 추가 — 3.0.0-character.119

- target.kind-not-in { kinds } : Trigger 대상의 Entity kind가 목록에 없을 때 참. 대상이 없거나 kinds가 배열이 아니면 거짓. 소환수/훈련 봇 등 조건별 제외를 공용 데이터로 정의한다.

## 기존 무기 형상 복원·시로 활·변환탄 칸별 표시 — 3.0.0-character.118
시로 활을 폭이 좁고 끝이 뾰족한 날렵한 곡선으로 조정·차징 화살 미표시 유지. 반격 counterArrow 실제 발사(점프 최고점)에도 기존 mode.toggle siro-weapon-motion을 실행하여 점프 시작/화살 발사에 각각 모션. 인투 총3종·뉴/레이카 검·헤브 작살·반 양쪽 턱 스패너·지오핀 기어의 .116 형상/팔레트를 공용 WEAPON_IMAGE_DEFS에 복원. 뉴/레이카 손잡이 폭.23→.16·끝 장식62% 크기 및 낮은 대비, 레이카 확대1.85와 가호 하늘색 유지. 단색 강제 규칙 철회·같은 계열 명암/장식색 허용, 공용 weaponImage/모션/재장전 반투명 구조 유지. 인투 기존12칸 탄창은 남은 변환탄 수만큼만 앞쪽 활성 칸을 하늘색, 나머지는 기존 색. 반격4발 누적/실제발사1발 소비/재장전 잔량 유지/RMB 강제복귀 유지. gauge.segmented 공용 highlightCountRef/highlightColor를 추가하고 색 변형은 렌더 인자로 전달해 프레임마다 segment 배열을 복제하지 않음. 전체274회귀 및 build/docs/check/verify/runtime 구문 통과. 실제 Canvas12상태 확인. 실제 게임 브라우저/두 기기 WebRTC 미검증.

## 공용 무기 디자인·인투 누적 탄환·레이카 미리보기 — 3.0.0-character.117
검·활·작살·총·스패너·기어의 월드 무기 이미지를 effect.spawn renderType:weaponImage와 WEAPON_IMAGE_DEFS 목록으로 통합. 단색 면과 동일 색 계열의 밝은 윤곽/내부선 사용. 레이카 대검 scale1.25→1.85, 가호 하늘색/회전/장식 유지. 시로 활 시위 당김 유지·차징 화살 제거·420ms 큰 발사/복원 모션, 헤브 작살480ms 투척/회수 모션. 공용 alphaVariants로 인투 재장전 동안 투명도28%, 종료 즉시 원복. 인투 별도4칸 저격 탄창 제거·기존12칸 탄창 전체 하늘색, 저격 발사도 일반 탄창1 소모. 반격마다 변환탄4발 추가(최초 반격 탄 포함)·누적·재장전 후 잔량 유지·RMB 강제복귀 시 폐기. ProgressStateService의 선택형 growMax로 유한 상한을 필요한 만큼 확장해 기존 JSON snapshot 재사용. 레이카 일반 RMB 선딜 미리보기에 requireResource:true, 공통 previewReady가 실제 증강/스테미나 할인/체력 대체 비용을 확인하고 부족하면 후속 잠금까지 중단. 캐릭터ID 실행 예외·새 gameplay 모듈 type 없음. 전체270회귀 및 build/docs/check/verify/runtime 구문 통과. 실제 Canvas12개 상태 확인; 실제 게임 브라우저/두 기기 WebRTC 미검증.

앞으로 월드 무기 이미지는 `docs/WEAPON IMAGE GUIDE.md`의 공용 목록/모듈을 사용한다. 무기별 기존 형상을 유지하고 같은 색 계열의 면/윤곽/장식 색과 명암을 사용할 수 있다. 단색만 강제하지 않는다. 재장전·비활성 등 반투명 연출은 공용 `alphaVariants`로 정의한다.

## 헤브·인투·무기 표시와 페이즈 설명 — 3.0.0-character.116
헤브 반격은 delivery.range-projectile.expireAtRange:false로 맵 경계까지 이동하고 rehitInterval1000으로 대상별1초 재타격. 출혈 모듈 제거·movement.neutralize-knockback(84/10)으로 교체. 출혈 중인 적에게 직접 피해를 줄 때 기존 hitImpactRing240ms를 대상 위치에 매 타격 표시·비출혈/DOT/피해0 제외. 인투 반격 저격총은 시간4초 대신 독립 progress 탄창4발(최초 반격 탄 포함)로 변경·일반 탄창 보존·4발 후 이전 권총/산탄총 복귀·RMB 강제 복귀 유지·저격 탄창4칸 하늘색. 레이카 검 평상시 표시·가호 시 #38bdf8 하늘색 및 광택/장식 강화·기존 회전 유지. 페이즈 저체력 강화 설명을 ALWAYS 불굴의 의지로 분리. 시로 활/헤브 작살은 기존 effect.spawn 월드 장식의 weaponSilhouette 스타일로 표시·mode.toggle 공격 모션 및 시로 charged-attack-state 시위 당김. 새 모듈 type/캐릭터ID 실행 예외 없음. 기존 CharacterTriggerEffectService에 effect.spawn 처리 및 ModeGearPresentationService에 범용 무기 스타일/팔레트/모션 옵션 확장. 전체265회귀 및 build/docs/check/verify/runtime 구문 통과. Canvas 무기 표시 확인, 실제 게임 브라우저/두 기기 WebRTC 미검증.

## 헤브 평타 비용 — 3.0.0-character.115
헤브 평타 작살 스테미나 소모량150→250. AttackSpec.cost 단일 원본을 공통 소비/설명 경로가 참조한다. 순수 데이터 수치 변경이며 신규 모듈 없음. 헤브12회귀 및 build/docs/check/verify/runtime 구문 통과. 실제 브라우저/온라인 실전 미검증.

## 헤브 출혈·회복·반격 크기/탄속 — 3.0.0-character.114
헤브의 모든 공격 출혈 지속시간4000→1000ms(bleedDuration 단일 원본), 피의 발자취 최대 스테미나 회복50→35%. 반격 delivery.range-projectile 탄속16→2(기존의1/8,87.5% 감소), 반경100→300(직경200→600,가로/세로3배). 크기는 공통 렌더와 충돌이 같은 모듈 반경을 참조. 기존 사거리750/피해350/적·벽 관통 유지. 새 모듈·캐릭터ID 실행 예외 없음. 헤브12·구조22회귀 및 build/docs/check/verify/runtime 구문 통과. 실제 브라우저 시각/온라인 실전 미검증.

## 헤브 추가·시로 탄퍼짐 축소 — 3.0.0-character.113
시로 1/2단계 산탄 전체각0.24/0.48→0.08/0.16rad(기존의1/3),400/800ms 고정 단계 유지. 헤브(hab) 대양의 선장 추가: HP1300/빠름4.25/고유 갈색#9a6848/조건형 중거리 암살자. 출혈 대상 직접 타격마다 최대 스테미나50% 회복·출혈 DOT/피해0 제외. 작살200/650, 관통 추진 작살250/650 및 넉백180. 반격은 적/벽 관통 대형 범위 투사체350/750/반경100. 반격 공통 CC 규칙에 따라 출혈4초 추가. 미지정 수치 초안은 docs/HAB.md. 기존 Trigger/resource.restore/status.apply/투사체/넉백/반격 모듈만 조합, 캐릭터ID 실행 분기·신규 모듈 없음. 공통 확정 피해 패킷에 피격 순간 활성 상태 목록을 전달하고 target.status-active는 해당 snapshot을 우선하여 첫 출혈 타격과 기존 출혈 타격의 온라인 회복 조건을 일치. 전체253회귀(헤브12/시로21) 및 build/docs/check/verify/runtime 구문 통과. 실제 브라우저 시각/두 기기 WebRTC 미검증.

## 시로 고정 단계 발사 구성 — 3.0.0-character.112
사용자 실화면 연속 확대 보고에 따라 시로 차징의 연속 pelletCount/spread 및steps 설정 제거. charge.stages의 고정 모듈 구성으로 단발1발/0rad,1단계2발/0.24rad,2단계3발/0.48rad 직접 선택.400/800ms에서만 구성 전환. 기존 fullSpec을 다단계 선택형 목록으로 확장·캐릭터ID 실행 분기 없음. 기존 .111 자동검사에서는 단계 고정이 확인되어 실화면 원인은 미재현; 화면 수정 성공을 단정하지 않음. 모든1ms진행점/실제발사/미리보기 포함 시로21·전체241회귀 및 build/docs/check/verify/runtime 구문 통과. 실제 브라우저/온라인 미검증.

## 시로 단계 고정 탄퍼짐·사거리 — 3.0.0-character.111
시로 차징 탄퍼짐을 연속 증가에서 단계별 고정으로 정정:400ms미만 단발/미리보기 없음,400~799ms2발/전체각0.24rad 고정,800ms이상3발/전체각0.48rad 고정. 기존 lerp의 선택형 steps2를 사용하여 같은 단계에서 실제 발사각/미리보기 폭 불변. 조준 방향 추적은 유지. 평타/스킬 투사체 사거리 모두800. 비용150/250/350 및스킬400·화염25/500ms 유지. 전체240회귀 및 build/docs/check/verify/runtime 구문 통과. 실제 브라우저/온라인 미검증.

## 시로 난이도 — 3.0.0-character.110
시로 난이도4→1. 전투 수치/동작 변경 없음. 데이터 값 및 build/docs/check/verify/runtime 구문 검사 통과.

## 시로 차징 탄퍼짐·미리보기 — 3.0.0-character.109
시로 차징 산탄각을 charge.spread 0→0.48rad로 연속 증가: 400ms1단계0.24rad,800ms2단계0.48rad. 실제 투사체와 미리보기는 동일 dynamicSpec 사용. 일반 클릭 및400ms미만은 미리보기 없음, 기존 previewAtFull로 진행도1부터 경로 표시. 백드래프트 비용500→400. 평타150/250/350·화염25/500ms 및 기존 피해/점프 유지. 기존 charge 보간의 선택형 spread 확장·새 모듈/캐릭터ID 예외 없음. 전체240회귀·build/docs/check/verify/runtime 구문 통과. 실제 브라우저/온라인 시각 미검증.

## 시로 화염·평타 비용 — 3.0.0-character.108
시로 평타/차징 평타·스킬 폭발·반격 화살 비의 화염을 기존 status.apply.data.flat/interval로500ms당25(초당50)로 변경. burnTickDamage25/burnTickInterval500 원본을 모든 화염 모듈이 참조하며 다른 캐릭터의 공통 화염값은 유지. 평타 해제 비용 단발150/400ms2발250/800ms3발350. 홀드 중 무소모·발사 순간 단계 비용 및 설명 참조 유지. 시로20회귀·build/docs/check/verify/runtime 구문 통과. 실제 브라우저/온라인 미검증.

## 시로 차징·산탄·점프 수정 — 3.0.0-character.107
시로 평타 탄당100/일반 산탄(동일 적 다중 적중 가능), 스킬 폭발200. 차징400ms 2발/800ms 3발, 홀드 중 소모 없이 발사 시100/150/200(증강 비용 배율 적용), 단계 비용 부족 시 무소모 미발사 및 상태 정리. 단발/홀드 비용 설명 분리. previewProjectilePaths로 실제1/2/3발 경로·최신 조준을 즉시 표시. 반격 미리보기는 점프 사거리 대신 출발지 화살 비 반경150/벽 차단 원. 점프높이70→140/시간500→700ms, apexHold0.2로 최고점140ms 체류 후 하강·350ms에 출발지 화살 발사. 설정 체력 구분선 설명400 하드코딩 제거·실제 WorldHealthBarSegmentPresentationService.step(현재300) 참조. 기존 모듈 선택형 costStages/apexHold 확장, 새 모듈/캐릭터ID 실행 예외 없음. 전체239회귀·build/docs/check/verify/runtime 구문 통과. 실제 브라우저/온라인 시각 미검증.

## 시로 구현 — 3.0.0-character.106
시로(siro) 토끼 궁수 추가: HP1100/매우빠름4.5/적색#f05c68/파워형 초장거리 저격수. 평타200/1200/화염4초, 차징500ms2발/1000ms3발 및150~450소모. 백드래프트1100/폭발350/반경140/넉백/화염. 반격300ms선딜 뒤350/500ms점프·정확한 최고점에서 저장된출발지로화살·착탄에반경150/3초/500ms100피해 화살비. 미지정수치는초안. 기존모듈조합+선택형 charge.pelletCount/movement.move.progressAttacks/trajectory.arc.startHeight 확장, 캐릭터ID실행분기·전용피해/네트워크/FX없음. 공식61명등록·역할/문서/검사갱신. 시로14+기존220=234회귀 및 build/docs/check/verify/runtime 구문 통과. 실제 브라우저/온라인 실전 미검증. 모듈/수치/테스트는 docs/SIRO.md.

## 지오핀 사용자 지정 설명 — 3.0.0-character.105
사용자 제공13개 설명 반영(기존 일치 항목 유지). 발사기으로는 발사기로 교정. 전투 동작 변경 없음. build/docs/check/verify/runtime 구문 통과.

## 지오핀 설명 정리 — 3.0.0-character.104
지오핀 스킬/무기 설명 간결화. 반복된 저회 충전 안내를 발명 설명에 통합, 어색한 반동/압력 표현 및 일정거리 외/내 표현 정리, 기본 무기 전환 문장 축약. 거리 조건은 실제 reactiveEquipment 기준값 참조. 폭발형의 잘못된 근거리 폭발 문구를 실제 적중/사거리 끝 폭발로 수정. 조건·피해 참조·조작 구분 유지. 전투 동작 변경 없음. build/docs/check/verify/runtime 구문 통과.

## 지오핀 벽 반사50%·평타 설명 — 3.0.0-character.103
지오핀 고무탄8종의 벽 반사 탄속 배율0.65→0.5(튕길 때마다 현재 속도의50%). 공통 LMB 발명품 설명에서 기본 고무탄의150을 모든 무기의 피해처럼 표기하던 ({damage}) 제거. 무기별 WEAPON 피해 설명 유지. 지오핀86회귀·build/docs/check/verify/runtime 구문 통과. 실제 브라우저 미검증.

## 전이 발사기 이름 — 3.0.0-character.102
지오핀 발명 목록/디버그와 스킬 설명의 전이 고무탄 발사기→전이 발사기. 동작 변경 없음. build/docs/check/verify/runtime 구문 통과.

## 지오핀 연사·이중 충격·저회 집계 보강 — 3.0.0-character.101
고회전 레이저→고회전 발사기: 일반 고무탄2발100ms 간격, 각150/사거리650/기본 탄속32.643/반경15/벽튕. 과반동 탄속32.643 통일. 충격 도약 피해 반경220→110(뒤 점프220 유지). 정밀 발사기/폭발형 발사기 이름 변경. 주먹→이중 충격기: 압력250/피해250/기존 넉백, 미적중 시 끝점에서400/150 고무탄 발사. 공통 progressive-rect damage.missAttackId와 delivery.projectile.origin point로 기존 TriggeredAttackService 및 패킷 재사용. 적중/방어 접촉/벽으로 차단된 원점/원격 중복 생성 제외. 저회 확정에서 ReactiveEquipmentService.justDodge 직접 호출·즉시 flush 및 cause.execution 공격/출처 복원·누락 impact는 실제 전달 모듈로 복원. 이전 늦은 이벤트 listener 제거. 기존 CC/트랩/상태DOT 제외 정책 유지. 전체220회귀·빌드/문서/구문 통과. 실제 브라우저/온라인 플레이 미검증.

## 지오핀 무기 교체·저회 발명 — 3.0.0-character.100
장판 대응 추진 도약기→과반동 발사기, 이동 정지 대응 기존 과반동→충격 도약기로 교체. 과반동 반동100→200/사거리650, 주먹 사거리200→240/피해150→250. 충격 도약기는 발동 위치 반경220에250피해 후 조준 반대 방향220/200ms 점프. 기존 delivery.area/trajectory.arc/movement.move 재사용. 저회 확정 이벤트에 justDodged 표식 전달하여 지속 장판 저회를 실제 피해0으로 제외하던 버그 수정. 일반 무적/일회성 장판 제외 유지. 투사체/범위/장판 실제 저회 이벤트·3회 발명 및 제자리 광역/후방 점프 각도 회귀 추가. 전체216회귀·build/docs/check/verify/runtime 구문 통과. 실제 브라우저/온라인 플레이 미검증.

## 샤베트 기존 연출 재사용 — 3.0.0-character.99
사용자 정정에 따라 신규 파편 렌더러/데이터 제거. 기존 공통 hitImpactRing만 빙결 대상 위치에 표시. 대상 위치 수정과 밝은 얼음색 링 유지. 빌드/문서/구문/게임플레이 회귀 통과. 실제 화면 미검증.

## 샤베트 빙결 파괴 효과 — 3.0.0-character.98
스킬로 빙결된 적을 타격할 때 대상 위치에 밝은 얼음색 링과9개 파편을300ms 표시. 기존 잘못된 position:target을 공통 hit-target으로 수정. 공통 hitImpactRing 선택형 파편 사용·일반 타격에는 미표시. 실제 브라우저 시각 미검증.

## 지오핀 고무탄 크기15 — 3.0.0-character.97
지오핀 고무탄6종(기본/충격/전이/과반동/정밀/폭발) delivery.projectile.radius18→15. 캐릭터 본체/기어/게이지/피해/사거리/탄속 유지. 기존 공통 투사체 표시 및 충돌 반경 원본 변경. 지오핀80회귀·build/docs/check/verify/runtime 구문 통과. 실제 브라우저 미검증.

## 훈련장 리셋 현재 캐릭터 유지 — 3.0.0-character.96
사용자 정정: 훈련장 리셋은 현재 변경한 캐릭터를 유지하고 해당 캐릭터의 전투 상태만 재생성. 초기 입장 캐릭터 저장/복원 제거. 기본 설정/기본 맵/증강/봇/더미 초기화 유지. Training.reset 실제 VM 실행으로 현재 선택 유지 및 기본설정/맵 복원 확인·build/docs/check/verify/runtime 구문 통과. 실제 브라우저 미검증.

## 훈련장 전체 리셋 — 3.0.0-character.95
훈련장 리셋이 setupSession만 호출하여 기존 설정/캐릭터/맵을 재사용하던 원인 수정. TRAINING_DEFAULT_SETTINGS 단일 원본으로 모든 훈련 설정 복원, start에서 기록한 초기 선택 캐릭터 복원, DebugMapService.set(training-tilemap)으로 맵/파괴 상태 초기화 후 기존 setupSession으로 증강/개체/봇/더미/투사체/장판/예약/자원 재생성. 패널/캐릭터 명령창 정리·카메라/HUD 초기화 및 훈련 버튼 재구축. 온라인 리셋 동작 유지. 실제 Training.reset VM 검사(설정/캐릭터/맵 초기화 순서·반복 리셋·온라인 격리), 기존214회귀·build/docs/check/verify/runtime 구문 통과. 실제 브라우저 미검증.

## 도움말 회피 비용 참조 — 3.0.0-character.94
도움말 Space 회피 스테미나400 하드코딩 제거. data-help-dodge-cost 값 영역에 HelpTabs.open이 실제 GAME_DATA.dodge.cost 원본을 참조하여 표시. 현재300, 도움말 열기/탭 전환마다 최신 설정 갱신. 전투 비용 변경 없음. 실제 HelpTabs VM 실행으로300 표시 및 설정325 변경 후 재표시 확인, build/docs/check/verify/runtime 구문 검사 통과. 실제 브라우저 시각 미검증.

## 도움말 침묵 색상 일치 — 3.0.0-character.93
도움말 침묵(SILENCE) 색상을 StatusPresentation.cc.silence의 실제 RGB190,170,225와 동일하게 수정. 설명은 “이동을 제외한 모든 행동이 제한됩니다.” 유지. 전투 동작 변경 없음. build/docs/check/verify 및 도움말/실제 색상 일치 검증 통과. 실제 브라우저 시각 미검증.

## 도움말 침묵 설명 — 3.0.0-character.92
도움말 CC기 목록의 기존 침묵(SILENCE) 항목 설명을 사용자 지정 문구 “이동을 제외한 모든 행동이 제한됩니다.”로 수정. 중복 항목 추가 없이 기존 색상/구조 유지. 전투 동작 변경 없음. build/docs/check/verify 및 침묵 항목1개·설명 문구 확인 통과. 실제 브라우저 시각 미검증.

## 직접 조절 최대 사거리·성장 초기 구분 — 3.0.0-character.91
사용자 기준 보정: 게임 시작 직후 본인이 직접 조절 가능한 평타 범위는 최대, 차징은 최대 충전 범위. 성장/발명/가호/파괴 등 추가 조건으로 바뀌는 공격은 초기 상태 유지. progressScale을 무조건 초기 해석하던 원인 제거하여 기본은 최대 endpoint, 성장 데이터에만 rangeBasis:initial 명시(큐리/칸). 레이즈192 근거리/룰리522 중거리, 큐리150 초근거리/메라모나550 중거리/지오핀650 중거리. 인투 산탄총 대체에 rangeAvailableInitially:true로 직접 전환 무기도 비교, 반격 저격총은 제외. 같은 공통 분류를 정렬/스타일/카드에서 사용. 신규 모듈/캐릭터 ID 실행 예외/실제 전투 동작 변경 없음. 15 사거리+기존199=214회귀 및 build/docs/check/verify/runtime 구문 통과. 실제 브라우저/온라인 미검증.

## 미성장 사거리 스타일 통일 — 3.0.0-character.90
성장형·발명형 캐릭터 사거리 정렬은 초기/미성장 평타 기준 유지. 스타일의 사거리도 같은 basicRange와 공통 CHARACTER_RULES.ranges로 자동 분류. classification.range/rangeLabel 고정 표기 우선 제거하여 정렬과 표시 불일치 해소. 카드 카탈로그도 구형 combat.styleLabel보다 공통 스타일 해석 사용. 메라모나550 중거리/큐리150 초근거리/지오핀650 중거리/루리90 초근거리/레이카230 근거리/반220 근거리 확인. 성장/발명 후 무기 및 강화 범위는 초기 분류에 포함하지 않음. 실제 공격/성장 효과/일반 차징·폭발 포함 도달 계산 유지. 전체60명 표시 기준 및 카드 카탈로그2회귀 추가, 14+기존199=213 전체 검사 통과. build/docs/check/verify/runtime 구문 검사 통과. 실제 브라우저/온라인 미검증. 캐릭터 ID 실행 예외/신규 모듈 없음.

## 초기 상태 기준 사거리 정렬 — 3.0.0-character.89
긴/짧은 사거리 정렬은 게임 시작 무기·모드·진행도 기준. 레이카 가호 없는230, 반 스패너220, 지오핀 기본 고무탄650, 인투 권총650. 메라모나550/루리90/큐리150/레이즈120 초기 단계. 공통 ProgressStateService.ensure 및 TriggerConditionService의 상태 조건으로 초기 평타 선택, ProgressScaledAttackService.resolve로 초기 단계 범위 해석. 매칭된 대체 평타는 기본 공격을 대체하며 requireAttackId 후속은 선택된 공격만 포함. 거리/조준 등 공간 조건에 따른 기본 무기 분기는 유지. 기본 무기에서 가능한 일반 차징 최대 범위 및 폭발/실제 피해 도달 계산 유지. 기존 반격 전용 상태 추측 필터 제거. 캐릭터 ID 예외/전투 코드 변경 없음. 60명 실제 데이터 및 초기 무기/공간 조건/원본 무변경 포함12 사거리 회귀·기존199=211 전체 회귀 통과. build/docs/check/verify/runtime 구문 검사 통과. 실제 브라우저/온라인 미검증. 정렬 시 계산만 수정하여 프레임 루프 추가 없음.

## 캐릭터 사거리 정렬 기준 수정 — 3.0.0-character.88
긴/짧은 사거리 정렬은 기존대로 평타 계열의 최대 공격 도달 범위(조건부 강화/차징 포함)를 기준으로 하되 숫자 AttackSpec.range를 무조건 공격으로 세던 구현 제거. 실제 delivery.area/hitscan/projectile/range-projectile, effect.damage, 이동 타격, formation.manifest로 공격 여부 판단. 착탄 및 벽 전달 후속 AttackSpec 재귀 추적·지속 피해 field 범위 포함·state.window 실제 발동 공격 참조·LMB action.trigger-attack 후속 포함. 순환 참조 보호. charge fullSpec은 병합된 실제 모듈로 평가해 피해 없는 차막이/이동/회복/장식 거리 제외. 차징/스케일 최대값은 해당 모듈 속성으로 적용, 중심 이동/반복 중심/중심형 사각 반길이 계산. 상대 대상이 아닌 회복 폭발 제외. 동적 적중 후 연쇄 사거리 증가는 최초 공격 도달 기준에 가산하지 않는다. 레이카230→276/라임126→170/하푸푸90→240/델트루브650→170, 테르디온970 등 기존 정상 착탄 사거리 유지. 신규9+기존199=208 회귀 및 build/docs/check/verify/runtime 구문 통과. 실제 브라우저/온라인 미검증. 프레임 루프 변경 없이 카드 정렬 시 계산만 수정.

## 캐릭터 유지 안내 문구 — 3.0.0-character.87
라운드 준비 캐릭터 선택 안내를 미선택 시 현재 캐릭터 유지로 변경. 동작 변경 없음. build/docs/check/verify 및 runtime 구문 검사 통과.

## 금지 설정 동일 높이 — 3.0.0-character.86
사용자 요구에 따라 금지 설정도 다른 설정과 같은52px 높이. 제목 바로 옆 요약과 버튼을 한 줄 flex로 배치, 버튼9px/가로 padding6px/요약 간격6px로 두 열 칸 안 너비 확보. 기존2줄 배치 제거. build/docs/check/verify 통과. 실제 브라우저 시각 미검증.

## 금지 요약 제목 옆 배치 — 3.0.0-character.85
사용자 요청으로 캐릭터 금지의 없음/금지 인원수를 제목 바로 옆으로 이동. 기존 summary ID와 동적 갱신 유지, inline 및 왼쪽8px 간격 적용. 버튼은 아래 줄 유지. build/docs/check/verify 통과. 실제 브라우저 시각 미검증.

## 금지 설정 고정 높이 충돌 수정 — 3.0.0-character.84
후속 첨부 사진에서 금지 버튼 넘침 지속 확인. 지난 수정이 놓친 debug.css의 더 구체적인 금지 행 height/min-height/max-height52px!important가 실제 원인. 해당 원본을 height:auto/max-height:none으로 수정하고 제목/요약+버튼2행 grid 및 버튼 wrap 규칙을 debug.css 한 곳으로 통합, game.css 중복 제거. 전체199 회귀 및 docs/check/verify·구문/빌드 통과. 실제 브라우저 시각 미검증.

## 금지창 스크롤·뉴 마검·레이카 가호 미리보기 — 3.0.0-character.83
캐릭터 금지 화면 showScreen이 숨김→표시로 전환될 때만 화면/목록 scrollTop0, 이미 열린 투표 상태 갱신은 스크롤 유지. 뉴 후면 swordSilhouette scale1.35→1.75(약30% 확대). 레이카 가호 스킬은 delivery.projectile delay220ms 후 targetPreview가 처음 생성되고 독자 하늘색을 쓰던 원인 수정. 성공한 gahoWeapon 직후 preview.create320ms로 즉시 표시, targetPreview 범위는 gahoSlam.range 참조/독자 스타일 제거. 공통 AttackPreviewService.fromTargetPoint가 입력 직후/비행 중 동일한 원과 기본 스타일을 재사용, Ability preview에 targetPoint 전달 및 기존 nearest-open/사거리 clamp 조건 반영. 공격 판정/발사/이동 타이밍은 유지. 신규 게임플레이 모듈/캐릭터 ID 실행 예외 없음. 실제 ability 데이터 포함3회귀 추가·전체199 및 빌드/구문/docs/check/verify 통과. 실제 브라우저 시각/온라인 미검증.

## 방 설정 칸 넘침·버튼 정렬 — 3.0.0-character.82
방 설정 2열 전환 후 캐릭터 금지 버튼이 기존 52px 행 밖으로 넘쳐 아래 방 정보와 겹치던 문제 수정. 금지 행은 제목/요약과 버튼 줄을 grid로 나누어 실제 내용 높이를 확보, 버튼은 줄바꿈 가능한 flex로 칸 안 배치. 설정 grid의 flex 축소 차단, 기존 행 원본 폭/간격을 2열에 맞게 수정하고 중복 하단 덮어쓰기 제거. 모드 버튼의 오래된 flex 탭 CSS 제거·공통 순환 버튼 가운데 정렬. 일반전 증강 행은 hidden 속성 및 명시 숨김 CSS로 display:flex!important보다 우선 처리. 기존196 회귀 통과·빌드/구문/docs/check/verify 통과. 첨부 사진 확인; 실제 브라우저 시각 검증은 실행 파일 미설치로 수행 불가, 온라인 미검증.

## 일반전 즉시 준비·모드별 설정 저장 — 3.0.0-character.81
일반전 최초 캐릭터 선택 완료 후 증강 없는 게임 준비 화면 표시·호스트가 모든 참가자를 준비 처리해 즉시 카운트다운, 추가 준비 클릭 없음. 일반전 카운트다운 상대 증강 미선택 결과 영역 숨김. 모드별 요구승리/캐릭터수/증강수 및 마지막 모드를 duels-room-settings-v1 localStorage에 저장, 전환 전에 현재값 저장/대상모드 복원·방 reset/탭 재개설 복원. 일반전 신규 기본캐릭터15/증강전7, 기존 저장값 우선. 모드 전환·fresh VM 저장소 복원·일반15·자동카운트다운 검사 포함 전체196회귀·빌드/구문/docs/check/verify 통과. 실제 브라우저/온라인 미검증.

## 방 설정2열·공통 순환 버튼 — 3.0.0-character.80
방 설정 항목을2열 grid로 배치(width최대760/94vw). 게임 모드는 닉네임 표시 설정과 동일 duels-display-cycle-button 버튼으로 현재 일반전/증강전 표시·클릭 시 순환 변경. 호스트만 조작·클라이언트 설정 반영 유지. 기존 개별 모드 탭 대신 공통 순환 버튼 사용. 전체195회귀·빌드/구문/docs/check/verify 통과. 실제 브라우저 시각 미검증.

## 단독 방 금지 확정·지오핀 난이도 — 3.0.0-character.79
혼자 방 금지 선택 버튼: 제안 즉시 확정 후 proposal:null이 되어도 select 모드 sync는 창을 닫지 않던 원인 수정. 버튼 성공 후 제안이 없으면 returnToRoom, 투표 대기 제안은 기존 sync 유지. 실제 RoomService+CharacterBanUI 버튼 핸들러로 금지 반영/제안 해제/창 복귀 회귀 추가. 지오핀 난이도5→4. 전체195회귀·빌드/구문/docs/check/verify 통과. 실제 브라우저 미검증.

## 일반전·증강전 모드 및 수치 — 3.0.0-character.78
캐릭터 수치: 스야 은신 초당150→100(시전400+4초400=최대800), 유이 평타120→144, 엘린/유령체력800→1000, 티냐 주문서800→600, 메라모나 평타 투사체반경8→12/최종 레이저반폭8→12, 나레 스킬1200→800. 방 설정 gameMode normal/augment 추가·기본normal·호스트 일반전/증강전 탭·동기화. 일반전 시작 증강 선택지 없음/게임 준비 제목/캐릭터 카드/준비 완료 버튼·미선택 경고 없음·증강 제출 차단. 일반전 라운드 사이 증강 선택도 제외; 증강전 기존 선택 유지. 기존193+모드 회귀1=194·빌드/구문/docs/check/verify 통과. HTML 의도 변경은 current_layout_sha256로 검증하고 원래 baseline 유지. 실제 브라우저/두 클라이언트 온라인 미검증.

## 홀드 게이지 링 배치 — 3.0.0-character.77
지오핀 타이머 홀드 게이지가 링 배치에서 누락되어 반격/상태 링과 겹치던 원인 수정. PointerHoldInputService.holdGaugePresentationState로 실제 표시/비율/완료 상태 단일화, drawHoldGauge와 EntityRingLayoutService.characterHoldGaugeState가 동일 참조. 홀드/해제500ms 잔류 동안 호 및 최대충전 링 공간 예약·만료 후 해제. 기본 고무탄 홀드 차단 조건 그대로 반영. 캐릭터ID 분기 없이 공통 홀드 지원. 별도 링 반경 실행검사25→29→32→25 및 기존193회귀·빌드/구문/docs/check/verify 통과. 실제 브라우저 미검증.

## 후면 무기 전환 효과 — 3.0.0-character.76
후면 검/총 표시 생성·제거·스타일 전환 공통 효과: ModeGearPresentationService WeakMap 시각 상태 관측, 변화마다 반의 DamageResourceLayerService.spawnTransitionEffect 재사용하여 캐릭터/무기색 얇은 areaCircle240ms 생성. 레이카 가호 진입/해제·뉴 마검 투척/회수·인투 총 전환 적용. 최초 표시/같은 상태/캐릭터 교체 반복 없음·은신 중 효과 억제. 기존 반 파괴/복구 효과 유지. 기존 효과 생성/로컬 권위/온라인 effect-spawn 복제 경로 공유, 원격 중복 생성 없음. 별도 상태 변화 실행검사(생성/제거/교체1회·은신 억제) 및 전체193회귀·빌드/구문/docs/check/verify 통과. 실제 온라인/브라우저 미검증.

## 소환수·티냐 설명 정리 — 3.0.0-character.75
이동속도0 소환수 MOVE SPEED 줄을 공통 설명에서 생략. 티냐 RMB INCLUDE/LINK/CROSS/AMP4종을 명시 section:CIRCLE로 하단 분리(RMB DRAG/HOLD 기본 유지). 카논 STOPPED SPACE 하단 분리 취소해 기존 위치 유지. 소환수 관련 기존 RMB/RMB 및 엘린 RMB/LMB를 RMB SUMMONER 표기로 변경(엘린/레테/라임/디라/허장)·공통 SUMMONER 하단 그룹. 실제 입력/효과는 유지. 전체193회귀·빌드/구문/docs/check/verify 통과. 실제 브라우저 미검증.

## 설명 밝은 하늘색 — 3.0.0-character.74
캐릭터 한줄 설명과 대괄호 표기를 밝은 하늘색#bdeaff로 통일. 기본/추가 스킬 키 및 HEALTH/MOVE SPEED/RECORD/SUMMON 표기도 공통 class 적용. 한줄 설명 별도 span class 사용, 캐릭터 이름/칭호 색은 기존 유지. 전체193회귀·빌드/구문/docs/check/verify 통과. 실제 브라우저 미검증.

## 기존 추가 설명 그룹 — 3.0.0-character.73
기존 추가 설명 점검: 가에 / 명령10개와 카논 STOPPED SPACE 콤보2개도 공통 하단 그룹 분리 적용. WEAPON/PROTECTION/명시 section 및 기존 소환수 하단 영역 유지. 일반 스킬 조합 표기는 기본 영역 유지. 전체193회귀·빌드/구문/docs/check/verify 통과. 실제 브라우저 미검증.

## 추가 스킬 설명 영역 분리 — 3.0.0-character.72
레이카 tooltip 순서를 사용자 지정대로 일반 ALWAYS/LMB/RMB/RMB CHARGE/L-Shift 뒤 가호 LMB/RMB/L-Shift/Space PROTECTION으로 변경. 공통 설명 렌더가 WEAPON/PROTECTION 키 또는 명시 section을 분리해 기본 스킬 아래 margin-top11px 별도 블록에 모음(소환수 설명과 같은 여백). 각 그룹 내 순서/보간/비용/밝은 대괄호 유지. 지오핀 WEAPON8개도 같은 공통 경로로 분리. 기존193회귀·빌드/구문/docs/check/verify 통과. 실제 브라우저 미검증.

## 레이카 미리보기·설명 정리 — 3.0.0-character.71
레이카 가호 미리보기 공용 사용 확인: counterBlessed 독자 하늘색 previewStyle/geometry color 제거해 기본 공용 흰색 적용. 공통 AttackPreviewAreaService가 명시 previewGeometry를 이동 종점 후속 범위와 합성하지 않던 원인 수정: delivery.area 없는 공격의 명시 경로를 parts에 포함, 경로 직사각형300/반폭44+종점 원 함께 표시. 지오핀 설명13개(탭/홀드 분리·WEAPON 표기)/테르디온4개 사용자 문구 반영. 설명 선두 [키] strong에 공통 class 부여·밝은#f4f7ff 적용. 기존193회귀 및 별도 실제 parts 실행 경로+종점 원2개/종점좌표 검사·빌드/구문/docs/check/verify 통과. 실제 브라우저/온라인 미검증.

## 지오핀 16톱니 원본 복구 — 3.0.0-character.70
사용자 요청으로 지오핀 기어를6개로 줄이기 전 character.57 배포본의16톱니 디자인으로 정확히 복구. geopin.js 바이트 원본 및 gearPath/기어 렌더 전체 원본 복구. character.58/60/66/67/69의6톱니 디자인/보정 제거. 인투 총 회전·뉴/레이카 검·가에 칸수 등 이후 다른 변경 유지. 전체193회귀·빌드/구문/docs/check/verify 통과.

## 지오핀 기존 기어 세부 보정 — 3.0.0-character.69
복구한 지오핀 기어 디자인 유지하며 세부 보정: 6톱니/6살/6볼트/육각 축 유지. 모따기 톱니 몸통0.78→0.8·모서리 비율 조정, 외곽선2→1.7/둥근 연결, 내부 림0.68→0.7, 볼트3→2.2/배치0.58→0.57, 중심 축0.22→0.2. 크기/색/회전/알파 유지. 실제 캔버스 렌더 본체 포함 이미지 확인. 전체193회귀·빌드/구문/docs/check/verify 통과. 실제 온라인 미검증.

## 지오핀 기어 리디자인 롤백 — 3.0.0-character.68
사용자 정정에 따라 지오핀 기어를 전면 리디자인 전 character.65/60 외형으로 정확히 복구: chamfered6톱니·이중 림·6살·6볼트·육각 축. character.66/67 새 기어 디자인 폐기, 추가 다듬기 없음. geopin.js는character.65 배포 원본과 바이트 동일, gearPath/기어 내부 렌더 원본 복구. 인투 발사 반시계 회전 유지. 전체193회귀·빌드/구문/docs/check/verify 통과.

## 지오핀 기어 단순화 — 3.0.0-character.67
지오핀 기어 디자인 재정리: 길쭉한 블록 톱니를 짧고 두툼한6톱니(몸통0.84)로 변경. 열린3창/육각 축 제거, 내부 원형 림·6개의 단순한 살·원형 중심 축으로 교체. 실제 렌더+본체2배 확대 이미지 확인. 크기/회전/투명도 유지. 전체193회귀·빌드/구문/docs/check/verify 통과. 실제 온라인 미검증.

## 지오핀 기어 재설계·인투 발사 회전 — 3.0.0-character.66
지오핀 기어 전면 재설계: 6개 굵은 블록 톱니·깊은 홈·굵은 원형 림·3개의 열린 창/넓은 회전자 축·육각 중심, 기존 촘촘한 살/볼트 제거. toothProfile:block/gearDesign:openRotor 공통 데이터 옵션 사용. 기존 크기/회전/알파 유지. 실제 renderer 캔버스2배 확대+본체 포함 시각 확인. 인투 실제 발사 AttackSpec8종 after-attack mode.toggle로300ms 반시계 한바퀴(-2π), 기존 ModeGear.rotation/상태 원격 복제 재사용. 모듈 배열 끝에 추가하여 기존 인덱스 보존. 재장전 자체는 회전 없음. 전체193회귀·빌드/구문/docs/check/verify 통과. 실제 온라인/브라우저 미검증.

## 인투 총 실루엣 재설계 — 3.0.0-character.65
인투 총 전면 리디자인: 이전 세로 부품 조합 폐기, 가로 측면 실루엣을 기울여 후면 배치. 권총 긴 슬라이드/각진 손잡이·샷건 펌프/개머리판·하늘색 저격총 스코프/탄창/긴 총열을 구분. 스케일1.5 및 본체 은신 알파 유지. 실제 drawGun을 @napi-rs/canvas로 렌더해 본체 원형 포함3무기 PNG 시각 확인. 전체193회귀·빌드/구문/docs/check/verify 통과. 실제 게임 브라우저/온라인 미검증.

## 가에 활성화 칸수 게이지 — 3.0.0-character.64
가에 활성화 정도 표시를 호→8칸 게이지로 교체. 기존8종 활성 명령 모드를 그대로 세어 활성 명령당1칸 표시. 공통 RuntimeValueReferenceService의 mode-match-count 값을 추가하여 기존 비율 참조와 집계 로직 공유, 기존 gauge.segmented renderer 사용. 전체193회귀·빌드/구문/docs/check/verify 통과. 실제 브라우저 미검증.

## 인투 무기 확대·리디자인 — 3.0.0-character.63
인투 후면 무기 리디자인·전체 스케일1.5배: 권총 슬라이드/각진 프레임/손잡이/방아쇠 보호대, 샷건 두꺼운 총열/펌프/개머리판, 하늘색 저격총 긴 총열/큰 스코프/개머리판을 별도 부품으로 표현. 총 실루엣과 부품 대비 확대, 기본 알파0.8→0.9. 무기 전환 조건·탄약/재장전·은신 본체 알파 공유 유지. 기존193회귀·빌드/구문/docs/check/verify 통과. 실제 브라우저 시각 검증 미실시.

## 인투 후면 총 표시 — 3.0.0-character.62
인투 뒤 현재 무기 표시: 기본 권총/산탄총은 intu-weapon 모드, 저격총은 intu-sniper 상태 우선으로 표시. 공통 gunSilhouette 렌더와 데이터 조건 조합. 권총 짧은 몸통/손잡이, 산탄총 긴 총열/펌프, 저격총 긴 총열/스코프·하늘색#9bdcff. 무기 종류 칸수 게이지만 제거, 탄약 칸수와 재장전 호 게이지 유지. 본체 은신 투명도 공유. 전체193회귀·빌드/구문/docs/check/verify 통과. 실제 브라우저/온라인 미검증.

## 레이카·뉴 공격 검 회전 — 3.0.0-character.61
레이카/뉴 후면 검 공격 시300ms 한바퀴 회전: 기존 mode.toggle after-attack과 ModeGear.rotation 시간축 조합, 모드 상태 원격 복제 재사용. 레이카 기본/가호 평타·스킬·반격 및 뉴 평타·투척·반격에 적용, 후속 파동/장판/착탄 중복 회전 제외. 기존 characterValue 모듈 인덱스 보존을 위해 회전 모듈은 배열 끝에 추가. 레이카 검날 폭 일정한 직선형으로 변경(끝만 뾰족), 금빛 가드/태양 문양 유지. 은신 확인: 본체 bodyAlpha를 검·기어·스패너 모두 적용, 미탐지 적 완전 숨김/자신·아군 반투명/탐지 노출. 전체193회귀·빌드/구문/docs/check/verify 통과. 실제 브라우저/온라인 미검증.

## 지오핀 기어 외형 보정 — 3.0.0-character.60
지오핀6톱니 기어 외형 보정: 깊은 홈(몸통 반경0.78)·8점 모따기 톱니·넓고 평평한 돌출부·내부 림0.68로 외곽과 정렬. 기존 반경50·색상·투명도·회전 유지. 공통 toothProfile 설정으로 다른 기어 원형 유지. 지오핀79회귀·빌드/구문/docs/check/verify 통과. 실제 브라우저 시각 미검증.

## 뉴·레이카 검 리디자인 — 3.0.0-character.59
뉴 마검 확대(scale1→1.35): 뾰족한 보라색 검날·측면 돌기·꺾인 중심선·갈고리형 가드. 레이카 태양의 대검 별도 디자인(scale1→1.25): 넓은 금빛 검날·밝은 중심선·날개형 가드·8방향 태양 문양. 공통 swordSilhouette 스타일 분기로 구현하며 상태 조건과 후면 렌더 유지. 지오핀79회귀·빌드/구문/docs/check/verify 통과. 실제 브라우저 시각/온라인 미검증.

## 지오핀 6톱니 기어 — 3.0.0-character.58
지오핀 뒤 기어의 돌출 톱니16개→6개. 기존 공통 gearPath의 teeth 설정만 변경하여 크기·색상·회전·사용 밝기·평소 투명도 유지. 지오핀79회귀 및 빌드/구문/docs/check/verify 통과. 실제 브라우저 시각 검증은 미실시.

## 레이카·뉴 후면 검 — 3.0.0-character.57
레이카 가호 상태에서 대검, 뉴 마검 보유 상태에서 마검을 본체 뒤에 표시. 캐릭터 데이터의 worldEffectModules 조건과 공통 후면 장식 렌더를 조합하며 캐릭터별 실행 분기 없음. 기존 상태 동기화와 본체 투명도 적용. 전체193회귀·빌드/구문/docs/check/verify·ZIP 검사. 실제 브라우저 시각/온라인 미검증.

## 지오핀 홀드 잔류·기본무기 차단 — 3.0.0-character.56
지오핀 RMB 홀드 성공 해제 후500ms 최대 호/점선링 유지: 공통 PointerHoldInputService holdGaugeRetainMs 설정/잔류 렌더 지원. 기본 고무탄 상태는 holdTrigger state.mode-is invert 조건으로 홀드 차단. deferTapUntilRelease 및 cancelUnavailableHold로 홀드 준비 불가 시 누름 즉시 탭 실행 방지·길게 눌러도 탭으로 오발하지 않음. 짧은 이전무기 전환 유지. 설명 화살표 나열 대신 다른 캐릭터처럼 조건과 행동 문장으로 정리. 기존78지오핀 회귀 포함192·빌드/구문/docs/check/verify·ZIP 검사. 실제 브라우저/온라인 미검증.

## 회피 연출 롤백 — 3.0.0-ui.6
사용자 최종 지시: 회피거리119/비용300 유지. ui.3~ui.5에서 추가한 공통 잔상/저회 연출을 전부 롤백. RecordDodgePresentationService.js 및 Training.js를 연출 변경 직전 balance.2 배포본과 바이트 동일하게 복구. 기존 상위 레코드 회피 연출과 원래 저회 금색 원/텍스트/화면흔들림 복구. 기존192회귀·빌드/구문/docs/check/verify·ZIP 검사 및 롤백 원본 바이트 대조 통과. 실제 브라우저/온라인 미검증.

## 회피 실루엣·저회 섬광 — 3.0.0-ui.5
사용자 시각 피드백 반영: 회피 잔상의 테두리/장식 호 제거, 실제 본체색 원형 실루엣만 채움0.38·190ms 제곱 페이드로 표시. 기본25ms 생성 유지. 저회 금색 원형 호/마름모 제거,90도 교차형 가늘고 뾰족한 두 빛줄기와90ms 미만의 약한 중심 섬광으로 교체. 기존360ms수명/텍스트/화면흔들림 유지. 기존 effect.spawn 생성/실제회피 위치/원격 프레젠테이션 경로 유지. 기존192회귀·빌드/구문/docs/check/verify·ZIP 검사 통과. 실제 브라우저 시각/온라인 미검증.

## 회피 잔상 가시성·저회 리디자인 — 3.0.0-ui.4
회피 잔상 리디자인: 기본 생성간격46→25ms/수명150→240ms, 단색 저알파 원을 캐릭터색 채움0.32·외곽0.7·짧은 밝은 호0.4로 변경, 제곱 페이드 대신 선형 페이드로 가시성 향상. 실제 위치만 기록. 저회는 기존 이중원/4선 대신 금색3분할 호·밝은 내부호·작은4마름모가 짧게 퍼지는360ms 연출. 약한 glow7·최대 반경54/장식61로 화면 가림 제한. 기존 이펙트 생성/회피 시간축/동기화 재사용, 화면흔들림 추가 없음. 기존192회귀·빌드/구문/docs/check/verify·ZIP 검사 통과. 실제 브라우저 시각 검수/온라인 미완료.

## 회피 잔상·저회 연출 — 3.0.0-ui.3
공통 회피 잔상: 기존 RecordDodgePresentationService.begin/update/emit을 재사용하여 실제 Entity 위치에 캐릭터색 원형 실루엣(알파0.18·150ms·46ms 간격)을 EffectSpawnService로 생성. 낮은 레코드에도 기본 잔상 profile 제공, 기존 상위 레코드 전용 연출 유지. 저스트 회피의 기존 금색 원에 얇은 밝은 내부 원과 짧은4방향 선 추가,360ms 수명/텍스트/화면흔들림 유지. 실제 회피 경로를 매 프레임 추적하는 기존 경로만 사용, 예상 도착점 잔상 없음. 기존 로컬/원격 dodge activate 및 just-dodge 프레젠테이션 복제 경로 재사용. 실제 emit 위치/수명/알파 실행검사 및 기존192회귀·빌드/구문/docs/check/verify·ZIP 검사. 실제 브라우저 시각/두 기기 온라인 미검증.

## 공통 회피거리119·비용300 — 3.0.0-balance.2
공통 Space 회피 기본거리140→119(15% 감소), 스테미나 비용400→300. GAME_DATA.dodge 단일 원본 변경. EntityDodgeService의 실제 비용/이동과 DebugControl/입력 조건이 기존 원본을 참조. 회피 속도17.95·dur130ms·저스트 회피80ms 및 증강 배율 유지. 관전 Space 대시도 기존 공통 거리 참조로119 사용. 전체192회귀·빌드/구문/docs/check/verify·ZIP 검사 통과. 실제 브라우저/온라인 미검증.

## 벽튕 탄속35% 감소 — 3.0.0-character.55
지오핀 고무탄6종 벽 반사마다 현재 탄속35% 감소(×0.65)로 변경. 이전20%(×0.8) 대체. 기본 발사 탄속 및 적중 연쇄 자체 유지. 기존 projectile.redirect.wallSpeedMultiplier 원본 변경, 반복 반사와 원격 baseSpeed 복원 회귀 기대값 갱신. 지오핀78 회귀·빌드/구문/docs/check/verify·ZIP 검사 통과. 실제 온라인 미검증.

## 무기한 장판 피해 발명 — 3.0.0-character.54
뉴 마검 장판 duration:infinite가 Number 변환에서NaN→0이 되어 지오핀 지속 장판 판정에서 제외되던 원인 수정. InstalledAreaFieldService 피해 impact에 fieldPersistent boolean 전달(infinite 문자열/Infinity/무기한 endsAt 지원), 숫자 fieldDuration은 유한값만 전달. ReactiveEquipmentService는 양수 duration 또는 persistent 장판 실제 피해를 집계. 피해0/무적/저회 제외·진입 미누적 유지. 실제 뉴 데이터 기반 무기한 장판3회 제작 회귀 추가. 전체192그룹(지오핀78)·빌드/구문/docs/check/verify·ZIP 검사. 실제 온라인 플레이 미검증. 새 모듈/캐릭터ID 예외 없음.

## 추진 도약기 거리220 — 3.0.0-character.53
추진 도약기 이동거리/AttackSpec.range360→220. 이동시간200ms·점프 궤적·지속 장판 실제 피해3회 발명 유지. 기존 movement.move distance 원본만 조정. 지오핀77 회귀·빌드/구문/docs/check/verify·ZIP 검사 통과. 실제 온라인 미검증.

## 추진 도약기 복구·장판 피해 조건 — 3.0.0-character.52
추진 가속기를 추진 도약기로 롤백: 리메이크 전 trajectory.arc 높이55·전방/목표점360·200ms·비타격 무적 이동 복구, 후방 히트스캔 제거. 발명 조건은 지속 장판 실제 피해3회. reactiveEquipment.fieldTrigger:damage로 공통 field 진입 누적 차단, InstalledAreaFieldService 실제 피해 impact에 fieldDuration 전달. ReactiveEquipmentService는 field-area/fieldDuration>0/amount>0/적대 출처를 확인하여 field 조건만 누적. 장판 진입·무적·저회·일회성/상태DOT 제외. 같은 장판 지속 피해도 실제 피해 사건별1회 누적. 키 예고 및 보상 잔류는 실제 피해가 없어 제외 유지. 전체191그룹(지오핀77)·빌드/구문/docs/check/verify·ZIP 검사 통과. 실제 브라우저/온라인 미검증. 기존 공통 분류 파라미터 확장·새 모듈 없음.

## 추진 가속기 리메이크 — 3.0.0-character.51
추진 도약기→추진 가속기. jump AttackSpec 내부 참조ID 유지, trajectory.arc 제거. 기존 movement.move 조준 방향 distance260/duration200ms와 delivery.area rect range200/halfWidth45/angleOffsetπ/wallPolicy:block 조합. 후방 공격 크기는 충격 전달 wallBurst와 같은200×90, 기본 피해150으로 설정. 즉시 후방 히트스캔과 전방 이동 발동, 기존 이동 중 비타격 무적/벽·적 통과/미표시 이동선 유지. 비용150·cd350ms. 새 모듈 없음. 실제 AreaAttackService 후방 적중/전방 제외 회귀 포함 전체191그룹(지오핀77)·빌드/구문/docs/check/verify·ZIP 검사. 실제 브라우저/온라인 미검증.

## 키 예고 지역 발명 제외 — 3.0.0-character.50
키 스킬/좌클 forecastExecute 및 스킬/우클 deceive는 예고 field를 clear하되500ms 보상 판정만 유지하는 기존 구조. 예고 지역에 reactiveEquipmentEntry:false를 지정하고 공통 ReactiveEquipmentService.field에서 해당 옵션 및 rewardOnly 상태를 제외. 예고 지역 최초 진입과 실행/취소 후 보상 잔류 모두 지오핀 장판 게이지 미누적. 일반 지속 적 장판 진입은 유지. 실제 사용자 온라인 증상 재현은 미확인, 실제 키 데이터/분류76회귀 및 전체190그룹·빌드/구문/docs/check/verify·ZIP 검사 통과. 새 모듈/캐릭터ID 예외 없음. 실제 온라인 미검증.

## 추진 도약기 거리360 — 3.0.0-character.49
추진 도약기 이동거리180→360(100% 증가). 기존 movement.move distance 원본 수정, 이동시간200ms 유지하여 이동속력1800units/sec. 점프 궤적/피해/평타간격350ms 유지. 지오핀75 회귀·빌드/구문/docs/check/verify·ZIP 검사 통과. 실제 온라인 플레이 미검증.

## 지오핀 평타 간격350ms 통일 — 3.0.0-character.48
지오핀 기본 및 발명품 평타9종(lmb,jump,wall,laser,chain,punch,recoil,sniper,bomb)의 AttackSpec.cd를350ms(0.35초)로 통일. 보조 폭발/벽뒤 공격과 스킬/반격은 제외. 기존 홀드 반복은 현재 장착 공격의 cd를 참조. 피해/탄속 유지. 지오핀75 회귀·빌드/구문/docs/check/verify·ZIP 검사 통과. 실제 온라인 미검증.

## 고무탄 벽튕 감속·피해·반 회전 — 3.0.0-character.47
지오핀 고무탄6종 벽 반사마다 현재 속력×0.8. projectile.redirect wallSpeedMultiplier0.8 범용 파라미터로 실제 vx/vy/baseSpeed 갱신, redirect snapshot 복원 시 baseSpeed도 수신 속력으로 동기화. 적중 연쇄 자체는 감속하지 않음. 지오핀200 피해 본체(충격/전이/정밀/폭발)와 폭발 후속을150으로 하향. 기본150·레이저150·주먹150·과반동250·반격250 유지. 충격 전달 벽 뒤300→250. 반 스패너 공격(lmb/rmb/counter) 후 기존 mode.toggle로 누적 회전 상태 갱신, 기존 ModeGearPresentationService.rotation을 스패너 renderer에 연결하여300ms에 한바퀴 회전. 파괴 상태는 숨김 유지. 모드 snapshot으로 상대 동일 시간축 회전. 새 모듈 없음. 전체189그룹(지오핀75)·빌드/구문/docs/check/verify·ZIP 검사 통과. 실제 브라우저/두 기기 실전 미검증.

## 전이·정밀 탄속15% 감소 — 3.0.0-character.46
사용자 확인에 따라 사거리850인 전이/정밀 고무탄 탄속을 현재 값에서15% 감소(×0.85). 33.03160714285714→28.07686607142857, 60.981428571428566→51.83421428571428. 사거리850·피해 및 다른 무기 탄속 유지. 기존 delivery.projectile.speed 값만 변경. 지오핀73 회귀·빌드/구문/docs/check/verify·ZIP 검사 통과. 실제 온라인 플레이 미검증.

## 지오핀 기본 평타150 — 3.0.0-character.45
지오핀 기본 고무탄 평타 피해200→150. Base Damage100은 유지하고 기본 AttackSpec damageRatio2→1.5만 수정. 발명품별 피해·탄속·사거리·체력1100 유지. 툴팁은 기존 damage 참조로150 표시. 지오핀73 회귀·빌드/구문/docs/check/verify·ZIP 검사 통과. 실제 온라인 플레이 미검증.

## 지오핀 설명 정리 — 3.0.0-character.44
지오핀 설명 간결화: 폐기된 벽튕 사거리80/60/40/20% 증가 문구 제거. 상황별3회는 발명 설명에서만 표기하고 개별 발명품의 반복3회/중복 저회/목록 우선순위 문구 제거. 조작 구분·조건·피해·전이 적중40% 사거리 증가 유지. 반격 설명에 주변 피해 명시. 게임 실행 데이터 변경 없음. 지오핀73 회귀·빌드/구문/docs/check/verify·ZIP 검사. 실제 브라우저 미검증.

## 지오핀 탭/홀드 입력 복구 — 3.0.0-character.43
지오핀 RMB의 holdGaugeTimerOnly:true 누락으로 startHoldGauge가 실패하여 press 즉시 일반 스킬로 빠지던 오류 수정. 공통 PointerHoldInputService.release는 마지막 update와 무관하게 실제 누른 시간도 확인.199ms 해제 이전 무기,200ms 이상 해제 기본 고무탄,누름/홀드 도중 미발동,강제 취소 미발동. 실제 Pointer press/release와 장착 결과 회귀 추가. 전체187그룹(지오핀73)·빌드/구문/docs/check/verify·ZIP 검사 통과. 실제 브라우저/WebRTC는 미검증. 이전 검사는 모듈 선택만 확인하여 입력 준비 실패를 놓쳤음.

## 지오핀 탄속 추가10% 감소 — 3.0.0-character.42
기본/전이/과반동/정밀 고무탄 탄속을 character.41 현재 값에서 추가10% 감소(×0.9). 기본32.643, 전이33.03160714285714, 과반동57.12525, 정밀60.981428571428566. 첫7% 감소 전 대비 총16.3% 감소. 충격30/폭발27.5·체력1100·사거리·연사속도 유지. 기존 delivery.projectile.speed 원본만 변경. 지오핀72 회귀·빌드/구문/docs/check/verify·ZIP 검사 통과. 실제 온라인 플레이 미검증.

## 지오핀 탄속7% 감소 — 3.0.0-character.41
최근 사거리 상향 때 빨라진 기본/전이/과반동/정밀 고무탄의 탄속을 현재 값×0.93으로7% 감소. 기본39→36.27, 전이39.464285714285715→36.70178571428571, 과반동68.25→63.4725, 정밀72.85714285714286→67.75714285714285. 충격30/폭발27.5와 체력1100·사거리·연사속도 유지. 기존 delivery.projectile.speed 데이터만 변경. 지오핀72 회귀·빌드/구문/docs/check/verify·ZIP 무결성 검사. 실제 온라인 플레이 미검증.

## 지오핀 체력 조정 — 3.0.0-character.40
지오핀 최대 체력1300→1100. 탄속12% 감소 요청은 취소되어 기존 탄속 유지. 캐릭터 stats.maxHealth 원본과 기존 체력 회귀 기대값을 갱신. 지오핀72 회귀·빌드/구문/docs/check/verify·압축 무결성 검사 통과. 실제 브라우저/온라인 플레이 미검증.

## 지오핀 거리350·평타300ms — 3.0.0-character.39
거리350 이하 근거리/350 초과 원거리. farAttackId 기본 사거리 참조 제거·고정longDistance350/farExclusive:true 사용. 같은 반경인 기준 원은 공통 renderer에서 한 번만 표시. 기본 고무탄 평타350→300ms.349/350/351 경계·캔버스 arc1개 실제 검사. 공통 유도 시야 판정으로 미탐지 은신 적은 벽 반사/연쇄 유도 대상에서 제외. 공개 적이 없으면 반사각 유지. 탐지된 적은 기존 시야 규칙 적용. 지오핀72 포함186 회귀·구문/build/docs/check/verify·ZIP 검사. 실제 브라우저 미검증.

## 지오핀 기본 연사 — 3.0.0-character.38
기본 고무탄 평타 쿨400→350ms(0.35초). 발명품별 고유 쿨은 유지. 기존 홀드 평타 반복은 AttackSpec.cd 원본을 참조. 지오핀70 회귀·구문/build/docs/check/verify·ZIP 검사. 실제 브라우저 미검증.

## 고무탄 크기·사거리·탄속 — 3.0.0-character.37
고무탄6종 반경18. 사거리500→650(기본/과반동),700→850(전이/정밀). 탄속은 사거리 비율 곱해 기본39/과반동68.25/전이약39.4643/정밀약72.8571. 충격650/탄속30, 폭발250/27.5 유지. 원거리 조건과 개인 점선 기준은 기본 사거리 참조로650, 전이 적중40% 추가는340. 지오핀70 포함184 회귀·구문/build/docs/check/verify·ZIP 검사. 실제 온라인 미검증.

## 지오핀 해제 전환·홀드 호 — 3.0.0-character.36
지오핀 RMB는 기존 tapHoldSplit/holdGauge 경로 사용. 누르는 동안200ms 호게이지 표시, 200ms 미만으로 떼면 이전 무기, 200ms 이상 홀드 후 떼면 기본 고무탄 전환. 눌렀을 때/홀드 도중 전환 없음. 엘린 등과 같은 PointerHoldInputService 호게이지/해제 분기 재사용. 지오핀70 회귀·구문/build/docs/check/verify·ZIP 검사. 실제 브라우저 미검증.

## 충격 전달 피해·직접 공격 조건 — 3.0.0-character.35
충격 전달 벽 뒤 네모 기본 피해150→300(DamageRatio3). 벽 뒤 조건은 기존 직접 공격 허용 유형/제외 태그 검사와 함께 평가. 트랩/field-area/상태DOT/CC 태그 공격·해당 저회는 벽 뒤 집계에서 제외, CC 자체 적용은 이동 제한 조건만 처리. 직접 투사체/범위 공격과 동적 차막이 지원 유지. 지오핀70 포함184 회귀·구문/build/docs/check/verify·ZIP 검사. 실제 온라인 미검증.

## 지오핀 이전 무기·홀드 복귀 — 3.0.0-character.34
우클릭 즉시 이전 장착 무기로 전환, 홀드200ms 시 고무탄 복귀. 기존 holdTriggerWhilePressed/equipment.select operation:previous 파라미터 확장 사용. 전환 이력 previousValue를 공통 ModeState snapshot에 복제. 동일 무기 재선택은 이력 미변경. 짧은 클릭 직후 전환하고 계속 누르면 기본으로 전환. 기존 비용0/쿨250ms 유지. 지오핀69 포함183 회귀·구문/build/docs/check/verify·ZIP 검사. 실제 브라우저/온라인 미검증.

## 충격 전달 온라인 패킷·개인 무기 연결선 — 3.0.0-character.33
duel-projectile-relay/redirect 송신·수신 처리기는 있었으나 ROOM_GAMEPLAY_PACKET_TYPES에 누락되어 Room 호스트/클라이언트 경로에서 폐기되던 문제 수정. 실제 Room.receiveGameplay/handleClientPacket 통과·호스트 중계 회귀 추가. 무기 투사체 점선은 source 소유자가 Training.player인 화면만 표시. 지오핀69/방20 포함183 회귀·구문/build/docs/check/verify·ZIP 검사. 실제 두 기기 WebRTC 실전 미검증.

## 고무탄 기본 피해 상향 — 3.0.0-character.32
200 미만의 고무탄 본체 피해를200으로 통일: 기본/충격/전이100→200, 정밀150→200. 기존 DamageRatio 원본만 변경. 충격 전달 네모/레이저/주먹과 과반동250/폭발200 유지. 지오핀69 회귀·구문/build/docs/check/verify·ZIP 검사. 실제 온라인 미검증.

## 주먹 발명 걸음 제외 — 3.0.0-character.31
급접근에 상대 현재 일반 이동속도(버프 포함)의1.2배 초과 실제 이동속도 조건 추가. 일반 걸음과 이동속도 버프 걸음은 제외, 빠른 회피/이동과 기존 끌려감 조건 유지. 기존350ms/거리 감소100/최종350/재무장450 유지. 지오핀69·구문/build/docs/check/verify·ZIP 검사. 실제 온라인 미검증.

## 타우 추격·지오핀 체력·체리티 검사 — 3.0.0-character.30
타우 적중 추격이 제거된 ProjectileState를 조회하면 이동 누락/효과 소비되던 경로 재현. 공통 onHit은 실제 적중 deliveryModule.projectile을 우선하고 시작 성공 때만 이동 효과 소비. 온라인 추격은 귀환 중 현재 좌표보다 확정 impactX/Y 우선. 지오핀 체력1100→1300. 체리티 실제 저격/차징은 벽 없는500/700/1400거리에서 정밀1스택 확인. 벽 뒤는 기존 충격 조건 우선이어서 정밀0. 사용자 실전 누락 미재현.68 포함181 회귀·구문/build/docs/check/verify·ZIP 검사. 실제 온라인 실전 미검증.

## 과반동 이동 정지 조건·피해 — 3.0.0-character.29
과반동은 기절/속박/빙결/수면/무력화만 인정. 둔화/끌어당김/넉백은 실제 적용과 저회 태그 모두 제외. 코녕 둔화 장판은 추진 진입 게이지만 올린다. 과반동 기본 피해200→250(DamageRatio2.5), 사거리500. 지오핀66 포함179 회귀·구문/build/docs/check/verify·ZIP 검사. 실제 브라우저/온라인 미검증.

## 루네프 화염 폭발 거리 조건 — 3.0.0-character.28
넉백을 distanceExcludedAttackTags에서도 제외하여 직접 넉백 공격까지 차단하던 오류 수정. 루네프 화염 폭발(area/넉백/burn)의 원거리 직접 피해는 정밀 스택을 올린다. 이후 status/DOT는 제외. 넉백 과반동 조건 제외는 별도 restrictedStatuses/restrictedAttackTags에서 유지. 실제 데이터/TagService로0≠1 재현 후 통과. 지오핀65 포함178 회귀·구문/build/docs/check/verify·ZIP 검사. 실제 브라우저/온라인 미검증.

## 지속 CC 갱신 발명 중복 — 3.0.0-character.27
코녕 둔화 장판50ms 갱신/120ms 지속의 같은 replace-source CC가 매번 발명 스택을 올리던 문제 재현(3≠1). CCService.add에서 활성 동일 sourceId의 replace-source/refresh-type 갱신은 새 restriction 사건으로 보내지 않는다. 최초 적용1회, 해제/만료 후 재적용 또는 새 출처는 새 사건. 기존 CC 수명/피해는 유지. 지오핀64 포함177 회귀·구문/build/docs/check/verify·ZIP 검사. 실제 온라인 실전 미검증.

## 엔소냐 평타 저회 확인 — 3.0.0-character.26
최신 소스의 실제 엔소냐 평타/TagService/JustDodge 이벤트3회에서 과반동0스택 확인. 엔소냐 평타는 넉백 태그만 있고 restrictedAttackTags에는 넉백이 없다. 현재 소스에서는 신고 현상 미재현이며 추측으로 전투 코드를 변경하지 않았다. 실제 데이터/태그/저회 통합 회귀 추가(지오핀63). 실제 사용자 실행 파일/브라우저는 미확인.

## 지오핀 과반동 사거리 — 3.0.0-character.25
과반동 발사기 AttackSpec.range700→500. 기존 투사체 수명/미리보기/설명은 같은 원본 사거리를 참조한다. 지오핀62 회귀 및 build/구문/docs/check/verify/ZIP 검사. 실제 온라인 실전 미검증.

## 지오핀 직접 공격 거리 조건·기어 — 3.0.0-character.24
근거리/원거리 발명은 직접 공격 접촉(direct/projectile/area/effect-animation)만 집계한다. 장판/트랩·상태/DOT·CC 태그·종류 없는 피해는 거리 조건에서 제외한다. 직접 공격을 무적/저회로 피한 접촉은 유지하고, 기존 장판 진입·이동 제한·벽 뒤 조건은 별도 경로로 유지한다. 허용 피해 종류/제외 태그는 reactiveEquipment 데이터이며 공통 서비스에 캐릭터 ID 예외를 넣지 않는다.
뒤 기어 반경42→50, 평소 알파0.35→0.2. 전환350ms 불투명·500ms 페이드 및 개인8호는 유지. 지오핀62 포함175 회귀·구문/build/docs/check/verify·ZIP 검사. 실제 브라우저/온라인 실전 미검증.

## 지오핀 장판 진입·벽 전달·폭발 — 3.0.0-character.23
지속 적 장판은 범위 진입당1회 누적하며 계속 머무는 동안 피해/무적/저회 틱으로 누적하지 않는다. 이탈 후 재진입3회로 추진 도약기 제작. 장판의 피해 대기 중에도 진입/이탈을 갱신한다. 델트루브 차막이를 포함한 동적 벽 뒤 공격도 같은 behindWall 조건으로 분류한다. 벽 충돌 반경 안에서 생성된 탄환의 접촉 블록을 복구하여 벽에 붙어 발사한 충격 전달 네모 피해150 누락을 수정.
폭발 고무탄 직격/폭발 기본 피해200. 기존 projectile.impact shareHitTargets와 양쪽 hit.once-per-execution으로 직격 대상은 폭발 피해를 다시 받지 않고 주변 적은200을 받는다. 기존 공통 피해 보정은 적용한다. 신규 모듈/캐릭터 ID 예외 없음. 지오핀59 포함172 회귀 및 구문/build/docs/check/verify/ZIP 검사. 실제 브라우저/온라인 실전 미검증.

## 지오핀 급접근 감지 완화 — 3.0.0-character.22
적 소환수도 주먹 발명 급접근 대상에 포함한다.350ms 내 거리100 이상 감소·최종350 이하·적 자체 이동75 이상 또는 끌어당김으로 완화. 기본 회피140/130ms 접근도 같은 위치 기반 감지로 처리한다. 고정 관측 구간 초기화 대신16ms 간격의24슬롯 rolling history를 재사용하여 회피가 시간 경계에서 잘리는 누락을 수정. 같은 적은450 초과로 멀어져야 다시 감지하고3회로 제작한다. 자기만의 이동/회피·아군·새 소환 자체·사망 대상은 제외. 기존 equipment.situation/situation.flag 어댑터 사용·새 모듈/캐릭터 ID 예외 없음. 지오핀53 포함166회귀·구문/build/docs/check/verify·ZIP 검사. 실제 브라우저/두 기기 실전 미검증.

## 지오핀 주먹 추가 감속 — 3.0.0-character.21
주먹 진행속력15300→12240(20% 추가 감소). 기존 effect.spawn progressRect의 growthSpeed16.83→13.464로 표시/피해 진행을 동일하게 줄인다. 거리200 도달 약16.3ms, 표현 수명220ms. 공격 방향 넉백·전이700/적중40% 추가는 유지. 지오핀49그룹과 구조22그룹·build/구문/docs/check/verify 및 ZIP 검사. 실제 브라우저 체감/온라인 대전은 미검증.

## 지오핀 주먹·전이탄 조정 — 3.0.0-character.20
주먹은 기존 movement.knockback direction:attack으로 실제 공격 방향 고정 넉백180. 진행 속력18000→15300(15% 감소), 실제 표시/피해가 사용하는 growthSpeed19.8→16.83이며200거리 약13.1ms에 도달한다. 표현 수명220ms 유지.
전이탄 최초 사거리700, 실제 적중마다 준비된 기본 사거리40%(현재280)를 누적 추가한다. 700→980→1260…이며 벽 반사/같은 대상 중복/사거리 끝에서는 증가하지 않는다. rangeGrowthRatio:0.4/rangeGrowthOn:[hit]로 기존 projectile.redirect를 확장하고 캐릭터 실행 예외 없이 적용. 횟수 제한 없음·대상별1회·탄환 크기 포함 경로 검사 유지. 지오핀49 포함162회귀·build/docs/check/verify 검사. 실제 브라우저/온라인 실전 미검증.

## 지오핀 유도 경로·고정 사거리 — 3.0.0-character.19
현재 색상은 조금 연한 노랑#e6ca3b. 벽/적 튕김 유도는 탄환 반경을 포함하여 최초 적 접촉까지 실제 통과 가능한 전 경로를 검사한다. 중심선만 열려 있는 좁은 틈/스치는 벽은 후보에서 제외한다. 모든 고무탄은 튕겨도 사거리가 증가하지 않으며 소모 거리도 초기화하지 않는다. 전이탄 적 전환 횟수 제한은 없고 같은 대상은 탄환당1회. 정밀탄 사거리700, 충격 전달 네모는 벽 관통, 주먹 진행속력18000(이전4500의4배).
기존 데이터/ProjectileRedirectService/공통 AreaAttack 모듈로 수정했으며 새 모듈이나 캐릭터 실행 예외 없음. 지오핀47 포함 총160개 자동 회귀 그룹 통과. 실제 브라우저/두 기기 온라인은 미검증. 상세 수치·역할은 docs/GEOPIN.md.

## 지오핀 반사·속도와 같은 컴퓨터 참가 — 3.0.0-character.18
사거리 끝 재조준/반사/확장 경로를 제거했다. 실제 벽 반사 및 전이탄의 실제 적중 연쇄에서만80/60/40/20% 사거리 증가. 증가 원본은 해당 탄환을 발사한 준비된 AttackSpec의 사거리이며 발사 후 장착 변경으로 바뀌지 않는다. 벽 반사에서는 남은 사거리·탐색600 제한과 관계없이 벽에 가려지지 않은 가장 가까운 유효 적을 조준한다. 적이 없거나 이탈 방향이 막히면 정반사한다.
벽 충돌 반경 안에서 시작한 투사체가2px 왕복하며 정지하던 현상을 실제 updateOutbound로 재현했다. 공통 ProjectileRedirectService.clearContact에서 겹친 확대 벽들의 이탈 깊이를 계산하여 밖으로 이동하고 실제 보정 거리를 travel에 포함한다. 매 프레임 새 탐색 배열은 만들지 않는다.
고무탄 속력 모두25% 증가: 기본/충격30, 전이32.5, 과반동52.5, 정밀60, 폭발27.5. 추진 이동180/200ms(기존280ms), 주먹 진행4500(기존3000), 즉시 레이저 판정/표시 사거리500. 기존 delivery.projectile/movement.move/trajectory.arc/effect.spawn 모듈 파라미터만 변경했다. 반 스패너는 양쪽 열린 턱·각진 어깨·홈 손잡이 실루엣으로 변경했다.
RoomIdentityService의 sessionStorage 세션 재사용을 페이지 수명 고유키로 교체했다. 새 창/복제 탭은 별도 참가자로 같은 방에 들어가며 같은 페이지의 재연결/호스트 승계는 키를 유지한다. 정원4명 및 동일 계정/기기 레코드 제외 규칙은 유지한다. 시작 전 다른 탭에서 같은 방 번호로 참가하며 매치 중 새 입장은 기존 관전 규칙을 따른다.
자동 회귀156그룹·빌드/구문/문서/배포 검증. 모의 Peer/채널 검사는 실제 브라우저 WebRTC 접속 성공 검증이 아니며 실제 다중 창/기기 실전 검수는 미완료다. 세부 역할/모듈/검수는 docs/GEOPIN.md 및 docs/ROOM CONNECTION.md.

## 지오핀 피격 조건·무기·충돌 — 3.0.0-character.17
무적/비타격 무적/저회로 피한 실제 공격도 해당 발명 진행도를 올린다. 마지막 조건 기록과 자동 장착은 같은 equipment.situation Trigger를 사용한다. 정밀 조건은 기본 고무탄 AttackSpec 사거리 이상(현재500)이며 장착 무기와 무관하다. 기본 고무탄 장착 중 RMB는 state.mode-is invert 조건에서 차단된다.
주먹은 샤베트의 progressRect progressive-rect(200/반폭50/속력3000/220ms/넉백180), 추진은 페이즈의 trajectory.arc(높이55/거리180/280ms/이동 중 비타격 무적), 고회전 레이저는 파비의 instant-laser + beamLine(750/반폭14/피해150/72ms)로 구성한다. 폭발 고무탄 직격100/폭발200·넉백 제거. 사거리 끝 가까운 적 재조준도 기존 projectile.redirect를 확장해 사용하며 가려진 적 제외·같은80/60/40/20% 증가 횟수 공유·4회 이후 사거리 끝 종료.
일반 투사체는 실제 벽 접촉점까지의 도달 가능한 이동 구간에서 대상 접촉을 먼저 처리한다. 대상 목록 순서가 아닌 실제 접촉 순서를 사용하며 실제 접촉 위치/현재 진행 방향으로 피해와 후속 효과를 전달한다. 반사는 확대 충돌체의 실제 진입면 법선, 벽 전달은 실제 접촉 블록 내부에서 연결 벽의 출구를 계산한다. 기울어진 접촉/타일 이음새/빠른 탄환 누락을 공통 경로에서 교정했다. 역할·수치·검수 항목은 docs/GEOPIN.md. 자동 회귀 총149그룹 및 구문/문서/배포 검사. 실제 브라우저·두 기기 온라인은 미검증.

## 지오핀 표시·반사·마지막 조건 — 3.0.0-character.16
기어 반경42/16톱니·6살/볼트 디자인, 회전350ms 동안 불투명→500ms 페이드→0.35. 개인 호 반경11·3/3/2 배치·활성 밝은 노랑(중앙점 없음). 본인만 보는 거리 점선150/현재 평타 사거리(기본500). 디버깅 ‘발명품 활성화’로9종 선택/완성. 반 스패너도 열린 톱니 헤드/볼트로 리디자인했다. 지오핀 투사체 반경을14/정밀11/폭발17로 키웠다.
모든 고무탄 벽 반사, 적 없으면 정반사. 벽/적 튕김마다 최초 사거리의80/60/40/20% 누적 증가(기본500→900→1200→1400→1500·이후 유지). 마지막 조건은 시간 제한 없이 기록하며 저회한 공격의 조건도 포함한다. 이후 장판에 맞으면 장판 기록으로 바뀐다. 기존 Trigger/JustDodge 사건/반격/호/공격 모듈을 확장했다. 지오핀27·구조22 및 기존 전체 회귀·문서/배포 검사. 실제 브라우저/두 기기 WebRTC 미검증. 세부 책임은 docs/GEOPIN.md.

## 지오핀 발명 시스템 — 3.0.0-character.15
체력1100·매우빠름4.5·노랑#e4c52a. 8종 상황을 각각3회 누적하면 무기를 발견/자동 장착하며 완성 후 같은 상황에 재장착한다. 기본 고무탄+8발명품, RMB 기본 복귀, 반격은 최근1초의 대응 상황을 즉시 발명하고 주변250 피해. 기존 공통 Trigger/진행도/모드/공격/이동/반격을 사용한다. 뒤 기어1개는 장착 변경350ms에1바퀴, 개인 오른쪽8호는 갱신500ms 강조+500ms 페이드, 활성 무기 호는 항상 불투명. 충돌 후 반사/연쇄 및 벽 뒤 네모만 범용 모듈을 확장했고 네트워크 송수신은 사건 기반 어댑터로 분리했다. 지오핀 회귀18개·구조22개 및 기존 전체 회귀 사용. 수치/모듈 추가 이유/실기기 확인 항목은 docs/GEOPIN.md. 브라우저/실제 두 기기 WebRTC 미검증.

### Trigger 사용 가능 목록 — 현재 추가

- projectile.redirect는 실제 벽/적중 후 1회 방향 전환과 제한 횟수를 담당한다. 탐색 반경이 있으면 유도 태그를 자동 파생한다. projectile.wall-relay는 벽 반대편 geometrySource의 범위 공격을 전달하고 벽 관통 태그를 자동 파생한다. 전달 판정/연출/다음 벽 차단은 같은 기준점을 공유한다.
- equipment.situation : 공통 사건 감지에서 지속 장판/벽뒤 피격/방어 차단/소환수 피격/상대 급접근/이동 제한/기본 사거리 이상 원거리·초근거리 공격 시도가 확정된 때 평가한다. 무적/저회 원인도 같은 조건으로 분류해 진행도와 마지막 기록을 갱신한다. reactiveEquipment.items의 목록 순서를 동일 사건 우선순위로 사용한다.

- state.mode-is { stateKey, initial, value, invert? } : 현재 모드와 비교하며 invert:true이면 같지 않을 때 실행한다. 지오핀 RMB의 중복 기본 장착을 차단한다.
- damage-avoided : 실제 피해 시도/투사체 접촉이 무적 또는 비타격 무적으로 차단된 사건. equipment.situation 입력 어댑터가 같은 피격 조건으로 분류한다.

- situation.flag { flag } : equipment.situation 전용 facts의 field, behindWall, blocked, summon, approach, restricted, far, close 중 지정 상황이 참인지 검사한다. ReactiveEquipmentService가 기존 TriggerModuleService의 공통 conditionResolver로 해석한다.

## 카논 제자리 회피 보정 복구 — 3.0.0-game.21
회피 시작 시 이동 입력이 있었더라도 기존 회피130ms가 끝나기 전에 이동 입력을 놓으면 observeMovement가 제자리 연계 상태로 바꾼다. 기존 movingStateKey를 내부 판정 기록으로 복구했으며 이동 회피 공격/Ability 분기/게이지는 복구하지 않는다. 보정된 시점부터 기존2000ms 연계 호가 감소한다. 상태 소비 후 재생성/연계 시간 반복 갱신 없음. 공통 서비스 수정/신규 모듈 없음. 구조 회귀21개에 키 해제·회피 종료 경계·소비·호 수명 검증 포함.

## 카논 호 게이지 색상 — 3.0.0-game.20
카논 감소형 호는 characterValue("color")로 캐릭터 본래 색#c94141을 사용한다. 가득 찬 시점의 completeColor도 같은 원본을 참조해 첫 프레임에 밝은 연분홍색으로 바뀌지 않는다. 남은 시간/설명/기절600ms는 game.19 유지.

## 카논 연계 표시·기절 — 3.0.0-game.19
제자리 회피 연계 가능 시간2000ms를 기존 gauge.arc와 timed-action-remaining으로 표시한다. 처음에는 가득 찬 호이며 만료까지 감소하고 연계 사용으로 상태가 소비되면 숨긴다. 기존 아래 칸 게이지는 제거했다. 설명은 ‘제자리 회피 이후 빠른 연속 공격으로 적을 압박하는 캐릭터’. 기본 발차기와 높이차기는 기존 status.apply stun을600ms로 통일하며 툴팁의 stunSeconds가 같은 수치를 참조한다. 신규 모듈 없음.

## 카논 이동 회피 연계 제거 — 3.0.0-game.18
이동 회피 후 반동 펀치/파고들기와 반동 후속 타격을 제거했다. 이동 회피 상태키를 빈 값으로 두어 기존 공통 회피 연계 서비스가 해당 상태를 생성하지 않으며 게이지/설명/Ability 분기를 제거한다. 제자리 회피의 끊어치기/높이차기, 기본 연타/발차기/올려치기 및 공통 회피는 유지한다. 구조 회귀20개에 제거된 공격 참조와 유령 상태 부재·제자리 연계 보존 검사를 포함한다.

## 티냐 반격 — 3.0.0-game.17
반격은 마지막으로 발동한 마법진 배치를 조준 위치에 재발동한다. 기록이 없으면 최소 크기 원 하나를 사용한다. 미리보기는 반격 AttackSpec의 formation.manifest 모듈을 실제 발동과 동일한 resolveModuleCircles로 해석한다. 현재 설치된 마법진이나 예약 평타를 대신 표시/소비하지 않는다. 일반 평타 source:pending만 예약 마법진을 소비한다. 설명도 마지막 발동 기준으로 통일. 구조 회귀19개에 현재/마지막 배치 불일치·조준 이동·기록 없음·예약 상태 보존 검사 포함.

## 이동 접촉 공격의 원격 경로 — 3.0.0-game.15
라임 평타와 레이카 일반/가호 반격의 공통 effect.spawn 몸통 접촉은 발동 순간 적 위치로 잘린 presentationDistance를 원격 피해 사거리로 사용하지 않는다. 실제 movement.distance/duration/collision/적 충돌 오버슈트를 같은 EffectSpec에 담고, 상대의 각 진행 구간에서 기존 MovementAbilityService.travelWithEnemyOvershoot로 현재 충돌을 재평가한다. 막힌 구간에서 피해·경로 표시를 함께 종료하며 대상별1회 적중은 유지한다. 적 충돌과 피해 접촉은 동일 NetworkCollisionPositionService 좌표를 사용해 보간 표시 좌표와 충돌 좌표의 차이로 일찍 멈추는 경우도 줄인다. 캐릭터 수치·모듈 구성·피격 권위 변경 없음. node tools/test-movement-contact.cjs19개 및 기존 회귀 검사 사용. 실제 두 기기 온라인은 미검증이다.

반 스패너는 열린 육각 턱·끝 구멍·손잡이 홈이 있는 단일 실루엣으로 리디자인했다. 기존 내구도·회복·판정 수치를 유지한다.

## 반 스패너 적중·피해 처리 — 3.0.0-game.11
정상 스패너 내구도는 초당25 회복한다. 내구도가 피해 전부를 받아도 적중을 방어로 무효화하지 않고 CC/넉백/적중 효과를 정상 적용한다. blockHitEffectsWhenFullyAbsorbed:false와 countsAsHealthDamage:true를 기존 공통 피해 경로에서 해석한다. 내구도 피해를 healthDamage 집계에 포함해 레이카 충전·피해량 기반 효과·온라인 확정 피해가 일반 체력 타격과 동일하게 작동한다. 본체 체력은 내구도를 초과한 피해만 감소한다. 파괴 시 시간 수리는 중단하고, 직접 피해가 확정된 적중5회로 내구도800을 복구한다. 기존 damage-dealt Trigger/state.progress와 공통 수리 서비스의 hit-count 정책을 사용한다. 누적은 대기/이동으로 사라지지 않고 복구 시0으로 초기화한다. 소환수/훈련봇 적중과 DOT는 기존 진행도 대상 정책에 따라 제외한다. 호 게이지는5회 기준으로 표시하고 기존 progressStates 동기화를 사용한다.

## 엘린 홀드 입력 수정 — 3.0.0-game.8
공통 ChargedAttackService가 명시된 costMin/costMax 0을 기본 공격 비용으로 대체하던 오류를 수정했다. 엘린 홀드 게이지는 비용0, 실제 모드 전환150, 비활성 유령 소환750을 유지한다. 스테미나150~749에서도 홀드 입력을 시작할 수 있다. 비용을 생략하면 기존 기본값을 사용한다. 구조 회귀에 실제 차징 시작 및 포인터 press 검사를 추가했다.

## 현재 가에·반·레테·체리티 — 3.0.0-remake.2
가에는 레이저 기본 활성화, 평타 스테미나150/일반 회복·회피·처치 보상을 사용한다. 과열 충전/냉각/스테미나 비례 반격을 제거했다. 윗줄 KNOCKBACK/ACCELERATE/FIX/ELECTRIC, 아랫줄 DUAL/PIERCE/INSTANT/WIDE/RANGE. 올바른 명령 완성 시 자동 실행/창 닫기. FIX 잃은체력25% 회복·표시1초 녹색 표시(글로우 없음). ACCELERATE 평타 연사1.4배(기본600ms→428.571ms); 이동속도는 유지. KNOCKBACK 평타 강한 넉백160, ELECTRIC 평타 ZAP1000ms·고정 주황색 레이저.
가에 스킬은 기존 범위190/쿨700ms, 선딜500ms 뒤 피해150·넉백160·DISCHARGE1000ms, 스테미나200. 미지정 수치는 기존 범위/쿨과 평타 기본 피해를 기준으로 선택했다. 반격은 기존 피해/범위/무력화 넉백을 유지하며 스테미나와 무관하게 무적·자기 기절2000ms를 공통 모듈로 적용한다.
반 스킬/반격 기절 제거·반격 무력화 넉백, 정상 스패너 재생25/초(파괴 후 적중5회 복구). 레테 평타 소모350, 체리티 차징 평타 탄속52. 가에9개/구조14개·기존 게임/테르디온/방 회귀 검증. 일반 브라우저 탭의 Ctrl+W는 사이트에서 차단을 보장할 수 없으므로 가짜 차단 코드를 추가하지 않았다. Keyboard Lock은 지원 브라우저의 JavaScript 전체화면 및 권한 필요. 실제 브라우저/WebRTC 전투 검수는 미실행.

## 현재 원본 이동 선 표시 보존 — 3.0.0-game.7
분할 전3.1717 (65).html의 movement.move 표시 조건과 모듈을 대조했다. 원래 이동 선이 없던 슈비2·루뷰2·메인마드1·리안1·타우2·헤르쟝2·레비나1개 모듈에 presentation:false를 명시한다. 하츠하츠 기존 제외도 유지한다. 이동기 태그 자동 파생/증강 판정은 유지하고 표시 여부만 원본과 맞춘다.

## 현재 무기 투사체 중앙 표시 — 3.0.0-ui.2
anchor-cross의 중앙+는 반경의50%를 반길이로 사용(전체 너비=지름의50%), 선 굵기는 반경/6(최소0.5)로 통일한다. 궤적 scale을 함께 적용한다. 색은 소유 캐릭터 색을 공통 ColorService.brighten(흰색35% 혼합)으로 밝게 한다. 개별 innerColor/crossHalfLength 값 대신 공통 렌더 규칙을 사용한다.

## 현재 시아넬리 상대 착탄 비도 — 3.0.0-game.14
원격 착탄 복원은 송·수신 컴퓨터의 Date.now 차이를 수명에서 직접 빼지 않고 OnlineDuelService.networkDelayMs의 기존 시계 기준선 보정 지연을 사용한다. 시계 차이가4초 이상일 때 비도가 즉시 삭제되던 경로를 제거했다. null 고정좌표를0으로 해석하지 않고 실제 착탄 좌표/거리를 보존한다. 실제 정지 update와 표시 alpha까지3종·시계차±60초 회귀 검사에 포함한다. networkSync 잔류 투사체의 회수는 소유 화면만 판단한다. 상대는 착탄 snapshot으로 위치/수명을 유지하고, 착탄 확정 시 예측 귀환 상태를 해제한다. 앞선 game.5의 fadeOut 변경은 원인이 아니므로 롤백했다.3종 비도 원격 회수/착탄 복구 회귀를 포함해 구조13개 검증. 실제 두 기기 WebRTC는 미검증이다.

## 현재 하츠하츠 우클릭 이동 표시 — 3.0.0-game.4
우클릭 movement.move에 presentation:false를 명시해 공통 기본 dash-line으로 생성되던 초록 이동 경로 선을 제거했다. 드래그 중 점선 미리보기·경로 이동·이동 중 피해 감소는 기존 값을 유지한다.

## 현재 레테 평타 유도 — 3.0.0-game.3
평타 homing.requiresResource:stamina로 최대 스테미나가 없는 대상(아군/적 소환수)을 유도 후보에서 제외한다. 현재 스테미나0인 정상 플레이어/자원 보유 소환수는 유지한다. 공통 ProjectileHomingTargetVisibilityService.valid에서 신규 탐색과 기존 유도 유지에 동일 기준을 사용한다. 적중 판정/우편함 스킬은 변경하지 않는다. 구조 회귀12개 및 게임15개 검증, 실제 브라우저/WebRTC는 미검증이다.

## 현재 테르디온·맵 — 3.0.0-character.14
평타 산탄 리메이크를 단발 투척으로 롤백했다. 비용200/쿨450ms, 투사체 반경14, 탄속20.8(기존16 대비30% 증가), 직격150이다. 스킬 직격도200이며 반격 투사체 반경도14이며 공통 arrival.triggerOnLanding으로 착탄 지점의 적에게1회 직격150을 준다. 세 공격의 폭약은500ms 전에 제거되면 공통 cancelDelayedOnRemove 정책으로 해당 폭발/호만 취소한다. 정상 만료는 expired 종료 이유로 폭발 예약을 유지한다. 착탄 만료 시각과 폭발 예약 시각이 조금 달라도 정상 폭발을 취소하지 않는다.
테르디온 색상은 짙은 청록 #238f96이며 본체·투사체·폭발·착탄 호에 동일하게 사용한다.
비오픈맵3/8을 첨부본 전체 타일로 교체했다. 테르디온 LMB/RMB/반격 모두 기존 무기 투사체를 사용한다. 스킬과 반격은 메후구의 공중 궤적을 재사용하며 스킬은 지정점까지 벽을 넘어 투척하고 착탄 시 직격한다. 반격은 비행 중 적 접촉/피해 없이 착탄 순간 직격150과500ms 뒤 폭발로 적중하며, 마우스 거리로8방향 공통 착탄 거리를 조절하며 최대350, 미리보기는8방향 착탄 폭발 원을 전부 표시한다.
착탄 Projectile을500ms 잔류시키고 공통 remainingArcGauge로 호가 모두 닳으면 폭발한다. 착탄 호는 owner-team 공개 범위로 본인·아군에게만 표시하고 적 화면에서는 숨긴다. 폭발 반경3등분으로 피해는1/(2/3)/(1/3) 단계(평타·반격300/200/100, 스킬600/400/200), 정확한 경계는 안쪽 단계다. 설명은(150/300)/(200/600)처럼 두 피해 수치만 표시한다. 넉백만 기존 거리 선형 감소를 유지한다.
스킬 폭발은 벽에 막힌다. 폭발 판정/시각 형상을 먼저 확정한 뒤 폭발이 도달한 벽과 착탄 탄환에 직접 닿은 벽을 파괴한다. 가려진 벽과 벽 뒤 대상에는 같은 폭발이 관통하지 않는다. 스킬 투척 사거리500, 소모량800, 직격200, 폭발600/400/200.
벽 파괴는 기존 effect.spawn의240ms 조각 애니메이션(사건 최대32개)으로 표시하며 온라인에도 동일 snapshot을 전송한다. 순수 데이터/모듈 조합 계약을 유지하고 신규 캐릭터 전용 모듈은 추가하지 않았다. `node tools/test-terdion.cjs`28개, 구조12개·게임15개·방17개 회귀를 사용한다. 세부 수치/모듈/실기기 확인 항목은 docs/TERDION.md. 실제 브라우저/WebRTC는 미검증이다.

## 현재 타우 충전 평타 — 3.0.0-balance.1
타우의 스파크 최대 충전 평타(LMB CRIT) 기본 피해는 500이다. Base Damage 200 × Damage Ratio 2.5를 기존 공통 공격 계산과 설명 참조에 사용한다.

## 현재 카드 칭호 표시 — 3.0.0-ui.1
카드 칭호는 이름에서 상속되던 넓은 검은 text-shadow를 제거한다. 칭호를 포함한 이름에는 두 색상 drop-shadow 필터를 적용하지 않아 칭호까지 필터 처리되지 않게 한다. 마스터 V 표시 조건·노랑→보라 그라데이션·굵기 800을 유지하고 기존 규칙의 10px을 적용한다. 실제 사용자 기기의 화면 선명도는 추가 확인이 필요하다.

## 현재 구조 검수 — 3.0.0-audit.1
충전 반격은 획득량 +1·새 획득 시 활성 시간 초기화와 최대 스테미나 -20%를 표시한다. 스테미나 감소는 기존 BuffService constant modifier로 중첩·제거·소환수 상속된다. 체리티 반격 CC 참조, 반 수리 공통화·완료 오류, 이동 흔적 단일 생성, 지연 효과 시뮬레이션 예약, 키 회피 종료 보상 단일 이벤트, 디라 파생 태그·공통 평타 홀드 정리를 반영했다.
`node tools/test-structure.cjs`로 58명 전체 데이터와 11개 구조/회귀 검사 묶음을 확인한다. 기존 게임 15개·방 연결 17개 검사도 유지한다. 상세 변경·모듈·캐릭터별 플레이 검수는 docs/STRUCTURE AUDIT.md를 따른다. 실제 브라우저/WebRTC 실전은 미검증이며 대형 객체의 기존 결합 과제는 남아 있다.

## 현재 잔향 표시·설명·스토브 — 3.0.0-game.2
원격 liveProjectilePath 잔향은 수신된 확정 길이 사이를 매 렌더 프레임 보간한다. 최근 수신 간격을 사용하되 최대 100ms이며, 마지막 수신 길이보다 연장하지 않는다. 피해 판정 module.range는 수신 즉시 적용하고 표시 보간과 분리한다. 최종 종료/방어/길이 축소는 즉시 반영해 방패 뒤 잔향을 계속 그리지 않는다. 키별 표시 상태는 공통 EffectSpawnService가 관리하며 필드의 기존 수명/타격 기록은 유지한다.
셰리나 설명은 ‘소리의 잔향을 이용해’, 샤베트 LMB/RMB 괄호는 (100/200)/(100/400)으로 표기한다. 디라 휴대용 스토브 최대 체력과 파괴 후 복구 체력은 모두 1000이다.
검증: gameplay 회귀 15개, 방 연결 17개 및 구문/배포/문서 검사. 실제 기기 간 화면/WebRTC는 미검증이다.

## 현재 전투 수정 — 3.0.0-game.1
온라인에서 로컬 플레이어의 사망이 확정되면 살아 있는 처치자 PID를 자동 관전한다. 처치자가 없거나 이미 사망/이탈한 경우 자유 관전으로 남는다. 좌클릭 관전 대상 순환·우클릭 추적 해제는 기존 동작을 유지한다. 중복 사망 확정은 수동 관전 해제를 되돌리지 않는다.
투사체가 이미 사라졌더라도 늦게 도착한 방어 확정은 해당 projectileKey의 남은 projectile-path field와 최근 경로를 실제 방어 위치까지 보정한다. 피해 범위·이펙트·후속 경로 재사용을 함께 수정하고, 필드의 시작/종료 시각과 대상별 타격 기록은 유지한다. 캐릭터 이름에 따른 전용 예외 없이 기존 공통 서비스를 확장한다.
방 설정의 라운드 캐릭터·증강 등장 수 상한은 RoomService.maxChoiceCount=25 한 곳으로 관리한다. UI는 0~25를 제공하며 실제 라운드 준비 추첨에도 같은 상한이 적용된다. 기본 설정 7/5와 최초 증강 선택의 기존 10개는 유지한다. 사용 가능한 풀의 수가 부족하면 실제 가능한 수까지만 등장한다.
검증 명령: `node tools/test-gameplay-fixes.cjs`(12개), `node tools/test-room-connection.cjs`(17개), `python tools/verify.py`, `python tools/project.py check`. 실제 브라우저/WebRTC는 추가 검수가 필요하다.

## 현재 방 시스템 — 3.0.0-room.2
참가 카드 위치는 PID가 아닌 입장 순서(joinOrder)로 정한다. 나간 뒤 일반 재입장은 새 입장 순서를 받아 마지막 카드로 표시된다. 비어 있는 PID 번호를 재사용하더라도 카드 위치나 방장 권한을 뜻하지 않는다. 승계 자동 재연결은 기존 순서를 유지하며, 스냅샷의 joinSequence로 다음 입장 번호의 기준도 이어받는다.
방 생성·입장·승계의 연결 수명주기는 src/network/RoomConnectionService.js 한 곳에서 관리한다. RoomService는 멤버 승인·팀·준비·관전·매치 상태를 담당한다. 과거 메모의 openHostPeer/claimDelegatedHost/restoreMigrationClientPeer/reconnectToMigratedHost 경로는 제거했다. 현재 구조와 절차는 docs/ROOM CONNECTION.md를 따른다.
화면에 공유하는 코드는 1000~9999의 4자리이며, PeerJS 등록 ID는 duels3-room-v1-코드다. 번호 등록 성공 뒤에만 코드와 방장 권한을 공개한다. 같은 새 배포본을 쓰는 참가자끼리 연결하며 이전 숫자 ID 방과는 연결되지 않는다.
개발 검증: `node tools/test-room-connection.cjs`(Node.js 필요), `python tools/verify.py`, `python tools/project.py check`. 게임 실행에는 Node.js가 필요하지 않다. verify 기본값은 현재 코드의 배포 일치·원본 UI 구조/미변경 리소스·현재 60명 등록·규칙 보존 검사다. `--baseline`은 초기 분할의 원본 JavaScript 동일성 검사이며 이번에 의도적으로 네트워크를 변경했으므로 실패하는 것이 정상이다. 원본 기준 해시는 보존한다.

## 이번 분할의 범위
HTML/CSS/기존 인라인 스크립트 분리, 공식 캐릭터 58명 분리, 최상위 선언/초기화별 서비스 소스 분리를 완료했다. ES 모듈 import/export 전환은 하지 않았다. 서비스 간 전역 참조와 초기화 순서를 원본 그대로 보존하기 위한 첫 단계다. 캐릭터 파일은 객체 표현식 소스이며 실행 코드가 아니다. 실제 게임에는 기존 컴파일 경로로 등록된다.
Training, OnlineDuelService, ProjectileService 같은 큰 기존 객체의 내부 책임 분리와 전투/네트워크 결합 해소는 아직 남아 있다. 파일명/폴더가 분리됐다는 이유로 내부 결합이 해결됐다고 판단하지 않는다. 기존 Firebase/계정 API/외부 리소스는 그대로 사용한다.

## 기존 개발 규칙 전체 이관
아래는 원본에 포함된 규칙과 부속 메모를 전체 이관한 내용이다. 역사적 버전 메모는 현재 상태와 다를 수 있으므로 PATCH LOG 및 현 소스를 확인한다. 이번 작업 절차/분할/파일명 지시가 이전 상충 지시보다 우선한다. 변환 전 원문은 docs/LEGACY RULES.md에 보관한다.

DUELS 3.0 개발 절대 규칙
- 3.682: 아군 호 게이지 공개를 공통화해 레이카/파비/칸 progress 호, 인투 timed-action 재장전 호, 채널/차징 호, 소환수 파괴 복구 호를 같은 팀 화면에도 표시한다. timed-action 상태를 duel-state에 직렬화해 원격 아군의 인투 재장전 진행도도 동기화한다. 호스트 승계/재입장에서는 stale connection close가 새 연결을 다시 끊지 못하도록 현재 connection identity를 검증하고, 동일 방 코드 host claim 재시도를 강화해 승계자가 완전한 RoomService host 권한을 유지한다. 방 대기 중 끊긴 stale 멤버 슬롯도 새 입장 전에 정리한다.
- 3.681: 레이카 일반/가호 평타의 직접 피해를 arcSweep 애니메이션 진행과 동일한 progressive hit 경로로 통합해 검격이 닿기 전에 전체 부채꼴 피해가 선적용되던 문제를 제거했다. 로온 빙수 지대는 회피 중에도 containment를 유지한다. 조건부 replaceAutoAreaEffect가 실제로 실행되지 않은 경우에도 자동 공격 이펙트를 숨기던 공통 판정을 수정해 미리보기 뒤 실제 공격 연출이 사라지는 경우를 제거했다. 실제 설치 field.area와 소환수 fieldArea 윤곽선은 중립 연막을 제외하고 공통 실선으로 통일했다. 소환수 spawnEffect는 scaleWithFieldRange 옵션으로 실제 준비된 field 범위 배율을 재사용하며 펠루나 모루 착탄 원도 범위 증폭과 일치한다.
- 3.680: 애니메이션형 clipToAttackArea 공격의 벽 절단 윤곽을 완성형 정적 선으로 미리 생성하지 않고, 스야 arcSweep/progressSweep과 동일하게 현재 애니메이션 진행 geometry에서 생성하도록 공통화했다. annularDoubleSweep은 현재 sweep 각도·반경을 따라 벽 raycast가 반영된 진행형 polygon 윤곽을 만들고, konyeongSwing은 현재 확장 반경까지의 벽 차단 polygon을 그린다. progressRect는 벽에 도달한 프레임부터 실제 절단면만 표시한다. 레이카 RMB 등 회전/확장 공격의 잘린 부분과 막힌 부분 윤곽이 이펙트 진행과 함께 생성된다.
- 3.679: annularDoubleSweep의 clipToAttackArea polygon을 렌더러가 매 프레임 전체 stroke하던 중복 윤곽 경로를 수정했다. clip points는 sweep 마스크로만 사용하고 현재 진행도에 따른 outer/inner arc가 윤곽을 그리며, 전체 clipped polygon stroke는 drawsClippedOutline:true일 때만 사용한다. 레이카 RMB가 회전 이펙트 시작 순간부터 완성된 원형 윤곽선을 표시하던 문제를 해결했다.
- 3.678: 홀드 평타 반복 준비시간이 Ability의 기본 attackId만 보던 문제를 수정했다. action.attack의 현재 상태 기반 alternate AttackSpec을 공통 해석해 실제 실행될 공격의 cooldown을 기준으로 반복 입력을 제한한다. 레이카 가호 상태에서 LMB 홀드 시 기본 평타 쿨다운이 비어 있어 매 프레임 가호 평타가 재실행되던 즉발 다단히트를 해결하며, 캐릭터 전용 차단은 추가하지 않았다.
- 3.677: 3.676에서 잘못 변경한 레이카 화염 고정 40 피해를 롤백했다. 레이카가 부여하는 화염은 다른 화염과 동일하게 최대 체력 5%/0.5초의 공통 BURN 규칙을 사용한다. 메인마드 차징 평타 온라인 릴리스 수정은 유지한다.
- 3.675: 인투 재장전 gauge.arc의 색상을 기존 노란색 #ffd97a에서 인투 캐릭터 색 #a18a8a로 통일했다. 재장전 동작과 점멸링, 탄창 게이지 및 공격 수치는 변경하지 않았다.
- 3.674: 인투 스테미나 비용을 3.0 스테미나 스케일에 맞춰 권총 150/산탄총 300으로 교정했다. 재장전은 timed-action-progress gauge.arc로 1.5초 호 게이지를 표시하고 완료 후 500ms 점멸링을 유지하되 activeOnly 상태 조건으로 완료 직후 공격 잠금/탄창 색상은 해제한다. 일반 관통 투사체에도 대상별 1회 hitIds를 공통 적용해 같은 대상을 프레임마다 재타격하지 않게 했고, 저격 LMB는 기존 timing.delay를 조건부 재사용해 300ms 선딜 후 실시간 조준으로 발사한다. 저격총 탄환은 반격 첫 발과 이후 수동 발사 모두 하늘색 #9bdcff로 통일했다.
- 3.673: 인투 재장전/반격 실행 오류를 수정했다. 재장전 state.window에 완료 예약 실행을 보호하는 retainCompleteMs를 부여해 1.5초 만료 프레임의 state.absent 조회가 resolve AttackSpec보다 먼저 상태를 삭제하지 않게 했고, 반격은 CounterModuleService가 실제 CC로 인정하는 기존 movement.neutralize-knockback을 사용해 0.3초 선딜 후 정상 발사된다. 반격 첫 저격탄과 SP 표시는 하늘색 #9bdcff, PT/SG 표시는 인투 캐릭터색 #a18a8a로 통일했다.
- 3.672: 기존파일 기준으로 인투를 3.0 공통 구조에 구현했다. 권총/산탄총 전환 즉시 발사, 공용 12발 탄창, 소진 시 1.5초 재장전, 반격 저격총 전환/관통/넉백을 유지하고 탄창은 본체 아래 12칸 segmented gauge로 표시하고 기존 PT/SG/SP 무기명과 무기/재장전별 색상은 유지한다. 탄창은 기존 state.progress, 재장전은 state.window 만료 후 effectsOnly AttackSpec, 무기 상태는 기존 mode state를 재사용한다. ProgressStateService와 월드 게이지/조건 판정에는 범용 initial 값을 추가하고 AttackModuleService의 after-attack 모듈에 기존 TriggerConditionService 조건 판정을 연결해 캐릭터 전용 런타임을 추가하지 않았다.
- 3.671: 로온 빙수 지대의 remainingArcGauge 색상을 로온 캐릭터 색 #A5F9A6과 동일한 RGB(165,249,166)로 통일했다.
- 3.670: areaCircle의 remainingArcGauge가 clip polygon points 존재 시 렌더되지 않던 조건 오류를 수정했다. remainingArcGauge는 areaCircle의 실제 외곽 반경을 기준으로 points 유무와 무관하게 표시되며 로온 빙수 지대의 4초 감소형 호 게이지가 정상 출력된다.
- 3.669: 로온 빙수 지대 외곽에 남은 활성시간을 표시하는 감소형 호 게이지를 추가했다. 기존 areaCircle 프레젠테이션에 범용 remainingArcGauge 옵션을 확장해 키의 남은 시간 호와 동일하게 -π/2에서 시작해 가득 찬 호가 남은 시간 비율만큼 감소하고 지대 이펙트 종료와 동시에 사라진다. 로온 전용 렌더러/타이머 상태는 추가하지 않았다.
- 3.667: 설명 참조 보간을 수정해 range-projectile의 rehitInterval도 fieldIntervalSeconds로 사용하고 modifierAttack의 실제 Buff modifier 값을 damageIncreasePercent에 우선 반영한다. tooltip 키의 슬래시 양옆 공백을 제거했다. 다즈빈 LMB 유도 시작을 이동거리 30% 이후로 변경하고 셰리나 LMB/반격 화살 탄속을 40% 증가시켰다. 실제 설치 field.area의 presentation 윤곽선은 InstalledAreaFieldService에서 공통 실선으로 강제해 셰리나 잔향/더블링·베르 장판 등 설치형 범위공격을 통일하되 별도 effect.spawn 안내범위의 점선은 유지한다.
- 3.666: 로온 빙수 게이지를 다시 8칸 segmented-gauge로 복구하고 valueMode:'count'를 사용해 현재 누적값 이하의 모든 칸이 계속 채워지도록 수정했다. 5스택이면 1~5칸이 모두 채워지고 6~8칸만 비어 있다.
- 3.665: 로온 분류를 행동제약형으로 복구했다. 빙수 progress presentation은 기존 WorldGaugeBarPresentationService를 재사용하는 bar-gauge로 변경해 최대 8 기준의 연속 게이지 바가 1/8씩 차오르게 했다. recipient:'target' state.progress의 on-hit 적용 권위를 맞은 대상 권위 클라이언트로 수정해 온라인에서 빙수 게이지가 즉시 사라지던 문제를 해결했다.
- 3.664: 샤이라즈와 로온의 전투 성향을 범위장악형으로 변경했다. AttackModuleService.onHit의 state.progress 처리에서 스코프에 존재하지 않는 impact 변수를 참조하던 회귀를 제거하고, 실제 delivery/AttackExecution 정보에서 필요한 hit impact context를 범용 생성해 전달하도록 수정했다.
- 3.663: 공통 은신 프레젠테이션 판정을 미니맵에도 연결해 아군/자신에게는 은신 플레이어를 계속 표시하고 적에게는 감지/일시노출되지 않은 은신 플레이어를 숨긴다. 미니맵 겹침 투명도 계산도 같은 가시성 판정을 사용해 숨은 적 위치가 간접 노출되지 않는다. live-aim-point 반복 범위공격은 원격 source의 `_remoteAimTargetPoint`를 매 반복 타격 시 읽어 대상 권위 화면에서도 송신자의 최신 조준점을 사용하며, 루네프 낙뢰가 로컬 이펙트만 보이고 상대 권위 판정에서 빗나가던 문제를 공통 범위공격 경로에서 수정했다.
- 3.662: 기존 듀얼즈 기준으로 로온을 구현했다. LMB 얼린 멜론 2연타/빙수 누적, RMB 빙수 지대의 적중 이동·감금, 반격 급속 냉동을 3.0 공통 AttackSpec/field/CC 구조로 옮겼다. 빙수 누적은 state.progress의 target recipient를 범용 지원해 피격 대상에게 저장하고, segmented progress presentation을 WorldGaugeModuleService가 스테미나 바 아래에 표시한다. 최대 8칸이 차면 공통 freeze를 적용하고 진행도를 초기화한다. field.area에는 원형 지대에 한 번 들어온 적을 활성시간 동안 경계 안에 유지하는 범용 containment 옵션과 activeDuration을 추가했다.
- 3.661: 증강 rebuild 시 더 이상 보유하지 않는 증강이 남긴 무한 trigger modifier source를 공통 정리한다. 증강 제거 후 과충전 공격의 DMG/BULLET SPD가 남는 stale buff를 캐릭터 ID/증강 ID 예외 없이 해결한다.
- 3.660: 전체 코드 중간점검. 프레임/고빈도 경로의 불필요한 배열·객체 할당을 줄이고, gameplay raw timer를 SimulationScheduleService로 통합했으며, 캐릭터 Trigger/패시브 스캔의 임시 배열 생성을 제거했다. NetworkCollisionPositionService는 Entity별 좌표 객체를 재사용하고, timed-threshold 게이지 그룹/세그먼트도 pool/cache를 재사용한다. 중복 CSS 규칙과 캐릭터 설명의 중복 수치 하드코딩을 제거했다. 광범위 충돌 알고리즘/네트워크 프로토콜/선언형 캐릭터 데이터 builder화처럼 회귀 위험이 큰 구조 변경은 감사 결과만 기록하고 보류했다.
- 3.659: retainCompleteMs가 있는 timed-action-state가 만료 프레임의 presentation 갱신에서 예약된 resolve continuation보다 먼저 삭제되는 경합을 수정했다. open 시 retainUntil을 expiresAt+retainCompleteMs로 미리 설정해 완료 공격 실행 전 상태가 사라지지 않게 하며, 루네프 RMB 원소 선택이 미리보기만 끝나고 실제 마법이 가끔 발사되지 않던 문제를 공통 TimedActionStateService 수명 규칙에서 해결했다.
- 3.658: 루네프 LMB의 공통 attackDelayGroup(runef-lmb)은 유지하고, 3.657에서 임의로 추가했던 inputPolicy.repeatWhileHeld:false만 제거해 3.0 평타 기본 홀드 자동반복 규칙으로 복구했다.
- 3.657: 3.656의 피해 숫자 AttackExecution별 병합 분리를 완전히 롤백했다. 루네프 LMB 1타/연쇄 2타는 기존 듀얼즈의 단일 lmbCooldown 동작과 동일하도록 공통 attackDelayGroup을 공유하며 각각 200ms/500ms 딜레이를 적용한다. 루네프 LMB는 홀드 자동반복을 끄고 각 클릭 입력에서만 발사되어 1타 상태가 자동 반복으로 소비되거나 추가 탄환이 생성되지 않는다.
- 3.656: 루네프 화염구 선택 미리보기에 본체 projectile-path와 후속 폭발 범위를 동시에 표시하도록 공통 projectile.impact preview parts를 수정했다. 서로 다른 AttackExecution의 피해 숫자가 80ms 병합창에서 하나로 합쳐지지 않도록 피해 숫자 그룹키를 executionSequence로 분리해 루네프 LMB/LMB가 100+150을 250 한 타처럼 표시하던 문제를 제거했다. live-aim-point 범위공격에 범용 centerPointResolve:'nearest-open'을 추가하고 루네프 낙뢰에 적용해 엘린 지정점 투사체와 같은 WorldGeometryService.nearestOpenPoint 보정을 사용한다.
- 3.655: 루네프 화염구/낙뢰의 범위 판정을 wallPolicy:block으로 통일해 벽 너머 피해를 차단했다. 화염구 본체는 충돌 전용 투사체(damageOnTravel:false + collisionTargets:true)로 바꿔 직격 350과 폭발 350이 중첩되던 문제를 제거하고, 기존 파일의 폭발 넉백 420을 3.0 거리 42의 away-from-impact 공통 넉백으로 복구했다. 루네프 LMB/연쇄 LMB 색은 캐릭터 색 #4c10c4로 통일하고 연쇄 상태는 action.attack의 consume 단일 경로만 사용하도록 중복 clear를 제거했다.
- 3.654: 루네프 바람 반격의 운반 거리를 공격 사거리 끝점까지만 계산하는 공통 distanceMode로 수정했다. 범위 투사체는 delivery.range-projectile 자체의 기본 벽 충돌을 중심점 기준으로 통일하고 다즈빈 전용 wallCollisionMode 지정은 제거했다. 루네프 바람 범위 투사체 색을 기존 파일의 0,180,50 계열로 맞추고, projectile.impact 후속 범위 공격을 투사체 예상 착탄점에 표시하는 공통 미리보기 경로를 추가해 화염구 폭발 반경이 표시되도록 했다.
- 3.653: DOT 종료 틱을 재검증해 화염 공통 틱 간격을 500ms로 통일하고 종료 시각 틱을 포함한다. 빙결은 별도 해제 5% 피해를 제거하고 실제 빙결 DOT 피해를 한 번도 받지 못한 상태로 해제될 때만 정상 빙결 DOT 1회를 보장한다. 도움말의 빙결 해제 피해 문구와 폐기된 재생 항목을 제거하고 버프 색상을 BuffStatusPresentation의 실제 인게임 색상과 통일했다.
- 3.645: StaminaService의 실제 소비/회복/설정도 공통 resource.changed(stamina)를 발생시키도록 통합하고, 훈련장 자연 스테미나 회복도 StaminaService.restore 경로를 사용한다. 과충전 공격의 DMG/BULLET SPD가 최대 스테미나가 아닌데 남아 있던 stale modifier를 제거한다.
- 3.646: 샤이라즈 덫 발동 후 afterlife 재설치 금지 반경을 실제 발동 이펙트/피해 반경 78과 동일하게 통일했다. 반격기로 생성한 `shairaz-counter-trap`도 RMB 대상 판정에서 별도 회수 AttackSpec을 선택해 일반 덫과 동일하게 회수하고 스테미나 300을 회복한다.
- 3.652: 루네프 번개 선택 미리보기를 실제 조준 지점에 고정하고, 루네프 바람 마법과 다즈빈 파동 구체를 공통 신규 전달형태 `delivery.range-projectile`/`범위 투사체`로 통합했다. 범위 투사체는 투사체이면서 히트스캔·범위 공격·원형 공격 태그를 함께 파생하고 같은 이중 원형 범위 투사체 렌더를 사용한다. 루네프 원소 선택 gauge.arc는 완료 후 500ms 유지하며 3.0 공통 점멸링을 표시하고 EntityRingLayoutService가 timed-action gauge도 private gauge로 인식해 반격 활성 링과 슬롯이 겹치지 않게 한다.
- 3.651: 루네프의 일반 투사체/공통 공격 표현을 3.0 기본 시스템으로 복구했다. 3.650에서 루네프를 위해 추가했던 simple-circle/gradient-tail-circle/multi-ring-trail/multiCircle 전용 프레젠테이션 경로를 제거하고, LMB·화염구는 3.0 기본 투사체 렌더, 화염 폭발·번개는 기존 areaCircle, 반격 토네이도는 기존 special-projectile ring을 사용한다. 루네프 고유 수치·색·상태 선택 동작은 유지하며 LMB/LMB 중복 실행 방지 수정도 유지한다.
- 3.650: 루네프 시각 표현을 기존 듀얼즈 기준으로 재조정했다. LMB/연쇄탄은 기존 보라색 투사체, 화염구는 적색 투사체, 화염 폭발/번개/토네이도는 기존 다중 원형의 색·알파·선 두께·지속시간을 공통 multiCircle/다중 링 투사체 프레젠테이션으로 재현한다. RMB 0.4초 선택창은 기존 state.window 상태를 공통 gauge.arc와 실시간 공격 미리보기에 연결한다. LMB/LMB의 실제 두 번째 AttackSpec 피해는 baseDamage 100 × damageRatio 1.5 = 150으로 고정 검증하며 기본 LMB와의 중복 실행 경로를 차단한다.
- 3.649: 루네프 원소 선택을 불필요한 신규 선택 서비스에서 제거하고 기존 state.window + Trigger 선처리/fallback 구조로 통합했다. 활성 선택 창에서 LMB/RMB는 state.window 선택 갱신이 먼저 처리되어 기본 공격을 막고, 0.4초 만료 시 저장된 선택의 AttackSpec을 실행한다. 루뷰 RMB/LMB와 같은 '특수 상태 모듈 우선 → action.attack fallback' 입력 구조를 재사용한다.
- 3.647: 기존 듀얼즈 기준으로 스야를 구현했다. 대낫베기, 서리안개 은신의 지속 스테미나 소모/이동속도 증가/근접 발각 빙결/다음 2회 평타 가속, 서리폭풍 베기 반격을 3.0 공통 AttackSpec·BuffService·CCService 구조로 옮겼다. 은신 유지와 제한 횟수 공격 버프는 캐릭터 ID 분기 없이 재사용 가능한 StealthModeService/LimitedUseBuffService가 담당한다.
- 3.644: 과충전 공격은 별도 OVERCHARGE 상태를 제거하고 기존 BuffService의 damage/projectileSpeed modifier를 사용해 DMG/BULLET SPD로 표시한다. 충전 반격은 반격 사용 후 남은 스택이 있으면 활성 유지 시간을 최신 획득 창으로 초기화한다. 공격 스텝/회피 공격/충전 반격 설명의 사용자 지정 핵심 문구 강조를 복구했다.
- 3.643: 충전 반격의 현재 보유 반격 수를 스테미나 바 아래 증강 게이지에 채워진 칸만큼 표시하고 사용 시 칸 자체가 줄어들도록 했다. 같은 저스트 회피 토큰의 반격 획득을 중복 처리하지 않도록 CounterStockService 획득을 토큰 단위로 멱등화했다. 훈련장 증강 화면은 일반/희귀/에픽/고유 섹션 구조를 복구하고 AUGMENTS 코드 배열도 등급별로 묶어 각 등급 내부 기존 순서를 유지한다. 회피 공격은 기본 이동거리 160으로 상향하고 해당 회피 공격으로 유예된 평타 실행에 84 고정 넉백 extra module을 부여하며, 공격 스텝/회피 공격 이모지를 고유 이모지로 교체했다. 과충전 공격은 최대 스테미나 여부를 공통 BuffService OVERCHARGE 버프로 동기화하고 attack adjustment가 해당 버프를 참조한다.
- 3.642: 증강 3.641 후속 수정. 공격 스텝/속공 이모지를 고유 이모지로 교체하고 공격 스텝 설명을 요청 문구로 단순화했다. 충전 반격의 phantom charge fallback을 제거해 실제 저스트 회피 획득 수만 저장한다. attackAdjustments 조건은 공통 TriggerConditionService로 fallback해 과충전 공격의 최대 스테미나 조건이 정상 적용된다. 회피 공격은 attack-requested 증강 Trigger에서 기존 movement.move를 사용해 현재 회피를 즉시 취소하고 고정거리 이동기를 시작하며, 해당 이동 종료까지 모든 공격은 기존 공격 대기 큐로 유예한다. DODGE SPD는 TAB 상세 표시에만 노출하고 연속 회피의 각 추가 회피는 시작 순간의 현재 이동 입력을 다시 읽는다. 훈련장 증강 화면과 AUGMENTS 배열은 추가 순서를 그대로 유지하며 파일 내 사용자 표기 '에픽'을 '에픽'으로 통일했다.
- 3.641: 공유 증강 7종(절박한 마음/속공/공격 스텝/분산 투자/회피 공격/충전 반격/과충전 공격)을 추가했다. dodgeSpeed 공통 버프 스탯과 DODGE SPD 표시를 추가하고, modifier.set의 기존 valueRef 해석을 증강 Trigger에서도 재사용한다. 공격 준비 시 resource.full 조건과 projectileSpeedBonus attack adjustment를 지원해 최대 스테미나 조건 공격을 비용 지불 전 스냅샷으로 적용한다. 충전 반격은 캐릭터 비의존 CounterStockService가 반격 충전 보관/소비/활성시간 갱신을 담당한다.
- 3.636: 회피 계열 공유 증강을 개편했다. 신중한 반격은 기본 저스트 회피 반격 활성시간의 +200%, 치유 회피는 저스트 회피 시 최대 체력 10% 회복/회피거리 -15%, 가드 회피는 회피 시작 시 3초간 방어 +25%, 연속 회피는 추가 1회/회피거리 -15%로 변경했다. 가벼운 걸음 이모티콘을 신발로 변경하고, 일반 등급 예비 탄약을 추가해 평타 사용 시 현재 스테미나가 실제 요구량보다 부족하면 라운드당 1회 최대 스테미나의 50%를 즉시 회복한 뒤 사용 가능 여부를 다시 판정한다.
- 3.640: target-point 투사체 도착 정책에 `passWallsInFlight` 옵션을 추가했다. 이 옵션은 비행 중 중간 벽 충돌만 무시하고 최종 targetPoint의 벽 착탄/벽 스냅 판정은 기존 arrival 경로를 유지한다. 메후구 RMB 로프 투척에 적용해 벽 너머 목표까지 비행하면서도 최종 벽에는 정상적으로 로프를 설치한다.
- 3.639: 공유 증강 `예비 탄약`을 완전히 제거했다. 관련 stamina.reserve 발동 경로, 라운드 사용 상태, 로컬/원격 전용 연출도 함께 삭제했다.
- 3.637: 에라 파비 파비 레이저 피해를 50% 증가시켰다. 레이카의 직접 사용 평타/LMB 및 스킬/RMB 상태별 본체 공격 쿨다운을 40% 증가시키고, 피해 기반 가호 충전 비율을 50 피해당 자연충전 1.5초분으로 조정했다. 연속 회피의 추가 회피 간격은 80ms에서 40ms로 단축했다.
- 3.634: 페이즈/펠루나 요청 설명 문구를 반영했다. 부활 증강은 hidden 처리와 일반 stun/invulnerable 조합을 제거하고 공통 REVIVE CC + evasionInvulnerable(비타격 무적)로 통일해 로컬/원격 모두 같은 캐릭터 표시/CC 프레젠테이션을 사용한다. 타격 기반 state.progress 획득은 공통 ProgressHitTargetPolicy에서 summon/trainingBot 대상을 제외하며, attack on-hit progress와 character damage-dealt progress 모두 같은 정책을 사용한다.
- 3.632: 셰리나 비아의 LMB/반격 잔향과 RMB 더블링 progressRect 외곽선을 다른 설치형 범위와 동일한 점선으로 통일했다. 펠루나 LMB 선딜 중 contractingChargeCircle을 제거하고 미리보기만 유지한다. 펠루나 LMB III는 실제 damageRatio 1.6(+60%) 기준 설명을 참조하며, 반격은 기본 캐릭터색/현재 3단계일 때 주황색 AttackSpec을 기존 counter.execute.alternateWhen으로 선택한다. 캐릭터 tooltipSkills에 남아 있던 숫자 하드코딩(페이즈/셰리나/펠루나/프릴)을 실제 공격·필드·패시브·progress 데이터 참조값으로 치환했다.
- 3.633: 다즈빈/유이/하츠하츠 설명 문구를 요청한 표현으로 정리했다. 펠루나 3단계는 별도 LMB damageRatio가 아니라 ProgressStateService의 범용 thresholdModifiers가 실제 BuffService damage +60%를 활성/해제하도록 변경해 3단계 동안 공통 피해 증가 버프를 사용한다.
- 3.630: 셰리나 비아 RMB 사용 원과 베르 RMB/RMB 가속 사용 원의 시각 반경을 엔소냐 RMB pulse의 72px와 동일하게 통일했다. 실제 공격/장판 범위는 변경하지 않고 effect.spawn의 시각 반경만 수정했다.
- 3.629: 공격 미리보기 렌더를 엔티티 본체 패스 이전으로 이동해 점선 범위가 캐릭터 아래에 표시되도록 통일했다. 셰리나 반격은 기존 CounterModuleService charge preview를 사용해 300ms 동안 3개 projectile-path 직사각 미리보기 사거리가 0→798로 연속 증가한다.
- 3.628: 셰리나 LMB 차징 비용을 체리티/메인마드와 같은 during-charge 실시간 100~300 소모로 변경하고 차징 중 스테미나 자연회복을 막았다. 셰리나 반격은 실제 AttackSpec 사거리를 798로 수정하고 previewProjectilePaths로 3발 직사각 경로 미리보기를 사용한다. projectile-path rect field처럼 생성 전 range가 0이어도 halfWidth가 있는 실제 피해 field는 범위 공격 태그를 파생해 기존 범위 증폭 geometry scaler를 받도록 수정했다. 체리티 LMB는 기존 ChargedAttackService 기본 차징 미리보기를 활성화했다.
- 3.627: 셰리나 LMB 스테미나를 차징률 비례 100~300으로 변경하고 차징 미리보기는 3.0 기본 스타일을 사용한다. projectile-path 잔향의 생성 속도는 실제 투사체 속도와 경로 길이로 계산하며, 최근 LMB 경로 3개는 잔향 수명과 별도로 보존해 잔향이 사라진 뒤에도 더블링이 가능하다. RMB 잔향 피해 틱은 500ms로 교정했다. damageOnTrigger field도 실제 피해 범위이므로 범위 공격 태그/범위 증폭을 받게 수정했다. 반격 사거리는 LMB와 같은 798이며 3발 직사각 projectile-path 미리보기를 표시한다.
- 3.626: 셰리나 잔향을 pathTimeline으로 시작점→끝점 순서로 생성·소멸시키고 실제 field.area 충돌 범위도 같은 시간 geometry를 사용한다. damageStackGroup으로 겹친 잔향은 같은 대상에 가장 높은 피해 하나만 틱을 적용한다. 반격은 3발 동시 투사체 + 독립 counter 잔향으로 리메이크해 LMB/RMB 최근 잔향 목록과 분리했다.
- 3.625: 셰리나 비아 구현. LMB를 최대 0.7초 차징 투사체로 변경해 사거리가 20%~100% 연속 증가하며, 투사체 종료 시 실제 비행 경로와 동일한 rect field.area 잔향을 생성해 2.5초 동안 0.5초 간격 피해를 준다. RMB 더블링은 넉백을 제거하고 비용 500으로 변경하며 최근 잔향 3개를 확장 field로 재생성한다. 기존 field.area에 projectile-path anchor 해석을 추가하고 범용 field.expand-recent 모듈을 추가했다.

0. 최우선 규칙
- 코드를 추가, 삭제, 수정, 리팩터링하기 전에는 반드시 이 규칙 전체를 처음부터 끝까지 세세하게 정독한다.
- 캐릭터/스킬 설명의 스테미나 비용은 실제 비용이 0이어도 생략하지 않고 `스테미나 0`으로 표시한다. 단계 설명·추가 효과처럼 독립적으로 사용하는 행동이 아닌 정보 행만 비용 표기를 숨길 수 있다.
- 코드 작업을 시작하기 전 반드시 가장 먼저 규칙 전체를 읽었다고 명시한다.
- 이전 작업에서 읽었다는 이유로 생략하지 않는다.
- 모든 코드 구현 및 수정은 이 규칙보다 우선할 수 없다.

0-A. 기존 기능 선확인 규칙
- 새로운 기능을 추가하기 전에는 반드시 기존 코드와 모듈 전체에서 동일하거나 유사한 기능이 이미 존재하는지 먼저 확인한다.
- 동일하거나 유사한 기능이 존재하면 새 구현을 별도로 만들지 않고 기존 기능이나 모듈을 재사용, 응용, 확장 또는 일반화한다.
- 새로운 모듈은 기존 기능으로 합리적으로 표현할 수 없는 경우에만 추가한다.
- 이 확인 없이 새 기능이나 새 모듈을 추가하는 것을 금지한다.

0-A-1. 기존 코드 형식 우선 규칙
- 새 기능, 데이터, 설명, UI, 네트워크, 모듈 또는 시스템을 제작할 때 현재 코드에 동일하거나 유사한 용도의 형식, 구조, 패턴, 데이터 작성법이 이미 사용되고 있으면 그 방식을 우선 사용한다.
- 예외가 필요한 경우는 허용하지만, 특별한 이유가 없다면 새로운 형식을 임의로 만들기보다 기존에 사용 중인 형식을 재사용하거나 그 형식 안에서 확장하는 것을 우선 권장한다.
- 기존 형식으로 충분히 표현 가능한 내용을 캐릭터 전용 예외 형식이나 별도 표기 규칙으로 만들지 않는다.

0-B. 추측 수정·추측 보고 절대 금지
- 현재 기준 파일의 실제 코드를 직접 확인하지 않은 상태에서 구현을 추측해 수정하지 않는다.
- 실제 파일에 반영됐는지 검증하지 않은 내용을 수정 완료라고 보고하지 않는다.
- 원인, 기존 모듈 존재 여부, 변경 위치, 검증 결과를 추측으로 단정하지 않는다.
- 코드 수정과 패치 보고는 반드시 현재 기준 파일에서 직접 확인한 코드와 실행 가능한 정적 검증 결과를 근거로 한다.
- 확인할 수 없는 항목은 확인하지 못했다고 명시하며, 추측으로 빈 내용을 채우지 않는다.

0-C. effect.spawn 시각 이펙트 단일 생성 규칙
- 캐릭터, 공격, 버프, 디버프, CC, 이동, K.O., 전투 피드백 등 게임 월드의 모든 시각 이펙트 생성은 원칙적으로 공통 `effect.spawn` 모듈과 EffectSpawnService를 사용한다.
- 개별 시스템이 `Training.fx`에 직접 이펙트를 삽입하거나 캐릭터/스킬 전용 FX 생성 함수를 새로 만드는 것을 금지한다.
- 기존 이펙트도 수정 또는 리팩터링 시 가능한 범위에서 `effect.spawn` 생성 경로로 통합한다.
- 움직이는 이펙트는 `effect.spawn`의 `animation:true`와 animation 데이터로 표현한다. 이펙트 진행 위치를 공격 판정에 사용하는 경우 같은 animation state를 렌더와 판정이 공유해 보이는 위치와 실제 피해 위치를 일치시킨다.
- 같은 하나의 이펙트는 자기 화면과 다른 모든 플레이어 화면에서 완전히 같은 EffectSpec과 동일한 진행 타임라인을 사용한다. 위치, 크기, 지속시간, 색상, 채움/윤곽 알파, 선 두께, 점선 간격, variant, easing, animation 값 등 사소한 내부 시각 수치까지 일부만 골라 복사하거나 원격에서 다른 기본값으로 재구성하는 것을 금지한다. 상태 동기화가 반복되더라도 같은 이펙트의 start/progress/fade를 매 패킷마다 초기화하지 않는다. 서로 다른 phase/trigger의 이펙트가 같은 effectKey를 공유해 한쪽 화면에서만 갱신·삭제되는 구조도 금지한다. 네트워크 동기화가 필요한 이펙트는 공통 EffectSpawnService의 직렬화 가능한 EffectSpec 및 상대 타임라인 스냅샷을 그대로 전달한다.
- 자동 area 공격 FX와 movement.move 경로선도 로컬 전용 생성으로 두지 않고, 로컬에서 생성한 동일 EffectSpec의 presentationSnapshot을 원격에 전달한다. 원격 지속 투사체는 공격 액션보다 오래된 duel-state 누락 스냅샷으로 삭제하지 않는다.
- `effect.spawn`으로 합리적으로 표현할 수 없는 예외가 발견되면 별도 전용 구현을 임의로 추가하지 않는다. 예외가 필요한 이유, 재사용 불가능한 기존 구조, 필요한 대안을 사용자에게 먼저 별도로 보고한다.

0-D. 새 모듈 생성 사유 보고 규칙
- 새로운 모듈을 추가할 때마다 패치 보고에 반드시 다음 세 가지를 명시한다.
- `projectile.impact`는 투사체가 적/벽/경계/최대 사거리에서 종료될 때 충돌 지점에서 별도 AttackSpec들과 고정 좌표 `field.area`를 실행하는 범용 후속 모듈이다. 로켓, 수류탄, 착탄 장판이 재사용한다.
- `damageOnTravel:false + collisionTargets:true`인 충돌 전용 투사체도 적 접촉 순간 먼저 공통 `JustDodgeService.confirmProjectile()`을 통과한다. 저스트 회피가 성립하면 투사체만 제거하고 `projectile.impact` 후속 AttackSpec/field를 실행하지 않는다. 따라서 투사체 본체를 저회한 대상에게 그 접촉에서 파생된 폭발/기절/장판이 뒤늦게 적용되지 않는다.
- `field.area anchorMode:'point'`는 기존 InstalledAreaFieldService의 relation/interval/status/정리 경로를 그대로 사용하는 고정 좌표 장판이다.
- `field.area`의 trigger module은 `removeOnExit:true`를 사용하면 field를 벗어난 즉시 해당 field source의 효과를 제거한다. `modifier.set`뿐 아니라 `status.apply`도 같은 sourceId 규칙으로 CCService.removeSource()를 사용하며, 베르 감속 지대는 이 경로로 이탈 즉시 감속이 해제된다.
- 설치 `field.area` 자체의 공간 접촉은 저스트 회피 판정이 아니다. 장판에 실제 `state.attack` 피해가 있다면 그 피해 tick이 `DamagePipeline`에 도달하는 순간에만 공통 `JustDodgeService.confirmDamageAttempt()`로 저회를 판정한다. 피해가 없는 버프/디버프/상태 장판은 저회 후보가 아니며, 저회 성공은 field state의 생성/수명/제거와 연결하지 않는다.
- `delivery.area repeatCenterDistanceStart/repeatCenterDistanceStep`은 반복 범위 공격의 중심을 공격 방향으로 순차 이동시키는 범용 옵션이다.
- 반복 원형 `delivery.area`가 순차 중심 거리를 가지면 AttackPreviewService가 해당 반복 구간을 하나의 직사각형 예고로 자동 파생한다. 캐릭터/공격 ID 예외는 사용하지 않는다.
- `movement.knockback`/`movement.neutralize-knockback`의 `direction:'away-from-impact'`는 전달된 area 중심 또는 projectile impact point를 기준으로 바깥 방향을 계산한다. 폭발형 넉백이 source 위치에 종속되지 않는다.
- `projectile.presentation`은 `kind`와 `style`을 범용 보존한다. 베르 로켓은 legacy 주황 원형 본체와 25px 불꽃 꼬리 렌더를 `kind:'projectile-style', type:'rocket'` 데이터로 사용하며 무기 투사체로 잘못 태깅하지 않는다.
- `delivery.delayed-projectile-volley`의 count도 `pattern.scatter`와 동일하게 `다중 공격` 자동 파생의 실제 데이터 원본으로 취급한다.
- AttackSpec에 `delivery.delayed-projectile-volley`가 있으면 그 모듈이 해당 공격의 projectile 생성 횟수/타이밍을 전담하고 `delivery.projectile`은 투사체 수치 정의만 담당한다. 둘이 동시에 별도 발사를 생성하지 않는다.
- `delivery.delayed-projectile-volley aimMode:'live-source'`는 예약 시점의 angle을 고정하지 않고 각 projectile 실제 생성 시점에 로컬 소유자의 현재 조준각을 다시 해석한다. 온라인에서는 원격 action replay가 최초 각도로 가짜 연속탄을 만들지 않으며, 각 실제 발사 시점의 `duel-scheduled-projectile-shot`을 받아 동일 attack/execution/shot ordinal로 투사체를 생성한다.
- 중심이 이동된 원형 `delivery.area`의 벽 LOS는 캐릭터 source가 아니라 실제 `AreaGeometryService` 중심에서 검사한다. 폭발 판정과 벽 절단 polygon이 같은 중심을 사용한다.
- point `field.area`는 명시한 wallPolicy를 유지하며 생성 순간 AreaGeometry polygon을 EffectSpec.points로 저장한다. 장판 판정과 장판 렌더가 같은 벽 절단 형상을 사용한다.
- point `field.area`는 생성 순간의 벽 절단 `areaGeometry`를 state에 canonical snapshot으로 보존한다. 지속 판정, 저스트 회피 접촉, 로컬/원격 EffectSpec.points 렌더는 전부 이 동일 polygon을 재사용한다. `slowZoneAppear`도 points가 있으면 전체 원을 다시 그리지 않고 해당 polygon 자체를 fill/stroke한다.
- 반복 범위 공격의 `repeatPathWallPolicy:'block'`은 source에서 각 반복 중심까지의 경로가 최초로 벽에 막히는 지점부터 해당 반복과 이후 반복 자체를 생성하지 않는다. 각 생성된 폭발의 내부 범위는 자신의 `wallPolicy`로 다시 벽 절단된다.
- `projectile.impact`가 point `field.area`를 포함하면 해당 field의 `설치형`/형태/CC 태그도 같은 TagService 재귀 파생 경로를 사용한다.
- 반복 폭발 AttackSpec의 `range`는 마지막 반복 중심뿐 아니라 최외곽 실제 판정까지 포함한 값을 사용한다. 베르 반격은 중심 최대 400 + 폭발 반경 100 = 실제 최대 500이다.
  1) 왜 이 모듈을 새로 만들었는가.
  2) 기존 모듈의 재사용 또는 확장만으로 해결할 수 없었던 이유는 무엇인가.
  3) 새 모듈이 맡는 범용 책임과 앞으로 어떤 기능이 재사용할 수 있는가.
- 이유와 범용 책임을 설명할 수 없는 모듈은 추가하지 않는다.
- `input.drag-path`는 포인터 드래그 경로·거리·진행도·거리 비례 지속 스테미나 소모를 하나의 범용 입력 상태로 수집해 release 단계의 기존 Attack/Movement 모듈에 전달한다. `maxDistance`는 진행도와 비용 상한이며 실제 포인터 경로 수집은 계속할 수 있다. 드래그 중 스테미나가 소진되면 입력 상태는 유지한 채 경로 기록만 일시 정지하고, 외부 회복 등으로 스테미나가 다시 생기면 같은 드래그를 이어서 기록한다. 공격 범위 미리보기는 이 모듈이 직접 만들지 않고 기존 `preview.create`/AttackPreviewService를 사용한다. 하츠하츠뿐 아니라 자유 경로 돌진·그리기 공격·경로 설치물에 재사용한다.

1. 기존 Duels와 모든 시각적 디자인을 완벽히 동일하게 유지한다.
- 내부 구조는 새롭게 제작해도 플레이어에게 보이는 결과는 기존 Duels를 기준으로 한다.
- UI, HUD, 카드, 메뉴, 공격 미리보기, 투사체, 범위 표시, 피해 인디케이터, 이펙트, 애니메이션, 색상, 크기, 배치 등 시각 요소를 임의로 재해석하지 않는다.
- 일반 공격 투사체는 기본적으로 기존 Duels의 원형 투사체 렌더를 사용한다.
- 한 공격 실행에서 여러 투사체를 동시에 발사하지만 같은 대상에게 피해가 한 번만 적용되는 공격은 `pattern.scatter` + `hit.once-per-execution` 조합으로 표현하고 `특수 투사체`로 분류하며 기존 Duels의 정마름모 규격(반경×1.2, 채움 알파 0.25, 윤곽 알파 0.95, 2px, 마지막 30% 페이드)을 사용한다.
- `무기 투사체`는 망치, 낫, 모루처럼 실제 무기나 물체 자체를 던지는 공격에만 사용한다.
- 히트스캔 공격은 공격 투사체 계열과 동일한 채움 알파 0.25, 윤곽 알파 0.95, 2px 규격과 공격 색 계열을 사용한다.
- 게임 로직과 시각적 표현은 분리한다.

2. 캐릭터, 실제 공격, 실제 효과는 태그 시스템을 사용한다.
- 증강 자체에는 태그를 두지 않는다. 증강은 효과와 모듈을 조립하는 데이터 묶음으로만 취급한다.
- 증강이 발생시키는 실제 효과와 AttackSpec에는 그 효과가 실제로 무엇을 하는지를 나타내는 태그를 둔다.
- 단순 수치 Modifier는 값이 증가면 `증강 버프`, 감소면 `증강 디버프` 태그를 자동 파생한다.
- 태그는 출처가 아니라 실제 성질을 나타낸다. `증강 발동`, 특정 증강 이름 같은 출처 태그를 전투 Query용으로 사용하지 않는다.
- 같은 입력에서 여러 공격이 나와도 실제 공격 단위마다 태그를 가진다.
- 연속 공격의 각 타격도 독립 태그를 가지며 마지막 타격만 크리티컬이면 그 타격에만 크리티컬 태그가 존재한다.
- 태그 시스템이 처리할 수 있는 내용을 캐릭터 이름이나 스킬 이름 예외문으로 처리하지 않는다.

3. 사거리 분류 태그는 실제 사거리 값으로 자동 결정한다.
- 근거리, 단거리, 중거리, 장거리, 초장거리 등을 공격 데이터에 직접 입력하지 않는다.
- 실제 사거리 수치만 원본 데이터로 보유하고 중앙 사거리 분류기가 자동 파생 태그를 생성한다.
- 실제 사거리가 바뀌면 태그도 자동으로 바뀐다.
- 사거리 기준은 중앙 시스템 한 곳에만 존재한다.

4. 기존 Duels의 계정 시스템과 데이터는 그대로 이용하되 내부 코드 구조는 개선한다.
- 기존 계정 API, 로그인, 계정 데이터, 통계, 랭킹과 호환한다.
- 기존 계정 구현을 게임 로직 곳곳에 복사하지 않는다.
- 계정 서비스 또는 어댑터 계층을 통해 게임 로직과 분리한다.

5. 모든 일반 버프/디버프는 하나의 공통 Modifier 시스템을 사용하고 서로 중첩한다.
- 어떤 출처의 일반 버프/디버프라도 공통 시스템에서 등록, 유지, 계산, 만료한다.
- 같은 종류의 증가 효과와 감소 효과를 포함해 현재 활성화된 모든 Modifier 인스턴스의 수치를 합산한다.
- 예를 들어 이동속도 +30%와 +10%는 +25%, +25%와 -10%는 최종 +30%로 계산한다.
- 각 Modifier 인스턴스는 출처, 수치, 시작 시점, 지속시간, 만료 시점을 독립적으로 유지한다.
- 최대 체력, 최대 스테미나, 투사체 크기처럼 CombatStatsService 바깥에서 적용되는 특수 수치 변화도 별도 Modifier 저장소를 만들지 않고 반드시 BuffService에 등록한다. 적용하는 시스템은 달라도 값의 등록, 출처, 중첩, 제거는 BuffService 한 경로를 사용한다.
- BuffService에 활성 일반 Modifier가 존재하면 별도 presentation 플래그나 효과별 렌더 코드를 요구하지 않고 StatusPresentation이 자동으로 버프/디버프 표시 후보로 취급한다. 최대 체력, 최대 스테미나, 투사체 크기처럼 특수 Modifier는 BuffService의 계산/중첩 시스템만 공유하고 점선 링 표시 대상에서는 제외한다. 점선 링은 기존 우선순위 규칙에 따라 가장 우선하는 일반 버프/디버프 또는 CC 하나만 표시한다.
- 코드 수정 중 수치 증가/감소 효과가 BuffService를 우회해 직접 필드나 배율을 변경하는 경로를 발견하면, 그것이 CC 자체 판정, 캐릭터 원본값 설정, 피해/회복/스테미나 소비 같은 일회성 자원 변화가 아닌 이상 즉시 BuffService 기반으로 통합한다.
- 모든 퍼센트형 BuffService stat은 COMBAT_BUFF_DEFS에 min/max 상한을 반드시 가진다. 여러 Modifier를 모두 합산한 뒤 ModifierLimitService가 최종 합계에 제한을 적용하며, 실제 전투 계산과 점선 링 라벨은 같은 BuffService.resolve() 제한값을 사용한다.
- 상한은 증가/감소 양쪽에 대칭으로 걸지 않는다. 문제가 생기는 방향만 제한한다. 예를 들어 공격속도는 빨라지는 방향만 +90%에서 제한하고 느려지는 방향에는 디자인 상한을 두지 않는다. 단, 실제 계산에서 배율이 0 이하가 되어 역전되는 수학적 오류만 내부 안전값으로 방지한다. 최대 체력/최대 스테미나는 감소 방향만 -90%에서 제한하고 증가는 제한하지 않는다. 100%를 넘어도 결과가 더 이상 달라지지 않는 방향만 정확히 100%에서 제한한다.
- 새로운 일반/특수 퍼센트 Modifier stat을 추가할 때는 같은 패치에서 min/max 제한값도 반드시 정의한다. flat 수치처럼 퍼센트 상한 개념이 맞지 않는 경우에만 limitMode:'flat'을 명시한다.
- 이 규칙은 둔화, 속박, 기절, 빙결 등 CC에는 적용하지 않는다. CC는 공통 CC 시스템의 별도 중첩 규칙을 따른다.

6. 절대 어떤 상황에서도 하드코딩을 금지한다.
- 특정 캐릭터, 공격, 스킬, 증강만을 위한 이름 기반 예외 처리를 금지한다.
- 동일 규칙은 데이터, 태그, 모듈, 이벤트, Query 또는 공통 시스템으로 구현한다.
- 기존 시스템으로 표현할 수 없는 기능이면 캐릭터 전용 예외 코드 대신 재사용 가능한 시스템이나 모듈을 추가한다.

7. 모든 전투 개체는 동일한 Entity 시스템을 사용한다.
- 플레이어, 봇, 소환수, 더미, 분신 등 모든 전투 개체는 동일한 기본 Entity 구조를 사용한다.
- 피해, 회복, 버프, 디버프, CC, 넉백, 충돌, 타겟팅, 팀 판정은 대상 종류마다 별도 경로를 만들지 않는다.
- 개체 종류 차이는 Entity의 구성요소, 태그, 소유 관계 또는 데이터 차이로 표현한다.

8. 피해 계산 파이프라인은 단 하나만 존재한다.
- 평타, 스킬, 반격, 지속 피해, 투사체, 히트스캔, 범위 공격, 설치물, 소환수, 증강 피해 모두 하나의 공통 피해 파이프라인을 거친다.
- 어떤 코드도 HP를 직접 감소시키지 않는다.
- 피해량 계산, 주는 피해 증감, 받는 피해 증감, 방어, 크리티컬, 증강, 최종 피해, HP 반영, 피격 이벤트의 순서는 중앙 시스템에서 정의한다.

9. CC는 버프와 분리된 하나의 공통 CC 시스템을 사용한다.
- 둔화, 속박, 기절, 빙결 등 모든 CC는 공통 CC 시스템을 이용한다.
- 버프 시스템과 책임과 경로를 분리한다.
- 동일 종류 CC가 여러 개면 현재 활성 효과 중 가장 긴 남은 지속시간을 적용한다.
- 짧은 CC 인스턴스를 삭제하지 않는다.
- 모든 CC 인스턴스는 시작 시점, 지속시간, 남은 시간, 출처를 독립적으로 유지한다.
- 동일 출처의 같은 상태를 새 적용으로 교체·갱신해야 하는 효과는 범용 stackMode:'replace-source' 옵션을 사용한다. 특정 상태 이름으로 예외 처리하지 않는다.

10. 증강은 특별한 제한이 없으면 소유 플레이어와 그 플레이어의 소환수 모두에게 적용한다.
- 소환수에게 증강을 복사하거나 캐릭터별 예외를 만들지 않는다.
- Entity 소유 관계를 통해 실질적인 소유자를 조회한다.
- 플레이어 전용 또는 소환수 전용 제한은 증강 데이터나 태그 조건으로 명시한다.

11. 모든 스킬은 새로운 시스템이 아니라면 기존 범용 모듈을 조립해서 구현한다.
- 하나의 스킬을 하나의 거대한 전용 함수로 만들지 않는다.
- 입력, 방향, 거리 제한, 미리보기, 렌더, 발사, 이동, 충돌, 공격 발생 등 책임을 가능한 한 작게 쪼갠 범용 모듈로 구성한다.
- 새로운 동작이 필요하면 캐릭터 전용 코드가 아니라 재사용 가능한 새 모듈을 만든다.
- 새 모듈도 가능한 한 작은 책임 단위로 쪼개 활용도를 높인다.

12. 핫픽스와 덮어쓰기 방식을 절대 금지한다.
- 기존 잘못된 코드를 남겨두고 파일 하단에서 덮어쓰지 않는다.
- 동일 함수 재선언, 런타임 함수 교체, 중복 이벤트 처리, 임시 fallback, Observer를 이용한 사후 수정 방식으로 문제를 숨기지 않는다.
- 실제 원인을 찾아 원본 시스템을 수정하고 필요 없어진 기존 경로는 제거한다.
- 하나의 기능에는 하나의 정식 구현만 존재해야 한다.

13. 범용 시스템은 캐릭터 이름을 알지 못해야 한다.
- 전투, 피해, 버프, CC, 투사체, 히트 판정, 증강, Entity 등 범용 시스템에서 특정 캐릭터 이름이나 ID에 따라 동작을 바꾸지 않는다.
- 범용 시스템이 이해하는 것은 Entity, Attack, Ability, Tag, Status, Modifier, Projectile, Field, Module, Owner 등의 일반 개념뿐이다.
- 캐릭터 차이는 데이터, 태그, 모듈 구성과 설정값으로 표현한다.

14. 모든 공격 피해는 캐릭터의 Base Damage를 기준으로 한 비율로 정의한다.
- 모든 캐릭터는 하나의 Base Damage를 가진다.
- 각 공격은 절대 피해량이 아니라 Base Damage에 대한 Damage Ratio를 가진다.
- 일반적인 평타는 기본적으로 100%를 사용한다.
- 평타 피해가 기준이 되기 어려운 캐릭터도 공통 피해 체계 참여를 위해 Base Damage를 가진다.
- 실제 피해의 단일 원본은 Base Damage × Damage Ratio이며 이후 공통 피해 파이프라인에서 보정한다.
- 같은 실제 피해 수치를 여러 곳에 중복 저장하지 않는다.

15. 네트워크 코드를 게임 로직에 직접 섞지 않는다.
- 캐릭터 스킬, 공격, 피해, 이동, 상태 효과 내부에서 네트워크 전용 판정을 수행하지 않는다.
- 로컬용과 원격용 게임 로직을 따로 만들지 않는다.
- 입력 또는 네트워크 명령은 공통 Command로 Simulation에 전달한다.
- Simulation이 상태를 변경하고 Event를 발생시키며 네트워크 계층은 Command/State/Event의 송수신과 동기화만 담당한다.
- 오프라인, 훈련장, 온라인은 가능한 한 같은 게임 로직을 사용한다.

16. DUELS 3.0은 역할별 여러 소스 파일로 개발한다.
- 캐릭터는 캐릭터별 데이터 원본, 실행 기능은 공통 서비스 단위로 분리한다.
- 실행 순서와 공유 문맥을 유지하는 조립은 허용한다. 생성 결과를 직접 수정하지 않는다.
- 배포 파일명은 Duels.zip, 진입 HTML은 Duels.html로 고정한다.

17. 직접 지정 태그와 자동 파생 태그를 명확히 구분한다.
- 실제 데이터나 모듈 구성으로 확실히 판단 가능한 공격/효과 태그는 자동 파생한다.
- 사거리 값이 있으면 사거리 태그를 수동 입력하지 않는다.
- Projectile 모듈 사용으로 투사체 여부를 알 수 있으면 투사체 태그를 중복 입력하지 않는다.
- 수치 Modifier의 양수/음수는 각각 `증강 버프`/`증강 디버프`로 자동 파생한다.
- 상태 부여, 자원 회복, 피해 감소, 넉백처럼 모듈 구성으로 알 수 있는 효과 성질도 가능한 한 자동 파생한다.
- 크리티컬, 반격, 연계 마지막 타격 등 의도를 명시해야 하는 의미적 특성만 명시 태그로 둘 수 있다.
- 자동 파생 태그와 명시 태그는 하나의 통합 Tag Query 인터페이스로 조회한다.

18. 실제 공격 하나하나는 각각 독립적인 AttackSpec으로 취급한다.
- 입력, Ability, 실제 공격을 같은 개체로 취급하지 않는다.
- 하나의 입력이나 스킬에서 여러 공격이 발생하면 각 공격은 독립 AttackSpec을 가진다.
- AttackSpec은 Damage Ratio, 실제 사거리, 태그, 판정 정보, 모듈 구성을 포함한다.
- 키의 연속 평타 각 타격, 미아루키의 근거리/원거리 평타처럼 실제 공격 성질이 다르면 각각 독립 AttackSpec을 사용한다.
- Ability는 어떤 조건에서 어떤 AttackSpec이나 모듈 조합을 실행할지 결정하고 AttackSpec은 실제 한 번의 공격 성질을 정의한다.

19. 모든 캐릭터와 범용 시스템은 팀전, FFA 등 추가 멀티플레이 모드를 고려해 설계한다.
- 현재 1대1 방에서는 방장이 준비 상태를 갖지 않고 게임 시작을 관리한다. 참가자가 준비 완료했고 두 플레이어의 teamId가 서로 다를 때 방장의 `room.start-request` Trigger가 캐릭터 선택으로 진입시킨다. 방장 혼자서는 시작할 수 없다. 팀 판정은 Room/Relation 공통 teamId만 사용한다.
- 모든 `.char-card[data-id]` 우클릭은 `CharacterCardInteractionService` 하나의 이벤트 위임 경로만 사용하며 화면별 우클릭 핸들러를 만들지 않는다.
- 캐릭터 카드의 레코드 상세는 모든 화면에서 동일한 absolute overlay 레이아웃을 사용하고 카드의 기본 콘텐츠를 숨긴다. 카드 하단 레코드는 1행 `레코드 / 등급`, 2행 우측 정렬 점수의 고정 2줄 구조를 사용하며 카드 밖으로 넘치지 않는다.
- 기본 캐릭터 카드에는 레코드 텍스트를 표시하지 않는다. 레코드 등급/점수는 우클릭 통계 상세에서만 `레코드 / 등급` + 다음 줄 점수 구조로 표시한다.
- 프로필 메인 캐릭터 저장 중에는 특정 캐릭터 카드만 가리지 않고 프로필 캐릭터 선택 영역 전체를 검은 반투명 오버레이로 덮고 중앙에 `적용중`을 표시한다.
- 캐릭터 선택/시작 증강/라운드 사이 선택 화면의 캐릭터·증강 선택지는 `SelectionEntranceAnimationService`를 통해 프로필 캐릭터 선택지와 같은 순차 등장 애니메이션을 사용한다. 재사용된 DOM에서도 애니메이션이 확실히 재생되도록 강제 reflow 대신 Web Animations API를 사용한다.
- 게임 중 증강 인벤토리 변경은 `OnlineAugmentInventorySyncService`로 즉시 동기화하고 양쪽 좌상단 HUD를 다시 렌더한다.
- 브라우저 blur/visibilitychange/pagehide 또는 게임 UI 탭·버튼 클릭 시 `GameInputResetService`로 키보드/포인터 홀드 상태를 전부 해제한다.
- 회피는 `EntityDodgeService` 하나가 로컬/원격 엔티티 모두의 상태·이동·이펙트 사건을 생성한다. 자연 체력 회복의 무행동 판정은 `NaturalHealthRegenActivityService`가 관리하며 피해·공격·일반 이동·회피 등 플레이 행동은 회복 대기시간을 갱신한다. 정밀 이동만 `precisionMovement:true` 예외로 자연 회복을 막지 않는다. 온라인 회피는 `duel-action:dodge`로 재생한다.
- 반격 선딜 방향은 로컬/원격 모두 `CounterModuleService.trackAim` 규칙을 공유한다. 원격은 자기 타이머로 공격을 확정하지 않고, 소유자가 실제 발동 순간 전송한 `duel-counter-resolve`의 최종 각도로 `CounterModuleService.finish`를 실행한다. 차징 반격은 같은 패킷의 `resolvedCharge`에 최종 사거리·spread·투사체 속도를 함께 보내 피격 권위 클라이언트도 동일한 AttackSpec으로 실행한다. 선딜 중 방향은 `duel-state.counterWindupAngle`로 계속 동기화한다. 공격 선딜 범위/미리보기는 별도 명시가 없는 한 항상 해당 공격 소유자 본인 화면에서만 렌더한다.
- 좌상단 증강 HUD는 세션 시작 때만 그리지 않고 현재 캐릭터/증강 목록의 런타임 시그니처와 `augment-inventory-changed` 사건을 통해 즉시 갱신한다.
- 소유자에서만 발생하는 월드 프레젠테이션 사건(저스트 회피·증강 발동 이펙트 등)은 `OnlinePresentationSyncService`로 상대 화면에 동일한 Presentation 메서드를 재생한다. 화면 흔들림/FOV처럼 관전자 시점에 종속되는 화면 효과는 월드 이펙트와 분리한다.
- 온라인 사망 K.O. 연출은 일반 `entity-defeated` 예측 이벤트에서 즉시 재생하지 않는다. 실제 소유 플레이어의 사망 보고를 P1이 roundToken 기준으로 확정한 `duel-death-confirmed`에서만 재생한다. 사망 위치가 현재 카메라 안에 있을 때만 실제 월드 위치/방향으로 레이저·발사 이펙트를 그리고, 화면 밖이면 사운드와 화면 흔들림만 재생한다. `duel-state.alive=false`는 원격 표시 상태일 뿐 사망 판정 트리거로 사용하지 않고, 소유자의 명시적 `duel-round-death`만 authoritative 사망 입력으로 사용한다.
- 실제 적 처치 보상은 authoritative `duel-death-confirmed`에서만 발동한다. 네트워크 `sourcePid`는 패킷 발신자 예약 필드이므로 사망 원인 공격자는 반드시 `killerPid`로 별도 운반한다. 피해자 소유 클라이언트가 마지막 실제 공격자를 `killerPid`로 사망 보고하고, 호스트는 이를 roundToken 기준으로 확정해 모든 참가자에게 같은 `duel-death-confirmed`를 중계한다. 탈주/연결 종료의 silent death는 처치로 계산하지 않는다. 유효한 처치마다 처치자 체력은 `min(maxHealth, health + maxHealth*0.3)`, 스테미나는 `maxStamina`로 직접 갱신한다.
- 온라인 방 수명주기: 참가자 연결 종료와 호스트 연결 종료를 전체 페이지 초기화로 처리하지 않는다. 참가자 이탈은 `RoomMatchLifecycleService`가 단일 처리하고, 현재 라운드에서는 탈락으로만 반영한 뒤 다음 라운드 경계에서 실제 참가자 목록과 모드를 재계산한다. 연결된 실제 참가자가 1명 이하가 되면 매치를 중도 종료하고 같은 방 생성 화면으로 복귀한다.
- 호스트 승계: 호스트 연결이 종료되면 기존 호스트를 제외한 연결 순서가 가장 빠른 멤버부터 같은 4자리 방 코드를 인계받는 후보가 된다. 새 호스트는 기존 PID/프로필/점수/증강/라운드 상태를 유지하고 나머지 클라이언트는 자신의 기존 PID로 재연결한다. 호스트가 나가기 버튼으로 정상 종료한 경우에도 다른 플레이어가 남아 있으면 `room-closed`를 보내지 않고 동일한 승계 경로를 사용한다.
- 게임 중 이탈 계정/게스트의 식별자는 `blockedRejoinKeys`에 남겨 기존 전투 참가자 권한 복귀만 막는다. 같은 사용자가 다시 방에 접속하는 것은 허용하되 새 spectator 멤버로만 등록하고, 관전 버튼을 눌러야 실제 관전 상태가 된다. 호스트 승계를 위한 migration 재연결만 기존 sessionKey+PID가 일치할 때 기존 PID를 복원한다.
- 관전 상태는 `member.spectator`(현재 매치 비참가자)와 `member.spectating`(실제로 관전 진입 완료)을 분리한다. 점수판 관전자 수는 `spectating===true`만 센다. 중도 입장/재입장만으로는 전투 프레젠테이션 화면으로 자동 전환하지 않고, 반드시 관전 버튼 요청을 host가 승인한 뒤에만 `spectating=true`와 spectator phase packet을 적용한다. 관전 카메라 중심 좌표 자체를 실제 카메라 이동 가능 범위로 clamp해 경계 밖 내부 이동량이 누적되지 않게 한다.
- 채팅은 기존 Duels의 Enter 열기/최근 메시지 플로팅/기록 패널/Escape 닫기 구조를 공통 `OnlineChatService`로 유지하며, 3~4인과 관전자에서도 동일한 브로드캐스트 경로를 사용한다. 타이핑 상태는 PID별로 관리하고 비정상 종료 시 자동 만료한다.

- DOT/상태 피해처럼 대상 소유 클라이언트에서만 계산되는 피해/사망의 월드 이펙트도 `OnlinePresentationSyncService`로 복제한다. 직접 공격은 양쪽에서 동일 공격 실행을 재생하므로 중복 복제하지 않는다.
- 정상 매치 종료 후에는 리매치/처음으로 선택 화면을 만들지 않고 기존 방의 초기 상태로 복귀한다. 두 참가자의 준비 상태와 매치 런타임은 초기화한다. 이때 `GameHudVisibilityService.hideAll()`로 전투/증강/점수/결과/채팅/훈련장 HUD를 전부 숨긴다.
- 온라인 매치 진행 중 상대 플레이어가 0명이 되면 방 복귀가 아니라 전체 페이지 reload를 실행해 새로고침과 동일한 완전 초기화 후 메인 화면으로 복귀한다.
- 온라인 매치 진행 도중 새 연결이 들어오면 현재 매치 참가자 목록에는 추가하지 않고 spectator로 등록한다. 해당 사용자는 방 화면의 `관전` 버튼으로 현재 authoritative round-start 상태를 받아 기존 온라인 Entity/네트워크 재생 경로를 그대로 관전하며 WASD로 spectator 카메라를 이동한다.
- 캐릭터 선택 화면은 기존 Duels와 같이 `scr-select` 하나에서 PvP용 `confirm-pvp-wrap`(랜덤/선택 완료)과 훈련장용 `confirm-training-wrap`(훈련장 입장/뒤로)을 분리해 사용한다. 온라인 준비 완료 후에는 좌클릭 캐릭터 변경만 잠그고 카드 hover/우클릭 정보는 유지한다.
- 1대1은 캐릭터 선택 → 시작 증강 선택 → 라운드 시작 → 사망 판정 → 라운드 결과 → 라운드 사이 캐릭터 변경/패배자 증강 선택 → 다음 라운드 흐름을 사용한다. 최종 승수 도달 시 결과 화면으로 전환하며 게임 중 임의 나가기 버튼은 두지 않는다. 결과 화면에서만 리매치/처음으로를 제공한다.
- 온라인 점수와 라운드 종료 판정은 현재 호스트 권한 보유자 단일 권한으로 처리하고 roundToken으로 중복/지연 결과를 차단한다. 방 설정은 총 판 수가 아니라 요구 승리 수(1~8)를 직접 저장한다. 시작 증강/라운드 준비 완료 후 대기시간은 2명 4초, 3명 6초, 4명 8초다. 사망은 80ms 동시 사망 유예 후 P1이 한 번만 확정한다. 라운드 승자 확정 즉시 남은 승자는 다음 라운드까지 무적 처리한다.
- 모든 온라인 모드의 라운드 결과는 게임 세션을 즉시 정지하거나 전체 화면을 검게 전환하지 않는다. 기존 월드 위에 약한 암전과 라운드 결과 문구만 표시하며 다음 준비 화면으로 넘어가기 전까지 이동·조작 권한과 네트워크 상태 동기화를 유지한다.
- 1대1 첫 라운드와 각 다음 라운드의 전투 맵은 P1이 플레이 가능한 맵 중 하나를 무작위 선택해 authoritative round-start 데이터로 공유한다. 라운드 사이 상대 증강 선택은 상대가 먼저 준비해도 숨기고, 양쪽 준비 완료 후에만 상대가 실제 선택한 증강 결과를 공개한다.
- 맵은 기존 Duels의 타일맵 생성기와 목록을 단일 기준으로 사용한다. 설계는 80×56 세부 격자를 사용하되 실제 월드 블록은 기존 크기인 40×28(블록당 50×50)로 정렬한다. 벽 충돌체는 실제 블록 경계에 정확히 맞추고 블록 단위를 벗어난 임의 크기 벽을 만들지 않는다. FFA는 같은 50×50 블록 크기로 54×54 정사각형(2700×2700)을 사용하며 두 대각선에 대해 완전 대칭을 유지한다.
- 온라인 전투 중 디버그 조작 탭의 맵 변경은 `OnlineDebugMapSyncService`를 통해 현재 맵 ID와 실제 `DebugMapService` 적용을 양쪽 클라이언트에 동일하게 전파한다. 그 외 개발자 조작 탭의 캐릭터 변경, 증강 지급/제거, 체력·스태미나, 무한/정지/반격 플래그, CC·독, 버프/디버프, 강제 행동, 더미 추가/제거는 `OnlineDebugControlSyncService`의 `duel-debug-control` 명령 하나로 양쪽에 동기화한다.
- 온라인 FFA: 3~4인에서 정확한 2+2 두 팀 구성이 아닌 유효한 팀 분포는 FFA로 판정한다. 2대1·3대1·2+1+1도 FFA이며 같은 색 유저는 같은 teamId를 유지해 실제 아군으로 판정한다. FFA 라운드는 마지막 개인이 아니라 마지막 생존 팀 1개가 남으면 종료한다. 승리 팀의 현재 참가자가 2명 이상이면 팀원 모두 승점을 얻고 팀 색상 승리 문구를 사용하며, 승리 팀이 1명이면 기존 닉네임 승리를 사용한다. 패배 측 전원은 다음 준비에서 각자 증강 선택지를 받는다. FFA 좌상단 증강 HUD와 점수 UI는 기존 FFA 형식을 유지한다.
- FFA 레코드 정산은 개인 수가 아니라 teamId별 팀 수와 팀 최종 순위 기준이다. 팀은 마지막 구성원이 탈락한 시점에 순위가 확정되며 같은 팀 구성원은 항상 같은 placement를 받는다. 4팀전은 1등만 승리, 4등만 패배이며 2·3등은 승리도 패배도 아닌 중립이다. 3팀전은 1등만 승리, 3등만 패배이며 2등은 중립이다. 중립 결과는 플레이 횟수만 증가하고 승/패 통계와 레코드 점수는 변하지 않는다. 2:1:1처럼 4명이더라도 3팀이면 3팀전 규칙을 사용한다.
- 불균형 팀 구성의 승리팀은 FFA 1등의 팀수 배수를 사용하지 않고 불균형 승리 배율을 우선한다. 다인 팀이 1인 팀을 이기면 2대1은 1/2, 3대1은 1/3이며 1인 팀이 2인/3인 팀을 이기면 각각 1.5/2배다. 정확한 2대2 TEAM은 승리점수×3, 패배점수×1이다. 플레티넘 이상 일반 패배 점수 차감은 없다.
- 매치 참가자 중 동일 계정 또는 동일 기기가 단 한 쌍이라도 있으면 해당 매치의 모든 참가자는 레코드 점수를 얻지 못한다. 각 클라이언트는 localPid 쌍만 보지 않고 전체 matchPids의 계정/기기 식별자를 검사한다.
- 매치 진행 중 직접 방을 나가면 동일 계정/동일 기기 매치가 아닌 경우 현재 사용 캐릭터 레코드를 차감한다. 없음~골드는 고정 -50, 다이아 이상은 현재 티어 패배값 절대치의 2배를 음수로 적용하며 패배값이 0이면 -50이다. 기존 티어 하한선은 유지한다.
- 성능 규칙: 매 프레임/고주기 경로에서는 고정 배열·트리거·타입 목록을 새로 만들지 않는다. 프로필/캐릭터 카드 정적 카탈로그도 캐시하고, 프레임 렌더용 증강 게이지 배열·Set·상태 객체는 풀링해 재사용한다. HUD는 사건 기반으로 갱신하고, 33ms 위치 동기화와 전체 상태/버프 재동기화 주기를 분리한다. 동일 네트워크 패킷을 여러 Peer에 방송할 때는 연결마다 다시 직렬화하지 않고 `NetworkPayloadCodec.transport()` 결과 하나를 재사용한다. reliable DataChannel의 bufferedAmount가 128KiB를 넘은 경우 대체 가능한 `duel-state`만 폐기하고 사건성 패킷은 그대로 보존한다.
- 구조 규칙: 후처리용 `<style>` 블록을 추가하지 않고 `#duels3-styles` 단일 스타일 소스의 실제 규칙 위치를 수정한다.
- 전역 이벤트 규칙: 동일 브라우저 이벤트를 기능별로 중복 등록하거나 `window.__...Bound` 플래그로 막지 않는다. resize처럼 공통 이벤트는 조정 서비스 하나에서 분기한다.
- 고주기 UI 규칙: tooltip pointermove와 디버그 실시간 갱신처럼 화면 상태에 종속된 작업은 해당 UI가 열려 있을 때만 등록/실행하며, 100ms 갱신을 위해 60fps rAF 루프를 돌리지 않는다.
- 4자리 방 번호가 PeerJS에서 이미 사용 중이면 사용자에게 재생성을 요구하지 않고 `RoomService.openHostPeer()`가 아직 시도하지 않은 다른 번호로 자동 재시도한다.
- 라운드 준비에서 양쪽 준비 완료 후에는 선택 UI를 숨기고 시작 증강 결과 화면처럼 양쪽의 확정 캐릭터 카드와 상대가 획득한 증강 결과를 함께 표시한다.
- 증강은 현재 공유 증강 단일 풀만 사용한다. 캐릭터 전용 증강 시스템은 만들지 않는다.
- PeerJS로 전송하는 시간값에는 Infinity/NaN을 직접 넣지 않는다. 무한 지속 시간은 `remaining:0 + infinite:true` 형식으로 직렬화하고, 수신 시에만 다시 Infinity로 복원한다.
- 1대1 전투 상태 스냅샷은 소유자 기준으로 sequence를 검증하며, 위치/체력/스테미나뿐 아니라 CC·버프 잔여시간을 원격 미러에 동기화한다. 원격 미러 DOT는 표시/판정 상태만 유지하고 피해는 중복 계산하지 않는다. 능력 입력 패킷도 actionSequence로 중복/역순 실행을 차단한다.
- 새 1대1 매치/리매치의 캐릭터 선택 진입은 host의 duel-select를 단일 authoritative 경계로 사용하고 양쪽 모두 이전 선택/증강/점수/라운드 토큰/카운트다운 상태를 초기화한다. 네트워크 사망 패킷의 roundToken은 0/누락을 현재 토큰으로 보정하지 않는다.
- 온라인 세션에서 훈련장 전용 설정, DPS, 무한 자원, 훈련 봇 UI를 재사용하지 않는다. 원격 좌표는 첫 상태만 즉시 적용하고 이후에는 보간하며 월드 렌더와 미니맵이 같은 원격 Entity를 사용한다.
- 1대1 전용 판정을 범용 전투 코드에 넣지 않는다.
- 팀, 적대 관계, 소유 관계, 타겟 가능 여부는 캐릭터 이름이나 게임 모드 이름을 검사하지 않고 공통 관계 판정 시스템으로 처리한다.
- FFA와 TEAM 모두 Room의 공통 teamId를 그대로 사용한다. 모드와 무관하게 같은 teamId는 아군, 다른 teamId는 적이며, 차이는 맵·스폰·UI·라운드 구성 규칙으로만 표현한다.
- 플레이어, 봇, 소환수, 더미 등 모든 Entity는 같은 관계 판정 규칙을 사용한다.

20. 새로운 기능이나 수정 후에는 렉 유발 가능성을 점검한다.
- 매 프레임 불필요한 배열, 객체, DOM 노드, 타이머를 생성하는 구조를 피한다.
- 반복 탐색과 전체 목록 복사를 피하고 가능한 한 기존 데이터와 직접 순회를 사용한다.
- 동일 기능을 더 가볍게 구현할 수 있다면 더 효율적인 방식을 우선한다.
- 중간점검 3.223: CC 표시는 실제 `entity.statuses`에 존재하는 타입만 순회하고 Entity별/프레임별 캐시를 재사용한다.
- 중간점검 3.223: 버프 월드 표시는 Entity별 배열/항목 pool을 재사용하고 미니맵 겹침 판정은 임시 플레이어 배열을 만들지 않는다.
- 중간점검 3.223: 미사용 타일맵 상수/난수 함수/동일 구현 미사용 pair helper와 후속 CSS에 완전히 덮이는 중복 선언을 제거한다.
- 렉을 유발할 가능성이 있던 구현을 더 효율적인 방식으로 변경했다면 패치 보고에서 이를 명시한다.

21. 모듈은 사용자가 모듈만으로 캐릭터를 제작할 수 있는 수준의 독립적인 제작 단위로 설계한다.
- 모듈은 단순한 내부 함수 분리나 특정 스킬용 헬퍼가 아니다.
- 사용자가 제공된 모듈들의 세부 파라미터를 직접 조정하고 조합하는 것만으로 새로운 캐릭터와 스킬을 설계할 수 있어야 한다.
- 모듈은 캐릭터 이름, 스킬 이름, 특정 입력키를 알지 못한다.
- 입력, 조준, 드래그, 홀드, 차징, 지연, 반복, 조건, 자원 소모, 공격 생성, 투사체 이동, 산탄 패턴, 히트스캔, 범위 판정, 이동, 넉백, 돌진, 상태 부여, 소환, 필드 생성, 미리보기, 렌더 이벤트처럼 가능한 한 작은 책임 단위로 나눈다.
- 각 모듈은 필요한 수치와 옵션을 파라미터로 받아 재사용 가능해야 한다.
- 서로 비슷한 기능을 별도 모듈로 복제하지 않고 범용 모듈의 파라미터 차이로 표현할 수 있는지 먼저 확인한다.
- 기존 모듈 조합으로 구현 가능한 기능이면 새로운 모듈을 추가하지 않는다.
- 새 모듈이 필요하면 특정 캐릭터 전용이 아니라 다른 캐릭터에서도 조합 가능한 수준으로 일반화한다.
- 조건부 능력과 증강은 공통 Trigger 모듈을 사용한다. Trigger는 이벤트와 조건만 검사하며 효과 자체를 알지 못한다.
- Trigger 모듈은 증강 전용이 아니며 캐릭터 능력, 공격, 패시브 등 모든 조건부 기능에서 동일하게 재사용한다.
- Trigger는 `event`와 `conditions`를 파라미터로 받아 조건 충족 시 뒤에 연결된 범용 효과 모듈 체인을 즉시 실행한다.
- 사망 직전, 피해 받음, 피해 적중, 공격 태그 조건, 쿨다운 준비 등은 캐릭터/증강별 전용 분기 대신 Trigger의 이벤트와 조건으로 표현한다.

22. 캐릭터, 스킬, 증강을 구현한 뒤 사용한 모듈을 반드시 구체적으로 설명한다.
- 모듈 이름만 나열하지 않는다.
- 각 모듈이 무슨 기능을 담당하는지 설명한다.
- 각 모듈에서 어떤 파라미터를 조절할 수 있는지 설명한다.
- 해당 캐릭터나 스킬에서 실제로 어떤 값으로 사용했는지 설명한다.
- 왜 그 모듈을 사용했는지 설명한다.
- 비슷한 역할의 기존 모듈이 있다면 같이 언급하고, 왜 사용하지 않았는지 설명한다.

23. 모든 반격기는 공통 반격 모듈을 사용한다.
- 모든 반격기는 기본적으로 0.3초의 선딜레이를 가진다.
- 반격 모듈은 선딜레이와 적중 시 부여할 CC 모듈을 파라미터로 가진다.
- 반격에는 최소 하나의 CC가 필요하다.
- CC의 종류는 제한하지 않는다. 게임 내에 존재하는 어떤 상태이상이든 반격의 CC로 사용할 수 있다.
- 넉백도 CC로 인정하며, 다른 상태이상이 존재하면 넉백은 필수 요소가 아니다.
- 반격의 선딜레이와 CC 부여는 캐릭터 이름을 검사하지 않고 공통 반격 모듈에서 처리한다.

24. 항시 지속 효과를 제외한 모든 게임플레이 효과는 공통 Trigger 모듈을 통해 시작한다.
- Trigger는 증강 전용이 아니라 캐릭터 능력, 입력, 공격, 적중, 피격, 사망 직전, 쿨다운, 상태 변화, 자원 조건, 거리 조건 등 게임 전체의 조건부 실행에 사용하는 표준 진입점이다.
- Trigger는 event와 conditions를 파라미터로 받고, 조건이 모두 충족되면 연결된 modules를 즉시 실행한다.
- 좌클릭/우클릭/반격 입력처럼 사소한 사용 조건도 Trigger 데이터로 표현한다.
- 평타 여부, 직접 적중 여부, 쿨다운 준비, 특정 상태 보유, 자원 충분 여부, 사망 예정 여부처럼 게임플레이 의미가 있는 조건을 개별 시스템의 이름 기반 if문으로 흩어놓지 않는다.
- 단, 좌표 유효성, 0 나눗셈 방지, 배열 범위 검사처럼 게임플레이 조건이 아닌 내부 안전 검사는 Trigger로 만들지 않는다.
- 항시 적용되는 Modifier, 상시 렌더 데이터, 상시 파생 태그처럼 기다리는 조건 없이 계속 존재하는 효과만 Trigger를 거치지 않는다.
- Trigger 자체는 효과의 정체를 알지 못하며 캐릭터/증강/스킬 이름을 검사하지 않는다.
- 새로운 Trigger 이벤트나 조건 감지 방식을 추가할 때는 실제 구현과 같은 패치에서 아래 'Trigger 사용 가능 목록'도 반드시 갱신한다. 목록에 없는 감지 방식을 암묵적으로 추가하지 않는다.
- 캐릭터, 증강, 능력을 새로 만들기 전에는 반드시 아래 목록을 먼저 확인하고 기존 Trigger 이벤트/조건 조합으로 표현 가능한지 검토한다.
- 이후 어떤 코드 수정 중이든 게임플레이 의미가 있는 조건부 실행이 Trigger를 거치지 않는 것을 발견하면 요청 범위와 직접 관련이 없더라도 즉시 공통 Trigger 구조로 교정한다. 새 기능을 추가하면서 기존 직접 조건 분기보다 Trigger로 표현하는 편이 더 일관되고 재사용 가능하면 같은 패치에서 Trigger로 구현하거나 변환한다. 단, 내부 안전 검사와 순수 수학/자료구조 검사는 예외로 한다.

24-A. Trigger 사용 가능 목록
[EVENT: Trigger가 언제 평가되는지]
- input.press : 일반 입력 누름. input.slot 조건과 조합해 LMB/RMB/COUNTER 등 특정 입력을 구분한다.
- input.release : 일반 입력을 뗄 때 평가한다. 홀드 후 릴리스 발동처럼 입력 종료 시점이 실제 행동 조건인 능력에 사용한다.
- input.dodge : 회피 입력 시 평가한다.
- input.hold-repeat : 누르고 있는 입력의 반복 실행 시점을 평가한다. 일반 공격 쿨다운/Ability 대기 조건과 조합한다.
- damage-dealt : 실제 피해가 확정되어 공격자가 피해를 입힌 뒤 평가한다. 적중 후 효과, 흡혈, 독, 스턴샷 등에 사용한다.
- damage-received : 실제 피해가 확정되어 대상이 피해를 받은 뒤 평가한다. 피격 반응, 버서커, 쿨다운 초기화 등에 사용한다.
- before-damage-received : 최종 피해를 체력에 반영하기 직전에 평가한다. 피해 감소/무효화처럼 들어오는 피해를 수정해야 하는 효과에 사용한다.
- before-defeat : 체력이 0 이하가 된 뒤 사망을 확정하기 직전에 평가한다. 사망 방지, 부활 직전 효과 등에 사용한다.
- time.update : 시간 경과를 검사해야 하는 상태에서 평가한다. 선딜 종료, 예약 실행 등에 사용한다.
- bot.attack : 훈련장 봇이 공격을 시도할 때 평가한다.
- attack.hit : 공격 판정이 실제 대상에 적중했을 때 평가한다. 투사체/범위 공격의 공통 적중 진입점이다.
- entity.respawn : 사망 Entity의 리스폰 시점을 평가한다.
- resource.changed : 체력/스테미나 등 Entity 자원 값이 실제로 변한 직후 평가한다. 조건부 지속 Modifier의 활성/해제에도 사용한다.
- ability.module : Ability 내부 모듈 체인에서 앞 모듈 처리 결과에 따라 다음 모듈을 조건부 실행할 때 평가한다.
- room.changed : 멀티플레이 방의 멤버/팀/준비 상태가 변했을 때 평가한다. 매치 포맷 진입 조건에 사용한다.
- room.start-request : 방장이 게임 시작 버튼을 눌렀을 때 평가한다. 인원/참가자 준비/팀 조건을 모두 만족해야 캐릭터 선택으로 진입한다.

[CONDITION: Trigger가 무엇을 검사하는지]
- input.slot { slot } : 현재 입력 슬롯이 지정 슬롯인지 검사. 현재 lmb, rmb, counter 사용.
- entity.alive : 실행 주체가 살아있는지 검사.
- entity.dead : 실행 주체가 사망 상태인지 검사.
- health.ratio-lte { value } : 현재 체력 비율이 지정 값 이하인지 검사. 라스트 댄스 같은 조건부 지속 효과에도 같은 판정기를 사용한다.
- health.ratio-gte { value } : 현재 체력 비율이 지정 값 이상인지 검사.
- health.ratio-lt { value } : 현재 체력 비율이 지정 값 미만인지 검사.
- health.ratio-gt { value } : 현재 체력 비율이 지정 값 초과인지 검사.
- combat.can-act : 기절/빙결 등 현재 전투 상태상 행동 가능한지 검사.
- combat.can-dodge : 현재 전투 상태상 회피 가능한지 검사.
- ability.pending-ready : 해당 Ability의 선딜/대기 상태가 끝났는지 검사.
- counter.ready : 공통 반격 준비 시간이 남아 있는지 검사.
- cooldowns.ready { attackIds[] } : 지정 Attack들의 일반 공격 쿨다운이 모두 준비됐는지 검사.
- cooldown.ready { cooldownId, shareExecution? } : 증강/효과의 공통 Cooldown이 최대 충전인지 검사.
- time.ready { at, sourceProperty? } : 지정 시각에 도달했는지 검사. sourceProperty를 주면 실행 주체의 해당 시각 속성을 직접 읽는다.
- impact.direct : DOT가 아닌 직접 적중/직접 피해인지 검사.
- attack.tag { tag } : 현재 AttackSpec이 지정 태그를 가지고 있는지 검사. 평타/투사체/넉백 등 실제 공격 성질 조건에 사용.
- resource.gte { resource, value } : 현재 자원이 지정 값 이상인지 검사. health/stamina 등 Entity 수치에 사용.
- state.exists { stateKey } : actionState에 지정 상태가 존재하는지 검사.
- state.absent { stateKey } : actionState에 지정 상태가 존재하지 않는지 검사.
- state.phase { stateKey, phase } : 지정 actionState가 특정 phase인지 검사.
- state.progress-gte { stateKey, value, strict? } : 범용 진행도 상태의 현재 값을 임계값과 비교한다. 기본은 이상(>=), strict:true면 초과(>)로 검사한다. 적중 스택, 무기 충전률, 콤보 단계처럼 수치형 actionState 조건에 사용한다.
- summon.available { stateKey } : 지정 소환수가 파괴 복구 대기 중이 아닐 때 참이다. 소환수가 현재 활성/비활성인지는 구분하지 않고 파괴 쿨다운만 검사한다.
- source.property.truthy { property } : 실행 주체의 범용 속성이 참인지 검사.
- source.property.falsy { property } : 실행 주체의 범용 속성이 거짓인지 검사.
- context.truthy { key } : 현재 Trigger context의 값이 참인지 검사.
- context.falsy { key } : 현재 Trigger context의 값이 거짓인지 검사.
- context.exists { key } : 현재 Trigger context에 지정 값이 null/undefined가 아닌지 검사.
- source.property.lte { property, value } : 실행 주체의 숫자 속성이 지정 값 이하인지 검사.
- source.property.gte { property, value } : 실행 주체의 숫자 속성이 지정 값 이상인지 검사.
- usage.available { limit } : 해당 효과의 사용 횟수가 제한 미만인지 검사. 생명당 1회 같은 제한에 사용.
- room.members-count { value } : 현재 방의 참가 인원이 정확히 지정 값인지 검사한다.
- room.all-ready : 현재 방의 모든 참가자가 준비 완료인지 검사한다.
- room.teams-distinct : 현재 방 참가자들의 team 식별자가 서로 모두 다른지 검사한다. 개별 팀 분포 검사에 사용할 수 있다.
- room.match-format-valid : 현재 참가자/팀 구성이 `MatchModeService`의 DUEL/TEAM/FFA 중 하나로 유효한지 검사한다. 2명은 서로 다른 팀이면 DUEL, 정확한 2명+2명 두 팀 구성만 TEAM, 그 외 3~4인은 팀 색이 2개 이상 존재하면 FFA.
- room.non-host-ready : 방장을 제외한 모든 참가자가 준비 완료인지 검사한다. 방장은 준비 상태를 갖지 않고 게임 시작을 관리한다.
- buff.source-absent { stat, key } : 해당 증강/효과가 지정 stat에 같은 source key의 버프/디버프를 아직 등록하지 않았는지 검사. 쿨다운 완료 후 준비 버프를 한 번만 부여하는 경우 등에 사용.

[목록 관리 규칙]
- 위 EVENT/CONDITION 이름은 실제 코드의 event/type 문자열과 반드시 완전히 동일하게 유지한다.
- 새 조건이 기존 파라미터 확장으로 표현 가능하면 새 CONDITION을 만들지 않고 기존 CONDITION을 확장한다.
- 캐릭터 이름, 증강 이름, 스킬 이름을 조건 타입으로 추가하지 않는다.
- 조건은 '누가 만든 기능인가'가 아니라 입력, 상태, 태그, 자원, 시간, 거리, 쿨다운처럼 재사용 가능한 게임 상태를 검사해야 한다.


- 모든 **자기 이동기**는 `movement.move` 모듈과 `MovementAbilityService` 하나만 사용한다. `control` 기본값은 `fixed`, 필요할 때만 `input`을 사용한다. 이동 수치는 `speed`(units/sec), `duration`(ms), `distance` 중 정확히 두 값만 입력하고 나머지 하나는 공통 계산한다. 목표 지점/투사체를 향하는 이동은 런타임에 계산된 목표 거리를 `distance` 입력으로 간주한다. 일반 `movement.move`의 기본 충돌 정책은 `passWalls:true`, `passEnemies:false`이며, 벽에 막혀야 하는 이동만 `collision.passWalls:false`를 명시한다. `movement.knockback`은 적중 대상 CC 전용, Space 회피는 회피 시스템 전용 저수준 이동으로 분리한다. 벽 통과 이동 종료 후 필요한 경우 `resolveEmbedded()`로 실제 비충돌 위치에 복귀한다.
- `movement.move` 모듈에 `이동기` 태그가 있으면 `MovementAbilityService.start()`가 공통 `dash-line` 이동 흔적을 자동 생성한다. 개별 이동기는 색/두께/알파/지속시간만 `presentation`으로 덮어쓸 수 있고, `이동기`가 아닌 자가 넉백은 자동 흔적 대상이 아니다.
- 라운드 생존 판정은 `_deadPids`만 보지 않고 참가 Entity의 `alive`와 `health`도 함께 검사한다. 호스트 승계/탈주 직후에도 즉시 같은 생존자 평가를 실행한다.
- 준비 완료 플레이어는 본인이 팀을 바꿀 수 없지만 호스트는 준비 상태를 해제하지 않고 강제로 팀을 변경할 수 있다. 호스트가 다른 플레이어 팀을 강제 변경하면 이전 팀 색→새 팀 색 그라데이션의 전투 토스트를 **변경된 플레이어 화면에만** 표시한다.
- 온라인 2대2 팀전: 정확히 4명의 참가자가 두 팀에 2명씩 배치된 경우에만 `MatchModeService.TEAM`으로 판정한다. 팀전 맵은 기존 1대1 40×28(2000×1400)의 10:7 비율을 유지한 50×35(2500×1750) 50px 타일맵이며 기존 40개 전투 맵 각각에 대응하는 팀전 맵을 생성한다. 같은 팀 두 명은 좌/우 진영에 가까이 모여 스폰한다. 한 팀의 현재 참가자가 모두 사망하면 상대 팀이 라운드 승리하며 패배 팀의 현재 참가자 전원에게 다음 준비 증강 선택지를 제공한다. 팀전 중 한 팀원이 탈주하면 현재 라운드는 TEAM 판정을 유지하고 다음 라운드 경계에서 남은 3인을 FFA로 재평가한다. 같은 팀 두 명이 모두 탈주해 해당 팀에 연결된 플레이어가 0명이 되면 매치를 즉시 종료한다. TEAM 승리 문구는 `빨강 승리!`처럼 승리한 RoomTeams 색상 이름과 실제 팀 색을 사용한다. 승점은 팀원 둘에게 동일하게 기록하며 중앙 점수판은 두 팀의 공유 승점을 한 줄로 표시한다.
- 방의 `게임 시작` 버튼 활성화와 실제 `requestGameStart()` 실행 가능 여부는 `RoomService.matchEntryTrigger()` 하나를 동일하게 사용한다. UI에서 별도의 인원/준비/팀 분포 조건을 중복 구현하지 않는다. 따라서 DUEL/TEAM/FFA 판정 변경은 `MatchModeService`와 Trigger에만 반영하면 버튼 상태에도 즉시 동일하게 적용된다.
- 진행 중인 매치에서 실제 연결 게임 플레이어(`connected=true`, `departed=false`, `spectator=false`)가 1명 이하가 되는 순간은 호스트/비호스트/호스트 승계 여부와 관계없이 즉시 매치 종료 조건이다. `RoomMatchLifecycleService.abortIfInsufficient()` 하나가 이를 판정하며, 호스트는 authoritative `abortMatchToRoom()`으로 모든 연결자에게 종료를 전파하고 비호스트는 `abortLocalMatchToRoom()`으로 즉시 로컬 매치 상태/HUD/타이머를 정리해 방 화면으로 복귀한다. `duel-member-left` 수신과 기존 호스트 이탈로 시작되는 migration도 같은 조건을 즉시 검사한다.
- TEAM 맵 대칭 규칙: 10:7 직사각형 비율을 유지한 정규화 좌표에서 **양방향 대각선 대칭**을 모두 적용한다. 주대각선은 `(u,v)->(v,u)`, 반대 대각선은 `(u,v)->(1-v,1-u)`이며 두 변환을 같은 타일 equivalence component에 묶는다. 따라서 모든 TEAM 맵은 두 대각선에 대해 동시에 대칭이고, 두 대칭의 합성인 180도 회전 대칭도 자동 성립한다. 스폰 안전구역 역시 component 단위로 비워 대칭을 깨지 않는다.
- 캐릭터 선택 아군 미리보기: 온라인 선택 화면에서 카드 클릭은 확정 준비와 별개의 `duel-character-preview` 상태를 전송한다. 호스트는 같은 teamId의 현재 참가자에게만 해당 상태를 중계하며 적 팀에는 전송하지 않는다. 같은 팀의 미리선택 카드는 팀 색상 윤곽/글로우로 표시하고 카드 우하단에 해당 플레이어 닉네임 배지를 표시한다. 실제 확정 선택은 기존 `duel-character-ready` / `duel-character-state` 경로를 그대로 사용한다.
- 매치 승리 종료 연출: `duel-round-result`의 기존 승리 문구를 3초 유지한 뒤 호스트가 `duel-match-ending` 프레젠테이션 패킷을 전송한다. 모든 플레이어는 같은 `round-result-overlay`에 `매치 종료`를 2초 표시하고, 그 후 호스트가 기존 `finishMatchToRoom()` / `duel-return-room` 경로로 방 화면에 복귀시킨다. 각 클라이언트가 독립적으로 방 복귀 타이머를 만들지 않고 authoritative host만 최종 복귀를 실행한다.
- 캐릭터 선택 아군 미리보기는 항상 `RoomService.localPid`를 제외하고 렌더한다. 본인 클릭 선택은 기존 `.sel` 선택 표시만 사용하며, 팀 색상 `team-preview-selected`와 우하단 닉네임 배지는 다른 아군의 현재 클릭 선택에만 표시한다.
- 캐릭터 선택 아군 미리보기는 최초 캐릭터 선택(`select`)과 라운드 준비의 캐릭터 변경(`between`)에서 동일한 `duel-character-preview` 상태와 `renderCharacterPreviews()` 렌더 경로를 사용한다. 라운드 준비에서 캐릭터 카드를 클릭하면 같은 팀 아군에게 팀 색상 강조와 우하단 닉네임 배지가 즉시 표시되고, 같은 카드를 다시 눌러 변경 선택을 취소하면 preview도 즉시 제거된다. 본인 선택은 두 화면 모두 기존 `.sel`만 표시하고 아군 미리보기 스타일에서는 제외한다.
- 라운드 준비 아군 증강 미리보기: `duel-augment-preview`는 확정 `duel-between-ready`와 분리된 클릭 상태이며, 호스트가 같은 teamId 아군에게만 중계한다. 다른 아군이 고른 증강 카드는 팀 색상 윤곽/글로우와 우하단 닉네임 배지로 표시하며 본인 증강은 기존 `.sel`만 표시한다. 적 팀에는 미리보기 패킷을 보내지 않는다.
- 게스트 캐릭터 카드 레코드 스타일: 게스트는 mastery 스타일을 제거하지 않고 항상 레코드 0점의 `none` 티어를 사용한다. 따라서 일반 계정의 0점 캐릭터 카드와 외곽선/글로우가 완전히 동일하다.
- 온라인 팀 색상 체력바: 온라인 플레이어의 월드 체력바와 하단 HUD 체력바는 RoomTeams의 teamId 색을 `TeamColorPresentationService` 하나로 사용한다. 훈련장 대상은 기존 표시를 유지한다.
- 온라인 이름 가독성: 월드 플레이어 이름은 12px bold, 검은 4px 외곽선, 팀 색 본문으로 표시한다.
- FFA 스폰 배정: 좌표 집합은 기존 정다각형 스폰을 유지하고 host가 매 라운드 `spawnOrder`만 무작위화해 round-start에 넣는다. 모든 클라이언트와 중도 관전자는 동일한 authoritative spawnOrder를 사용한다.
- 방 프로필 카드: 우클릭 base/stats/records 모드를 PID별로 보존해 room-state 재렌더에도 유지한다. 팀 버튼은 34px hit area + pointerdown 입력을 사용하고 비호스트는 클릭 직후 로컬 표시를 갱신한 뒤 host broadcast로 최종 확정한다.
- 좌상단 전투 HUD는 input shield를 사용해 아이콘 pointer/click이 월드 공격 입력으로 전달되지 않는다.
- 라운드 준비 캐릭터 변경은 `betweenSelections`에만 저장하고 카운트다운 종료 직전 다음 라운드 시작 경계에서만 `duelSelections`에 확정 반영한다. 준비 중 좌상단 HUD는 이전 캐릭터를 유지한다.
- 온라인 전투 동기화: state 전송은 25ms, state/action에 sender timestamp 및 action source 좌표를 포함한다. 렌더 보간 좌표와 충돌 좌표를 분리하고 충돌은 최신 state를 짧게 extrapolation한 `netCollisionX/Y`를 사용한다. 원격 action은 발동자의 실제 source 좌표로 교정하고, 원격 투사체는 추정 transport delay만큼 최대 4.5 frame 초기 진행을 보정한다. 기존 DamagePipeline/AttackModule onHit 흐름은 유지해 넉백·상태이상·증강 효과의 판정 경로를 분기시키지 않는다.
- 상태 링 텍스트는 점선 링보다 시각적 우선도가 낮도록 10px로 표시하고 다중 상태 간 세로 간격도 13px로 축소한다.
- 시작 증강 선택의 캐릭터 카드는 `card._recordAccountData`로 해당 PID의 실제 Room profile snapshot을 소유하며, 캐릭터 통계/레코드 상세은 로컬 AccountState가 아니라 그 소유자 프로필의 `characterStats`/`characterRecords`를 읽는다. PlayerProfileService.snapshot은 온라인 공유용 캐릭터별 plays/wins/losses를 포함한다.
- 온라인 월드 이름 본문 색은 팀 색으로 변경하지 않고 기존 고정 밝은 색 `#f4f7fb`를 유지한다. 아군 위치 표시는 별도 반투명 팀색 점선으로 로컬 플레이어 위치와 살아있는 아군 플레이어 위치를 연결해 표현한다.
- 좌상단 증강/캐릭터 HUD는 `game-wrapper` 바깥 DOM이므로 단순 버블링에 의존하지 않는다. `mousedown`을 기존 `PointerHoldInputService.slot()/press()` 경로에 직접 연결해 좌/우 클릭 시 일반 월드 클릭과 동일한 공격 입력을 발생시키며, UI pointer-events는 유지하고 contextmenu 기본 메뉴만 막는다.
- 모든 ProjectileService 탄환 본체는 기존 형상/채움/윤곽 디자인을 유지한 채 주황색 `rgba(255,135,35,.92)` 외곽 glow(shadowBlur 9)를 공통 적용한다. 투사체에 연결된 보조 링크 선은 글로우 대상이 아니다.
- DOT 틱 규칙: burn은 0.5초, poison/bleed는 기본 1초 단위로 피해를 주며 지속시간 끝 시점의 정수 틱을 포함한다. 예: 1초 화염은 0.5초와 1초에 각 1회, 2초 독은 1초와 2초에 각 1회. freeze는 1초마다 활성 틱을 주며 자연 만료/정화/소스 제거 등 어떤 방식으로 풀릴 때까지 실제 freeze DOT 피해를 한 번도 받지 못했다면 해제 순간 정상 freeze DOT 1회를 보장한다.
- 관전 카메라는 WASD 자유 이동에 더해 wheel로 0.65~1.8배 줌, 좌클릭한 살아있는 플레이어 추적, 우클릭 추적 해제를 지원한다. 추적은 기존 Online Entity를 직접 camera focus로 사용하고 별도 관전 복제 객체를 만들지 않는다.
- 처치 보상은 기존 30% 체력/스테미나 전량 회복과 함께 `regenDelay -100%` 버프를 700ms 부여하며 같은 BuffService/CombatStatsService 경로를 사용한다.
- 온라인 저스트 회피 성공 여부는 회피 대상의 소유 클라이언트만 `JustDodgeService.confirm()`할 수 있다. 성공 시 `duel-just-dodge-confirmed`를 전송하고, 다른 화면에서 해당 원격 플레이어의 회피 중 예측 적용했던 피해가 있으면 그 피해를 즉시 롤백한다. 원격 미러는 자체 충돌 계산으로 회피 성공을 확정하지 않는다.
- 모든 실제 피해는 종류와 전달 방식에 관계없이 저스트 회피 대상이다. 투사체/범위/지속 선분처럼 공간 형상이 있는 공격은 기존 형상 기반 저스트 회피를 우선 사용하고, `DamagePipeline`까지 도달하는 모든 피해 시도는 공통 `JustDodgeService.confirmDamageAttempt()`를 거친다. 따라서 burn/poison/bleed/freeze 등의 상태 피해, 메후구 로프 같은 지속 필드 피해, 이후 추가되는 비공간 피해도 별도 예외 없이 저스트 회피할 수 있다.
- 온라인 미니맵의 모든 플레이어 점은 캐릭터 고유색이 아니라 `RoomTeams`의 실제 팀 색을 사용한다.
- 아군 연결 점선은 로컬 플레이어와 `teamId`가 완전히 같은 살아있는 플레이어를 직접 연결하며 팀 색, dash `[6,6]`, alpha .46, lineWidth 2를 사용한다.
- 모든 탄환 본체 주황 글로우는 `rgba(255,128,24,1)`, shadowBlur 17로 강화한다.
- 관전 플레이어 추적은 마우스 위치를 검사하지 않는다. 관전 중 좌클릭할 때마다 `RoomService.matchPids()` 순서의 살아있는 플레이어를 순환하며 추적하고, 우클릭은 `followPid`를 비워 자유 관전으로 복귀한다. 사망 안내의 `~에게 죽었습니다!` 아래에는 자유 관전일 때 `좌클릭으로 플레이어 관전`, 플레이어 추적 중일 때 `우클릭으로 자유 관전`을 표시한다.
- 처치 보상의 `regenDelay -100%`는 자연회복 idle을 0으로 만드는 의미이므로 버프 부여 직후 `nextHealthRegenAt`을 현재 시각으로 맞추고 `HealthRegenService.update()`를 즉시 1회 실행해 일반 자연회복이 idle 종료 순간 첫 틱을 주는 것과 동일하게 즉시 회복을 시작한다.
- 아군 연결 점선은 기존 팀 색상/두께/dash를 유지하되 alpha를 .46에서 .28로 낮춘다.
- DOT 만료 보존 규칙: `CCService.live()`는 상태 end에 도달했더라도 `tickAtEnd=true`이고 `nextTick<=end`인 마지막 틱이 아직 소비되지 않았다면 상태를 삭제하지 않는다. 따라서 상태/스탯/UI 조회가 `CCService.update()`보다 먼저 실행되어도 2초 DOT의 2초 틱이 사라지지 않는다.
- 온라인 직접 피격 권위: 원격 대상에 대한 공격자 화면의 기하 충돌은 `NetworkHitAuthorityService.prediction()`으로만 처리하며 체력/CC/DOT/넉백/onHit을 확정하지 않는다. `effectsOnly` 공격도 같은 권위 규칙을 사용한다. 실제 대상 소유 클라이언트에서 동일 공격이 자기 로컬 캐릭터와 충돌했을 때만 `DamagePipeline`과 `AttackModuleService.onHit`을 실행한다. 직접 공격 피해가 적용되면 피격자 클라이언트가 `duel-hit-confirmed`를 전송해 공격자에게 적중 사실을 통보한다. DOT/상태 피해는 이미 대상 소유 클라이언트에서만 틱하므로 별도 hit-confirmed를 보내지 않는다. 공격자 화면만 맞았다고 판단하고 피격자 화면이 맞지 않았다면 확인 패킷이 없으며 실제 피해는 처음부터 적용되지 않는다.
- 온라인 `damage-dealt` 증강은 피격자 권위 클라이언트의 원격 공격자 복제본에서 소비하지 않는다. 피격자는 피해를 확정해 `duel-hit-confirmed`만 보내고, 실제 공격자 소유 클라이언트가 동일 `AttackExecution.sequence`를 복원해 `damage-dealt` 트리거를 실행한다. 따라서 증강 쿨다운/사용횟수/흡혈/공격자 자원처럼 소유자 상태를 바꾸는 효과는 실제 소유 Entity에만 반영된다.
- 온라인 원격 대상의 CC는 공격자 화면의 원격 Entity `statuses` Map에 예측 기록하지 않는다. 상태 Map은 대상 권위 `duel-state` combatSnapshot만 갱신하며, 공격자 측은 `duel-status-apply` 요청만 전송한다. 따라서 장판형 반복 CC가 예측 추가와 authoritative snapshot 교체 사이에서 삭제/재생성되어 점선 링이 깜빡이는 현상이 없다.
- 온라인 combatSnapshot은 기본 150ms baseline을 유지하고, CC/Buff가 실제로 추가·갱신·제거된 Entity만 `combatSnapshotDirty`로 표시해 다음 25ms 상태 패킷에 즉시 포함한다. 짧은 장판 CC도 변경 사건 직후 동기화되며, CC가 존재한다는 이유만으로 전체 combatSnapshot을 50ms 주기로 계속 보내지 않는다.
- `modifier.set`은 `duration`을 지원하며 미지정 시 기존처럼 Infinity다. 공격방어는 `damage-dealt` 확정 후 defense +30%를 2000ms 갱신한다.
- 월드 상태 표시는 CC와 버프를 분리한다. CC는 현재 살아 있는 상태 중 presentation 적용 시각이 가장 최근인 하나만 문자+점선 링으로 표시하며, 그 상태가 끝나면 다음으로 최근인 활성 CC가 자동 표시된다.
- `field.area`가 부여하는 CC의 presentation 적용 시각은 반복 trigger 시각이 아니라 대상이 해당 field instance에 진입한 시각이다. 이탈 후 재진입하면 새 진입 시각으로 갱신한다.
- 장판형 CC의 점선링 최근성은 상태 duration/start 갱신과 분리한다. `presentationAppliedAt`/`presentationStartedAt`은 최초 진입 시각으로 고정하고, 장판 내부 반복 refresh는 기계적 CC 지속시간만 갱신한다. 이탈 후 재진입할 때만 점선링 최근성이 새로 갱신된다.
- CC 점선링 최근성은 대상 권위 클라이언트의 `presentationOrder`를 단일 기준으로 사용한다. 원격 sender의 `performance.now()`/순번은 서로 비교할 수 없으므로 `duel-status-apply` 수신 시 제거하고 대상 권위에서 다시 부여한다. `replace-source`/`refresh-type`의 지속 갱신은 최초 표시 순번을 보존한다. `CCService`와 상태 적용 서비스의 순번 생성기도 하나로 통합하고, 상태 변경 revision으로 같은 프레임의 StatusPresentation 캐시까지 즉시 무효화한다.
- 버프는 캐릭터 외곽 점선 링을 사용하지 않는다. 평상시 캐릭터 왼쪽에는 DMG/DEF/SPD/REGEN의 +/- 축약만 표시하고, TAB을 누르는 동안 활성 BuffService modifier 전체를 수치 포함 세로 목록으로 표시한다.
- TAB은 개발자 패널 단축키가 아니다. 개발자 권한 계정은 백틱(`Backquote`)을 눌러 기존 DebugPanel을 연다.
- DebugPanel의 버프 토큰 스타일은 `BuffStatusPresentation.styles`를 단일 기준으로 사용한다. 상태 표시 분리 후 제거된 `StatusPresentation.buffs`를 참조하지 않는다.
- DebugPanel 버프 토큰/편집기 이름은 월드 축약명과 분리해 `COMBAT_BUFF_DEFS.label`을 사용한다. 따라서 regenFlat/regenPercent/regeneration은 각각 `초당 체력 회복 · 고정` / `초당 체력 회복 · 퍼센트` / `재생`으로 구분된다.
- 월드 버프 축약 표시는 13px/16px line-height, TAB 상세 표시는 11px/15px line-height를 사용한다.
- 공유 증강 15~21번은 `공격방어`, `범위 증폭`, `힐링`, `가벼운 걸음`, `런 앤 건`, `배속`, `치유회피` 순서다.
- `범위 증폭`은 히트스캔 공격에만 적용한다. 장당 범위 +25%, 피해 -10%를 합연산하며 무기 투사체 크기 증가는 없다.
- 증강 에픽 등급 내부 ID는 `epic`만 사용하며 구형 별칭은 두지 않는다.
- 런 앤 건의 이동속도 +100%는 `modifier.set perStack:true`로 중첩 수만큼 합산한다.
- `attackAdjustments`는 `augmentCache.counts`의 고유 ID별 stackCount를 한 번만 합산하고 최종 배율을 한 번 적용한다.
- 히트스캔 범위 증가는 delivery.area/delivery.hitscan의 판정 크기에 적용한다. 반복형 delivery.area의 중심 시작거리/간격은 공격 배치 거리이므로 범위 증폭으로 변경하지 않는다.
- projectile.impact 보조 AttackSpec과 projectile.return 귀환 AttackSpec도 `AugmentService.prepareAttack()`을 거친다.
- 온라인 개발자 증강 변경은 대상 소유자가 실제 inventory를 수정하고 `duel-augment-inventory` 하나를 canonical 복제 경로로 사용한다.
- `movement.move replaceActive:true`는 기존 자기 이동기를 취소하고 새 이동으로 교체한다. 리안 RMB는 방패대시 중 백업 이동을 위해 이 범용 옵션을 사용한다.
- 이동 종속 swept damage는 `requireMovementExecution:true`로 발동한 이동의 executionSequence에 결합할 수 있다. 같은 stateKey의 다른 이동으로 replace되어도 이전 이동의 피해 판정은 이어지지 않는다.
- `MovementAbilityService.state()`는 로컬 Entity에서는 actionState를 사용하고, 온라인 원격 Entity에서는 소유자가 `duel-state`로 보낸 `_remoteMovementEffectState`를 우선한다. 원격 `duel-action` 재생이 만든 보조 actionState가 권위 movement execution을 덮어쓰지 않으므로 이동 실행번호 종속 피해 판정이 양쪽 화면에서 동일하다.
- `ability-used`는 공격을 직접 발사하지 않는 성공한 스킬 능력도 공통 증강 Trigger에 전달한다. 런 앤 건은 이 사건과 AttackSpec의 `스킬` 태그를 사용한다.
- `ability-used`의 스킬 판정은 base AttackSpec 하나만 보지 않고 실제 성공한 Ability module의 의미 태그와 실제 resolved AttackSpec 태그를 `usageTags`로 합친다. 따라서 평타 입력에 조건부 스킬 이동이 섞인 루뷰 RMB→LMB도 실제 실행된 `movement.move`의 `스킬/이동기` 태그를 기준으로 런 앤 건이 발동한다.
- 루뷰 RMB→LMB는 망치까지 접근하는 본 이동만 `스킬/이동기`이며, 사거리 끝 추가 이동은 `motionMode:'knockback'` 자가 넉백 followup이라 의미 태그를 상속하지 않는다. RMB→RMB도 `스킬/귀환`만 가지며 자가 넉백에는 `이동기` 태그를 부여하지 않는다.
- 홀드 평타 연사는 `PointerHoldInputService`의 공통 규칙 하나만 사용한다. `input:'lmb'`이면서 실제 AttackSpec에 `평타` 태그가 있으면 기본적으로 쿨다운마다 반복하고, 차징/홀드형처럼 연사를 막아야 하는 평타만 `inputPolicy.repeatWhileHeld:false`로 명시한다. 캐릭터별 `repeatWhileHeld:true`/`repeatMode:'cooldown'` 중복 선언은 두지 않는다. RMB/스킬은 자동 홀드 연사 대상이 아니다.
- 타우 평타의 `state.progress`는 `when:'on-hit'`를 대상별로 처리한다. 한 번의 평타가 여러 적을 맞히면 실제 적중 확정된 적 수만큼 스파크가 각각 +1되고 최대 3에서 포화된다. 차징 평타 선택은 공격 실행 전에 현재 게이지를 검사하므로, 같은 일반 평타가 여러 명을 맞혀 그 순간 최대 충전이 되어도 그 공격 자체가 차징 평타로 바뀌지 않고 다음 평타부터 차징 평타가 된다.
- `field.area.rangeRef.type='impact-attack-range'`는 projectile.impact가 준비한 보조 AttackSpec의 실제 delivery.area 범위를 설치 장판 범위와 프레젠테이션 반경에 재사용한다.
- 범위 증폭는 별도 Effect type을 사용하지 않는다. augment의 `attackAdjustments` 데이터와 기존 `TagService`/`AttackQueryService`를 사용한다. 표시 설명에는 히트스캔 범위 +25%와 피해량 -10%만 적고, 숨겨진 효과로 `무기 투사체` 태그 공격의 실제 projectile radius와 weapon-projectile presentation radius를 +25% 적용한다.
- 런 앤 건은 기존 `attack-fired` GameEvent를 증강 Trigger로 전달하고 `attack.tag:'스킬'` 조건 + `modifier.set speed +100% / 200ms`만 사용한다.
- 치유 회피는 기존 `just-dodge` GameEvent에서만 발동하며 `resource.restore resource:'health', maxResourceRatio:.10`으로 최대 체력의 10%를 회복한다. 일반 회피는 회복하지 않으며 회피 거리 -15%를 함께 적용한다.
- `cooldown.consume oncePerExecution:true`는 같은 AttackExecution의 다중 타격이 `shareExecution:true`로 준비 상태를 공유하더라도 쿨다운 시작 시각은 한 번만 소비한다. 스턴샷은 한 번의 다중 평타 실행에서 준비 효과를 공유하되 4초 게이지는 최초 소비에서만 초기화한다.
- 아군 연결 점선은 팀 색상/dash `[6,6]`/lineWidth 2를 유지하되 alpha를 13%로 표시한다.
- 관전 스페이스 이동: 관전 중 Space는 전투 회피를 호출하지 않고 `spectatorDash()`를 사용한다. 현재 WASD 방향 또는 마지막 관전 이동 방향으로 기존 회피 거리 `GAME_DATA.dodge.dist`만큼 카메라를 즉시 이동시키며, 스태미나/무적/저스트 회피 같은 전투 효과는 생성하지 않는다. 자유 이동/대시는 플레이어 추적을 해제한다.
- 관전/부활 안내의 주 메시지 묶음은 화면 중앙(`50%`)보다 위, 상단과 중앙 사이인 canvas 높이 37% 지점을 기준으로 배치한다.
- 월드 상단 텍스트 레이아웃은 이름 → 상태효과 → DPS 순으로 겹치지 않게 계산한다. 이름은 `radius+30px` 위, 상태효과의 가장 아래 라벨은 `radius+48px` 위에서 13px 간격으로 위로 쌓고, DPS는 현재 가장 위 상태 라벨보다 최소 15px 더 위에 배치한다.
- 온라인 개발자 모드의 캐릭터/증강 변경은 현재 Entity만 수정하지 않고 매치 authoritative 상태에도 즉시 영속화한다. `character` 변경은 해당 PID의 `RoomService.duelSelections`를 갱신하고 라운드 준비 중 `betweenSelections`가 있으면 `characterId/resolvedCharacterId`도 같은 값으로 바꿔 countdown 종료 시 이전 선택이 되살아나지 않게 한다. `augment-acquire/remove`는 변경 직후 실제 owner의 `augments` 배열 전체를 `RoomService.matchAugments[pid]`에 복사한다. 따라서 다음 `duel-round-start` 패킷이 개발자 모드에서 변경한 캐릭터와 증강을 그대로 사용한다.
- 관전/부활 안내 묶음은 화면 높이 29%를 기준으로 표시해 기존 37%보다 더 위로 올린다.
- 관전 Space 이동은 좌표 순간이동이 아니라 `spectatorDash()`가 방향/잔여거리만 예약하고 `updateSpectatorDash(dt)`가 약 170ms 동안 기존 회피 거리만큼 빠르게 이동시킨다. 경계에 막히면 잔여 대시는 즉시 종료한다.
- 아군 연결 점선은 최대 650px 이내의 같은 teamId 아군에게만 표시한다. 180px 이내에서는 기존 최대 alpha 13%를 사용하고, 180~650px 구간에서 거리에 따라 선형으로 13%→0% 페이드되어 650px 이상에서는 완전히 표시하지 않는다.
- 일반 관전자(`onlineConfig.spectatorOnly`) 화면에도 관전 조작 안내를 표시한다. `followPid`가 없으면 `좌클릭으로 플레이어 관전`, 플레이어 추적 중이면 `우클릭으로 자유 관전`을 `관전 중` 아래에 표시하며 FFA 사망 관전과 동일한 상태 기준을 사용한다.
- 아군 연결 점선은 고정 650px이 아니라 현재 화면 크기와 관전 줌을 반영한 화면 반대각선 거리를 가시 시작점으로 사용한다. 아군이 화면에 들어오기 시작하는 거리에서는 alpha 1.5%로 아주 옅게 보이고 가까워질수록 증가해 180px 이내에서 최대 13%가 된다. 현재 화면 반대각선보다 멀면 점선을 그리지 않는다.
- 플레이어 추적 관전(`spectator.followPid` 존재) 중에는 일반 관전자/사망 관전자/훈련장 사망 관전자 모두 WASD 자유 이동과 Space 대시가 비활성화된다. 우클릭으로 추적을 해제한 후에만 WASD와 Space 자유 관전을 다시 사용할 수 있다.
- 플레이어 추적 관전 중 `spectator.followPid` 대상이 기본 1배율에서 실제로 볼 수 있는 `GAME_DATA.canvas.width × height` 화면 범위를 실제 게임 월드 위에 회색 실선 사각형으로 표시한다. 미니맵에는 이 사각형을 표시하지 않는다. 맵 가장자리에서는 실제 카메라와 동일하게 clamp한다.
- 인게임 HUD 체력바는 로컬 팀과 적 팀을 컨테이너 단위로 분리한다. `local-team-health-stack`에는 내 체력바와 같은 `teamId` 아군의 체력/스테미나 바를 좌하단에 가로로 함께 배치하고, `remote-health-stack`에는 적 플레이어만 우하단에 배치한다. 팀이 개발자 모드/동기화로 바뀌면 기존 row DOM을 재생성하지 않고 올바른 stack으로 이동시킨다.
- 미아루키는 업로드된 기존 듀얼즈 기준 수치/동작을 현재 10배 전투 수치 체계에 맞춰 이식한다. 원거리 LMB는 공구 투척(피해 200, 사거리 700, 속도 18, 반경 15), 근거리 LMB는 전방 130/halfAngle 1.309 범위 공구함 휘두르기(피해 250), 공통 비용 200/쿨다운 450. 적이 근접 부채꼴 안에 하나라도 있으면 근거리, 아니면 원거리 AttackSpec을 선택한다. RMB는 비용 250으로 현재 위치에 공구함을 설치하고 재사용 시 비용 없이 회수하며 회수 쿨다운 200. 평타 사용 후에도 공구함을 회수한다. 반격은 0.3초 선딜 뒤 자기 체력 400 회복 + 반경 300 피해 250 + 공통 넉백을 사용한다.
- 공구함은 일반 고정형 소환수 시스템 `SummonDeployService`를 사용한다. 최대 체력 1000, 이동속도 0, 회복지대 반경 275에서 250ms마다 아군 로컬 권위 대상에게 regeneration 30을 부여한다. 회수 시 현재 체력을 state에 저장하고 재배치 시 그대로 복원한다. 파괴 시 체력 0과 5초 복구 cooldown을 저장하고 소유 캐릭터 주변에 캐릭터 색상의 원형 호 게이지를 표시한다. 복구 완료 시 저장 체력이 1로 돌아오며, 비활성 상태에서도 소유자의 자연회복 policy를 사용해 최대 체력까지 회복한다. 회복 도중에도 재배치할 수 있다. 소환수는 ownerId/teamId를 플레이어와 공유해 기존 RelationService/EntitySimulationAuthorityService/피격 권위를 그대로 사용한다.
- 온라인 소환수는 별도 캐릭터 전용 패킷을 만들지 않고 `duel-state.summons`에 고정형 소환 stateKey/active/health/x/y/destroyedRemaining을 포함해 소유자 authoritative 상태를 동기화한다. 원격 ability action으로 즉시 생성·회수 연출을 재현하고 state packet이 체력/파괴/재사용 상태를 최종 보정한다. `destroyedRemaining=0`은 파괴 이력이 아니라 정상 사용 가능 상태로 저장해 원격 공구함의 현재 체력을 최대 체력으로 잘못 초기화하지 않는다.
- 캐릭터 설명의 소환수 표기는 기존 펠루나 방식과 같은 `summonSpecs`의 `[SUMMON] / HEALTH / MOVE SPEED / ABILITY` 블록을 사용한다.
- 미아루키 공구함 최대 체력은 1000. 회복지대는 직접 회복하지 않고 범용 `regeneration` 버프를 부여하며, 버프 인스턴스 자체가 250ms마다 체력 30을 회복한다. zone refresh는 nextTick을 초기화하지 않는다.
- 소환수는 기존 Duels `classicMinion` 몸체 규격(pulse 0.88±0.12, local/remote alpha 0.90/0.45, fill alpha 0.61/0.67, 2px, dash [4,3])을 사용한다. 몸체 생김새 외 피격 피드백/상태링/이름/체력바/스테미나 위치 등은 플레이어와 같은 `drawEntity` 경로를 사용한다.
- 공구함 파괴 5초 호 게이지는 기존 `legacyChargeArc` 규격인 radius+8, 3px, 12시 시작, track 없음, 캐릭터 색상, lineCap butt을 사용한다. 링 반경은 EntityRingLayoutService가 호 게이지·CC/버프·풀충전 점멸의 실제 중심 반경과 선 두께를 한 기준으로 계산하며, 반격 활성 링은 현재 표시 중인 가장 바깥 링과 일정한 간격만 유지해 동적으로 배치한다.
- AttackPreviewService는 `delivery.area shape:'circle'`을 공통 지원하며, 미아루키 반격의 0.3초 선딜에는 소유자 화면에서 반경 300 원형 점선 미리보기가 표시된다.
- `counter.execute`는 선택적으로 `charge.duration`, `charge.holdDuration`, `charge.range {from,to}`, `charge.spread {from,to}`, `charge.projectileSpeed {from,to}`를 받아 실제 홀드 시간에 따라 AttackSpec 사거리·산탄 spread·탄속을 연속 보간할 수 있다. `lockOnRelease:true`면 실제 홀드한 만큼만 충전하고, 중간에 `input.release`가 발생하면 그 시점의 충전률을 잠근 뒤 다시 충전하지 않는다. 최대 충전 뒤 `holdDuration` 동안은 100% 호와 최대충전 점멸 링을 유지한 후 자동 발사한다. 슈비 반격은 이 차징 경로를 사용하지 않고 클릭 즉시 공통 반격 선딜에 진입하며, 기존 최대 차징 결과값인 사거리 810 / spread 0.15 / 탄속 39.6을 고정 사용하고 RMB와 동일한 자체 반동 이동을 함께 실행한다. 투사체 기반 sector 미리보기는 실제 투사체와 동일하게 벽 raycast로 잘린 polygon을 사용한다.
- 공격 입력 기본 규칙: 홀드 자동 반복은 실제 AttackSpec에 `평타` 태그가 있는 공격만 허용한다. `inputPolicy.repeatWhileHeld=false`인 평타는 예외적으로 반복하지 않는다. RMB 스킬과 반격 입력은 홀드해도 자동 반복하지 않는다. 홀드형 반격은 홀드 시간만 상태로 사용하고 릴리스 Trigger 또는 반격 완료 경로에서 한 번만 발동한다.
- 소환수 공통 규칙: 소환수는 소유 플레이어와 동일한 radius를 사용하고, owner의 자연회복 policy를 상속한다. 월드 체력바는 팀 색이며 스테미나 바는 그리지 않는다. 소환수 자신이 만든 aura는 자기 자신에게 적용되지 않지만 같은 팀의 다른 플레이어/소환수에는 적용된다.
- 소환수 `attackRangePresentation`은 AI 공격 판정과 독립된 시각 사양으로, 원형 공격범위를 소환수 중심의 점선 원으로 상시 표시한다. 엘린 유령은 실제 근접 공격 사거리 110과 동일한 반경을 사용한다.
- 소환수의 피격 넉백도 일반 Entity와 동일한 `MovementService.forcedMotion`을 사용하며 `SummonDeployService`가 매 프레임 `MovementService.updateForced()`를 호출해 수명을 끝낸다. 강제이동 중에는 AI가 중단되고 종료 직후 정상 재개된다.
- 소환수 연결선: 살아있는 소환수는 소유 플레이어와 항상 `[5,6]` 연한 점선으로 연결한다. 색은 팀 색이 아니라 소유 캐릭터 고유색이며 alpha 18%. 소유자 본인과 같은 팀 아군 화면에서만 표시한다.
- 회수형 소환수의 저장 체력: active=false, health>0, 파괴 cooldown 없음 상태는 소유 캐릭터의 월드 HP바 바로 아래에 추가 52×4 체력바로 표시하고 팀 색을 사용한다. HUD에는 표시하지 않는다.
- regeneration 표기는 tick 단위가 아니라 항상 초당 환산값으로 표시한다. 미아루키 공구함은 250ms마다 30 회복이므로 `REGEN +120/s`. 모든 실제 회복은 공통 health-restored 프레젠테이션 경로를 사용해 기존 듀얼즈 healPulse와 초록색 회복량 인디케이터를 생성하고 온라인 상대 화면에도 동기화한다.
- 소환수 combatSnapshot을 duel-state.summons에 포함해 buff/debuff/CC 상태를 원격에도 동기화한다. 따라서 소환수 상태 점선 링/텍스트는 모든 플레이어 화면에서 같은 상태를 표시한다.
- ArcGaugePresentationService는 온라인에서 기본적으로 해당 Entity 소유자 로컬 화면에서만 표시하며 `visibility:'all'`로만 예외 공개한다. 기본 색은 target.color. 배치형 소환수 파괴 cooldown 호도 owner.color를 사용하고 완료 뒤 500ms 동안 호 게이지를 최대 충전 상태(radius+8)로 유지하면서 기존 chargeArc 최대치 점멸 규격(radius+18, lineWidth2.5, dash[4,3], speed .025, alpha scale .8)의 점선 원을 함께 표시한다.
- target-authoritative 직접 피해 확인 패킷은 패킷 발신자 예약 필드 `sourcePid`와 실제 공격자 `attackerPid`를 분리하고 sourceEntityId/targetEntityId도 포함한다. 공격자 화면은 duel-hit-confirmed를 받으면 실제 target Entity(소환수 포함) 위치에 피해량 인디케이터를 생성한다. 피격 스퀴시 같은 순수 시각 피드백은 전투 확정 패킷에 섞지 않고 `duel-presentation`의 `hit-contact`로 동기화하며, 수신 즉시 동일한 `VisualFeedbackService` 렌더 상태를 적용한다.
- `delivery.area`의 shape는 공격 범위 형상이다. 원형 범위는 `공격형태 원`으로 분류하며, 이 형상 태그가 기존 폭발형 분류 역할까지 담당한다. 별도 폭발 분류 태그나 폭발 전용 impact 모듈은 사용하지 않는다. circle/sector 범위는 같은 가시영역 polygon을 미리보기·실제 판정·이펙트에 공유하고, `wallPolicy:'ignore'`가 아닌 경우 source→target 가시선도 같은 WorldGeometryService 벽 판정을 사용해 벽 뒤 대상을 적중시키지 않는다.
- projectile impact에서 파생된 `delivery.area shape:'circle'`은 `AttackExecution.projectileImpactPoint`를 기본 centerPoint로 사용한다. 따라서 판정 polygon, 자동 원형 FX, 넉백 방향이 모두 실제 착탄점을 같은 중심으로 공유한다.
- 원형 공격의 방향 기준은 공격자 Entity가 아니라 실제 `delivery.area` 중심이다. `AreaAttackService`가 만든 `impact.origin/point`와 `AttackExecution.impactOrigin/koOrigin`이 피해 방향·넉백·피격 스퀴시·K.O. 레이저에서 동일한 중심을 공유한다.
- `effect.spawn.clipToAttackArea:true`인 커스텀 공격 FX는 delivery.area의 실제 `AreaGeometryService.polygon()` snapshot을 그대로 렌더 clip mask로 사용한다. 미리보기·실제 적중·커스텀 발동 애니메이션의 벽 절단 형상은 서로 따로 계산하지 않는다.
- `area-attack-fired`의 벽 차단 범위공격은 캐릭터/이펙트 종류와 무관하게 실제 `AreaGeometryService` 절단 형상에서 벽에 의해 새로 생긴 경계선만 공통 `areaWallCutOutline` EffectSpec으로 표시한다. 원래 외곽선은 중복해서 덧그리지 않으며, rect처럼 중앙 ray로 사거리가 단축되는 범위도 실제 막힌 끝면을 같은 공통 윤곽선으로 표시한다.
- `areaWallCutOutline`은 대체 커스텀 이펙트의 일반 윤곽선과 동일한 알파를 `wallCutStrokeAlpha`로 상속할 수 있으며, 커스텀 이펙트가 최종 절단 polygon 윤곽을 직접 그리는 경우 `drawsClippedOutline:true`로 중복 절단선을 생성하지 않는다. 절단면은 일반 외곽선보다 진해지도록 중첩 렌더하지 않는다.
- 캐릭터/스킬/증강 설명에서 `x2`, `×2` 같은 배수형 횟수 표기를 사용하지 않는다. 여러 번 타격하는 공격은 개별 타격 기준이면 `타당`처럼 표기한다.
- 리안 이식으로 추가된 범용 모듈 `attack.guard`: 특정 시간/공격 형상 안에서 들어오는 적대 공격을 차단하는 방향성 방어 판정을 담당한다. 투사체는 실제 제거하고, 히트스캔·근접·폭발·이펙트 경로 공격은 공통 DamagePipeline 진입 전에 차단한다. 기존 delivery 모듈들은 공격을 전달하는 책임만 있고 일정 시간 다른 공격을 방어하는 수명 상태가 없어 분리했으며, 이후 방패·패리·공격 소거 기술이 재사용한다.
- 상태 기반 입력 재사용/대체는 별도 `action.attack-window` 모듈을 만들지 않는다. 기존 `action.attack`이 `alternateWhen` 조건을 선택적으로 받아 공통 Trigger의 `state.exists`/`state.phase` 판정으로 대체 AttackSpec을 선택하고 성공 시 해당 상태를 선택적으로 소비한다. 루뷰의 투사체 재입력도 같은 Trigger 상태 조건 판정기를 사용해 상태 기반 입력 분기의 기준을 하나로 유지한다.
- 리안 이식으로 추가된 범용 모듈 `action.attack-position-memory`: 이벤트로 저장된 과거 위치를 소비해 AttackSpec의 targetPoint로 전달한다. 기존 `movement.move`는 목표점 이동만 담당하고 과거 위치 저장/만료/스택 소비 책임이 없어서 분리했으며, 이후 귀환·되감기·체크포인트 기술이 재사용한다.
- 유이 이식으로 추가된 범용 모듈 `action.temporal-rewind`: 캐릭터의 `temporalMemory` 데이터가 지정한 간격으로 위치/자원을 원형 버퍼에 기록하고 지정 시간 전 스냅샷으로 자기 Entity를 되감는다. 기존 `PositionMemoryService`는 회피 사건 위치만 저장해 연속 시간축의 자원 상태를 복원할 수 없어 재사용만으로는 표현할 수 없었다. 이 모듈은 캐릭터 ID를 모르며 위치 되감기·체크포인트·시간 역행 기술이 재사용한다.
- `attack.guard`는 공격 종류를 개별 하드코딩하지 않는다. 방어 대상의 피격 권위 측 `DamagePipeline`에서 공격의 origin/source를 공통으로 가드 형상에 대입해 투사체·히트스캔·근접·폭발·움직이는 이펙트 공격을 동일하게 차단하며, 투사체만 실제 Projectile 객체도 제거한다.
- 리안의 `attack.guard`는 평타 AttackSpec에만 존재한다. 반격 AttackSpec은 일반 범위 공격/무력화 반격이며 방어 모듈과 파생 `방어` 태그를 가지지 않는다.
- 디버그 더미는 항상 `ownerId=id`, `teamId=id`인 독립 Entity이며 팀 변경 UI/명령을 제공하지 않는다.
- 온라인 디버그 더미는 생성한 참가자의 PID를 `simulationAuthorityPid`로 저장해 기존 target-authoritative 피해 모델 안에서 정확히 하나의 권위 클라이언트를 갖는다. owner/team 관계는 변경하지 않는다.
- 권위 플레이어의 기존 `duel-state` 25ms 스트림에 그 플레이어가 권위를 가진 디버그 더미 snapshot을 함께 싣는다. 더미 위치·충돌 위치·HP·스테미나·생존/숨김·리스폰 남은 시간을 동일한 상태 경로로 복제하며 별도 주기 타이머를 만들지 않는다.
- `duel-hit-confirmed.targetHealth`는 공격 직후 빠른 표시용이고, 더미 상태의 최종 진실은 다음 `duel-state.debugDummies` snapshot이다.
- 비플레이어 권위 Entity의 확정 피해도 `duel-hit-confirmed`가 `targetEntityId`와 권위 PID를 함께 사용하며, 더미의 확정 HP를 비권위 미러에 반영한다.
- `attack.guard`가 투사체를 방어할 때 같은 가드 인스턴스는 같은 Projectile 객체를 정확히 1회만 처리한다. `귀환` 태그가 있으면 삭제하지 않고 기존 `ProjectileStateService.beginReturn()`으로 즉시 강제 귀환시키며, 없으면 제거한다. 온라인에서는 방패 소유 클라이언트가 충돌을 확정한 뒤 `duel-projectile-guard-resolved`로 projectileKey와 remove/return 결과를 모든 화면에 일방 통보하고, 각 화면은 동일 투사체에 동일 결과만 적용한다. 캐릭터명/공격 ID로 귀환 여부를 분기하지 않는다.
- `attack.guard`는 `onBlockExtend`를 가지면 방어 성공 시 현재 남은 방어 시간에 해당 시간을 추가한다. 방어 성공 시 `visualState.effectStateKey`가 있으면 연결된 기존 `effect.spawn` 인스턴스를 제거한 뒤 동일한 `effectKey`로 색상만 변경한 같은 타입의 새 이펙트를 생성한다. 동일 key를 사용하므로 원격 화면에서도 기존 주황 이펙트가 새 시안 이펙트로 직접 교체되고 두 색이 겹치지 않는다.
- `attack.guard`의 `onBlockExtend`와 방어 성공 시각 변화는 막힌 Projectile 객체 수가 아니라 공격 실행(`AttackExecution.sequence`) 횟수 기준으로 1회 적용한다. 한 번의 산탄/다중 투사체 공격에서 여러 발을 동시에 막아도 방어 성공 1회로 계산하며, 서로 다른 공격 실행을 연속으로 막으면 실행 횟수만큼 각각 연장한다.
- 온라인 확정 피해 인디케이터는 피격자 권위의 `duel-hit-confirmed`를 모든 참가자가 수신해 동일 피해량을 표시한다. 피격자 본인 화면은 이미 로컬 `damage-applied`에서 표시했으므로 해당 화면만 네트워크 표시를 중복하지 않는다. 공격자 전용 표시 조건을 두지 않는다.
- `attack.guard`의 방어 성공 여부는 온라인에서 가드 소유자(피격 대상)의 로컬 권위 클라이언트만 판정한다. 다른 클라이언트는 자체적으로 막힘을 확정하지 않는다. 방어자는 `duel-attack-guard-resolved` 또는 투사체 전용 `duel-projectile-guard-resolved`로 결과를 통보하고, 다른 화면은 그 결과를 수신한다.
- `attack.guard`의 히트스캔 방어는 공격자 위치, 공격 중심 위치, 방패 사거리 안의 적 존재 여부를 검사하지 않는다. 해당 히트스캔이 대상에게 적중 가능한 상태라면 `AttackExecution.directionAngle`의 반대 방향을 피격자 기준 유입 방향으로 계산하고, 그 방향이 방패 `halfAngle` 안에 들어오는지만 검사한다. 따라서 사거리가 아무리 긴 히트스캔도 방패 정면에서 들어오면 막고, 가까운 적의 공격이라도 방패 뒤/옆에서 들어오면 막지 않는다.
- 훈련장 공격 봇의 체력 설정은 더미와 동일하게 `처치 가능 · 3초 후 부활 / 무적` cycle UI와 `'killable' / 'infinite'` 상태값을 사용한다. 무적 처리도 새 모듈 없이 동일한 `HealthService.setInvulnerable()` 정책을 재사용하며, 현재 봇과 이후 재생성되는 봇 모두 같은 설정을 따른다.
- 서로 다른 AttackSpec이 같은 공격 후딜을 공유해야 할 때 캐릭터/분기 모듈에서 상대 Attack ID의 cooldown을 직접 덮어쓰지 않는다. AttackSpec의 `attackDelayGroup` + `attackDelay`를 사용하며 `AttackService`가 공통 그룹 딜레이를 관리한다. 개별 `cd`는 해당 Attack 자체의 재사용 대기시간으로 유지되고, 그룹 딜레이는 그룹 내 다른 공격까지 동일 시간 동안 막는다. 리안 평타/방패 돌진은 `lian-primary` 320ms, 미아루키 근거리/원거리 평타는 `miaruky-primary` 450ms를 공유한다.
- 신규 범용 모듈 `movement.neutralize-knockback`: 일반 `movement.knockback`만으로는 넉백 이동 중 행동불능과 실제 넉백 종료 시점 이후 체력 비례 후속 행동불능을 하나의 수명으로 표현할 수 없어 추가했다. 이동 자체는 기존 `MovementService.knockback()`을 재사용하고, 종료 감지는 범용 `ForcedMotionCompletionService`를 통해 처리한다. 무력화 중에는 `neutralize` CC가 기절과 동일하게 이동/행동/회피를 막고 반격기 색상의 기존 CC 점선 링을 사용한다. 넉백 종료 후 무력화 시간은 대상 현재 HP 비율 기준 선형으로 100% HP=750ms, 0% HP=1500ms다.
- 반격기의 CC가 넉백인 경우 일반 `movement.knockback`은 허용하지 않고 `movement.neutralize-knockback`만 사용한다. `CounterModuleService.validate()`가 이 규칙을 검증하므로 이후 새 반격기도 일반 넉백을 실수로 사용할 수 없다. 반격기가 넉백 대신 기절/속박 등 다른 CC를 사용하는 경우 기존 `status.apply`는 그대로 허용한다.
- 무력화 상태의 내부 status key는 `neutralize`를 유지하지만, 사용자에게 보이는 영어 상태 표기는 항상 `KNOCKDOWN`으로 표시한다. 도움말 분류는 `버프기 / CC기`를 사용하며 기존 상태이상/디버프 항목은 모두 `CC기` 아래에 배치한다.
- 도움말의 버프기/CC기 색상 표시는 동그라미나 RGB 숫자가 아니라 실제 상태 색상으로 칠한 영문 상태명을 한국어 이름 바로 뒤에 표시한다. 무력화 넉백의 실제 상태 색상과 도움말 `KNOCKDOWN` 색상은 밝은 회색 `210,215,220`으로 고정한다.
- 도움말에는 상태/버프의 값이 스킬·증강에 따라 달라질 수 있으면 임의의 대표 수치를 적지 않는다. 공통 시스템 상수로 고정된 값만 정확히 표기한다. 현재 고정 CC 수치는 감속 50%, 감전 스테미나 회복 40% 감소, 방전 스테미나 회복 정지, 빙결 1초마다 최대 체력 5%, 화염 0.5초마다 최대 체력 4%, 출혈 1초마다 최대 체력 5% + 직접 피해 10% 증가, 무력화 종료 후 0.5~1초다.
- 도움말에서 스킬/증강에 따라 지속시간이 달라져 정확한 시간을 제시할 수 없는 상태는 `일정 시간` 같은 불필요한 표현을 붙이지 않고 효과 자체만 설명한다. 독은 `1초마다 피해를 받습니다.`, 출혈은 `1초마다 최대 체력의 5% 피해를 받습니다.`로 표기한다.
- 감전(`zap`)의 스테미나 회복 감소는 `staminaRegen` 버프와 별도 곱연산하지 않는다. 둘 다 `staminaRegenAdditive`에 가산한 뒤 최종적으로 `1 + 합계`를 한 번만 배율화한다. 기본 감전은 `0.60 - 1 = -0.40`이므로 스테미나 회복속도 +50%와 동시에 적용되면 최종 +10%다. 방전(`discharge`)은 별도로 최종 스테미나 회복을 0으로 만든다.
- 메후구 `segmentRope`의 자신/아군 화면 관계 알파는 40%를 사용한다. 투척 중 `projectileRef`가 연결된 로프는 별도 페이드 공식을 만들지 않고 `ProjectileVisualPositionService.sample()`이 반환하는 동일 `trajectory.arc` alpha를 곱한다. 따라서 투사체와 로프가 최고점으로 갈수록 함께 fade-out되고 이후 함께 fade-in되며, 메후구 RMB의 `apexAlpha:.4`를 동일하게 따른다.
- `trajectory.arc`는 메후구 전용이 아니라 모든 공중 투척형 Projectile/Entity가 재사용하는 범용 궤적 모듈이다. `height`, `screenLiftRatio`, `apexScale`, `apexAlpha`, `apexStrokeAlpha`를 조합해 최고점에서 화면상 상승·크기 축소·본체 페이드·외곽선 잔존을 표현한다. 메후구 RMB는 시범값으로 `apexScale:.84`, `apexAlpha:.4`, `apexStrokeAlpha:.62`를 사용한다. 별도 메후구 전용 공중 렌더 모듈은 만들지 않았다.
- `field.area`는 범용 설치형 범위 필드다. 메후구 로프는 두 끝점을 기준으로 `shape:'rect'`, `range=두 끝점 거리`, `halfWidth=판정 폭/2`, `angle=두 끝점 방향`인 회전 사각 장판으로 구성하며 `AreaAttackService.containsPoint()`의 기존 사각 판정을 그대로 재사용한다. 자동 태그는 `설치형`, `공격형태 사각`이다.
- 메후구 로프의 시각적인 선은 `segmentRope` 이펙트일 뿐 전투 판정이 아니다. 설치 로프의 피해/저스트 회피에서는 `closestPointOnSegment`나 `segmentsDistance` 같은 선분 충돌 계산을 사용하지 않는다. 기존 선 전용 `field.segment` 모듈은 제거하고 `field.area`로 대체한다.
- `field.area`는 `intervalMode:'global'|'per-target'`을 지원한다. `global`은 필드 인스턴스가 하나의 다음 틱 시각을 공유하고, `per-target`은 필드 인스턴스 안의 `lastTriggerAt` Map으로 대상별 마지막 발동 시각을 기억한다. 대상이 장판 밖으로 나가도 필드가 살아있는 동안 기록을 지우지 않으므로 재진입해도 interval 이전에는 다시 발동하지 않는다.
- 동일한 `field.area`가 여러 개 겹쳐도 장판 인스턴스별 타이머/대상 기록을 독립적으로 유지하며 효과는 항상 중첩 가능하다. 중첩 방지 옵션은 두지 않는다. `stateKey`는 종류 식별/정리 용도이며 서로 다른 인스턴스의 효과를 합치지 않는다.
- 메후구 로프는 `field.area + intervalMode:'per-target' + interval:0 + removeOnTrigger:true`를 사용한다. `pairWalls + maxAnchors:4`로 최대 4개 벽 앵커(완성 로프 2쌍)를 유지하며 초과 설치 시 가장 오래된 field 쌍부터 제거한다. 미아루키 공구함 회복지대는 공구함 Entity를 따라가는 원형 `field.area`, `intervalMode:'per-target'`, `interval:250`으로 처리하며 기존 `SummonDeployService.updateAura()`의 직접 거리/버프 판정은 제거한다.
- `field.area`의 global 틱은 한 틱 시각을 먼저 확정한 뒤 그 순간 범위 안의 모든 유효 대상을 처리하고, 모든 대상 처리가 끝난 뒤 한 번만 다음 global 틱을 예약한다. `triggerOnEnter:false`인 per-target 필드는 첫 진입 시각을 기록하고 interval이 지난 뒤 첫 발동한다.
- 일반 `field.area` 생성 시 같은 `stateKey`의 기존 장판을 자동 삭제하지 않는다. 같은 종류/같은 소유자의 장판도 서로 다른 instanceId를 갖고 항상 독립 중첩한다. 명시적 제거/교체가 필요한 스킬만 clear/replace를 따로 호출한다.
- `field.area.onTrigger`는 새로운 전용 효과 타입을 만들지 않고 기존 `resource.restore`, `status.apply` 모듈을 재사용한다. `status.apply`는 field instanceId를 sourceId에 포함하므로 같은 종류 장판 여러 개가 겹쳐도 각 장판의 CC가 독립적으로 적용/갱신된다. 장판 CC의 지속시간과 interval은 별개 데이터이며, 장판 위 대상에게 interval마다 기존 `CombatStatusApplicationService` 경로로 CC를 부여한다.
- 미아루키 공구함 회복지대는 `field.area` 대상별 1000ms 틱, `triggerOnEnter:false`, `resource.restore health 80`을 사용한다. 따라서 진입 즉시 회복하지 않고 범위 안에서 실제 1초가 지난 뒤 80씩, 이후 매 1초마다 80씩 회복한다.
- `field.area.onTrigger`의 버프 부여는 새 buff 전용 모듈을 만들지 않고 기존 `modifier.set` 타입을 재사용한다. `field.area`에서는 `modifier.set`을 `BuffService.refresh()`로 적용해 장판에 머무는 동안 동일 field instance source를 갱신한다. 버프의 실제 주기 효과는 각 버프 서비스가 담당하며 field.area가 직접 회복/피해를 계산하지 않는다.
- 미아루키 공구함 회복지대는 250ms마다 `regeneration` 버프를 갱신하고, 버프 값 80·`tickInterval:1000`·linger 300ms를 사용한다. 따라서 실제 체력 회복 코드는 공구함/field.area에 없고 `HealthRegenService`가 정확히 1초마다 80 회복한다.
- `field.area`의 `modifier.set`은 `removeOnExit:true`일 때 장판 내부 대상 목록을 프레임별로 비교해 범위를 벗어난 그 프레임에 해당 field instance source의 버프를 `BuffService.remove()`로 즉시 제거한다. 필드 자체가 사라질 때도 같은 출처 버프를 즉시 정리한다. 미아루키 공구함 재생에는 linger를 사용하지 않는다.
- 카메라는 플레이어 좌표에 즉시 고정하지 않고 범용 지수 보간 추적을 사용한다. WASD 이동은 `cameraFollow.wasdResponseMs`, `movement.move`/회피 중에는 `mobilityResponseMs`로 더 느리게 따라가 속도감을 만든다. 관전 카메라는 기존처럼 즉시 추적하며, 순간이동성 큰 좌표 변화는 `snapDistance` 이상이면 즉시 맞춘다.
- 화면 흔들림과 동적 FOV 설정은 boolean ON/OFF가 아니라 0~100 강도다. 기존 localStorage boolean은 100/0으로 자동 이관하고, 실제 흔들림 offset과 FOV 변화량에 설정 비율을 곱한다. 0은 완전 비활성, 100은 기존 강도다.
- 소환수 `fieldArea`가 `excludeAnchor:true`이면 해당 장판을 발생시키는 anchor summon 자신은 대상에서 제외한다. 미아루키 공구함은 소유자/아군은 재생시키되 자기 공구함 자신은 재생시키지 않는다. 공구함 범위 표시는 `summonSpec.fieldArea.shape/range`를 읽는다.
- 3.612: 펠루나 평타/반격 연출을 기존 파일 기준으로 복원했다. 평타 `annularDoubleSweep`은 기존 22프레임, 수명 알파 감소, 선단 흰색 강조선과 비클립 시각 경로를 옵션으로 재현하며 강화 시 형태는 유지하고 색만 주황색으로 변경한다. 300ms 선딜이 있는 기본/1단계 평타는 `preview.create`로 실제 annulus/circle 판정 미리보기를 표시하고, AttackPreviewAreaService가 `innerRange`를 범용 보존해 링 미리보기도 실제 판정과 일치한다. 반격은 공통 원형 FX 대신 기존 `pelunaPull`과 같은 수축 주황 링+고정 점선 외곽을 재사용 가능한 `contractingPullRing` 렌더러로 표시한다. 선딜 차징 원은 재사용 가능한 `contractingChargeCircle` 렌더러로 복원했다. 새 gameplay 모듈/캐릭터 ID 분기는 추가하지 않았다.
- 3.613: 펠루나 모루/강화 구조를 보정했다. 비강화 평타 FX는 캐릭터 색 #555555로 통일하고 강화 중에만 주황색을 사용한다. 모루 RMB 비용은 400, 파괴 복구시간은 7초이며 기존 SummonDeployService 파괴 쿨다운 게이지를 그대로 사용한다. projectile impact 재설치는 summon.spawn의 preserveHealthOnReplace 옵션으로 기존 모루 체력을 보존한다. 강화 상태는 단계 카운트가 아니라 0~15000ms의 누적 남은시간을 단일 값으로 사용해 모루 착탄 범위 안의 펠루나에게 정확히 +5000ms를 더하고, 모루 지대 안에서는 연속 감소를 정지한다. 모루 착탄 범위 넉백은 제거하고 RMB 직격 대상만 일반 on-hit 넉백을 받는다. delivery.area aimMode live-source를 지연 판정에도 적용해 선딜 300ms 동안 최신 조준 방향을 실제 공격/FX에 반영한다. circle/sector wallPolicy:block은 규칙대로 실제 area 중심→대상 중심 LOS도 검사해 미리보기뿐 아니라 피해 판정도 벽에 막힌다.
- 3.614: 펠루나 평타 실제 피해의 벽 차단은 유지하되 회전 공격 FX는 기존처럼 완전한 원형 스윕을 유지하도록 presentationWallClip을 분리했다. annulus 선딜 미리보기의 innerRange도 외곽과 같은 AreaGeometryService 벽 절단 geometry를 사용해 작은 내부 원이 벽을 관통해 보이지 않게 했다.
- 3.615: 펠루나 평타의 실제 피해는 이미 wallPolicy:block과 AreaAttackService LOS로 벽 차단되고 있었으나, 3.614에서 presentationWallClip:false로 둔 회전 스윕 FX만 벽을 관통해 보였다. 펠루나 전 단계 평타 FX도 실제 delivery.area와 동일한 AreaGeometryService polygon clip을 사용하도록 되돌려 미리보기·피해 판정·발동 FX가 같은 벽 경계를 공유한다.
- 3.616: annularDoubleSweep의 벽 clip 시 원래 스윕 stroke를 생략하고 AreaGeometry polygon 외곽선을 대신 그리던 보정 경로를 제거했다. 회전 FX는 기존 arc/annulus 도형과 선단선을 그대로 그린 뒤 wall polygon은 clip mask로만 사용해, 벽 차단은 유지하면서 기존 공격 디자인을 보존한다.
- 3.618: 펠루나 평타/강화 평타의 벽 절단 윤곽선 누락을 공통 AreaWallCutPresentationService 경로에서 수정했다. 자동 범위 FX일 때 절단선을 이미 그렸다고 잘못 판단하던 조건을 바로잡아 실제 벽에 의해 새로 생긴 경계에만 areaWallCutOutline이 표시된다. 펠루나 모루 설명에 다른 소환수와 같은 DEATH 재사용 불가 문구를 추가하고, LMB 강화 설명을 엔소냐와 같은 inlineStages의 LMB I/II/III로 분리했다. 반격기 movement.pull은 AttackModuleService.onHit에서 distanceMode:'source-contact'를 실제 접촉거리로 해석하도록 공통 수정해 기존 펠루나처럼 적중 대상을 펠루나 쪽으로 끌어온다.
- 3.619: 펠루나 annularDoubleSweep의 벽 절단 윤곽선을 별도 areaWallCutOutline FX가 아니라 원래 스윕 내부에서 같은 수명·색·알파로 그리도록 통합했다. delivery.area drawsClippedOutline으로 공통 중복 절단선을 억제한다. contractingPullRing은 clipToAttackArea polygon을 실제 렌더 마스크로 사용한다. summon.spawn은 착탄점 기준 source 거리 조건으로 spawnEffect 색과 선택적 사운드를 결정하는 범용 옵션을 지원하며, 펠루나 모루는 240 안이면 주황 원+hit 사운드, 밖이면 캐릭터색 원을 사용한다.
- 3.620: 3.618에서 추가된 자동 범위공격의 별도 벽 절단면 areaWallCutOutline 생성 경로를 3.617 이전 동작으로 복원했다. 자동 범위 FX는 다른 캐릭터들과 동일하게 실제 AreaGeometry polygon을 clip mask로만 사용하며 별도 절단선을 추가하지 않는다. 펠루나 LMB의 drawsClippedOutline/통합 wallCutSegments도 제거해 annularDoubleSweep 원본 디자인을 그대로 벽에 clip만 한다.
- 3.621: 펠루나 LMB 0~3단계의 annularDoubleSweep를 delivery.area 자동 렌더 경로에서 제거하고, 레이카/하츠하츠/엘린 등 다른 annularDoubleSweep 공격과 동일한 effect.spawn + clipToAttackArea + replaceAutoAreaEffect 경로로 통일했다. 벽 절단 윤곽선도 펠루나 전용 보정 없이 기존 공통 AreaWallCutPresentationService가 처리한다.
- 3.622: 펠루나 지연 평타의 커스텀 effect.spawn이 delivery.area.delay보다 먼저 실행되던 문제를 수정했다. effect.spawn의 범용 delayWithDelivery 옵션은 같은 AttackSpec의 delivery.area 지연 시점에 맞춰 FX를 실행하고 live-source 조준이면 실행 순간의 최신 조준각을 다시 읽는다. progress 단계 경계는 state.progress-gt 조건을 추가해 5000ms 정확히는 I, 10000ms 정확히는 II로 처리하여 시간형 3칸 게이지와 실제 LMB 단계 선택을 일치시켰다.
- 3.623: 3.622에서 불필요하게 추가한 state.progress-gt와 effect.spawn.delayWithDelivery를 제거했다. 기존 state.progress-gte에 strict 비교 옵션만 두고 펠루나의 5000/10000ms 경계는 단순 초과(>)로 판정한다. 펠루나 LMB FX는 다시 delivery.area의 자동 annularDoubleSweep로 통합해 delay가 실제 판정/FX에 하나의 타이밍 진실값이 되게 했다. annularDoubleSweep은 clip polygon이 있을 때 별도 wall-cut 효과 없이 해당 polygon 자체를 같은 stroke로 마감해 일반 areaCircle처럼 자연스러운 벽 절단 윤곽을 만든다.
- 3.617: projectile.impact 보조 AttackSpec이 delivery.area를 가지지 않아도 afterAttack 후속 모듈을 실행하도록 범용 수정했다. effects-only 착탄 공격의 summon.spawn/effect.spawn 등 비피해 후속 모듈이 더 이상 건너뛰어지지 않으며, 펠루나 모루 착탄 소환도 같은 경로를 사용한다. 캐릭터 ID 예외는 추가하지 않았다.

- 3.611: 펠루나 3단계 게이지를 엔소냐의 시간형 3칸 게이지처럼 현재 단계 한 칸이 5초 동안 연속 감소하도록 변경했다. `gauge.segmented`의 progress valueRef에 범용 `mode:'decay-time'`을 추가하고 ProgressStateService의 다음 감소까지 남은 시간을 온라인 snapshot에도 동기화한다. 펠루나 세 칸은 모두 캐릭터 색 `#555555`로 통일했다. 평타는 delivery.area의 범용 `annularDoubleSweep` 자동 렌더를 사용해 기존 펠루나의 회전 망치 스윕 애니메이션을 복원하며, 1단계 이상 강화 평타는 동일 스윕을 주황색으로 표시한다. 새 펠루나 전용 서비스/렌더러는 추가하지 않았다.
- 3.610: 기존 파일의 펠루나를 3.0 범용 모듈 구조로 구현했다. 펠루나 평타 강화는 `state.progress` 3단계로 관리하며 1단계 내부 안전지대 제거, 2단계 300ms 선딜 제거, 3단계 피해 250→400을 누적 적용한다. 모루 투사체는 기존 직격 300/사거리 500/강화 범위 240/체력 800을 유지하고 착탄점에서 범위 넉백, 범위 안의 소유자 단계 +1, 공격 가능한 고정 모루 설치를 수행한다. 반격 적중 시 즉시 3단계가 된다. `ProgressStateService.decay.stepInterval/stepAmount/pauseFieldStateKey`를 범용 확장해 단계가 5초마다 하나씩 감소하고 지정 설치 field 안에서는 타이머를 정확히 정지시킨다. `SummonDeployService.spawnFromAttack()`은 `position:'impact-point'`를 범용 지원하고, `delivery.area.innerRange`는 원/부채꼴의 내부 안전 반경으로 일반화했다. 새 캐릭터 전용 서비스/네트워크 패킷은 추가하지 않았다.
- 3.599: 온라인 `duel-hit-confirmed`가 실제 AttackExecution의 `directionAngle`을 함께 전송/복원하도록 수정했다. 기존 확인 처리에서 존재하지 않는 `execution.angle`을 읽어 기본 0라디안(오른쪽)으로 떨어지던 공통 오류를 `execution.directionAngle` 기준으로 교정해, 유이처럼 플레이어 적중 확정 후 공격 방향 자기이동을 사용하는 효과가 실제 조준 방향을 유지한다. `movement.move`의 공통 dash-line은 시작 시 계산된 실제 presentation endpoint snapshot을 그대로 사용하도록 유지하며 유이 LMB 흔적 지속시간을 다른 순간 이동기와 같은 250ms로 늘려 순간이동에서도 경로가 명확히 보이게 했다. 다즈빈 LMB homing 최대 회전량은 0.05에서 0.03으로 낮췄다.
- 3.600: 온라인 `ability-release`의 차징 공격은 송신자가 전달한 `resolvedChargeProgress`를 canonical 값으로 사용하며, 수신 측의 임시 ChargedAttackService state가 누락된 경우에도 같은 dynamic AttackSpec을 직접 복원해 재생한다. 메인마드처럼 차징 평타가 대상 권위 클라이언트에서 공격 자체를 잃어 플레이어를 타격하지 못하는 경로를 캐릭터 예외 없이 보완했다. 재타격 가능한 관통 투사체는 `confirmProjectile()` 저스트 회피 성공 시에도 해당 대상의 `rehitInterval`을 소비해 같은 투사체가 다음 프레임 즉시 재피격시키지 않는다. 다즈빈 LMB homing 최대 회전량은 0.05로 복구했고, 유이 LMB dash-line 지속시간은 250ms 변경을 취소해 167ms로 되돌렸다.
- 3.601: ProjectileService의 대상 접촉 순서를 수정했다. 프레임 끝 정적 원 겹침만 먼저 검사하던 구조 때문에 큰/느린 투사체를 회피 한 프레임에 완전히 통과하면 JustDodgeService의 swept 선분 판정이 호출되지 않던 문제를 해결했다. 이제 로컬 권위 대상의 활성 저스트 회피 경로와 투사체 이동 경로가 교차하면 정적 겹침이 끝난 뒤에도 confirmProjectile()을 먼저 평가한다. 캐릭터/공격 ID 예외는 사용하지 않는다.
- 3.604: 이동 중 벽 겹침으로 AttackService 실행이 지연되거나 charge.attack.release의 deferWhileMovement로 릴리스가 대기된 공격은 대기 시작 시점의 조준값을 고정하지 않고 실제 커밋 직전에 소유자의 최신 aimAngle/aimTargetPoint를 다시 사용한다. 온라인 원격 Entity도 duel-state로 동기화된 최신 조준 방향/마우스 월드 좌표를 사용해 같은 최종 방향으로 재생한다. 캐릭터별 예외 없이 기존 WallOverlapAttackDeferService/ChargedAttackService를 확장했다.
- 3.603: `ProgressStateService`의 범용 진행도 상태를 `duel-state.progressStates`로 직렬화/복원하도록 추가했다. 칸 `kan-feast`처럼 현재 진행도에 따라 공격 배율이 달라지는 상태가 공격자 로컬에만 존재해 대상 권위 클라이언트에서 항상 0게이지 피해로 재계산되던 문제를 캐릭터 전용 패킷 없이 해결했다. 원격 재생 중 임시로 생성된 progress-state는 소유자 권위 스냅샷으로 보정하며, 스냅샷에 없는 progress-state는 제거한다.
- 3.602: rehitInterval>0인 재타격형 투사체는 단발 투사체의 접촉 저회(confirmProjectile)를 사용하지 않고 실제 피해 틱에서 DamagePipeline의 공통 저스트 회피만 판정한다. 저회/회피 보호로 막힌 피해 틱도 rehitInterval을 소비하므로 다음 프레임 즉시 재시도하지 않는다. 기존 다즈빈 파동 구체의 500ms tick → applyDamage 구조와 동일한 의미를 범용 ProjectileService로 복원했으며 공격 ID 예외는 사용하지 않는다.
- 3.598: 캐릭터 설명 템플릿 치환 목록에서 누락된 `rewindSeconds`를 추가해 유이 RMB 설명의 `{rewindSeconds}` 원문 노출을 수정했다. `movement.move` Ability 실행기와 projectile recall/자동 귀환이 `MovementAbilityService.start()` 이후 `MovementPresentationService.pushLine()`을 직접 중복 호출하던 경로를 제거했다. 이동 흔적은 이제 규칙대로 실제 `이동기` 태그가 있는 movement만 `MovementAbilityService.start()`에서 생성하며, 루뷰의 망치 접근 뒤 extraDistance 자가 넉백과 RMB 귀환/자동 귀환 자가 넉백에는 이동기 흔적이 생성되지 않는다.
- 3.597: 유이 평타 적중 후 `movement.move`에 다른 이동기들과 동일한 공통 `dash-line` presentation을 명시해 출발점부터 도착점까지 이동 경로가 167ms 동안 표시되도록 통일했다. 별도 유이 전용 이펙트는 추가하지 않고 기존 MovementPresentationService/EffectSpawnService 경로만 사용한다.
- 3.596: 유이 평타/반격의 전용 순간이동 잔상을 제거하고 다른 `이동기`와 동일한 공통 `dash-line` 흔적만 사용하며, 더 이상 사용되지 않는 `teleportBurst`/`teleportDash` 렌더 경로도 삭제했다. 평타 미적중 순간이동의 실제 원인은 `AttackModuleService.afterAttack()`이 `when:'on-hit'`인 `movement.move`까지 무조건 실행하던 공통 버그였으므로 afterAttack은 `when` 미지정/`after-attack` 이동만 실행하도록 수정했다. 온라인 원격 대상의 source-side `on-hit` 이동도 공격자 예측 접촉에서 실행하지 않고 대상 권위 `duel-hit-confirmed` 이후에만 확정한다. 유이 반격의 전용 progressRect도 제거해 공통 area 공격 이펙트와 공통 이동 흔적을 사용한다. 리와인드 위치 표시는 기존 파일과 같이 정확히 3초 전 보간 위치에 캐릭터 크기 반투명 원, 바깥 파란 점선 링, 중앙 ⟲, 아래 48×4 스테미나 바를 표시하며 스테미나 비율은 해당 과거 스냅샷 값을 사용한다.
- 3.595: 기존 파일 기준으로 유이를 이식했다. HP 900/이동속도 4.25/Base Damage 300, LMB 120 범위·120도 부채꼴·비용 200·쿨 400ms·적중 시 조준 방향 192 순간이동, RMB 비용 600·쿨 500ms·3초 전 위치/스테미나 되감기, 반격 0.3초 선딜·320×반폭40 경로 공격·순간이동·무력화 넉백을 사용한다. 연속 과거 상태는 새 범용 `TemporalSnapshotService`와 `action.temporal-rewind`로 처리하고, 적중 후 조준방향 이동은 기존 `movement.move`의 `target:'attack-direction'`을 일반화했다. 기존 유이의 순간이동/되감기/반격 잔상은 `effect.spawn` 기반 범용 `teleportBurst`/`temporalRewind`/`teleportDash` 프레젠테이션으로 재현한다.
- 3.594: `delivery.projectile.homing`이 존재하면 TagService가 `유도` 태그를 자동 파생한다. 다즈빈 파동 구체의 `proximitySpeed.range:150` 하드코딩을 제거해 준비된 실제 projectile radius를 공통 fallback으로 사용하므로 투사체 크기 증감도 감속 감지 범위에 반영된다. `field.area`의 `modifier.set`에 범용 `stackGroup`을 지원해 같은 소유자·같은 그룹의 여러 필드가 하나의 Buff source만 갱신하며, 한 필드를 벗어나거나 제거해도 다른 같은 그룹 필드가 대상을 덮고 있으면 버프를 제거하지 않는다. 프릴 청소 완료 구역의 피해 +50%는 이 그룹을 사용해 여러 구역이 겹쳐도 중첩되지 않는다.
- 3.593: 외곽 글로우를 만들기 위해 별도의 주황색 발광용 stroke를 그리던 경로를 제거했다. `drawProjectileOutlineGlow()`는 현재 투사체가 이미 사용하는 원래 `strokeStyle`과 `lineWidth`를 변경하지 않고 같은 외곽 경로에 `shadowColor:'rgba(255,128,24,1)'`, blur 17만 적용한다. 이후 본체 fill과 원래 외곽선을 위에 렌더하므로 외곽선 자체를 주황색으로 채우지 않으며, 중앙 fill도 글로우 원본으로 사용하지 않고 기존 외곽 경로에서 발생한 주황 shadow만 탄환 아래에 남는다.
- 3.592: 기존 투사체 주황 글로우의 색상(`rgba(255,128,24,1)`), blur 17, offset 0은 그대로 유지하면서 발광 원본을 본체 fill+stroke에서 외곽 경로 전용으로 변경했다. 공통 `drawProjectileOutlineGlow()`는 현재 외곽 경로를 원래 lineWidth의 절반인 발광용 중심선으로 먼저 그리며, 이후 본체 fill과 원래 외곽선이 그 위를 완전히 덮는다. 따라서 중앙 채움은 글로우 생성에 참여하지 않고 별도 주황 윤곽선도 노출되지 않으며, 기존과 동일한 주황 shadow가 탄환 외곽선을 따라 아래에만 퍼진다.
- 3.591: 투사체 글로우를 별도 주황 stroke로 그리던 3.587~3.590 경로를 제거하고, 정상 구현이던 3.585의 Canvas shadow 방식으로 정확히 복구했다. 각 탄환은 `applyProjectileGlow → 기존 fill/stroke → clearProjectileGlow` 순서로 렌더되며 별도 주황 선이나 굵은 underlay를 생성하지 않는다. Canvas shadow는 원본 도형 뒤에 합성되므로 주황빛은 탄환 실루엣 바깥 아래쪽 레이어에만 나타나고, 본체 색상과 기존 외곽선은 그 위에 유지된다. 이후 추가된 레이저 볼트·트레이서에도 같은 공통 방식을 적용했다.
- 3.590: 3.589의 굵은 반투명 주황 stroke 레이어를 제거하고 3.580~3.586에서 사용하던 투사체 글로우 값(`rgba(255,128,24,1)`, shadowBlur 17)으로 복구했다. 공통 `drawProjectileGlowUnderlay()`는 현재 투사체 외곽 경로에 글로우만 먼저 렌더하고, 각 투사체 렌더러가 그 뒤에 본체 fill과 원래 stroke를 그린다. 일반 원형·특수 마름모·덫·로켓·레이저 볼트·트레이서·무기 투사체 모두 `glow → fill → 원래 외곽선` 순서를 사용해 주황빛이 탄환 위가 아니라 아래에 깔린다.
- 3.589: 투사체 주황 글로우가 원래 외곽선의 낮은 stroke alpha에 함께 약해져 거의 보이지 않던 원인을 수정했다. 공통 `drawProjectileGlowStroke()`가 현재 외곽 경로를 그대로 재사용하되, 원본 strokeStyle/lineWidth와 분리된 주황 확산층(기존 선폭+14px, blur 36)과 집중층(기존 선폭+7px, blur 18)을 `lighter` 합성으로 먼저 그린다. 이후 shadow 없이 원래 외곽선을 한 번만 복원해 주황색 별도 윤곽선이 아니라 외곽선을 따라 넓게 퍼지는 glow로 표시한다.
- 3.588: 공통 투사체 중심 충돌 변경은 취소하고 기존 반지름 기반 벽·월드 경계 충돌을 복구했다. 다즈빈 `강한 파도`에만 `wallCollisionMode:'center'`를 지정해 파동 중심이 맵 경계에 닿을 때 즉시 사라지며, 이전의 경계 밖 추가 진행·페이드 전용 분기는 제거했다. 일반·무기·특수 투사체의 주황 글로우는 채움이 아닌 외곽선에만 진한 주황색 2중 번짐으로 표시한다.
- 3.587: 외곽선 전용으로 바꾼 투사체 주황 글로우가 특히 1px 일반 투사체 윤곽에서 너무 연해진 문제를 수정했다. 공통 `TrainingWorldDrawService.drawProjectileGlowStroke()`가 주황색 외곽선을 넓은 22px 번짐과 집중된 10px 번짐으로 두 번 그린다. 일반·무기·특수 및 기존 커스텀 투사체가 같은 경로를 사용하며 채움에는 글로우를 다시 적용하지 않는다.
- 3.586: 다즈빈 평타의 최대 유도 회전량을 0.07→0.05로 낮췄다. `강한 파도`는 맵 경계까지의 거리에 따라 지속시간을 계산해 항상 1800 units/s로 진행하며, 200 피해와 공통 반격 전용 무력화 넉백을 적용한다. 잘못 사용한 `allowNoCc` 예외를 제거하고 animation damage가 원래 AttackExecution의 extraModules를 이어받도록 일반화했다. 파동 구체는 경계 접촉 후 지름만큼 바깥으로 계속 이동하며 월드 경계에 점차 잘리고 페이드된 뒤 제거된다. 파도가 투사체를 제거할 때 기존 리안 방패의 parry EffectSpec을 재사용한다. 일반 원형·무기·특수 투사체의 주황 글로우는 채움이 아닌 외곽선 stroke에만 적용한다.
- 3.585: 기존 파일 기준으로 다즈빈을 이식했다. 물의 정령은 거리 진행도 이후 가장 가까운 적을 향해 점차 유도되고, 파동 구체는 벽과 적을 관통하면서 범위 내 적에게 0.5초 간격 피해와 감속을 적용한다. 반격은 `강한 파도`로 리메이크해 공통 0.3초 선딜 뒤 현재 조준 방향의 실제 맵 경계까지 거대한 `progressRect` 파도가 전진하며, 파도 선단이 지나간 모든 투사체를 제거한다. 진행 시각과 제거 판정은 같은 Effect animation progress를 공유하고 온라인 제거 결과도 기존 투사체 방어 동기화 경로를 재사용한다.
- 3.584: 원격 엔티티가 권위 시뮬레이션 검사에서 제외될 때 `channel.attack`의 지속 presentation 갱신까지 건너뛰던 문제를 수정했다. 채널 피해 시뮬레이션과 Effect 추적을 분리해 프릴의 팀색 점선 윤곽선이 원격 화면에서도 수신된 실시간 조준 각도를 따라간다. 자동 공격은 실행 순간의 로컬 마우스 월드 좌표를 `targetPoint`로 전달해 엘린처럼 착탄 지점형 평타도 현재 마우스 위치로 발사된다.
- 3.583: 자동 공격이 차징 평타를 새로 시작한 뒤 0%로 즉시 해제하던 경로를 제거했다. 평타 AttackSpec이 `charge`면 현재 `ChargedAttackService` 진행률의 dynamic spec을, `progressScale`이면 현재 `ProgressStateService` 값의 resolved spec을 스냅샷으로 준비해 무료 추가 공격으로 실행한다. 기존 수동 차징/드래그 상태는 소비하지 않으며 하츠하츠 드래그 평타도 현재 드래그 진행률로 발사된다.
- 3.582: 실시간 조준 `channel.attack`의 현재 각도·기준점을 기존 `duel-state`에 포함하고 원격 채널 상태에 적용한다. 원격 화면에서도 프릴 청소 구역처럼 채널 presentation이 최초 각도에 고정되지 않고 소유자의 조준을 따라간다. 프릴 baseDamage는 일반 평타 실제 피해 100에 맞추고 3타는 damageRatio 2로 200 피해를 주며, 스킬 틱·반격은 배율을 재정렬해 기존 실제 피해 100/200을 유지한다.
- 3.581: `channel.attack.stopField`가 채널 공격에 적용된 범위 증폭을 이어받지 않던 문제를 수정했다. 공격 연동 geometry 준비 경로가 field 본체와 중첩 presentation을 함께 재귀 변환해, 프릴 청소 완료 후 피해 증가 구역의 실제 판정·점선 표시가 채널 피해 범위와 동일하게 확대된다.
- 3.580: `channel.attack`의 지속 공격 윤곽선이 원본 presentation 수치에 머물러 실제 준비된 AttackSpec의 범위 증폭을 따라가지 않던 문제를 수정했다. 공격에 연결된 채널 presentation은 동일 attack adjustment의 범위 배율로 range/halfWidth 등 모든 시각 geometry를 준비하므로, 프릴 청소 구역의 팀색 점선 윤곽선과 실제 피해 범위가 일치한다.
- 3.579: 차징 공격 릴리스가 실제 공격을 실행하고도 능력 실행 결과의 `executed`와 `resolvedAttackId`를 기록하지 않던 문제를 수정했다. 메인마드 LMB를 포함해 `charge.attack.release`를 공유하는 모든 차징 공격은 이제 로컬 입력 결과와 온라인 `ability-release` 패킷에 실제 실행 성공 여부·공격 ID가 동일하게 전달된다.
- `delivery.area.targetRelations`는 `self/ally/enemy` 관계 배열을 지원한다. `effectsOnly:true` 범위는 피해 없이 기존 onHit 효과만 대상 권위 클라이언트에서 실행한다. `resource.restore recipient:'target'`도 AttackModuleService의 범용 적중 효과로 처리한다.
- 파생 수치는 고정 숫자를 복제하지 않는다. `ModuleValueService`의 `amountRef.type:'summon-field-modifier'`는 지정 소환수 fieldArea의 modifier 값을 찾아 multiplier를 적용한다. 미아루키 회복 반격은 공구함 `regeneration` 부여량×5를 사용한다.
- 자연회복 대기 게이지는 기존 `nextHealthRegenAt`, `healthRegenPolicy.idle`, `regenDelayMult`를 읽는 Presentation 전용 표시다. 자연회복을 기다리는 동안 체력바 바로 아래 2px 흰색 게이지가 차며, 자연회복이 시작되면 숨긴다.
- 피해/회복 숫자 인디케이터는 `Presentation.numberBuffer` 단일 합산 경로를 사용한다. 동일 대상의 동일 종류(damage/heal)가 80ms 안에 연속 발생하면 하나의 숫자로 합산한다. 피해와 회복은 서로 상쇄하지 않고 종류별로 따로 합산한다.
- 일반 `movement.move`는 `passWalls:true`가 기본값이다. `motionMode:'knockback'`만 벽 통과가 기본 금지이며, 일반 이동기를 벽에 막히게 할 때만 `collision.passWalls:false`를 명시한다. 리안 방패 돌진/백업의 구버전 `passWalls:false`는 제거한다.
- 자연회복 흰 게이지는 대기 중 0→100%로 차고, 자연회복이 시작된 뒤에는 체력이 최대가 될 때까지 100%로 유지한다. 회수 상태 소환수 체력바도 `storedNaturalRegenReadyAt`을 기준으로 같은 표현을 사용한다.
- 자연회복 활성화 타이머 표시는 `DisplaySettings.state.naturalRegenTimer`로 제어하며 기본값은 OFF(false)다. OFF일 때 플레이어/소환수의 월드 체력바와 회수 상태 소환수 체력바의 흰 자연회복 게이지를 모두 렌더하지 않는다. 자연회복 계산 자체에는 영향이 없다.
- `defeat.prevent`는 `protectDamageBatch:true`일 때 발동 원인이 된 `AttackExecution`을 대상의 `augmentState.defeatProtection`에 짧게 기록한다. 보호 시간 동안 같은 execution에서 이어지는 산탄/다중 투사체 피해는 `beforeIncomingDamage()`에서 0으로 처리한다. `최후의 발악`은 80ms 동시 피해 묶음 보호를 사용하므로 첫 치명타에서 체력 1로 생존한 직후 같은 공격의 나머지 탄환으로 즉사하지 않는다. 보호는 execution 단위이면서 시간 제한이 있어 귀환 등 한참 뒤의 재적중까지 막지 않는다.
- 전투 HUD 캐릭터 아이콘의 레코드 윤곽선은 아이콘 소유 참가자의 profile 데이터를 기준으로 계산한다. `CharacterRecordService.applyHudIconStyle()`은 account/profile 인자를 받아 `applyMasteryStyle()`로 전달하며, 로컬은 로컬 profile, 상대/아군은 각 참가자 profile을 사용한다. 툴팁의 recordPoints와 아이콘 mastery tier가 같은 profile source를 사용해야 한다.
- `delivery.projectile.arrival`은 target-point 투사체의 범용 착탄 정책이다. `targetRelations`, `targetPriority:'before-wall'`, `triggerHitEffects`, `clearFieldStateKey`를 조합할 수 있다. 메후구 RMB는 입력 단계의 `target.wall` 제한을 사용하지 않아 모든 지점을 지정할 수 있고, 착탄 지점에 적과 벽이 함께 겹치면 적을 먼저 선택한다. 적 착탄 시 기존 `status.apply` onHit 효과로 즉시 속박하고 `rope-anchor` field 인스턴스를 전부 제거하며 새 벽 로프는 생성하지 않는다. 적이 없고 벽이 있을 때만 기존 `field.area` 로프 연결을 실행한다.
- target-point 투사체의 `arrival.linger`는 적/벽이 없는 착탄 지점에서 투사체 자체를 일정 시간 잔류시키는 범용 착탄 상태다. `duration`, `fadeOut`, `triggerOnEnter`, `removeOnTrigger`, `showRange`를 사용하며 착탄 순간 비행 연결선 presentation만 제거한다. 메후구 RMB는 빈 곳 착탄 후 500ms 동안 제자리에 남아 선형으로 투명해지고, 그동안 적이 범위에 들어오면 기존 onHit `status.apply(bind)`를 실행한 뒤 즉시 제거된다.
- 메후구 RMB 착탄 판정은 `targetRadiusScale:2`로 실제 projectile 판정 반경의 2배(100% 증가)를 사용하며, 잔류 중 그 판정 반경을 같은 색의 점선 원 이펙트로 표시한다. 원 이펙트와 착탄 투사체는 같은 잔류 alpha를 사용해 함께 사라진다.
- 메후구 RMB의 빈 지점 착탄은 별도 임시 Entity/field를 만들지 않는다. 비행하던 Projectile 객체 자체의 `vx/vy`를 0으로 만들고 `targetPoint/targetDistance`를 해제한 뒤 `stationaryArrival` 상태로 1000ms 유지한다. 따라서 ProjectileService의 기존 렌더/상태 수명을 그대로 사용하며 착탄 직후 제거 경로로 다시 진입하지 않는다.
- 빈 지점 착탄의 속박 판정 반경은 실제 projectile 판정 반경의 3배다. 벽에 붙은 경우에는 원 범위 이펙트를 만들지 않고 기존 벽 로프만 생성한다. 빈 지점에서는 기존 `actionWindowIndicator` 이펙트로 같은 반경의 원을 1000ms 생성하고 지속시간 전체에 걸쳐 fade-out한다. 정지 투사체도 같은 1000ms 동안 fade-out한다. 그 사이 적이 범위에 닿으면 기존 onHit `status.apply(bind)`를 실행하고 투사체와 범위 이펙트를 즉시 함께 제거한다.
- 리안 LMB는 `delivery.area`의 자동 botSwing과 명시적 shieldSwing이 동시에 생성되던 중복 시각 경로가 있었다. 자동 이펙트는 벽 절단 polygon을 사용하고 shieldSwing은 단순 arc를 사용해 벽 모양에 따라 다르게 보였다. `replaceAutoAreaEffect:true`인 명시 효과가 자동 area 시각을 대체하고, `clipToAttackArea:true`는 실제 delivery.area와 동일한 AreaGeometry polygon을 snapshot해 렌더한다. 리안 평타는 이제 shieldSwing 하나만 실제 판정과 동일하게 벽에 잘린다.
- `AreaZonePresentationService`는 미아루키 회복지대와 메후구 비벽 착탄 범위가 공유하는 원형 지대 표현이다. 내부 채움은 본체/효과 색, 점선 윤곽선은 소유 Entity의 팀 색이다.
- 메후구 target-point 투사체는 `wallSnapDistance:50`으로 기존 1블록 벽 보정을 사용한다. 원래 지정 지점에 적이 착탄 판정 안에 있으면 적 우선 때문에 벽 보정을 하지 않고, 적이 없을 때만 50px 이내 벽 외곽으로 targetPoint를 보정한다.
- 메후구 빈 지점 정지 투사체는 targetPoint/targetDistance를 유지해 착탄 progress=1의 렌더 좌표/알파를 보존한다. `stationaryArrival`이 다음 프레임의 이동보다 먼저 실행되어 1000ms 유지된다. 벽이 아닌 적 직접 착탄에도 3배 판정 반경의 `areaZoneIndicator`를 생성하며, 빈 지점 잔류 시에는 같은 표시를 1초 동안 유지한다.
- 미니맵은 `EntityService`의 `kind:'summon'` 엔티티도 표시한다. 소환수 점은 `TeamColorPresentationService.colorForEntity()`의 해당 팀 색을 쓰고 플레이어 점보다 조금 작게, 55% 알파로 표시한다.
- 미니맵 투명도는 월드 좌표의 임의 구역이 아니라 실제 화면 겹침을 기준으로 한다. 로컬 플레이어의 screen-space 원이 우상단 미니맵 rect와 겹치면 미니맵 전체 알파를 0.34로 낮추고, 벗어나면 1로 복구한다.
- target-point 착탄 판정의 `targetRadiusBase:'visual'`은 `projectile.presentation.style.radius`를 기준 반경으로 사용한다. 메후구 RMB는 시각 반경 16×3=48px을 실제 착탄/잔류 판정과 범위 표시 모두에 사용한다.
- `arrival.wallSnapDistance`는 발사 전 조준 보정뿐 아니라 실제 착탄 시점에도 다시 검사한다. 적 우선 판정 후 직접 벽이 아니더라도 50px 이내 벽이 있으면 가장 가까운 벽 외곽점으로 착탄 위치를 확정하고 field.area 로프를 생성하며, 빈 바닥 stationaryArrival보다 우선한다.
- 미니맵 겹침 투명화는 로컬 플레이어만 검사하지 않는다. 미니맵에 표시되는 로컬/원격 모든 player Entity의 screen-space 원이 미니맵 rect와 겹치는지 검사하고 하나라도 겹치면 미니맵 전체 알파를 낮춘다.
- target-point 투사체의 적 접촉 판정은 `TargetPointProjectileService.contactTarget()` 하나만 사용한다. 최초 착탄과 stationaryArrival 잔류 모두 같은 중심-반경/관계 판정을 쓰며 별도 `targetAtPoint`/`stationaryTarget` 경로를 두지 않는다. 메후구는 적>벽>잔류 우선순위를 유지한다.
- 메후구의 직접 적 착탄도 먼저 동일 stationaryArrival 원 범위를 생성한 뒤 `resolveContact()`를 즉시 실행한다. 잔류 중 적중도 같은 `resolveContact()`를 사용하며, 성공 시 `rangeEffectKey`의 원 이팩트를 즉시 제거하고 projectile도 기존 finish 경로로 제거한다.
- 자연회복 활성화 게이지의 원격 표시에는 로컬에서 추정한 `lastAttackTime/lastDamageTime`을 사용하지 않는다. authoritative 플레이어가 `naturalRegenReadyRemaining`과 `naturalRegenReady`를 duel-state에 실어 보내고, 원격 Entity는 이를 로컬 performance 시간으로 복원한 `_networkNaturalRegenReadyAt`을 Presentation에서 사용한다.
- `attack.guard.visualState`로 원본 공격 이팩트를 교체할 때는 색/지속시간만 새로 만들지 않고 원본 effect의 geometry snapshot(`points`)을 복사한다. 따라서 리안 방어 성공 시 시안 shieldSwing도 방어 전 주황 shieldSwing과 동일한 벽 절단 모양을 사용하고, 로컬/원격 모두 같은 points가 presentation snapshot으로 전달된다.
- 온라인 디버그 강제 행동은 Entity의 로컬 id가 아니라 참가자 `targetPid`를 함께 전송한다. 수신 측은 `OnlineParticipantEntityService.entity(targetPid)`로 자기 소유 player를 해석한 뒤 그 소유자 화면에서만 행동을 실행한다. `DebugControlService.canForceAction()`은 로컬/원격 구분 없이 player의 실제 abilities를 기준으로 버튼 활성 여부를 결정한다.
- target-point projectile의 적 착탄/잔류 접촉은 상태 효과만 직접 실행하지 않는다. `triggerTarget()`이 `AttackHitTriggerService.damage()`를 먼저 통과한 뒤 authoritative hit에서 기존 `AttackModuleService.onHit()`을 실행한다. 따라서 메후구 로프 투척의 적 직접 착탄과 빈 지점 잔류 접촉도 벽-벽/벽-소스 rope field와 동일한 damageRatio 피해 규칙을 사용하고, 속박은 같은 onHit 모듈로 적용된다.
- target-point projectile이 `stationaryArrival` 상태면 비행용 trajectory.arc/range fade 계산을 더 이상 사용하지 않는다. `ProjectileVisualPositionService.sample()`은 실제 착탄 x/y를 그대로 반환하고, stationary duration의 남은 비율만 alpha/strokeAlpha로 사용한다. 메후구 RMB 공터 착탄은 1000ms 동안 동일 weapon-projectile 객체가 착탄 지점에 남아 선형 fade-out한다.
- `anchor-cross` weapon-projectile 렌더는 별도로 visual.alpha만 사용하지 않고 공통 projectile `alpha`를 사용한다. 따라서 persistent/stationary 상태의 생명주기와 무기 투사체 실제 표시가 분리되지 않는다.
- 타우 스파크 체인은 기존 `projectile.presentation kind:'weapon-projectile'`의 `anchor-cross` 렌더를 재사용한다. 별도 sickle 전용 렌더는 제거했다. `movement.move`는 `on-projectile-wall-hit`/`on-projectile-outbound-hit` 시점에서도 같은 충돌 정책을 사용하고, `movement.knockback`의 `toward-source + distanceMode:'source-contact'`는 귀환 투사체 적중 대상을 소유자와 겹치지 않는 접촉 거리까지만 끌어온다.
- 타우 스파크 체인 귀환 적중은 `movement.projectile-tether`가 실제 귀환 투사체와 피격 대상을 함께 이동시키며 이동 중 bind를 유지하고, 투사체 회수 시 즉시 해제한다. tether 이동의 벽 관통 여부는 별도 상수로 정하지 않고 연결된 투사체의 `collisionPolicy.passWalls`를 그대로 상속한다. 따라서 벽 관통 귀환 투사체에 묶인 대상도 같은 벽을 통과한다. 타우의 스킬 이동 목표는 같은 stateKey의 가장 최근 투사체를 사용한다.
- 전투 카메라는 플레이 영역 경계와 카메라 경계를 동일시하지 않는다. `cameraFollow.edgeOverscanRatio`만큼 화면을 맵 바깥으로 허용해 가장자리 Entity도 화면 중앙 쪽에 유지하며, Entity/충돌의 실제 WorldBounds는 변경하지 않는다.
- `WorldBoundsService` 바깥 영역은 충돌/공격 판정에서 완전한 벽으로 취급한다. `WorldGeometryService`의 line-of-sight/raycast/wallAtPoint/nearestWallTarget이 같은 외곽 가상 벽을 사용하며, wallPolicy:'ignore' 또는 명시적인 벽 관통 효과가 아닌 히트스캔·범위 공격은 맵 경계를 넘어가지 않는다.
- 공통 피격 피드백의 기존 노란 팽창 링 `hitImpactRing`을 `EffectSpawnService` 생성 경로로 복원하고, 온라인에는 동일 EffectSpec snapshot을 전송한다.
- 기존 듀얼즈의 실제 공격 발사 피드백은 `duels2AddFireShake()`와 동일한 power 4.4 / 125ms 화면 흔들림이며 별도 발사 FOV는 없다. 적중 피드백은 52ms 피해 묶음 후 공격자/피격자 역할별 흔들림과 강타 FOV를 함께 사용한다.
- 기존 강타 FOV의 60 피해 기준은 Duels 3의 10배 피해 스케일에 맞춰 600으로 환산한다. duration 82ms, basePeak .026, maxPeak .045, attackRatio .23, releasePower 2.6은 그대로 사용하고 damagePeakStep만 .00024→.000024로 환산한다.
- `neutralize` 상태 대상을 직접 타격하면 실제 피해량은 바꾸지 않고 프레젠테이션 피해량만 강타 기준 이상으로 승격해 기존 강타 피격 squash, hitImpactRing, 화면 흔들림, 강타 FOV 경로를 그대로 재사용한다.
- `delivery.projectile.arrival.clearFieldStateKey`는 접촉 시도 전에 실행하지 않는다. 해당 target-point projectile의 `AttackHitTriggerService.damage()`가 실제 authoritative hit로 성립한 뒤에만 그 projectile 설정의 field를 제거한다. 따라서 메후구 RMB 로프 투사체가 적에게 실제 적중하면 기존 `rope-anchor`는 제거되지만, LMB·차징 LMB·반격 등 다른 공격 적중이나 회피/방어된 접촉은 기존 벽 연결 로프를 제거하지 않는다.
- 메후구 RMB의 적 적중은 기존 설치 `rope-anchor` field를 제거하지 않는다. targetPriority:'before-wall'은 목표점 도착뿐 아니라 실제 벽 충돌에서도 먼저 평가해 벽과 적을 동시에 맞힌 경우 로프 설치와 적중이 동시에 남지 않게 한다. 벽↔메후구 로프가 존재하는 상태에서 다시 RMB를 적에게 맞혀도 새 투사체의 피해/속박과 착탄 이펙트만 처리하고 기존 벽 연결 로프는 그대로 유지한다. `arrival.clearFieldStateKey`와 `TargetPointProjectileService.clearConfiguredField()` 경로는 제거했다. 로프 field의 생성/연결/소멸은 오직 `field.area`의 벽 착탄·pairWalls·duration·removeOnTrigger 등 field 자체 규칙으로만 관리한다.
- 메후구 완성 벽-벽 로프는 샤이라즈 덫과 같은 관계 가시성 원칙을 사용한다. 설치자/아군에게는 관리용으로 보이지만 적에게는 숨기고, 실제 발동 시 짧게 로프를 다시 표시한 뒤 제거한다. 완성 시 벽 외곽선도 숨긴다.
- 메후구 RMB/RMB-RMB 툴팁의 속박 시간은 고정 문자열 `1`을 복제하지 않고 기존 `{bindSeconds}` 보간을 사용한다. 현재 `status.apply bind duration:1000`이므로 화면에는 1초로 표시되며 데이터 변경 시 자동 반영된다.
- 캐릭터에서 마우스로 이어지는 빨간 조준선은 월드 캐릭터/소환수 렌더보다 먼저 그린다. 기능/좌표 계산은 기존 `mouseWorld()`를 그대로 사용하고 렌더 순서만 낮춰 캐릭터 본체 아래 레이어에 표시한다.
- 리안 반격기 `attack.lian.counter` 사거리는 기존 133에서 정확히 30% 증가한 172.9를 사용한다. AttackSpec.range, delivery.area, attack.guard, shieldUppercut presentation의 range를 모두 같은 값으로 유지한다.
- 미아루키 공구함 재생은 현재 `regeneration value:20`, `tickInterval:250`으로 0.25초마다 20 회복한다. 회복 반격은 같은 공구함 regeneration 값을 `ModuleValueService amountRef multiplier:10`으로 읽으므로 현재 즉시 회복량은 200이며, 공구함 재생 수치 변경 시 자동으로 함께 변한다.
- 미아루키 공구함 최대 체력은 80, 파괴 후 복구 대기시간은 7000ms다. `respawnHealth:80`은 `maxHealth:80`과 같아서 파괴 복구 완료 뒤 다시 설치할 때 항상 최대 체력으로 생성된다. 일반 회수는 기존 규칙대로 현재 체력을 보존한다.
- 훈련장 좌상단 캐릭터 HUD는 온라인 참가자 profile 해석을 재사용하지 않고 `AccountState.current`를 로컬 profile source로 사용한다. 따라서 훈련장에서는 `isLocal=true`로 처리하고 캐릭터 설명의 `recordPoints`와 레코드 외곽선 모두 실제 로그인 계정의 `characterRecords[characterId]`를 사용한다. 훈련장 캐릭터 변경/선택 툴팁도 같은 `CharacterRecordService.points()` 경로를 사용한다.
- 레코드 정산은 매 라운드 `duel-round-result`를 한 번만 처리한다. 1대1은 골드 이하 +100/+50, 다이아 +50/0, 플레티넘 +40/0, 마스터 +30/0. FFA는 골드 이하 승리/중간/패배 +100/+50/+50, 다이아 +50/0/0, 플레티넘 +40/0/0, 마스터 +30/0/0이다. 팀전은 골드 이하 +150/+75, 다이아 +75/0, 플레티넘 +60/0, 마스터 +45/0이다. 일반 라운드 패배의 음수 차감은 없으며 중도 탈주 패널티는 별도 규칙을 유지한다.
- 불균형 팀전 승리 점수는 개인별 FFA 승리 점수를 원본으로 팀 구성 배율을 적용한 뒤 `Math.round()`한다. 2인 팀이 1인 팀을 이기면 1/2, 3인 팀이 1인 팀을 이기면 1/3, 1인 팀이 2인 팀을 이기면 1.5, 1인 팀이 3인 팀을 이기면 2배다. 그 밖의 팀 구성은 기본 팀전 점수를 유지한다.
- 미아루키 공구함 최대체력과 파괴 후 복구 체력은 800이며, 별도 피해 배율 없이 공통 HealthService 피해량을 그대로 받는다.
- 마스터 레코드는 I 12000 / II 14000 / III 18000 / IV 24000 / V 30000의 5단계만 존재한다. 30000점을 넘겨도 마스터 V이며, 각 단계에 도달한 뒤 해당 단계 아래로 강등되지 않는다.
- 레코드와 캐릭터 전적은 동일 계정 또는 동일 기기 identity가 참가한 매치에서는 변동하지 않는다. 기기 identity는 `duels3.room.deviceIdentity.v1` localStorage 키로 유지하고 방 참가자 상태에 전달한다.
- 방 재입장은 매치 단위 차단 상태와 방 연결 슬롯을 분리한다. `blockedRejoinKeys`는 진행 중인 매치에서 이탈한 identity의 즉시 플레이어 복귀만 막는 match-scoped 상태이며, 정상 종료/중도 종료/비호스트 로컬 종료에서 모두 방 복귀와 동시에 비운다.
- 방 대기(`duelPhase:'room'`) 중 같은 identity가 번호로 다시 접속하면 새 PID를 추가로 소비하지 않고 기존 비호스트 슬롯을 재사용한다. 이전 Peer 연결 close 이벤트가 늦게 도착해 stale member가 남아 있어도 방이 `room-full`로 잘못 막히지 않는다.
- 전적은 정산 가능한 완료 라운드마다 현재 사용 캐릭터의 plays +1, 승리 시 wins +1, 패배 시 losses +1이며 승률은 wins/plays×100으로 계산한다.
- 레코드 회피 FX는 후반 기존 Duels 프로필을 기준으로 다이아 46ms/count1/20f/spread34, 플레티넘 54ms/count2/24f/spread20, 마스터 46ms/count2/28f/spread20/sizeScale1.45를 사용한다. 마스터도 별도 시작/도착 버스트 없이 이동 중 공통 트레일만 생성한다.
- 마스터 I 이상 캐릭터 카드는 우상단에 현재 로마 단계가 표시된다. 메인 캐릭터가 마스터면 프로필 캐릭터 아이콘 우상단에도 노랑/보라 그라데이션 단계 표식을 표시한다.
- 마스터 I 회피 트레일은 수명 후반에 수평 scanline 조각으로 깨지며 사라진다. 마스터 II 이상은 저스트 회피에 중앙 대형 육각형과 외곽 2~3개 소형 육각형의 노랑/보라 FX를 추가한다. 마스터 III 이상은 처치 위치에만 육각형과 자신의 현재 로마 마스터 단계가 표시되며 사망 시 전용 마스터 이팩트는 생성하지 않는다.
- 마스터 카드 우상단 단계 표식은 검은 배경 없이 로마 숫자와 글로우만 표시한다.
- 레코드 회피 FX 활성 개수 검사는 `EffectSpawnService.items`가 아니라 실제 활성 이팩트 배열 `Training.fx`를 사용한다.
- 프로필 마스터 단계 표식은 프로필 이미지 내부가 아니라 이미지 사각형의 우상단 모서리 바깥에 겹쳐 표시한다. 설정 프로필과 방 프로필이 같은 wrapper/표식 구조를 사용하며 배경 원·테두리·박스는 없다.
- 레코드 회피 FX는 실제 후기 Duels의 `masteryDodgeTrail` 생성/렌더 규칙을 기준으로 사용한다. 다이아는 중첩 마름모, 플레티넘은 십자/작은 네모/4갈래 별 변형, 마스터는 색이 순환하는 사각 홀로그램+스캔선이다. 생성 위치는 진행 방향 뒤쪽과 좌우 spread를 사용하고 마스터 간 최소 간격을 검사한다.
- 마스터 III 이상 처치 이팩트는 1200ms 유지하며 노랑→보라 그라데이션, 강화 글로우, 31px 로마 숫자를 사용한다. 사망 시에는 생성하지 않고 처치 위치에서만 생성되며 Entity 뒤 FX 레이어라 캐릭터보다 위에 표시한다.
- 플레이어가 직접 지정한 메인 캐릭터는 account 최상위 `mainCharacterId/mainCharacterExplicit`에 canonical player data로 저장하고, 기존 `profile.mainCharacterId/mainCharacterExplicit`에도 호환용으로 동일 값을 유지한다. 로그인 시 두 경로를 정규화하며 프로필 snapshot과 방 참가자 데이터는 canonical 값을 사용한다.
- 차징 최대 완료 점멸 링은 상태 버프/CC 점선 링보다 안쪽에 위치한다. 상태 링은 기존보다 바깥으로 키우고, 점멸 링 폭/반경은 줄여 `charge gauge < flash < status` 순서를 유지한다.
- 마스터 IV 이름 그라데이션 기능은 전부 폐기한다. 인게임 닉네임, 설정 프로필, 방 프로필, 캐릭터 카드 이름에 마스터 IV 색상 변경을 적용하지 않는다.
- 프로필 마스터 단계 로마 숫자는 프로필 사진 우상단 바깥에 `top:-2px/right:-3px`로 거의 붙여 표시한다.
- 마스터 IV 칭호는 마스터 IV/V에서만 표시하며 카드와 프로필 모두 노랑→보라 텍스트 그라데이션을 사용한다. 마스터 III 이하는 칭호 DOM을 생성하지 않거나 숨긴다.
- 최대 차징 점멸 링은 호 게이지의 바깥선과 상태 점선 링의 안쪽선 사이에 `nextRadius(charge,gauge,flash)`로 배치해 두 링 어느 쪽과도 겹치지 않는다.
- 프로필 우상단 마스터 로마 숫자는 `top:-2px/right:2px`로 프로필 사진 모서리에 가깝게 붙인다.
- 마스터 V는 현재 전용 보상이 없다. 월드 캐릭터 본체를 변경하는 마스터 V 전용 렌더 분기는 존재하지 않는다.
- 레코드 회피 FX의 기준은 사용자가 제공한 `듀얼즈(427)(3).html`이다. 마스터 프로필은 interval 46ms/count2/duration28f/spread20/active14/nearby5/sizeScale1.45/minSpacing20이며, 생성 위치/겹침 시 skip/4·5프레임 stagger/시작·이동·종료 생성까지 427 구현을 그대로 따른다. 마스터 렌더는 사각형이 아니라 427의 노랑·보라·주황 팔레트 육각형 홀로그램이며 별도 수평 glitch 소멸을 추가하지 않는다.
- 마스터 II 이상 저스트 회피 추가 이팩트는 캐릭터 위에 노랑→보라 큰 육각형 하나만 생성한다.
- 레코드 등급 회피 이팩트(`recordDodgeTrail`)는 월드 캐릭터 Entity 렌더 루프 직전에 전용 pre-pass로 한 번만 그린다. 후단 `this.fx` 렌더 루프에서는 해당 타입을 즉시 skip해 중복 렌더를 막는다. 따라서 다이아/플레티넘/마스터의 427 원본 회피 이팩트는 모두 캐릭터 아래에 표시되며, 저스트 회피/처치 등 별도 마스터 이팩트는 기존 후단 FX 레이어를 유지한다.
- 캐릭터 칭호 문구는 사용자 확정 목록을 그대로 사용한다. `mehugu`는 파일상의 메후구 캐릭터 ID이며 사용자 표기의 '메루구'에 지정한 `최고의 모험가`를 적용한다.
- 레코드 정산 직후 427과 동일한 독립 상단 토스트를 표시한다. `.record-delta-toast`는 top 86px, 7×13px padding, currentColor border/glow, 0.18초 등장 이동/페이드이며 2400ms 뒤 숨긴다. 문구는 `레코드 ±변동 · 이전점수 → 이후점수`, 증가 #7fffa0 / 감소 #ff8585 / 변화 없음 #aab6c2다. 라운드 결과 overlay 내부의 레코드 중복 문구는 표시하지 않는다.
- 레코드 점수에는 상한이 없다. 30000은 마스터 V 진입 기준일 뿐이며 이후에도 정상 라운드 정산, 프로필 snapshot, 개발자 레코드 조작을 통해 계속 누적된다.
- 캐릭터 칭호는 마스터 V 전용 보상이다. 마스터 IV 이하는 카드/프로필에 칭호가 표시되지 않는다. 캐릭터 카드 칭호 글자 크기는 10px이다.
- 마스터 III 이상 처치 이팩트는 처치 좌표에서 약 18px 위에 떠서 시작하고 수명 동안 추가로 10px 상승하며 약한 상하 부유를 적용해 바닥에 붙은 느낌을 줄인다.
- 마스터 V 칭호는 카드뿐 아니라 설정/방 프로필의 칭호에도 노랑→보라 background-clip 그라데이션을 사용한다. 캐릭터 카드의 이름과 칭호, 프로필 칭호는 font-weight 800이다.
- 마스터 III 처치 이팩트는 `-28px` 높이에서 시작해 수명 동안 추가 28px 상승하고 3.5px 부유하며, 보라→노랑 세로 잔광을 추가해 위로 떠오르는 움직임을 더 명확히 보여준다.
- 원격 레코드 회피 FX는 상태 미러의 `dodgeUntil/dodgeRemaining`만으로 자동 시작하지 않는다. 로컬 입력 또는 수신된 `duel-action:dodge`가 `EntityDodgeService.activate()`를 실행할 때만 시작한다.
- 시작/메인 화면의 `#duels3-account-chip`은 viewport 좌하단 `left:18px/bottom:14px`, `.duels3-account-version`은 viewport 우하단 `right:14px/bottom:10px`에 `position:fixed`로 고정한다. 페이지 스크롤/콘텐츠 이동에 따라 위치가 변하지 않는다.
- 상대 캐릭터 공개 카드의 닉네임 라벨(`between-ready-char-label`)은 해당 ownerPid의 팀 색상을 `TeamColorPresentationService.colorForPid()`로 사용한다.
- 게임 시작 증강 선택 화면의 캐릭터 공개 카드도 라운드 사이 공개 카드와 동일하게 owner pid의 팀 색상을 닉네임 라벨에 사용한다.
- 마스터 IV 승리 연출 `masterVictoryHexBloom`은 폭발/월계관을 사용하지 않는다. 승리 캐릭터의 현재 위치를 계속 추적하며 노랑→보라 큰 정육각형 하나가 약 18px에서 46px까지 커지고, 후반에는 9개의 가로 strip으로 분할되어 좌우로 어긋나며 홀로그램처럼 사라진다. 총 지속시간은 1050ms다.
- 프로필 칭호 그라데이션은 flex column 전체 폭이 아니라 실제 칭호 글자 폭에 맞춘다. `.room-profile-title/.duels-profile-title`은 `width:fit-content; align-self:flex-start`를 사용하고 Chromium에서 확실히 보이도록 `-webkit-text-fill-color:transparent`와 scoped `!important` background-clip 규칙을 사용한다.
- Entity 주변 링은 캐릭터에서 바깥쪽으로 `호 게이지 → 최대차징 점멸 링 → 버프/CC 점선 링 → 반격 활성 링` 순서를 사용한다. `BODY_GAP=5`, `INTER_RING_GAP=1`로 줄이고, 상태 링은 보이지 않는 안쪽 링의 공간을 예약하지 않는다. 따라서 호/점멸 링이 없으면 버프·CC 링이 캐릭터에 바로 붙고, 동시에 표시될 때만 실제 안쪽 링 바로 바깥에 이어진다. 반격 활성 링은 항상 현재 실제 최외곽 표시 링 바로 바깥 슬롯을 사용한다.
- 온라인 채팅 입력은 UI 화면과 분리된 `draftText` 상태를 사용한다. 입력 이벤트마다 최대 120자의 draft를 저장한다. 화면 자체가 전환되는 동안에는 `preserveAcrossScreenChange()`로 작성 상태를 이어가지만, 사용자가 `#chat-input-wrap` 이외 영역을 직접 클릭하면 현재 draft를 저장한 뒤 채팅창을 닫는다. 다시 열면 저장된 draft가 복원된다.
- 채팅 전송 성공 시 `lastSentText`에 마지막 문장을 저장하고 `restoreLastSentOnOpen=true`로 설정한다. 다음 채팅 open 시 작성 중 draft가 없으면 마지막 전송 문장을 입력창에 복원한 뒤 `setSelectionRange(0,length)`로 전체 선택한다. 새 입력을 시작하면 draft가 갱신되어 정상적으로 대체된다.
- 레코드 정산 토스트는 마스터 V 이후에도 `레코드 ±점수 · 이전 → 이후`를 그대로 표시한다.
- 저스트 회피의 80ms 판정 창은 `justCheck`의 geometry 상태와 별도로 `justDodgeStartedAt/justDodgeWindowUntil`에 저장한다. DOT·독·출혈·화염처럼 DamagePipeline에 직접 들어오는 피해 시도는 프레임 geometry 상태가 먼저 정리되었더라도 canonical 80ms 창 안이면 같은 `JustDodgeService.confirm()`으로 저회를 확정한다. 80ms 자체는 늘리지 않으며 회피 무적 110ms와 구분한다.
- 회피에는 별도 무적 시간이 없다. `GAME_DATA.dodge.justWindow=80ms` 하나가 저스트 회피 판정과 회피 피해 무시를 동시에 담당한다. 회피 이동은 130ms지만 80ms 이후에는 피해를 받을 수 있다. 기존 `듀얼즈(427)(3).html`에는 `invincible:110`이 실제로 있었으나 Duels 3에서는 폐기한다.
- 무력화 넉백 종료 후 추가 `neutralize` 지속시간은 피격 대상 HP가 아니라 무력화를 건 source의 현재 HP 비율 기준이다. source HP 100%=750ms, 0%=1500ms. 종료 시 source Entity를 조회하고 source가 사라졌다면 넉백 시작 시 저장한 동일 계산값을 fallback으로 사용한다.
- 채팅이 열린 상태에서 마우스로 클릭할 때 열린 상태를 유지하는 영역은 `#chat-input-wrap`뿐이다. 채팅 기록 영역을 포함해 그 밖의 화면을 클릭하면 `syncDraftFromInput()` 후 `OnlineChatService.close()`를 호출해 입력 내용은 보존하고 채팅창만 닫는다.
- 매치 내부 화면 전환(게임 시작, 라운드 준비, 매치 종료 후 같은 방 복귀)은 `OnlineChatService.preserveAcrossMatchTransition()`으로 채팅 openState, history, draft/입력값을 유지한다. `reset()`은 방 자체를 떠나거나 종료하는 실제 채팅 세션 종료에서만 사용한다.
- `delivery.area.applyHitEffects:true`는 self/ally처럼 비적대 관계에 피해를 주지 않고 동일 AttackSpec의 관계 필터된 onHit 효과만 적용하는 범용 옵션이다. `AttackModuleService.onHit()`의 효과 모듈은 선택적으로 `targetRelations`를 가질 수 있으며, 명시한 관계에서만 실행된다. delivery 모듈의 targetRelations는 전달 대상 선택만 담당한다.
- `modifier.set when:'on-hit'`은 `recipient:'source'|'target'|'source-and-target'`으로 버프 수신자를 지정한다. 비적대 `applyHitEffects`의 target 버프는 대상 권위 화면, source 버프는 공격자 권위 화면에서 같은 적중 geometry를 사용해 처리한다.
- 미아루키 반격 `attack.miaruky.counter`는 범위 300의 적대 원형 delivery로 baseDamage 100 × damageRatio 2.5 = 250 피해를 주고, 별도 self/ally 원형 delivery는 피해 없이 공구함 재생 부여량×10 회복만 적용한다. 반격의 `movement.neutralize-knockback`에는 `targetRelations:['enemy']`를 명시해 자신/아군에게 무력화 넉백이 적용되지 않는다. 설명은 `범위 내 아군 체력 {healAmount} 회복 및 적에게 피해 ({damage})`다.
- 리안 반격기 캐릭터 설명에서는 공통 반격 규칙인 `무력화 넉백` 문구를 중복 표기하지 않는다. 실제 `movement.neutralize-knockback` 기능은 그대로 유지한다.
- 리안 평타 `attack.lian.lmb`는 의미 태그 `평타`만 명시하고, 공격/사거리/히트스캔/공격형태/방어는 실제 수치와 모듈에서 자동 파생한다.
- 모든 AttackSpec은 의미 태그만 명시하고, 공격/사거리/전달형태/이동/방어/CC 등 자동 판별 가능한 태그는 TagService가 실제 수치와 모듈에서 파생한다.어/넉백/무력화 넉백.
- 라운드 레코드 정산은 서버 저장 완료를 기다리지 않고 `AccountState.current`와 `RoomService.localMember().profile`을 즉시 같은 최신 snapshot으로 갱신한다. 비동기 AccountService.save 응답이 뒤늦게 와도 현재 로컬 `characterRecords/characterStats`를 우선 merge해 이전 라운드 값으로 UI가 되감기지 않는다.
- 레코드/전적 변경은 `character-record-changed` 단일 이벤트를 발행한다. 캐릭터 카드 외곽선·마스터 단계·칭호·카드 툴팁 `[RECORD]`·훈련장 캐릭터 툴팁·인게임 캐릭터 HUD·설정 프로필·방 프로필·시작/라운드 준비 카드는 이 이벤트에서 즉시 최신 profile snapshot을 다시 읽는다.
- 레코드 라운드 중복 정산 방지는 단순 `roundToken`만 사용하지 않고 `matchGeneration:roundToken`을 사용한다. `RoomService.resetMatchRuntimeForSelection()`에서 새 매치가 시작될 때 `CharacterRecordProgressionService.reset()`을 호출해 이전 매치의 정산 캐시를 반드시 비운다.
- 온라인 레코드 변경은 `duel-record-update`로 해당 PID의 최신 characterRecords/characterStats/profile snapshot을 즉시 복제한다. 서버 저장 응답이나 다음 `duel-state`, 다음 화면 진입을 기다리지 않는다.
- 라운드 준비 `#between-char-grid` 캐릭터 카드는 `RoomService.localPid` 문자열을 account 인수로 넘기지 않고 `AccountState.current`를 사용한다. 툴팁의 `[RECORD]`도 같은 최신 점수를 명시적으로 전달한다. 준비 완료 공개 카드와 좌상단 로컬 HUD 역시 로컬일 때 stale room profile보다 최신 AccountState를 우선한다.
- 배치형 소환수 복구 호 게이지는 `EntityRingLayoutService.chargeRadius(owner)`와 `WIDTHS.gauge`를 실제 렌더에도 그대로 사용한다. 점멸 링은 `maxChargeFlashRadius()`의 다음 슬롯에 그려져 `호 게이지 → 점멸 링` 순서와 실제 반경이 일치한다. `readyFlashUntil`은 복구 완료 직후 마지막 500ms 구간에서만 점멸 상태로 취급한다.
- 리안 `attack.lian.shield-dash`는 평타 후 연계 공격이며 스턴샷 같은 `attack.tag('평타')` 기반 효과를 받아야 하므로 명시 태그에 `평타`를 포함한다. 현재 태그는 `스킬/평타/공격/근거리/이동기/공격형태 원/방어/넉백`이다.
- `movement.neutralize-knockback`은 최초 넉백 거리를 neutralize 상태에 보존한다. 넉백 종료 후 `phase:'recovery'` 무력화 상태인 대상이 실제 피해를 받으면, 해당 공격에 넉백 모듈이 있든 없든 `NeutralizingKnockbackService.followupHit()`가 공격자 반대 방향으로 최초 무력화 넉백 거리의 25%만큼 추가 넉백한다. 최초 넉백 이동 중(`phase:'knockback'`)에는 이 후속 넉백을 중복 적용하지 않는다.
- 캐릭터 카드 우클릭으로 연 상세/랭킹 상태는 화면 진입을 넘겨 보존하지 않는다. `Training.showSelect()` 진입 시 `CharacterRecordService.resetGridViews()`로 기존 카드의 `.char-record-detail`, detailMode/ranking 상태 클래스를 제거하고, `renderCharacterCards()`의 reusable 경로에서도 같은 초기화를 수행해 다시 들어올 때 항상 기본 카드 상태로 시작한다.
- 라운드 준비의 `#between-char-grid` 캐릭터 카드는 더 이상 독립 우클릭 동작을 갖지 않는다. 일반 캐릭터 선택 카드와 동일하게 `CharacterCardInteractionService.bind()`를 사용해 account 연결과 우클릭 `CharacterRecordService.cycle()`을 공유한다. 일반 카드 신규/재사용 경로도 같은 bind를 사용하며, 명시 바인딩된 카드가 contextmenu를 stopPropagation하므로 전역 fallback과 중복 실행되지 않는다.
- 라운드 준비 진입 시 `CharacterRecordService.resetGridViews()`로 이전 상세/랭킹 면을 지우고 각 새 카드도 `resetCardView()` 후 기본면에서 시작한다. 레코드 스타일/툴팁/우클릭 통계·랭킹은 모두 최신 `AccountState.current` 기준이다.
- 은신 상태의 월드 버프 표기는 `STEALTH`만 사용하며 ON/OFF 또는 퍼센트 수치를 붙이지 않는다. 은신 중 위치가 적에게 노출되면 캐릭터 왼쪽 공통 버프 목록에 빨간색 `STEALTH`를 TAB 없이 표시하고, 노출되지 않은 평상시에는 TAB 상세 목록에서만 흰색 `STEALTH`를 표시한다. 별도 `DETECTED` 월드 텍스트는 사용하지 않는다.
- 체리티 반격은 연막 field의 영역 내 STEALTH와 별개로 반격 발동 완료 시 자신에게 3000ms STEALTH와 이동속도 +30%를 각각 공통 BuffService selfModifier로 부여한다.
- 은신 중 적 시점의 월드 프레젠테이션은 StealthPresentationService의 동일 감지 판정을 사용한다. 감지되지 않은 적에게는 health-restored 회복 pulse/회복량 숫자를 재생하지 않으며, 감지되어 본체가 보이는 순간에는 체력바·스테미나바·상태링 등 Entity 월드 UI도 함께 표시한다.
- 은신 중 행동 노출은 기존 스야 규칙을 공통화한다. 공격/스킬/반격/회피 사용 시 600ms, 실제 피해를 입으면 800ms 동안 적에게 일시 노출한다. 일시 노출은 캐릭터 전용 변수가 아니라 StealthPresentationService의 공통 타이머를 사용하며 온라인에서는 duel-presentation으로 같은 남은 시간을 동기화한다.
- ProjectileService의 모든 투사체 본체는 별도 주황 외곽 stroke를 추가하지 않는다. 기존 본체 fill/stroke 자체에 공통 주황 shadow glow만 적용해 윤곽선과 글로우를 중복 렌더하지 않는다.

추가 수정: 반 RMB 비용200. 가에 설명은 LMB/RMB/L-Shift 다음 명령 표시 순서. 공격 전 timing.delay의 requireAttackId 조건을 제거하고 preview.create로500ms 선딜과 쿨다운 검사를 연결한다. ELECTRIC 레이저의 모든 층은 RGB255,145,35. 실제 실행499ms 미발동/500ms 발동과 쿨다운 차단 회귀 검사 포함.

character.24 추가: 과반동의 restrictedStatuses에서 knockback, restrictedAttackTags에서 넉백을 제외. 순수 넉백/넉백 저회는 제작·자동장착·마지막 조건을 바꾸지 않는다. 기절/속박/둔화/빙결/수면/무력화/끌어오기 조건은 유지. 넉백 공격은 거리 조건 제외 태그에는 남겨 거리 게이지로 우회 집계하지 않는다.62 지오핀/총175 회귀 검사.
