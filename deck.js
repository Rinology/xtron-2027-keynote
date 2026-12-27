/* ==========================================================================
   XTRON 2027 FUTURE RIDE — Keynote Ver.4 Engine & Slide Data
   Controls:
     → / Space / Click : Next step or next slide
     ← / Backspace     : Previous step or previous slide
     T                 : Toggle Light / Dark theme live
     N                 : Toggle Presenter Notes drawer
     G                 : Toggle Slide Overview grid
     R                 : Replay animation on active slide
     F                 : Toggle Fullscreen
   ========================================================================== */

const SLIDES_HTML = `
  <!-- ==================== SECTION 1: 10주년 ==================== -->

  <!-- S0: Pre-Show Countdown (1~30m Configurable via E Tuning -> Auto-launches Intro at 00:00) -->
  <section class="slide" data-section="00 · 오프닝 대기" data-title="카운트다운 (오프닝 대기)"
    data-notes="[사전 대기 · 카운트다운]\nE 키 튜닝 패널에서 1분~30분까지 설정할 수 있습니다.\n스페이스바 / 클릭 / → / 시작 버튼을 누르면 초 단위로 실시간 감소하며, 00:00이 되면 자동으로 네온 인트로가 재생됩니다. (R 키: 초기화)">
    <div class="opening-geo-layer" id="openingSnowLayer" aria-hidden="true">
      <svg class="opening-snow-drift" viewBox="0 0 1440 56" preserveAspectRatio="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M0,28 C120,10 240,42 360,24 C480,8 600,36 720,22 C840,8 960,40 1080,20 C1200,4 1320,34 1440,18 L1440,56 L0,56 Z" fill="rgba(125,211,252,0.16)" stroke="rgba(125,211,252,0.34)" stroke-width="1.5"/>
        <path d="M0,38 C160,24 320,46 480,32 C640,18 800,44 960,30 C1120,16 1280,42 1440,28 L1440,56 L0,56 Z" fill="rgba(56,189,248,0.12)"/>
      </svg>
    </div>
    <div class="opening-countdown-wrap" id="openingCountdownWrap" style="text-align:center;position:relative;z-index:2;">
      <div class="hero-title auto-in d1" id="openingCountdownNum" style="font-size:clamp(64px,11vmin,168px);font-variant-numeric:tabular-nums;letter-spacing:0.04em;color:var(--accent);">30:00</div>
      <div class="slide-sub auto-in d2 cd-sub-snow" style="margin-top:2vh;letter-spacing:-0.01em;">잠시후 27년 엑스트론 컨퍼런스가 시작됩니다</div>
    </div>
    <canvas class="opening-warp-canvas" id="openingWarpCanvas" aria-hidden="true"></canvas>
    <div class="opening-start-cue" id="openingStartCue">
      <div class="opening-start-cue-inner">
        <span class="opening-cue-line" id="cueLine1">지금부터</span>
        <span class="opening-cue-line is-accent" id="cueLine2">2027 엑스트론 컨퍼런스를</span>
        <span class="opening-cue-line" id="cueLine3">시작합니다</span>
      </div>
    </div>
    <div class="replay-bar">
      <button type="button" class="replay-pill" id="btnCountdownStart">시작</button>
      <button type="button" class="replay-pill" id="btnCountdownReset">초기화</button>
    </div>
  </section>

  <!-- S1: Native HTML 75s Integrated Neon Intro (Full Resolution Canvas -> Auto Fade to CEO Greeting) -->
  <section class="slide full-bleed" data-section="01 · 10주년" data-title="[영상 ①] 10주년 · FUTURE RIDE 네온 인트로 (HTML 75초)"
    data-notes="[영상 ①] 고해상도 네온 인트로 HTML 직접 연동 (1분 15초).\n하단 재생 버튼을 누르면 75초 음원과 함께 재생되고, 끝나면 자동으로 페이드아웃/페이드인되며 'CEO 인사말' 슬라이드로 넘어갑니다.">
    <div class="neon-intro-stage" style="position:relative;width:100%;height:100%;background:#000;">
      <iframe id="neonIntroFrame" src="intro-videos/intro-glossy-neon.html?embed=1"
        allow="autoplay"
        style="width:100%;height:100%;border:0;display:block;background:#000;pointer-events:none;"></iframe>
      <div class="video-controls-bar neon-subtle-bar" id="neonControlsBar" style="display:flex;z-index:25;">
        <button type="button" id="btnNeonPlay" title="재생 / 일시정지">▶</button>
        <button type="button" id="btnNeonRestart" title="처음부터">↺</button>
        <div class="neon-prog-track"><div class="neon-prog-fill" id="neonProgFill"></div></div>
        <span class="neon-time-txt" id="neonTimeTxt">0:00 / 1:21</span>
        <div class="neon-ver-group" title="인트로 음원 버전 선택 (BGM/SFX 비율은 E 키로 조절)">
          <button type="button" class="neon-ver-btn" data-ver="v1" title="v1 · 기존 원본 음원 (6초부터 재생 · BGM/SFX 분리)">v1</button>
          <button type="button" class="neon-ver-btn active" data-ver="v2" title="v2 · 새 음원 + 싱크 보정 SFX (0초부터 재생 · BGM/SFX 분리)">v2</button>
        </div>
        <div class="neon-vol-wrap" title="인트로 마스터 볼륨 조절 (배경음/효과음 개별 조절: E)">
          <button type="button" id="btnNeonMute" title="음소거 / 해제">🔊</button>
          <input type="range" id="neonVolSlider" min="0" max="1" step="0.02" value="0.9">
        </div>
      </div>
    </div>
  </section>

  <!-- S2: CEO Opening Address (Before 10-Year History) -->
  <section class="slide" data-section="01 · 10주년" data-title="CEO 인사말"
    data-notes="[CEO 인사말]\n인트로 영상 종료 후 대표이사님 등단 및 오프닝 인사말을 진행하는 슬라이드입니다.\n인사가 끝나면 클릭하여 '퀄리스포츠의 첫 출발' 10년 히스토리로 넘어갑니다.">
    <div style="text-align:center;">
      <h2 class="hero-title auto-in d1" style="font-size:clamp(36px,4.8vw,86px);white-space:nowrap;">CEO <span class="accent-text">인사말</span></h2>
    </div>
  </section>

  <!-- S3: 10-Year History (7-Step: Q1, Q3S, Q MAX, Q TOUR, PRO/PRO MAX, Bridge) -->
  <section class="slide" data-section="01 · 10주년" data-title="10년 히스토리 (Q1 → 현재는?)" data-max-step="6" data-step="0"
    data-notes="[7-Step 구성]\n0) '퀄리스포츠의 첫 출발' 한 줄.\n1) Q1 (2017) — 좌 텍스트 · 우 사진 (화이트 Q1).\n2) Q3S (2019) — 좌 사진 · 우 텍스트 (그레이 Q3S).\n3) Q MAX (2021) — 좌 텍스트 · 우 사진 (블루 Q MAX · 풀서스펜션).\n4) Q TOUR (2021) — 좌 사진 · 우 텍스트 (실버 Q TOUR · 36V 20Ah 탑재).\n5) '본격적인 엑스트론의 시대' + PRO(2024) · PRO MAX(2026) 천천히 등장.\n6) '엑스트론의 현재는?' 느린 페이드인 → 다음 클릭으로 X AUTO 영상 재생!">
    <div class="history-stage">
      <div class="history-scene show" data-hstep="0">
        <h2 class="hero-title auto-in d1" style="font-size:clamp(36px,4.8vw,86px);white-space:nowrap;">퀄리스포츠의 <span class="accent-text">첫 출발</span></h2>
      </div>

      <div class="history-scene is-split theme-q1" data-hstep="1">
        <div class="history-split">
          <div class="history-copy">
            <div class="history-split-name">Q1</div>
            <div class="history-accent-bar"></div>
            <h3 class="history-split-headline">퀄리스포츠의 첫 출발</h3>
            <p class="history-split-desc">일상의 이동을 바꾼<br>16인치 컴팩트 폴딩 전기자전거</p>
          </div>
          <div class="history-photo-wrap">
            <img src="assets/images/01_2017_q1_studio.png" alt="Q1 White" class="history-cutout-img">
          </div>
        </div>
      </div>

      <div class="history-scene is-split is-reversed theme-q3s" data-hstep="2">
        <div class="history-split is-reversed">
          <div class="history-photo-wrap">
            <img src="assets/images/02_2019_q3s_studio.png" alt="Q3S Grey" class="history-cutout-img">
          </div>
          <div class="history-copy">
            <div class="history-split-name">Q3S</div>
            <div class="history-accent-bar"></div>
            <h3 class="history-split-headline">선택의 폭을 넓히다</h3>
            <p class="history-split-desc">도심과 레저를 아우르는<br>스포티 폴딩 전기자전거</p>
          </div>
        </div>
      </div>

      <div class="history-scene is-split theme-qmax" data-hstep="3">
        <div class="history-split">
          <div class="history-copy">
            <div class="history-split-name">Q MAX</div>
            <div class="history-accent-bar"></div>
            <h3 class="history-split-headline">풀서스펜션으로 완성한 승차감</h3>
            <p class="history-split-desc">노면 충격을 부드럽게 흡수하는<br>풀서스펜션 폴딩 전기자전거</p>
          </div>
          <div class="history-photo-wrap">
            <img src="assets/images/03_2021_q_max.png" alt="Q MAX Blue" class="history-cutout-img">
          </div>
        </div>
      </div>

      <div class="history-scene is-split is-reversed theme-qtour" data-hstep="4">
        <div class="history-split is-reversed">
          <div class="history-photo-wrap">
            <img src="assets/images/03b_2023_q_tour.png" alt="Q TOUR Silver" class="history-cutout-img">
          </div>
          <div class="history-copy">
            <div class="history-split-name">Q TOUR</div>
            <div class="history-accent-bar"></div>
            <h3 class="history-split-headline">36V 20Ah 대용량 배터리 탑재</h3>
            <p class="history-split-desc">한 번의 충전으로 더 멀리 달리는<br>장거리 투어링 전기자전거</p>
          </div>
        </div>
      </div>

      <div class="history-scene is-split theme-xpro" data-hstep="5">
        <div class="history-split">
          <div class="history-copy">
            <div class="history-split-name">XTRON PRO</div>
            <div class="history-accent-bar"></div>
            <h3 class="history-split-headline">탈착이 간편한 KTX형 배터리 탑재</h3>
            <p class="history-split-desc">본격적인 엑스트론의 시대를 연<br>탈착식 KTX형 배터리 엑스트론 모델</p>
          </div>
          <div class="history-photo-wrap">
            <img src="assets/images/04_2024_pro.png" alt="XTRON PRO" class="history-cutout-img">
          </div>
        </div>
      </div>

      <div class="history-scene" data-hstep="6">
        <h2 class="hero-title history-final-q" style="font-size:clamp(40px,5.2vw,92px);">엑스트론의 <span class="accent-text">현재는?</span></h2>
      </div>
    </div>
  </section>

  <!-- ==================== SECTION 2: X AUTO ==================== -->

  <!-- S4: Video 2 -->
  <section class="slide full-bleed" data-section="02 · X AUTO" data-title="[영상 ②] X AUTO 소개 영상"
    data-notes="[영상 ②] X AUTO 주행 소개 영상 (20~30초).">
    <div class="video-stage" data-video-src="XTRON_eCVT.mp4" data-auto-next="true">
      <video playsinline preload="metadata"></video>
      <div class="video-fallback">
        <div class="play-badge">▶</div>
        <div class="eyebrow" style="margin:0;color:#38bdf8;">SECTION 02 · VIDEO ② (20~30초)</div>
        <h2>X AUTO ADAPTIVE eCVT 주행 영상</h2>
        <p>물리 변속기 없이 속도에 맞춰 자동으로 기어가 바뀌는 주행 장면을 재생합니다.</p>
        <div class="video-path-chip">XTRON_eCVT.mp4</div>
      </div>
      <div class="video-controls-bar neon-subtle-bar">
        <button type="button" class="js-play-toggle" title="재생 / 일시정지">▶</button>
        <button type="button" class="js-restart" title="처음부터">↺</button>
        <div class="vid-prog-track"><div class="vid-prog-fill"></div></div>
        <span class="vid-time-txt">0:00 / 0:00</span>
        <div class="neon-vol-wrap" title="영상 볼륨 조절">
          <button type="button" class="js-vid-mute" title="음소거 / 해제">🔊</button>
          <input type="range" class="video-vol-slider js-vid-vol" min="0" max="1" step="0.02" value="1">
        </div>
      </div>
    </div>
  </section>

  <!-- Cushion: ADAPTIVE eCVT (After Video 2, Before 3D Exploded) -->
  <section class="slide" data-section="02 · X AUTO" data-title="전환: ADAPTIVE eCVT"
    data-notes="X AUTO 영상 재생 후, 3D 분해도 소개 전 쿠션 슬라이드입니다.">
    <div style="text-align:center;">
      <h2 class="hero-title cinema-in" style="font-size:clamp(44px,5.8vw,104px);">ADAPTIVE <span class="accent-text">eCVT</span></h2>
    </div>
  </section>

  <!-- S5: X AUTO 3D Exploded (Headline Top, Smaller White/Dark Logo Below, Seamless Transparent 3D Cutout) -->
  <section class="slide" data-section="02 · X AUTO" data-title="X AUTO ADAPTIVE eCVT (3D 분해도)"
    data-notes="좌측 텍스트와 우측 3D 분해도 간격을 가깝게 조정했습니다.\nassets/images/xauto_exploded.gif 파일을 넣으면 조립 GIF가 자동 우선 표시됩니다.">
    <div class="split-tight">
      <div>
        <h2 class="slide-title slow-in sd1" style="font-size:clamp(30px,3.1vw,52px);">주행 속도에 맞춰<br><span class="accent-text">기어를 최적화하다</span></h2>
        <div class="slow-in sd2" style="margin-top:2.8vh;">
          <img src="assets/images/xauto_logo_white.png" alt="X AUTO Logo" class="logo-for-dark" style="max-width:72%;max-height:7.2vh;object-fit:contain;">
          <img src="assets/images/xauto_logo.png" alt="X AUTO Logo" class="logo-for-light" style="max-width:72%;max-height:7.2vh;object-fit:contain;">
        </div>
      </div>
      <div class="open-visual slow-in sd3">
        <img id="xautoExplodedImg" src="assets/images/xauto_exploded.png" alt="X AUTO 3D Exploded View" class="seamless-photo">
      </div>
    </div>
  </section>

  <!-- S6: Speed Auto-Shift (2-Step: Wait at 0km/h on entry -> Play on Next click) -->
  <section class="slide" data-section="02 · X AUTO" data-title="속도별 자동 변속 (느린/빠른 시연)" data-max-step="1" data-step="0"
    data-notes="[2-Step 구성]\n0) 진입 시 0 km/h · 1단 대기 상태.\n1) 다음(→/클릭)을 누르면 기본(느린 주행)이 1km/h 단위로 매끄럽게 올라갔다 내려옵니다.\n하단 '빠른 주행 시연' 버튼을 누르면 급가속 시 즉각 변속되는 체감을 보여줄 수 있습니다.">
    <div>
      <h2 class="slide-title auto-in d1">속도가 오르면 변속, 멈추면 <span class="accent-text">1단 복귀</span></h2>
      <div class="sim-layout auto-in d3">
        <div class="gauge-wrap">
          <svg class="gauge-svg" viewBox="0 0 260 200">
            <path class="gauge-track" d="M 32 170 A 108 108 0 1 1 228 170" />
            <path class="gauge-fill" id="gaugeFillPath" d="M 32 170 A 108 108 0 1 1 228 170" stroke-dasharray="435" stroke-dashoffset="435" />
          </svg>
          <div class="gauge-readout">
            <div class="gauge-speed-val" id="simSpeedVal">0</div>
            <div class="gauge-unit">km/h</div>
          </div>
        </div>
        <div class="gear-live-panel">
          <div class="gear-big-row">
            <span class="gear-big-label">AUTO GEAR</span>
            <span class="gear-big-num" id="simGearNum">1단</span>
          </div>
          <div class="gear-stair-strip" id="gearStrip">
            <div class="gear-chip active" data-g="1"><div class="gc-num">1단</div><div class="gc-rng">1~6km</div></div>
            <div class="gear-chip" data-g="2"><div class="gc-num">2단</div><div class="gc-rng">6~10km</div></div>
            <div class="gear-chip" data-g="3"><div class="gc-num">3단</div><div class="gc-rng">10~14km</div></div>
            <div class="gear-chip" data-g="4"><div class="gc-num">4단</div><div class="gc-rng">14~18km</div></div>
            <div class="gear-chip" data-g="5"><div class="gc-num">5단</div><div class="gc-rng">18~21km</div></div>
            <div class="gear-chip" data-g="6"><div class="gc-num">6단</div><div class="gc-rng">21km+</div></div>
          </div>
        </div>
      </div>
    </div>
    <div class="replay-bar">
      <button type="button" class="replay-pill active-mode" id="btnSpeedSlow">느린 주행</button>
      <button type="button" class="replay-pill" id="btnSpeedFast">빠른 주행</button>
    </div>
  </section>

  <!-- S7: Uphill Comparison (Delayed & Slower 1-Shot Each) -->
  <section class="slide" data-section="02 · X AUTO" data-title="오르막 비교 (물리 vs 자동 · 천천히)"
    data-notes="슬라이드 진입 후 1.1초 텀을 두고 기존 물리 변속기(5.2초) → X AUTO(4.2초) 순으로 여유롭게 재생됩니다.">
    <div>
      <h2 class="slide-title auto-in d1">오르막에서 드러나는 <span class="accent-text">결정적 차이</span></h2>
      <div class="illus-compare auto-in d3">
        <div class="illus-col">
          <svg class="illus-svg" viewBox="0 0 360 200">
            <path d="M 12 172 L 348 38" stroke="var(--divider)" stroke-width="3" fill="none" stroke-dasharray="6 6"/>
            <path d="M 12 176 L 348 42 L 348 192 L 12 192 Z" fill="var(--danger-soft)"/>
            <circle cx="152" cy="110" r="24" fill="none" stroke="var(--danger)" stroke-width="2" stroke-dasharray="4 4"/>
            <text x="152" y="74" text-anchor="middle" fill="var(--danger)" font-size="13" font-weight="800" font-family="Paperozi">변속 실패 · 체인 튐</text>
            <g class="bike-manual-anim" id="bikeManualAnim">
              <g transform="translate(18, 128) rotate(-21.8)">
                <circle cx="14" cy="24" r="11" fill="none" stroke="var(--danger)" stroke-width="3.2"/>
                <circle cx="58" cy="24" r="11" fill="none" stroke="var(--danger)" stroke-width="3.2"/>
                <path d="M 14 24 L 34 22 L 52 8 L 58 24 M 34 22 L 26 7 L 50 7" stroke="var(--danger)" stroke-width="3" fill="none" stroke-linecap="round" stroke-linejoin="round"/>
                <path d="M 33 17 L 48 10" stroke="var(--danger)" stroke-width="5.5" stroke-linecap="round"/>
                <line x1="21" y1="6" x2="31" y2="6" stroke="var(--danger)" stroke-width="3" stroke-linecap="round"/>
                <path d="M 52 8 L 49 1 L 56 0" stroke="var(--danger)" stroke-width="2.6" fill="none" stroke-linecap="round"/>
              </g>
            </g>
          </svg>
          <div class="illus-title" style="color:var(--danger);">기존 물리 변속기</div>
          <div class="illus-desc">오르막 부하 시 변속 안 됨 · 체인 이탈 · 반복 세팅 필요</div>
        </div>
        <div class="illus-col">
          <svg class="illus-svg" viewBox="0 0 360 200">
            <path d="M 12 172 L 348 38" stroke="var(--accent)" stroke-width="4" fill="none"/>
            <path d="M 12 176 L 348 42 L 348 192 L 12 192 Z" fill="var(--accent-soft)"/>
            <text x="180" y="74" text-anchor="middle" fill="var(--accent)" font-size="13" font-weight="800" font-family="Paperozi">자동 변속</text>
            <g class="bike-auto-anim" id="bikeAutoAnim">
              <g transform="translate(18, 128) rotate(-21.8)">
                <circle cx="14" cy="24" r="11" fill="none" stroke="var(--accent)" stroke-width="3.4"/>
                <circle cx="58" cy="24" r="11" fill="none" stroke="var(--accent)" stroke-width="3.4"/>
                <path d="M 14 24 L 34 22 L 52 8 L 58 24 M 34 22 L 26 7 L 50 7" stroke="var(--accent)" stroke-width="3.2" fill="none" stroke-linecap="round" stroke-linejoin="round"/>
                <path d="M 33 17 L 48 10" stroke="var(--accent)" stroke-width="5.8" stroke-linecap="round"/>
                <line x1="21" y1="6" x2="31" y2="6" stroke="var(--accent)" stroke-width="3.2" stroke-linecap="round"/>
                <path d="M 52 8 L 49 1 L 56 0" stroke="var(--accent)" stroke-width="2.8" fill="none" stroke-linecap="round"/>
              </g>
            </g>
          </svg>
          <div class="illus-title accent-text">X AUTO 자동 변속</div>
          <div class="illus-desc">페달에 힘이 실려도 튀지 않는 변속 · 변속 트러블 근본 해결</div>
        </div>
      </div>
    </div>
    <div class="replay-bar">
      <button type="button" class="replay-pill" id="btnReplayClimb">다시 재생</button>
    </div>
  </section>

  <!-- S8: X AUTO Electronic Shift Lever (Seamless Edge-Flush Left Handlebar + Right Copy) -->
  <section class="slide" data-section="02 · X AUTO" data-title="X AUTO 전자 변속 레버"
    data-notes="LCD 계기판 설명에 앞서, 실제 전자 변속 레버를 먼저 소개합니다.\nAUTO/MANUAL 모드 전환과 + / − 수동 변속 조작법을 직관적으로 안내하세요.">
    <div class="lever-wrap">
      <div class="lever-visual">
        <img src="assets/images/xauto_shift_lever.png" alt="X AUTO 전자 변속 레버">
      </div>
      <div class="lever-copy">
        <h2 class="lever-title auto-in d1">엄지 하나로 조작하는<br><span class="accent-text">전자 변속 레버</span></h2>
        <div class="lever-divider auto-in d2"></div>
        <ul class="lever-feature-list auto-in d2">
          <li><strong>AUTO / MANUAL 모드 전환</strong><span>주행 중 원하는 모드로 즉시 전환</span></li>
          <li><strong>+ / − 직관적인 수동 변속</strong><span>가볍게 눌러 원하는 단수로 빠르게 변속</span></li>
        </ul>
      </div>
    </div>
  </section>

  <!-- S9: LCD ① (Auto Slow Glide Left + Headline) -->
  <section class="slide" data-section="02 · X AUTO" data-title="LCD 컬러 계기판 (자동 슬로우)"
    data-notes="자동으로 계기판이 중앙에 등장한 뒤 천천히 좌측으로 이동하며 '한눈에 읽히는 컬러 계기판' 카피가 느린 템포로 페이드인됩니다.">
    <div class="lcd-glide-stage">
      <div class="lcd-glide-img">
        <img src="assets/images/xauto_display_main.png" alt="X AUTO Color Display" class="seamless-photo" style="max-height:62vh;">
      </div>
      <div class="lcd-glide-copy">
        <h2 class="slide-title">한눈에 읽히는<br><span class="accent-text">컬러 계기판</span></h2>
      </div>
    </div>
  </section>

  <!-- S10: LCD ② (3D PAS Folder Stack + Click to Reveal USB-C) -->
  <section class="slide" data-section="02 · X AUTO" data-title="LCD 상세 (PAS 5단계 · USB-C)" data-max-step="1" data-step="0"
    data-notes="[2-Step]\n0) 새롭게 개편된 PAS 5단계(ECO~TURBO) 입체 폴더와 문구 표시.\n1) 클릭 → USB Type-C 충전 항목 등장.">
    <div class="lcd-detail-layout">
      <div class="pas-folder-stage auto-in d1">
        <div class="pas-folder" data-p="0"><span class="pas-folder-tab">ECO</span><img src="assets/images/lcd_pas_eco.png" alt="ECO"></div>
        <div class="pas-folder" data-p="1"><span class="pas-folder-tab">TOUR</span><img src="assets/images/lcd_pas_tour.png" alt="TOUR"></div>
        <div class="pas-folder" data-p="2"><span class="pas-folder-tab">SPORT</span><img src="assets/images/lcd_pas_sport.png" alt="SPORT"></div>
        <div class="pas-folder" data-p="3"><span class="pas-folder-tab">SPORT+</span><img src="assets/images/lcd_pas_sport_plus.png" alt="SPORT+"></div>
        <div class="pas-folder" data-p="4"><span class="pas-folder-tab">TURBO</span><img src="assets/images/lcd_pas_turbo.png" alt="TURBO"></div>
      </div>
      <div class="auto-in d2">
        <ul class="lcd-compact-list">
          <li>새롭게 개편된 PAS 5단계<span class="sub" style="font-weight:700;"><span style="color:#22c55e;">ECO</span> · <span style="color:#eab308;">TOUR</span> · <span style="color:#3b82f6;">SPORT</span> · <span style="color:#a855f7;">SPORT+</span> · <span style="color:#dc2626;">TURBO</span></span></li>
          <li class="usb-slow-item">USB Type-C 충전<span class="sub">계기판 포트로 스마트폰 간편 충전</span></li>
        </ul>
      </div>
    </div>
  </section>

  <!-- S10: X AUTO Drivetrain (Carbon Belt | Dedicated Chain — Balanced Zero-Bias Copy) -->
  <section class="slide" data-section="02 · X AUTO" data-title="카본 벨트 · 자동변속 전용 체인"
    data-notes="사장님들, 제가 직접 두 모델 다 주행해봤는데 실제 주행감 차이는 전혀 안 느껴집니다.\n둘 다 eCVT 싱글 직결 구조라 변속 이탈 걱정이 없고, 저소음·고내구성에 정비까지 똑같이 편합니다.\n차체 프레임 구조에 딱 맞게 매칭한 차이일 뿐이니, 고객분께 모델 취향대로 자신 있게 추천하시면 됩니다.">
    <div class="drive-wrap">
      <div class="drive-header">
        <h2 class="slide-title auto-in d1">프레임에 맞춘 <span class="accent-text">2가지 구동 방식</span></h2>
        <p class="slide-sub auto-in d2" style="margin-top:1.2vh;"><strong style="color:var(--text-primary);font-weight:700;">저소음 · 이탈 걱정 ZERO · 하이듀라빌리티 · 간편한 정비</strong></p>
      </div>
      <div class="drive-grid auto-in d3">
        <div class="drive-col">
          <div class="drive-visual">
            <img src="assets/images/xauto_carbon_belt.png" alt="미쉐린 카본 벨트" onerror="this.style.display='none'">
          </div>
          <div class="drive-title">미쉐린 카본 벨트</div>
        </div>
        <div class="drive-col">
          <div class="drive-visual">
            <img src="assets/images/xauto_chain.png" alt="자동변속 전용 체인" onerror="this.style.display='none'">
          </div>
          <div class="drive-title">자동변속 전용 체인</div>
        </div>
      </div>
      <p class="drive-footnote auto-in d4">실제 주행감은 동일합니다</p>
    </div>
  </section>

  <!-- Cushion: 보증기간과 점검기간 -->
  <section class="slide" data-section="02 · X AUTO" data-title="전환: 보증기간과 점검기간"
    data-notes="보증 및 정기정비 슬라이드 진입 전 쿠션 슬라이드입니다.">
    <div style="text-align:center;">
      <h2 class="hero-title cinema-in" style="font-size:clamp(42px,5.4vw,94px);">보증기간과 <span class="accent-text">점검기간</span></h2>
    </div>
  </section>

  <!-- S11: Warranty Center Smash Flash (2-Step: Wait at 0km -> Next click to count up + Blurry Intro Mist FX) -->
  <section class="slide has-fx-bg" data-section="02 · X AUTO" data-title="보증(3천→5천→1만 파괴) 및 정기정비" data-max-step="1" data-step="0"
    data-notes="[2-Step 구성]\n0) 진입 시 흐릿한 인트로 배경 효과와 함께 0km 대기 상태.\n1) 다음(→/클릭) → 3,000 → 5,000 → 10,000km 스매시 카운트업 + 하단 안내 등장.\nR 키로 언제든 다시 재생할 수 있습니다.">
    <canvas class="slide-fx-canvas fx-blur-soft" id="warrantyBgFxCanvas"></canvas>
    <canvas class="slide-fx-canvas" id="warrantyShatterCanvas" style="z-index:4;"></canvas>
    <div style="text-align:center;position:relative;z-index:2;">
      <div class="eyebrow auto-in d1">무상보증</div>
      <div class="warranty-center-wrap auto-in d2">
        <div class="warranty-line"><span class="w-num-only" id="wNumOnly">0km</span></div>
        <div class="warranty-sub-stack" id="warrantySubReveal">
          <p><strong>1년 기준</strong> · 제품 등록 시 모터·배터리와 동일 기준 적용</p>
          <p>정기정비(필수) · <strong>매 10,000km마다 점검</strong></p>
        </div>
      </div>
      <p class="warranty-footnote">* 상기 내용은 예정 사항으로 추후 변경될 수 있습니다.</p>
    </div>
    <div class="replay-bar">
      <button type="button" class="replay-pill" id="btnReplayWarranty">다시 재생</button>
    </div>
  </section>

  <!-- S12: X AUTO Lineup (Slow Title Center → Top + Belt 2 | Chain 2 Split) -->
  <section class="slide" data-section="02 · X AUTO" data-title="X AUTO 라인업 (벨트 2 · 체인 2 분할)" data-max-step="1" data-step="0"
    data-notes="[2-Step]\n0) 배경 → 'X AUTO 라인업' 느린 템포 페이드인.\n1) 클릭 → 상단 이동 + 미쉐린 카본 벨트(2종) | 자동변속 전용 체인(2종) 분할 등장.">
    <div class="lineup-title-wrap">
      <h2 class="hero-title cinema-in" style="font-size:clamp(40px,5vw,86px);"><span class="accent-text">X AUTO</span> 라인업</h2>
    </div>
    <div class="lineup-split-4">
      <div class="max-group is-a5">
        <div class="max-group-head">
          <span class="max-group-label">미쉐린 카본 벨트</span>
          <span class="max-group-count">2종</span>
        </div>
        <div class="max-group-bikes cols-2">
          <div class="open-bike"><img src="assets/images/xauto_pro_auto.png" alt="프로 eCVT"><div class="bike-name">프로 eCVT</div><div class="bike-meta">20″</div></div>
          <div class="open-bike"><img src="assets/images/xauto_pro_mini_auto.png" alt="프로 미니 eCVT"><div class="bike-name">프로 미니 eCVT</div><div class="bike-meta">16″</div></div>
        </div>
      </div>
      <div class="max-group is-tour">
        <div class="max-group-head">
          <span class="max-group-label">자동변속 전용 체인</span>
          <span class="max-group-count">2종</span>
        </div>
        <div class="max-group-bikes cols-2">
          <div class="open-bike"><img src="assets/images/xauto_city_auto.png" alt="시티 eCVT"><div class="bike-name">시티 eCVT</div><div class="bike-meta">20″</div></div>
          <div class="open-bike"><img src="assets/images/xauto_tour_auto.png" alt="투어 eCVT"><div class="bike-name">투어 eCVT</div><div class="bike-meta">20″</div></div>
        </div>
      </div>
    </div>
  </section>

  <!-- ==================== SECTION 3: 2027 업그레이드 ==================== -->

  <!-- S13: Bridge to Section 3 (Cushion Text) -->
  <section class="slide" data-section="03 · 2027 업그레이드" data-title="전환: 기존 라인업의 진화"
    data-notes="X AUTO 라인업 소개 후, 2027 업그레이드 라인업 영상 재생 전 전환 슬라이드입니다.">
    <div style="text-align:center;">
      <h2 class="hero-title cinema-in" style="font-size:clamp(42px,5.4vw,94px);">기존 라인업의 <span class="accent-text">진화</span></h2>
    </div>
  </section>

  <!-- S13: EXA FORM A5 (Strictly Shifted Left, Zero Text Overlap) -->
  <section class="slide full-bleed" data-section="03 · 2027 업그레이드" data-title="EXA FORM A5 리어 에어샥"
    data-notes="에어샥 피사체를 좌측으로 배치해 우측 문구와 겹치지 않게 정리했습니다.\n코일샥에서 에어샥으로 바뀌며 승차감이 한 단계 부드러워진 점을 설명합니다.">
    <div class="studio-fullbleed">
      <img src="assets/images/exa_form_a5.png" alt="EXA FORM A5" class="bg-shift-left">
      <div class="studio-overlay right-grad">
        <h2 class="hero-title auto-in d2" style="color:#ffffff;font-size:clamp(34px,3.8vw,64px);">EXA FORM A5<br><span style="color:#38bdf8;">리어 에어샥</span></h2>
        <p class="auto-in d3" style="font-size:clamp(18px,1.55vw,25px);color:#cbd5e1;margin-top:2vh;line-height:1.5;">코일에서 에어 서스펜션으로,<br>한 단계 더 부드러워진 승차감</p>
      </div>
    </div>
  </section>

  <!-- S14: Tour MAX Integrated Rear Rack (Wide Header + Load Test + Size Contrast) -->
  <section class="slide" data-section="03 · 2027 업그레이드" data-title="투어맥스 일체형 리어랙"
    data-notes="상단에 '투어맥스 일체형 리어랙'과 하중테스트 완료를 간결하게 배치하고,\n나사 체결 → 일체형 용접의 변경점을 크기 대비로 강조합니다.\n투어맥스 일체형 리어랙 투명 누끼 이미지는 assets/images/integrated_rear_rack.png 경로에 넣으면 심리스로 자동 표시됩니다.">
    <div class="rack-wrap">
      <div class="rack-header">
        <h2 class="rack-header-title auto-in d1">투어맥스 <span class="accent-text">일체형 리어랙</span></h2>
        <div class="rack-load-text auto-in d2">하중테스트 완료</div>
      </div>
      <div class="rack-body">
        <div class="rack-compare-col auto-in d3">
          <div class="rack-before-line">
            <span class="rack-tag">기존</span>
            <span>나사 체결</span>
          </div>
          <div class="rack-after-line">
            <span class="rack-after-arrow">→</span>
            <span class="rack-after-val">일체형 용접</span>
          </div>
        </div>
        <div class="rack-visual auto-in d2">
          <img src="assets/images/integrated_rear_rack.png" alt="투어맥스 일체형 리어랙" onerror="this.style.display='none'">
          <div class="rack-callout" aria-hidden="true">
            <span class="rack-hotspot"></span>
            <svg class="rack-callout-line" viewBox="0 0 960 676">
              <line x1="210" y1="328" x2="180" y2="206" stroke="var(--accent)" stroke-width="2.5" stroke-opacity="0.88" stroke-linecap="round"/>
            </svg>
            <div class="rack-lens"></div>
          </div>
        </div>
      </div>
    </div>
  </section>

  <!-- S15: MAX Series (Very Slow Title → 4 Appear → Very Slow 4 Tremble→6 + Intro Light Scatter FX → New 2 Appear) -->
  <section class="slide max-series-slide has-fx-bg" data-section="03 · 2027 업그레이드" data-title="MAX 시리즈 4 → 6 (3-Step)" data-max-step="2" data-step="0"
    data-notes="[3-Step 기대감 연출]\n0) 배경 → 'MAX 시리즈, 4종으로 완성되다' 아주 느린 페이드인.\n1) 클릭 → 아주 느린 상단 이동 + 기존 4종 페이드인.\n2) 클릭 → 4가 천천히 길게 떨다가 6으로 변경되며 인트로 라이트 스캐터·보케 효과와 함께 신규 미니 2종 등장.">
    <canvas class="slide-fx-canvas" id="maxFxCanvas"></canvas>
    <div class="lineup-title-wrap" style="position:relative;z-index:2;">
      <h2 class="slide-title cinema-in">MAX 시리즈, <span class="max-num-box" id="maxNumBox">4</span>종으로 완성되다</h2>
      <div class="max-sub-after">
        <p class="slide-sub" style="margin-top:1vh;">키가 작은 여성분도 부담 없이 타고 내리는 <strong class="accent-text">미니 라인업</strong> 합류</p>
      </div>
    </div>
    <div class="max-stage-body">
      <div class="max-existing-4 is-text-only has-group-bg">
        <img src="assets/images/max_4_group.jpg" alt="MAX 시리즈 4종" class="max-4-group-bg" aria-hidden="true">
        <div class="max-text-row-top">
          <div class="max-text-item"><div class="max-text-name">프로 맥스</div><div class="max-text-sub">새로운 표준</div></div>
          <div class="max-text-item"><div class="max-text-name">시티 맥스</div><div class="max-text-sub">3.0 팻타이어 적용</div></div>
          <div class="max-text-item"><div class="max-text-name">프로 미니 맥스</div><div class="max-text-sub">컴팩트 폴딩</div></div>
          <div class="max-text-item"><div class="max-text-name">투어 맥스</div><div class="max-text-sub">편리한 탑승</div></div>
        </div>
      </div>
      <div class="max-new-2">
        <div class="max-new-pair">
          <div class="open-bike"><img src="assets/images/max_city_mini.png" alt="시티 미니 맥스"><div class="bike-name" style="font-size:clamp(24px,2.4vw,38px);">시티 미니 맥스 <span class="new-text-tag">NEW</span></div></div>
          <div class="open-bike"><img src="assets/images/max_tour_mini.png" alt="투어 미니 맥스"><div class="bike-name" style="font-size:clamp(24px,2.4vw,38px);">투어 미니 맥스 <span class="new-text-tag">NEW</span></div></div>
        </div>
      </div>
    </div>
  </section>

  <!-- S16: MAX Series Complete 6-Lineup (A5 4 | Tour Integrated Rack 2) -->
  <section class="slide" data-section="03 · 2027 업그레이드" data-title="MAX 시리즈 6종 완성 (A5 · 일체형 리어랙 분리)"
    data-notes="6종 완성 샷을 한눈에 보여줍니다.\n좌측: EXA FORM A5 리어 에어샥 적용 4종 (신규 시티 미니 맥스는 블루 텍스트).\n우측: 일체형 리어랙 적용 2종 (신규 투어 미니 맥스는 그린 텍스트).">
    <div>
      <div style="text-align:center;">
        <h2 class="slide-title auto-in d1">MAX 시리즈, <span class="accent-text">6종 완성</span></h2>
      </div>
      <div class="max-complete-grid auto-in d3">
        <div class="max-group is-a5">
          <div class="max-group-head">
            <span class="max-group-label">EXA FORM A5 리어 에어샥</span>
            <span class="max-group-count">4종</span>
          </div>
          <div class="max-group-bikes cols-4">
            <div class="open-bike"><img src="assets/images/max_pro.png" alt="프로 맥스"><div class="bike-name">프로 맥스</div><div class="bike-meta">20″</div></div>
            <div class="open-bike"><img src="assets/images/max_pro_mini.png" alt="프로 미니 맥스"><div class="bike-name">프로 미니 맥스</div><div class="bike-meta">16″</div></div>
            <div class="open-bike"><img src="assets/images/max_city.png" alt="시티 맥스"><div class="bike-name">시티 맥스</div><div class="bike-meta">20″</div></div>
            <div class="open-bike"><img src="assets/images/max_city_mini.png" alt="시티 미니 맥스"><div class="bike-name accent-text">시티 미니 맥스</div><div class="bike-meta">16″ <span class="new-text-tag">NEW</span></div></div>
          </div>
        </div>
        <div class="max-group is-tour">
          <div class="max-group-head">
            <span class="max-group-label">일체형 리어랙</span>
            <span class="max-group-count">2종</span>
          </div>
          <div class="max-group-bikes cols-2">
            <div class="open-bike"><img src="assets/images/max_tour.png" alt="투어 맥스"><div class="bike-name">투어 맥스</div><div class="bike-meta">20″</div></div>
            <div class="open-bike"><img src="assets/images/max_tour_mini.png" alt="투어 미니 맥스"><div class="bike-name" style="color:var(--quali-green);">투어 미니 맥스</div><div class="bike-meta">16″ <span class="new-text-tag">NEW</span></div></div>
          </div>
        </div>
      </div>
    </div>
  </section>

  <!-- Cushion: 자토바이 -->
  <section class="slide" data-section="03 · 2027 업그레이드" data-title="전환: 자토바이"
    data-notes="어반 · 어반 미니 소개 전 쿠션 슬라이드입니다.">
    <div style="text-align:center;">
      <h2 class="hero-title cinema-in" style="font-size:clamp(46px,6vw,108px);"><span class="accent-text">자토바이</span></h2>
    </div>
  </section>

  <!-- S15b: Urban (Big 15->20Ah ABOVE Image + Intro Energy Streak FX, Large 35% Bikes, Exact Baseline) -->
  <section class="slide has-fx-bg" data-section="03 · 2027 업그레이드" data-title="어반(15→20Ah) · 어반 미니 (3-Step)" data-max-step="2" data-step="0"
    data-notes="[3-Step 연출]\n0) 중앙에 큰 어반 + 상단 '15Ah 기본 장착'.\n1) 클릭 → 인트로 에너지 스트릭·보케 효과와 함께 20Ah가 15Ah를 좌→우 관통!\n2) 클릭 → 어반 좌측 이동 + ', 그리고 하나 더' + 어반 미니 좌→우 슬라이드 등장.">
    <canvas class="slide-fx-canvas" id="urbanFxCanvas"></canvas>
    <div style="text-align:center;position:relative;z-index:2;">
      <h2 class="slide-title auto-in d1">엑스트론 어반<span class="urban-more-title">, 그리고 <span class="accent-text">하나 더</span></span></h2>
    </div>
    <div class="urban-row-stage">
      <div class="urban-card-slot u-main">
        <div class="urban-top-badge">
          <span class="ah-inline-wrap"><span class="ah-punch-wrap"><span class="ah-old">15Ah</span><span class="ah-new">20Ah</span></span><span>기본 장착</span></span>
        </div>
        <div class="urban-img-box"><img src="assets/images/urban.png" alt="엑스트론 어반"></div>
        <div class="urban-meta-fixed">
          <div class="bike-name" style="font-size:clamp(24px,2.3vw,38px);">엑스트론 어반</div>
          <div class="bike-meta urban-new-meta">20″</div>
        </div>
      </div>
      <div class="urban-card-slot u-mini">
        <div class="urban-top-badge" style="color:#c084fc;">28.5Ah 장착 가능</div>
        <div class="urban-img-box"><img src="assets/images/urban_mini.png" alt="엑스트론 어반 미니"></div>
        <div class="urban-meta-fixed">
          <div class="bike-name accent-text" style="font-size:clamp(24px,2.3vw,38px);">엑스트론 어반 미니</div>
          <div class="bike-meta urban-new-meta">16″ <span class="new-text-tag">NEW</span></div>
        </div>
      </div>
    </div>
  </section>

  <!-- NEW: EQ FAT — COMING SOON (Moody Studio Shot, Scaled to Match XTRON PRO + Seamless Radial Feather) -->
  <section class="slide" data-section="03 · 2027 업그레이드" data-title="EQ FAT · COMING SOON"
    data-notes="[EQ FAT 티저]\n사양은 확정되었으며 모델명만 미정인 신규 2륜 라인업입니다.\n모델명 확정 시 타이틀을 업데이트하세요.">
    <div class="eqfat-clean-split">
      <div class="eqfat-copy auto-in d1">
        <div class="eyebrow">COMING SOON</div>
        <h2 class="eqfat-title">EQ FAT</h2>
        <p class="eqfat-note">모델명 미정</p>
      </div>
      <div class="eqfat-clean-visual is-studio auto-in d2">
        <img src="assets/images/eq_fat_studio.jpg" alt="EQ FAT" class="eqfat-studio-card">
      </div>
    </div>
  </section>

  <!-- Cushion: 미드모터 -->
  <section class="slide" data-section="03 · 2027 업그레이드" data-title="전환: 미드모터"
    data-notes="PRO S 미드모터 시마노 CUES 9단 전환 소개 전 쿠션 슬라이드입니다.">
    <div style="text-align:center;">
      <h2 class="hero-title cinema-in" style="font-size:clamp(46px,6vw,108px);"><span class="accent-text">미드모터</span></h2>
    </div>
  </section>

  <!-- S17: PRO S (2-Step Click: SORA → CUES + Glossy Halo + Footnote) -->
  <section class="slide cues-step-slide" data-section="03 · 2027 업그레이드" data-title="PRO S · 시마노 CUES 9단 전환" data-max-step="1" data-step="0"
    data-notes="[2-Step 클릭 전환]\n0) 진입 시 SHIMANO SORA 9단 표시 대기.\n1) 클릭 → 은은한 후광의 SHIMANO CUES 9단 + 하단 안내 문구 등장.">
    <div style="text-align:center;">
      <div class="eyebrow auto-in d1">PRO S</div>
      <h2 class="slide-title auto-in d1">시마노 <span class="accent-text">CUES 9단</span>으로 전환</h2>
    </div>
    <div class="cues-stage" id="cuesAutoStage">
      <div class="cues-item sora">
        <img src="assets/images/shimano_sora.png" alt="SHIMANO SORA 9단" style="height:clamp(220px,33vmin,360px);object-fit:contain;filter:var(--hero-drop);">
        <div class="bike-name">SHIMANO SORA 9단</div>
      </div>
      <div class="cues-item cues">
        <div class="cues-halo-wrap">
          <img src="assets/images/shimano_cues.png" alt="SHIMANO CUES 9단" style="height:clamp(240px,36vmin,390px);object-fit:contain;">
        </div>
        <div class="bike-name accent-text">SHIMANO CUES 9단</div>
      </div>
    </div>
    <p class="cues-footnote">소라 9단 재고 소진 시 순차 전환</p>
  </section>

  <!-- S16: Mega Battery (After mid-motor, before 4-Wheel CARE X) -->
  <section class="slide full-bleed" data-section="03 · 2027 업그레이드" data-title="메가배터리 · 48V 28.5Ah"
    data-notes="미드모터 소개 후, 4륜 CARE X로 넘어가기 전 대용량 메가배터리(48V 28.5Ah)를 강조합니다.">
    <div class="studio-fullbleed">
      <img src="assets/images/mega_battery.png" alt="48V 28.5Ah Mega Battery" class="bg-shift-right">
      <div class="studio-overlay left-grad">
        <h2 class="hero-title auto-in d2" style="color:#ffffff;font-size:clamp(38px,4.4vw,76px);">메가배터리</h2>
        <div class="auto-in d2" style="color:#c084fc;font-size:clamp(22px,2.2vw,36px);font-weight:800;margin-top:0.8vh;letter-spacing:-0.01em;">48V 28.5Ah</div>
        <p class="auto-in d3" style="font-size:clamp(17px,1.45vw,24px);color:#cbd5e1;margin-top:2vh;line-height:1.5;">
          20Ah 대비 <strong style="color:#ffffff;font-size:1.15em;">+42.5%</strong> 대용량 메가배터리<br>X AUTO · MAX · 어반 미니 선택 장착 출고
        </p>
      </div>
    </div>
  </section>

  <!-- Cushion: 두 바퀴를 넘어, 더 넓은 시장으로 -->
  <section class="slide" data-section="03 · 2027 업그레이드" data-title="전환: 두 바퀴를 넘어"
    data-notes="[전환 쿠션] 기존 2륜 전기자전거 라인업에서 'CARE X(4륜 시니어 전동차)'로 시장 확장 이야기를 연결합니다.">
    <div style="text-align:center;">
      <h2 class="hero-title cinema-in" style="font-size:clamp(42px,5.6vw,98px);">두 바퀴를 넘어,<br><span class="accent-text">더 넓은 시장으로</span></h2>
    </div>
  </section>

  <!-- NEW: CARE X (케어엑스) — 3컬러 라인업 (레드 · 그린 · 그레이) -->
  <section class="slide" data-section="03 · 2027 업그레이드" data-title="CARE X · 4륜 전동차"
    data-notes="[CARE X (케어엑스) 3컬러 라인업]\n어르신의 장 보기와 가까운 외출을 돕는 4륜 시니어 전동차입니다.\n- 컬러: 레드 · 그린 · 그레이 3종\n- 다음 슬라이드에서 3PL 주문 절차 및 대리점 판매 혜택을 안내합니다.">
    <div class="carex-lineup-wrap">
      <div style="text-align:center;">
        <div class="eyebrow auto-in d1">4륜 시니어 전동차</div>
        <h2 class="carex-title auto-in d1" style="margin-top:6px;">CARE X <span class="carex-ko">케어엑스</span></h2>
      </div>
      <div class="carex-lineup-grid auto-in d2">
        <div class="carex-lineup-item">
          <img src="assets/images/carex_red.png" alt="CARE X 레드">
          <div class="carex-color-name"><span class="carex-dot" style="background:#b91c1c;"></span>레드</div>
        </div>
        <div class="carex-lineup-item">
          <img src="assets/images/carex_green.png" alt="CARE X 그린">
          <div class="carex-color-name"><span class="carex-dot" style="background:#4d5d43;"></span>그린</div>
        </div>
        <div class="carex-lineup-item">
          <img src="assets/images/carex_grey.png" alt="CARE X 그레이">
          <div class="carex-color-name"><span class="carex-dot" style="background:#64748b;"></span>그레이</div>
        </div>
      </div>
    </div>
  </section>

  <!-- NEW: CARE X 핵심 요약 (4대 구성 · 제니/파트너십과 동일한 십자 헤어라인) -->
  <section class="slide" data-section="03 · 2027 업그레이드" data-title="CARE X · 핵심 요약"
    data-notes="[CARE X 핵심 요약]\n3컬러 라인업 다음, 3PL 주문 절차 전에 대리점 운영·A/S·제품 핵심 장점 4가지를 요약합니다.">
    <div>
      <div style="text-align:center;">
        <h2 class="slide-title auto-in d1"><span class="accent-text">CARE X</span> 핵심 요약</h2>
      </div>
      <div class="features-4-grid">
        <div class="feat-item auto-in d2"><h3>01 · 무재고 3PL 판매</h3><p>전시 재고 매입 없이 주문 후<br>본사 검수 · 직배송 운영</p></div>
        <div class="feat-item auto-in d3"><h3>02 · 본사 고객 연계</h3><p>지역 대리점에 고객을 연결해<br>상담 · 조립 · 인도 수익 확보</p></div>
        <div class="feat-item auto-in d4"><h3>03 · 간편한 조작 · 편의</h3><p>NFC 카드 시동 · 충격 완화 ·<br>장보기에 편한 대용량 수납</p></div>
        <div class="feat-item auto-in d5"><h3>04 · 체계적인 A/S 지원</h3><p>고객 등록 · 안전 교육 ·<br>점검 및 A/S 접수 관리</p></div>
      </div>
    </div>
  </section>

  <!-- NEW: CARE X · 3PL 직배송 주문 절차 (단독 슬라이드) -->
  <section class="slide" data-section="03 · 2027 업그레이드" data-title="CARE X · 3PL 주문 절차"
    data-notes="[CARE X 3PL 직배송 절차]\n매장 전시 재고를 미리 매입하지 않아도 온라인·매장 주문 후 본사 재고로 직배송합니다.\n01 주문 접수 → 02 B2B몰 주문 → 03 배송정보 입력·결제 → 04 본사 검수 후 직배송">
    <div class="carex-flow-slide">
      <div style="text-align:center;">
        <div class="eyebrow auto-in d1">3PL 직배송</div>
        <h2 class="slide-title auto-in d1">전시 재고 없이 <span class="accent-text">바로 판매</span></h2>
      </div>
      <div class="carex-flow-grid auto-in d2">
        <div class="cf-card">
          <span class="cf-card-n">01</span>
          <div class="cf-card-t">주문 접수</div>
        </div>
        <span class="cf-card-arrow">→</span>
        <div class="cf-card">
          <span class="cf-card-n">02</span>
          <div class="cf-card-t">B2B몰 주문</div>
        </div>
        <span class="cf-card-arrow">→</span>
        <div class="cf-card">
          <span class="cf-card-n">03</span>
          <div class="cf-card-t">배송정보 입력 · 결제</div>
        </div>
        <span class="cf-card-arrow">→</span>
        <div class="cf-card">
          <span class="cf-card-n">04</span>
          <div class="cf-card-t">본사 검수 · 직배송</div>
        </div>
      </div>
    </div>
  </section>

  <!-- NEW: CARE X · 대리점 판매 혜택 (숫자 + 핵심 설명) -->
  <section class="slide" data-section="03 · 2027 업그레이드" data-title="CARE X · 대리점 판매 혜택"
    data-notes="[CARE X 대리점 판매 혜택]\n- 대리점 직접 판매(3PL): 대당 570,000원 (판매가 1,890,000원 / 공급가 1,320,000원, 직배송비·수수료 차감 전)\n- 본사 고객 연계(ONE CARE): 대당 410,000원 지급 (브랜드스토어 수수료 8%, 사은품 비용 0원 기준)">
    <div style="text-align:center;">
      <h2 class="slide-title auto-in d1">대리점 <span class="accent-text">판매 혜택</span></h2>
    </div>
    <div class="carex-pl-grid auto-in d2">
      <div class="carex-pl-card is-secondary">
        <div class="pl-badge">본사 고객 연계 · ONE CARE</div>
        <div class="pl-price">410,000<span>원 / 대</span></div>
        <p class="pl-desc">상담 · 조립 · 안전교육 · 인도 · A/S 접수 담당</p>
        <p class="pl-note">판매가 189만 · 브랜드스토어 수수료 8% · 사은품 0원 기준</p>
      </div>
      <div class="carex-pl-card is-primary">
        <div class="pl-badge">대리점 직접 판매 · 3PL</div>
        <div class="pl-price">570,000<span>원 / 대</span></div>
        <p class="pl-desc">대리점이 직접 유치한 고객에게 판매</p>
        <p class="pl-note">직배송비 · 판매 수수료 차감 전 금액</p>
      </div>
    </div>
  </section>

  <!-- S18: Bridge to Section 4 (Slow Background → Text) -->
  <section class="slide" data-section="04 · 제니 & 파트너십" data-title="전환: 판매 이후, AS는 어떨까요?"
    data-notes="배경 등장 후 느린 템포로 텍스트가 페이드인됩니다.">
    <div style="text-align:center;">
      <h2 class="hero-title cinema-in" style="font-size:clamp(40px,5.2vw,90px);">판매 이후, <span class="accent-text">AS는 어떨까요?</span></h2>
    </div>
  </section>

  <!-- ==================== SECTION 4: 제니(AS) · 파트너십 · 추첨 ==================== -->

  <!-- S19: Video 4 -->
  <section class="slide full-bleed" data-section="04 · 제니 & 파트너십" data-title="[영상 ④] 엑스트론 가이드 영상"
    data-notes="[영상 ④] 엑스트론 가이드(AS) 소개 영상 (20~30초).">
    <div class="video-stage" data-video-src="XTRON_GUIDE.mp4" data-auto-next="true">
      <video playsinline preload="metadata"></video>
      <div class="video-fallback">
        <div class="play-badge">▶</div>
        <div class="eyebrow" style="margin:0;color:#38bdf8;">SECTION 04 · VIDEO ④ (20~30초)</div>
        <h2>엑스트론 온라인 진단 가이드 영상</h2>
        <p>매장에서 고객과 함께 답을 찾는 가이드 소개 영상 슬롯입니다.</p>
        <div class="video-path-chip">XTRON_GUIDE.mp4</div>
      </div>
      <div class="video-controls-bar neon-subtle-bar">
        <button type="button" class="js-play-toggle" title="재생 / 일시정지">▶</button>
        <button type="button" class="js-restart" title="처음부터">↺</button>
        <div class="vid-prog-track"><div class="vid-prog-fill"></div></div>
        <span class="vid-time-txt">0:00 / 0:00</span>
        <div class="neon-vol-wrap" title="영상 볼륨 조절">
          <button type="button" class="js-vid-mute" title="음소거 / 해제">🔊</button>
          <input type="range" class="video-vol-slider js-vid-vol" min="0" max="1" step="0.02" value="1">
        </div>
      </div>
    </div>
  </section>

  <!-- S20: Xenie Genie Smoke + White Logo (10% Slower) -->
  <section class="slide" data-section="04 · 제니 & 파트너십" data-title="제니(Xenie) 소개 (연기 + 화이트 로고)"
    data-notes="블루/그린 연기 효과가 먼저 피어오르고, 10% 더 느긋하게 '스무고개로 찾는 AS 해답' → 화이트 제니 로고가 등장합니다.">
    <div class="smoke-layer">
      <div class="smoke-puff smoke-1"></div>
      <div class="smoke-puff smoke-2"></div>
      <div class="smoke-puff smoke-3"></div>
    </div>
    <div class="xenie-smoke-stage">
      <h2 class="hero-title slow-in sd2" style="font-size:clamp(36px,4.4vw,76px);transition-delay:1.35s;">스무고개로 찾는 <span class="accent-text">AS 해답</span></h2>
      <img src="assets/images/xenie_logo_white.png" alt="Xenie Logo" class="xenie-brand-img slow-in sd3" style="transition-delay:2.4s;">
    </div>
  </section>

  <!-- S29: Xenie 4 Features Dedicated Text Slide -->
  <section class="slide" data-section="04 · 제니 & 파트너십" data-title="제니 4대 기능 안내"
    data-notes="제니에 포함된 4가지 핵심 기능을 먼저 안내한 뒤, 다음 슬라이드에서 모바일·PC 실화면 시연으로 이어집니다.">
    <div>
      <div style="text-align:center;">
        <h2 class="slide-title auto-in d1">클릭 몇 번으로 찾는 <span class="accent-text">정확한 정비 해답</span></h2>
      </div>
      <div class="features-4-grid">
        <div class="feat-item auto-in d2"><h3>01 · 스무고개 자가진단</h3><p>증상을 선택해 원인과 해결 가이드로 즉시 연결</p></div>
        <div class="feat-item auto-in d3"><h3>02 · 부품별 가이드</h3><p>자전거 위치에 따른 자주 묻는 증상과 점검법</p></div>
        <div class="feat-item auto-in d4"><h3>03 · 빠른 답변 (FAQ)</h3><p>현장에서 가장 빈번한 문의와 링크 공유 지원</p></div>
        <div class="feat-item auto-in d5"><h3>04 · 통합 매뉴얼 검색</h3><p>키워드 하나로 사진·순서도·정비 영상 즉시 검색</p></div>
      </div>
    </div>
  </section>

  <!-- S30: Xenie Mobile + PC Dual Interactive Demo (5 Real Crisp Screens Synced) -->
  <section class="slide" data-section="04 · 제니 & 파트너십" data-title="제니 모바일 · PC 시연 (5-Step 실화면)" data-max-step="4" data-step="0"
    data-notes="[5-Step 모바일 + PC 실화면 동시 시연]\n0) 제니 시작 → 1) 전원 켜짐 질문 → 2) 배터리 체결 질문 → 3) 1차 진단 결과 → 4) 최종 상세 매뉴얼.">
    <div style="display:flex;flex-direction:column;align-items:center;justify-content:center;height:100%;">
      <div class="xenie-dual-showcase auto-in d1">
        <div class="xenie-device-col">
          <div class="phone-frame dual-mob">
            <div class="phone-screen-wrap">
              <img src="assets/images/xenie_mob_1.png" alt="제니 모바일 시작 화면" class="phone-screen-img active-scr" data-scr="0">
              <img src="assets/images/xenie_mob_2.png" alt="제니 모바일 1단계 질문" class="phone-screen-img" data-scr="1">
              <img src="assets/images/xenie_mob_3_no.png" alt="제니 모바일 2단계 질문" class="phone-screen-img" data-scr="2">
              <img src="assets/images/xenie_mob_4_result.png" alt="제니 모바일 진단 결과" class="phone-screen-img" data-scr="3">
              <img src="assets/images/xenie_mob_5_guide.png" alt="제니 모바일 최종 매뉴얼 화면" class="phone-screen-img" data-scr="4">
            </div>
          </div>
          <div class="xenie-device-label">모바일 화면</div>
        </div>
        <div class="xenie-device-col">
          <div class="pc-frame">
            <div class="pc-chrome-bar">
              <span class="pc-dot"></span><span class="pc-dot"></span><span class="pc-dot"></span>
            </div>
            <div class="pc-screen-wrap">
              <img src="assets/images/xenie_pc_1.png" alt="제니 PC 시작 화면" class="pc-screen-img active-scr" data-scr="0">
              <img src="assets/images/xenie_pc_2.png" alt="제니 PC 1단계 질문" class="pc-screen-img" data-scr="1">
              <img src="assets/images/xenie_pc_3_no.png" alt="제니 PC 2단계 질문" class="pc-screen-img" data-scr="2">
              <img src="assets/images/xenie_pc_4_result.png" alt="제니 PC 진단 결과" class="pc-screen-img" data-scr="3">
              <img src="assets/images/xenie_pc_5_guide.png" alt="제니 PC 최종 매뉴얼 화면" class="pc-screen-img" data-scr="4">
            </div>
          </div>
          <div class="xenie-device-label">PC 화면</div>
        </div>
      </div>
      <div class="phone-step-dots auto-in d2" id="phoneDots" style="margin-top:2.2vh;">
        <span class="phone-dot on"></span><span class="phone-dot"></span><span class="phone-dot"></span><span class="phone-dot"></span><span class="phone-dot"></span>
      </div>
    </div>
  </section>

  <!-- S31: Xenie COMING SOON (Dedicated Single Slide) -->
  <section class="slide" data-section="04 · 제니 & 파트너십" data-title="제니 · COMING SOON"
    data-notes="제니(Xenie) 모바일·PC 시연 직후 단독으로 표시하는 COMING SOON 슬라이드입니다.">
    <div style="text-align:center;">
      <div class="eyebrow auto-in d1" style="margin-bottom:1.2vh;letter-spacing:0.14em;">27년 3월 예정</div>
      <h2 class="hero-title cinema-in" style="font-size:clamp(48px,6.4vw,116px);letter-spacing:0.06em;"><span class="accent-text">COMING SOON</span></h2>
    </div>
  </section>

  <!-- S23: Bridge ① (Xenie → Partnership, Slow) -->
  <section class="slide" data-section="04 · 제니 & 파트너십" data-title="전환: 함께 성장할 파트너십"
    data-notes="배경 후 느린 템포로 텍스트가 페이드인됩니다.">
    <div style="text-align:center;">
      <h2 class="hero-title cinema-in" style="font-size:clamp(38px,4.8vw,84px);">2027년,<br><span class="accent-text">함께 성장할 파트너십</span></h2>
    </div>
  </section>

  <!-- S32: Partnership ① — Common Benefits (Centered) -->
  <section class="slide" data-section="04 · 제니 & 파트너십" data-title="2027 파트너십 ① (공통 혜택)"
    data-notes="1,000만 원 · 2,000만 원 선결제 공통 혜택 안내 페이지입니다.">
    <div style="text-align:center;">
      <div class="eyebrow auto-in d1">1,000만 원 · 2,000만 원 선결제</div>
      <h2 class="slide-title auto-in d1">공통 혜택</h2>
      <ul class="partner-common-list">
        <li class="auto-in d2"><h3>외상거래</h3><p>승인 한도 내에서 유연하게 이용 가능</p></li>
        <li class="auto-in d3"><h3>외상기한 증가</h3><p>여신거래 대금 결제일 4/5까지 연장</p></li>
        <li class="auto-in d4"><h3>신제품 우선 주문</h3><p>2027 신제품 우선 주문 가능</p></li>
        <li class="auto-in d5"><h3>신청 방법</h3><p>영업담당자에게 신청<br>(27년 1월 10일까지)</p></li>
      </ul>
    </div>
  </section>

  <!-- S33: Partnership ② — 2,000만 원 추가 혜택 (2-Step Click Count-Up) -->
  <section class="slide has-fx-bg" data-section="04 · 제니 & 파트너십" data-title="2027 파트너십 ② (2,000만 원 추가 혜택)" data-max-step="1" data-step="0"
    data-notes="[2-Step 클릭 재생]\n0) '2,000만 원 추가 혜택' 단독 대기.\n1) 클릭 → '5% 추가 예치금 지급'과 함께 +0만 원 → +100만 원 카운트업 완료 시 글로시 + 보케 효과 1회 재생.\nR 키로 숫자 애니메이션만 다시 재생할 수 있습니다.">
    <canvas class="slide-fx-canvas" id="partnerFxCanvas"></canvas>
    <div style="position:relative;z-index:2;width:100%;display:flex;flex-direction:column;align-items:center;">
      <div style="text-align:center;">
        <h2 class="slide-title auto-in d1"><span class="accent-text">2,000만 원</span> 추가 혜택</h2>
      </div>
      <div class="partner-single-wrap auto-in d2">
        <div class="partner-tier-hero is-solo is-warranty-style">
          <div class="partner-bonus-reveal">
            <div class="bonus-top-pill">5% 추가 예치금 지급</div>
            <div class="bonus-mega"><span id="partnerBonusNum">+0만 원</span></div>
          </div>
        </div>
      </div>
    </div>
  </section>

  <!-- S28: Bridge ② (Raffle Cushion Ment, Slow) -->
  <section class="slide" data-section="경품 추첨" data-title="전환: 2027년 격려 이벤트 안내"
    data-notes="배경 후 느린 템포로 텍스트가 페이드인됩니다.">
    <div style="text-align:center;">
      <h2 class="hero-title cinema-in" style="font-size:clamp(34px,4.2vw,72px);line-height:1.3;">
        2027년의 힘찬 출발을 응원하며,<br><span class="accent-text">작은 이벤트를 준비했습니다</span>
      </h2>
    </div>
  </section>

  <!-- ==================== 경품 추첨 × 3 (블루 / 그린 / 골드+금빛 섬광) ==================== -->

  <section class="slide raffle-slide raffle-blue" data-section="경품 추첨" data-title="[추첨 ①] Qualisports 블루" data-max-step="2" data-step="0"
    data-notes="[경품 추첨 ① — Qualisports 블루]\n0) ? 상자 → 1) 떨림 → 2) 축하드립니다! + 폭죽">
    <div class="raffle-stage">
      <div class="mystery-box-wrap"><div class="mystery-box">?</div></div>
      <div class="raffle-win">
        <h1 class="hero-title accent-text">축하드립니다!</h1>
        <p class="slide-sub">2027년 힘찬 출발을 응원합니다</p>
      </div>
    </div>
  </section>

  <section class="slide raffle-slide raffle-green" data-section="경품 추첨" data-title="[추첨 ②] Qualisports 그린" data-max-step="2" data-step="0"
    data-notes="[경품 추첨 ② — Qualisports 그린]\n0) ? 상자 → 1) 떨림 → 2) 축하드립니다! + 중간 규모 폭죽">
    <div class="raffle-stage">
      <div class="mystery-box-wrap"><div class="mystery-box">?</div></div>
      <div class="raffle-win">
        <h1 class="hero-title" style="color:var(--quali-green);">축하드립니다!</h1>
        <p class="slide-sub">2027년 더 큰 성장을 함께하겠습니다</p>
      </div>
    </div>
  </section>

  <section class="slide raffle-slide raffle-gold" data-section="경품 추첨" data-title="[추첨 ③] 골드 (최대 상품)" data-max-step="2" data-step="0"
    data-notes="[경품 추첨 ③ — 골드 + 금빛 섬광]\n0) 금빛 섬광 상자 → 1) 강렬한 떨림 → 2) 금빛 섬광 폭발 + 최대 규모 폭죽!">
    <div class="gold-flash-overlay"></div>
    <div class="raffle-stage">
      <div class="mystery-box-wrap"><div class="mystery-box">?</div></div>
      <div class="raffle-win">
        <h1 class="hero-title gold-text" style="font-size:clamp(56px,7vw,126px);filter:drop-shadow(0 0 32px rgba(251,191,36,0.45));">축하드립니다!</h1>
        <p class="slide-sub" style="font-size:clamp(22px,2.2vw,36px);">2027년 최고의 한 해를 응원합니다</p>
      </div>
    </div>
  </section>

  <!-- ==================== 안내: 2D 동선 식사 · 시승 위치 · 합본 ==================== -->

  <!-- S30: Animated 2D Dining Floorplan -->
  <section class="slide" data-section="행사 안내" data-title="점심 식사 안내 (2D 동선 애니메이션)"
    data-notes="도면을 바탕으로 간결한 2D 평면도와 점선 동선 애니메이션을 제작했습니다.\nFR홀 및 메인 무대 뒤편 복도 건너편 별도 식사 공간 이용 안내.">
    <div style="text-align:center;">
      <h2 class="slide-title auto-in d2">점심 식사 안내</h2>
    </div>
    <div class="single-map-wrap auto-in d3">
      <svg class="floorplan-svg" viewBox="0 0 880 430" xmlns="http://www.w3.org/2000/svg">
        <!-- Left: Buffet Zone -->
        <rect x="30" y="30" width="205" height="310" rx="18" fill="rgba(251,191,36,0.22)" stroke="#f59e0b" stroke-width="3"/>
        <text x="132" y="192" text-anchor="middle" fill="#f59e0b" font-size="30" font-weight="900" font-family="Paperozi">뷔페</text>
        <!-- Hallway / Blocked Seats Zone -->
        <rect x="255" y="30" width="125" height="310" rx="12" fill="rgba(239,68,68,0.12)" stroke="rgba(239,68,68,0.48)" stroke-width="2" stroke-dasharray="6 4"/>
        <text x="317" y="190" text-anchor="middle" fill="#f87171" font-size="18" font-weight="800" font-family="Paperozi">이용불가</text>
        <!-- Right Top: Exhibition -->
        <rect x="410" y="30" width="440" height="58" rx="12" fill="rgba(116,204,71,0.22)" stroke="#74cc47" stroke-width="2.5"/>
        <text x="630" y="66" text-anchor="middle" fill="var(--quali-green)" font-size="19" font-weight="800" font-family="Paperozi">전시 공간</text>
        <!-- FR Hall Seats -->
        <rect x="410" y="102" width="440" height="72" rx="14" fill="rgba(56,189,248,0.18)" stroke="var(--accent)" stroke-width="2.5"/>
        <text x="630" y="145" text-anchor="middle" fill="var(--text-primary)" font-size="22" font-weight="800" font-family="Paperozi">FR홀 식사 좌석</text>
        <rect x="410" y="186" width="440" height="62" rx="14" fill="rgba(56,189,248,0.18)" stroke="var(--accent)" stroke-width="2.5"/>
        <text x="630" y="224" text-anchor="middle" fill="var(--text-primary)" font-size="20" font-weight="800" font-family="Paperozi">FR홀 식사 좌석</text>
        <!-- Main Stage -->
        <rect x="520" y="264" width="220" height="46" rx="10" fill="rgba(249,115,22,0.24)" stroke="#f97316" stroke-width="2.5"/>
        <text x="630" y="294" text-anchor="middle" fill="#fb923c" font-size="19" font-weight="800" font-family="Paperozi">메인 무대</text>
        <!-- Bottom FR Hall Seats -->
        <rect x="410" y="334" width="440" height="66" rx="14" fill="rgba(56,189,248,0.18)" stroke="var(--accent)" stroke-width="2.5"/>
        <text x="630" y="374" text-anchor="middle" fill="var(--text-primary)" font-size="21" font-weight="800" font-family="Paperozi">FR홀 식사 좌석</text>
        <!-- Animated Bypass Flow Path (around bottom of blocked area) -->
        <path class="flow-dash" d="M 410 215 L 395 215 L 395 368 L 132 368 L 132 344" fill="none" stroke="#f59e0b" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/>
        <path class="flow-dash" d="M 162 344 L 162 382 L 404 382" fill="none" stroke="var(--accent)" stroke-width="4.5" stroke-linecap="round" stroke-linejoin="round"/>
      </svg>
      <p class="slide-sub" style="margin:0;">이용불가 구역을 우회하여 뷔페 하단으로 이동 후 FR홀 식사 좌석 이용</p>
    </div>
  </section>

  <!-- S31: Test Ride Location Only -->
  <section class="slide" data-section="행사 안내" data-title="시승체험식 위치 안내"
    data-notes="평촌미관광장 농구장 맞은편 (마벨리에에서 도보 약 3분).">
    <div style="text-align:center;">
      <h2 class="slide-title auto-in d2">시승체험식 위치 안내</h2>
    </div>
    <div class="single-map-wrap auto-in d3">
      <img src="assets/images/map_testride.png" alt="시승 집결지 약도">
      <p class="slide-sub" style="margin:0;">평촌미관광장 농구장 맞은편 (마벨리에에서 도보 약 3분)</p>
    </div>
  </section>

  <!-- S34: Ending Thank You (Centered, After Test Ride Guide) -->
  <section class="slide" data-section="04 · 피날레" data-title="10년 감사 · FUTURE RIDE"
    data-notes="식사·시승 안내 후 본편 마무리 감사 인사. 다음 슬라이드(S35)는 행사 종료 후 상시 표시용입니다.">
    <div class="center-stack">
      <div class="eyebrow cinema-in">2027 XTRON CONFERENCE</div>
      <div class="cinema-in" style="font-size:clamp(20px,2vw,32px);font-weight:700;letter-spacing:0.06em;color:var(--text-secondary);margin-top:0.8vh;margin-bottom:1.2vh;">미래를 달리다</div>
      <h1 class="hero-title cinema-in" style="font-size:clamp(48px,6.4vw,112px);"><span class="glossy-future">FUTURE RIDE</span></h1>
      <p class="slide-sub cinema-in" style="font-size:clamp(22px,2.2vw,36px);font-weight:600;margin-top:2vh;">감사합니다.</p>
    </div>
  </section>

  <!-- S35: Combined Venue Display -->
  <section class="slide" data-section="행사 안내" data-title="식사 · 시승 위치 합본 (상시 표시용)"
    data-notes="행사 종료 후 스크린에 상시 띄워두는 합본 안내 화면입니다.">
    <div>
      <h2 class="slide-title auto-in d1">점심 식사 및 시승체험식 위치 안내</h2>
      <div class="dual-map-grid auto-in d3">
        <div class="dual-map-col">
          <div style="display:flex;justify-content:space-between;align-items:baseline;">
            <span class="bike-name">점심 식사</span>
          </div>
          <svg viewBox="0 0 880 430" xmlns="http://www.w3.org/2000/svg">
            <rect x="30" y="30" width="205" height="310" rx="18" fill="rgba(251,191,36,0.22)" stroke="#f59e0b" stroke-width="3"/>
            <text x="132" y="192" text-anchor="middle" fill="#f59e0b" font-size="34" font-weight="900" font-family="Paperozi">뷔페</text>
            <rect x="255" y="30" width="125" height="310" rx="12" fill="rgba(239,68,68,0.12)" stroke="rgba(239,68,68,0.48)" stroke-width="2" stroke-dasharray="6 4"/>
            <text x="317" y="190" text-anchor="middle" fill="#f87171" font-size="22" font-weight="800" font-family="Paperozi">이용불가</text>
            <rect x="410" y="30" width="440" height="58" rx="12" fill="rgba(116,204,71,0.22)" stroke="#74cc47" stroke-width="2.5"/>
            <text x="630" y="66" text-anchor="middle" fill="var(--quali-green)" font-size="22" font-weight="800" font-family="Paperozi">전시 공간</text>
            <rect x="410" y="102" width="440" height="146" rx="14" fill="rgba(56,189,248,0.18)" stroke="var(--accent)" stroke-width="2.5"/>
            <text x="630" y="183" text-anchor="middle" fill="var(--text-primary)" font-size="26" font-weight="800" font-family="Paperozi">FR홀 식사 좌석</text>
            <rect x="520" y="264" width="220" height="46" rx="10" fill="rgba(249,115,22,0.24)" stroke="#f97316" stroke-width="2.5"/>
            <text x="630" y="294" text-anchor="middle" fill="#fb923c" font-size="22" font-weight="800" font-family="Paperozi">메인 무대</text>
            <rect x="410" y="334" width="440" height="66" rx="14" fill="rgba(56,189,248,0.18)" stroke="var(--accent)" stroke-width="2.5"/>
            <text x="630" y="374" text-anchor="middle" fill="var(--text-primary)" font-size="22" font-weight="800" font-family="Paperozi">FR홀 식사 좌석</text>
            <path class="flow-dash" d="M 410 215 L 395 215 L 395 368 L 132 368 L 132 344" fill="none" stroke="#f59e0b" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/>
            <path class="flow-dash" d="M 162 344 L 162 382 L 404 382" fill="none" stroke="var(--accent)" stroke-width="4.5" stroke-linecap="round" stroke-linejoin="round"/>
          </svg>
          <div class="bike-meta">이용불가 구역 우회 후 FR홀 식사 좌석 이용</div>
        </div>
        <div class="dual-map-col">
          <div style="display:flex;justify-content:space-between;align-items:baseline;">
            <span class="bike-name">시승체험식 위치</span>
          </div>
          <img src="assets/images/map_testride.png" alt="시승 장소 약도">
          <div class="bike-meta">평촌미관광장 농구장 맞은편 (도보 약 3분)</div>
        </div>
      </div>
    </div>
  </section>
`;

(function initKeynote() {
  const deckEl = document.getElementById('deck');
  deckEl.innerHTML = SLIDES_HTML;

  // ---------- Proportional 1600×900 Keynote Stage (Full-Bleed Backdrop + Zero-Crop Content) ----------
  const slides = Array.from(deckEl.querySelectorAll('.slide'));
  slides.forEach((slide) => {
    if (slide.classList.contains('full-bleed')) return;
    const stage = document.createElement('div');
    stage.className = 'slide-stage';
    const children = Array.from(slide.children);
    children.forEach((ch) => {
      if (ch.classList.contains('slide-fx-canvas') || ch.classList.contains('smoke-layer') || ch.classList.contains('replay-bar') || ch.classList.contains('opening-geo-layer') || ch.classList.contains('opening-start-cue') || ch.classList.contains('opening-warp-canvas')) {
        return;
      }
      stage.appendChild(ch);
    });
    slide.appendChild(stage);
  });
  function updateStageScale() {
    const w = window.innerWidth || 1600;
    const h = window.innerHeight || 900;
    const scale = Math.min(w / 1600, h / 900);
    document.documentElement.style.setProperty('--stage-scale', scale.toFixed(5));
  }
  window.addEventListener('resize', updateStageScale);
  document.addEventListener('fullscreenchange', updateStageScale);
  updateStageScale();
  const crumbEl = document.getElementById('sectionCrumb');
  const counterEl = document.getElementById('slideCounter');
  const progressEl = document.getElementById('progressFill');
  const notesDrawer = document.getElementById('notesDrawer');
  const notesBody = document.getElementById('notesBody');
  const notesStepInfo = document.getElementById('notesStepInfo');
  const overviewModal = document.getElementById('overviewModal');
  const overviewGrid = document.getElementById('overviewGrid');
  const themeBtn = document.getElementById('btnTheme');
  const sfxBtn = document.getElementById('btnSfx');

  // ---------- Minimal Keynote SFX (Auto-Shift eCVT + 3 Distinct Crack Impacts) ----------
  const KeynoteSFX = (() => {
    let enabled = true;
    function updateBtn() {
      if (sfxBtn) sfxBtn.textContent = enabled ? '🔊 효과음 (M)' : '🔇 효과음 꺼짐 (M)';
    }
    updateBtn();

    function makePool(src, count = 3) {
      return {
        idx: 0,
        items: Array.from({ length: count }, () => { const a = new Audio(src); a.preload = 'auto'; return a; })
      };
    }
    const ecvtPool = makePool('assets/audio/ecvt_shift.wav', 4);
    const impactPools = {
      '5k':   makePool('assets/audio/impact_5k.wav', 2),
      '10k':  makePool('assets/audio/impact_10k.wav', 2),
      'max6': makePool('assets/audio/impact_max6.wav', 2)
    };

    function playPool(pool, vol = 0.58) {
      if (!enabled || !pool) return;
      const a = pool.items[pool.idx++ % pool.items.length];
      try {
        a.pause();
        a.currentTime = 0;
        a.volume = Math.min(1.0, vol);
        a.play().catch(() => {});
      } catch (_) {}
    }

    return {
      toggle: () => {
        enabled = !enabled;
        if (!enabled) {
          ecvtPool.items.forEach(a => { try { a.pause(); a.currentTime = 0; } catch (_) {} });
          Object.values(impactPools).forEach(p => p.items.forEach(a => { try { a.pause(); a.currentTime = 0; } catch (_) {} }));
        }
        updateBtn();
        return enabled;
      },
      impact: (kind = '10k', vol = 0.58) => playPool(impactPools[kind] || impactPools['10k'], vol),
      ecvtShift: (gear = 2) => {
        if (!enabled) return;
        const a = ecvtPool.items[ecvtPool.idx++ % ecvtPool.items.length];
        try {
          a.pause();
          a.currentTime = 0;
          a.volume = 0.34;
          a.playbackRate = 0.94 + Math.min(6, Math.max(1, gear)) * 0.032;
          a.play().catch(() => {});
        } catch (_) {}
      },
      stopEcvt: () => {
        ecvtPool.items.forEach(a => { try { a.pause(); a.currentTime = 0; } catch (_) {} });
      }
    };
  })();

  let currentIdx = 0;

  // Auto-upgrade S5 exploded image to GIF if added
  const gifProbe = new Image();
  gifProbe.onload = () => { const imgEl = document.getElementById('xautoExplodedImg'); if (imgEl) imgEl.src = 'assets/images/xauto_exploded.gif'; };
  gifProbe.src = 'assets/images/xauto_exploded.gif';

  // Opening Pre-Show Countdown (1~30 min configurable via E tuning, auto-saved to localStorage)
  let countdownMinsOverride = 30;
  function getCountdownInitialSecs() {
    const m = Math.max(1, Math.min(30, parseInt(countdownMinsOverride, 10) || 30));
    return m * 60;
  }
  const countdownEl = document.getElementById('openingCountdownNum');
  const countdownStartBtn = document.getElementById('btnCountdownStart');
  const countdownResetBtn = document.getElementById('btnCountdownReset');
  // Populate Antigravity-style subtle falling blue snow dots on Slide 1 (mounted on body for guaranteed visibility)
  const snowLayer = document.getElementById('openingSnowLayer');
  if (snowLayer) {
    document.body.appendChild(snowLayer);
    for (let i = 0; i < 30; i++) {
      const r1 = (Math.sin(i * 12.9898 + 1.1) * 43758.5453) % 1;
      const r2 = (Math.sin(i * 78.233 + 2.3) * 43758.5453) % 1;
      const r3 = (Math.sin(i * 39.425 + 3.7) * 43758.5453) % 1;
      const f1 = r1 < 0 ? r1 + 1 : r1;
      const f2 = r2 < 0 ? r2 + 1 : r2;
      const f3 = r3 < 0 ? r3 + 1 : r3;
      const dot = document.createElement('span');
      dot.className = 'snow-dot';
      const sz = 5 + Math.round(f1 * 6);
      dot.style.width = `${sz}px`;
      dot.style.height = `${sz}px`;
      dot.style.left = `${(f2 * 98).toFixed(2)}%`;
      dot.style.setProperty('--sn-a', (0.42 + f3 * 0.36).toFixed(2));
      dot.style.setProperty('--sn-drift', `${Math.round((f1 - 0.5) * 38)}px`);
      const dur = 10 + f3 * 11;
      dot.style.animationDuration = `${dur.toFixed(1)}s`;
      dot.style.animationDelay = `${(-f2 * dur).toFixed(1)}s`;
      snowLayer.insertBefore(dot, snowLayer.firstChild);
    }
  }

  const openingStartCueEl = document.getElementById('openingStartCue');
  const openingWarpCanvas = document.getElementById('openingWarpCanvas');
  // Mount directly on <body> so slide transform/clip never shifts fixed viewport centering
  if (openingWarpCanvas) document.body.appendChild(openingWarpCanvas);
  if (openingStartCueEl) document.body.appendChild(openingStartCueEl);
  const openingWarpCtx = openingWarpCanvas ? openingWarpCanvas.getContext('2d') : null;
  let openingWarpRAF = null;
  let openingWarpStart = 0;

  // Exact port of intro-glossy-neon.html drawStars + drawHyperspeed + drawStarFlare for ZERO visual seam!
  const owMulberry = (seed) => {
    let a = seed >>> 0;
    return () => {
      a |= 0; a = (a + 0x6D2B79F5) | 0;
      let t = Math.imul(a ^ (a >>> 15), 1 | a);
      t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
  };
  const owRng = owMulberry(20271200);
  const owStars = Array.from({ length: 280 }, () => ({
    x: owRng(), y: owRng(),
    z: 0.18 + owRng() * 1.0,
    size: 0.8 + owRng() * 2.6,
    twinkle: owRng() * Math.PI * 2,
    hue: owRng() * 360
  }));
  const owSpeedLines = Array.from({ length: 160 }, () => ({
    angle: owRng() * Math.PI * 2,
    innerR: 120 + owRng() * 260,
    len: 280 + owRng() * 720,
    width: 1.2 + owRng() * 5.6,
    speed: 1.8 + owRng() * 3.5,
    phase: owRng(),
    bright: 0.45 + owRng() * 0.5
  }));
  const owEaseInCubic = (x) => x * x * x;

  function stopOpeningWarp() {
    if (openingWarpRAF) { cancelAnimationFrame(openingWarpRAF); openingWarpRAF = null; }
    openingWarpCanvas?.classList.remove('show');
  }
  function startOpeningWarp() {
    stopOpeningWarp();
    if (!openingWarpCanvas || !openingWarpCtx) return;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const W = window.innerWidth, H = window.innerHeight;
    const scale1080 = Math.max(W / 1920, H / 1080);
    openingWarpCanvas.width = Math.floor(W * dpr);
    openingWarpCanvas.height = Math.floor(H * dpr);
    openingWarpCtx.setTransform(dpr, 0, 0, dpr, 0, 0);
    openingWarpCanvas.classList.add('show');
    openingWarpStart = performance.now();

    const loop = (now) => {
      const t = (now - openingWarpStart) / 1000;
      const cx = W * 0.5, cy = H * 0.5;
      const c = openingWarpCtx;

      // Exact dark cosmic radial background matching intro-glossy-neon.html
      const bg = c.createRadialGradient(cx, cy - 20, 30, cx, cy, Math.hypot(cx, cy) * 1.05);
      bg.addColorStop(0, '#07122a');
      bg.addColorStop(0.5, '#030816');
      bg.addColorStop(1, '#02040a');
      c.fillStyle = bg;
      c.fillRect(0, 0, W, H);

      const fadeIn = Math.min(1, t / 0.9);
      const starAlpha = fadeIn * 0.88;
      // 1) Continuous rainbow starfield (identical to drawStars)
      c.save();
      c.globalCompositeOperation = 'lighter';
      for (let i = 0; i < owStars.length; i++) {
        const s = owStars[i];
        const u = (s.x + (t * 48 * s.z) / Math.max(1920, W)) % 1;
        const sx = u * W;
        const sy = s.y * H;
        const tw = 0.55 + 0.45 * Math.sin(t * 4.2 + s.twinkle);
        c.globalAlpha = Math.max(0, Math.min(1, starAlpha * tw * s.z));
        c.fillStyle = `hsl(${(s.hue + t * 38) % 360}, 88%, 78%)`;
        c.beginPath();
        c.arc(sx, sy, s.size * scale1080, 0, Math.PI * 2);
        c.fill();
      }
      c.restore();

      // 2) Exact hyperspeed streaks (100% identical speed & curve to intro-glossy-neon.html)
      const warpA = fadeIn * 0.76;
      c.save();
      c.globalCompositeOperation = 'lighter';
      for (let i = 0; i < owSpeedLines.length; i++) {
        const l = owSpeedLines[i];
        const cycle = (t * l.speed * 1.0 + l.phase) % 1;
        const r0 = (l.innerR * 0.7 + (1300 - l.innerR * 0.7) * owEaseInCubic(cycle)) * scale1080;
        const r1 = r0 + l.len * (0.45 + cycle * 1.15) * scale1080;
        const x0 = cx + Math.cos(l.angle) * r0, y0 = cy + Math.sin(l.angle) * r0;
        const x1 = cx + Math.cos(l.angle) * r1, y1 = cy + Math.sin(l.angle) * r1;
        const g = c.createLinearGradient(x0, y0, x1, y1);
        g.addColorStop(0, 'rgba(255,255,255,0)');
        g.addColorStop(0.25, `rgba(224,242,254,${l.bright})`);
        g.addColorStop(1, 'rgba(56,189,248,0)');
        c.globalAlpha = Math.max(0, Math.min(1, warpA * (1 - cycle * 0.35)));
        c.strokeStyle = g;
        c.lineWidth = l.width * (0.6 + cycle * 1.2) * scale1080;
        c.beginPath(); c.moveTo(x0, y0); c.lineTo(x1, y1); c.stroke();
      }
      c.restore();

      // 3) Exact central anamorphic star flare (identical timing & size to intro-glossy-neon.html)
      const sm = (x) => { const k = Math.max(0, Math.min(1, x)); return k * k * (3 - 2 * k); };
      const flareR = (65 + (220 - 65) * sm((t - 0.08) / 3.02)) * scale1080;
      const flareA = fadeIn * 0.50;
      c.save();
      c.globalCompositeOperation = 'lighter';
      c.globalAlpha = flareA;
      const fg = c.createRadialGradient(cx, cy, 0, cx, cy, flareR);
      fg.addColorStop(0, '#ffffff');
      fg.addColorStop(0.22, '#7dd3fc');
      fg.addColorStop(0.6, '#7dd3fc55');
      fg.addColorStop(1, 'rgba(0,0,0,0)');
      c.fillStyle = fg;
      c.beginPath(); c.arc(cx, cy, flareR, 0, Math.PI * 2); c.fill();

      c.save();
      c.translate(cx, cy);
      c.scale(4.6, 0.075);
      const hg = c.createRadialGradient(0, 0, 0, 0, 0, flareR);
      hg.addColorStop(0, '#ffffff');
      hg.addColorStop(0.35, '#7dd3fc');
      hg.addColorStop(1, 'rgba(0,0,0,0)');
      c.fillStyle = hg;
      c.beginPath(); c.arc(0, 0, flareR, 0, Math.PI * 2); c.fill();
      c.restore();
      c.restore();

      openingWarpRAF = requestAnimationFrame(loop);
    };
    openingWarpRAF = requestAnimationFrame(loop);
  }
  // Clean Web Audio countdown tick for the final 10 seconds (zero external files needed)
  let cdAudioCtx = null;
  function playCountdownTick(isZero = false) {
    try {
      if (!cdAudioCtx) {
        const AC = window.AudioContext || window.webkitAudioContext;
        if (!AC) return;
        cdAudioCtx = new AC();
      }
      if (cdAudioCtx.state === 'suspended') cdAudioCtx.resume().catch(() => {});
      const now = cdAudioCtx.currentTime;
      const osc = cdAudioCtx.createOscillator();
      const gain = cdAudioCtx.createGain();
      if (isZero) {
        osc.type = 'sine';
        osc.frequency.setValueAtTime(523.25, now);
        osc.frequency.exponentialRampToValueAtTime(1046.5, now + 0.14);
        gain.gain.setValueAtTime(0.001, now);
        gain.gain.exponentialRampToValueAtTime(0.18, now + 0.02);
        gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.45);
        osc.connect(gain); gain.connect(cdAudioCtx.destination);
        osc.start(now); osc.stop(now + 0.46);
      } else {
        osc.type = 'triangle';
        osc.frequency.setValueAtTime(880, now);
        osc.frequency.exponentialRampToValueAtTime(660, now + 0.09);
        gain.gain.setValueAtTime(0.001, now);
        gain.gain.exponentialRampToValueAtTime(0.14, now + 0.012);
        gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.12);
        osc.connect(gain); gain.connect(cdAudioCtx.destination);
        osc.start(now); osc.stop(now + 0.13);
      }
    } catch (_) {}
  }

  const cueLines = [
    document.getElementById('cueLine1'),
    document.getElementById('cueLine2'),
    document.getElementById('cueLine3')
  ];
  let countdownSecs = getCountdownInitialSecs();
  let countdownRunning = false;
  let countdownInterval = null;
  let countdownLaunchTimer = null;
  let countdownCueTimers = [];
  function clearOpeningCue() {
    countdownCueTimers.forEach(clearTimeout);
    countdownCueTimers = [];
    stopOpeningWarp();
    const cdSlide = countdownEl?.closest('.slide');
    cdSlide?.classList.remove('opening-starting');
    openingStartCueEl?.classList.remove('show', 'fade-out');
    cueLines.forEach(el => el?.classList.remove('show', 'fade-out'));
  }
  function renderOpeningCountdown() {
    const mm = Math.floor(countdownSecs / 60);
    const ss = countdownSecs % 60;
    if (countdownEl) countdownEl.textContent = `${String(mm).padStart(2, '0')}:${String(ss).padStart(2, '0')}`;
    const total = getCountdownInitialSecs();
    const prog = total > 0 ? Math.max(0, Math.min(1, 1 - countdownSecs / total)) : 0;
    const progStr = prog.toFixed(4);
    if (snowLayer) snowLayer.style.setProperty('--snow-progress', progStr);
    const cdWrap = document.getElementById('openingCountdownWrap');
    if (cdWrap) cdWrap.style.setProperty('--snow-progress', progStr);
    if (countdownStartBtn) {
      countdownStartBtn.textContent = countdownRunning ? '일시정지' : '시작';
      countdownStartBtn.classList.toggle('active-mode', countdownRunning);
    }
  }
  function stopOpeningCountdown() {
    countdownRunning = false;
    if (countdownInterval) { clearInterval(countdownInterval); countdownInterval = null; }
    if (countdownLaunchTimer) { clearTimeout(countdownLaunchTimer); countdownLaunchTimer = null; }
    clearOpeningCue();
    renderOpeningCountdown();
  }
  function resetOpeningCountdown() {
    stopOpeningCountdown();
    countdownSecs = getCountdownInitialSecs();
    renderOpeningCountdown();
  }
  function playOpeningStartCue() {
    countdownRunning = false;
    if (countdownInterval) { clearInterval(countdownInterval); countdownInterval = null; }
    clearOpeningCue();
    window.__fadeOutOpeningAudio?.(2200);
    const cdSlide = countdownEl?.closest('.slide');
    cdSlide?.classList.add('opening-starting');
    snowLayer?.classList.remove('active');
    // Hand straight off to intro-glossy-neon.html (which now contains the unified 6s 2D typography pre-intro)
    countdownLaunchTimer = setTimeout(() => {
      clearOpeningCue();
      if (slides[currentIdx]?.querySelector('#openingCountdownNum')) {
        goToNextVisible();
      }
    }, 450);
  }
  function startOpeningCountdown(reset = false) {
    stopOpeningCountdown();
    if (reset || countdownSecs <= 0) countdownSecs = getCountdownInitialSecs();
    countdownRunning = true;
    renderOpeningCountdown();
    // Unlock audio context cleanly on user interaction
    try {
      const AC = window.AudioContext || window.webkitAudioContext;
      if (AC && !cdAudioCtx) cdAudioCtx = new AC();
      if (cdAudioCtx && cdAudioCtx.state === 'suspended') cdAudioCtx.resume().catch(() => {});
    } catch (_) {}
    if (countdownSecs > 4) {
      window.__startOpeningAudio?.(1500);
    }
    countdownInterval = setInterval(() => {
      if (countdownSecs > 0) countdownSecs -= 1;
      renderOpeningCountdown();
      if (countdownSecs === 4) {
        window.__fadeOutOpeningAudio?.(3500);
      }
      if (countdownSecs > 0 && countdownSecs <= 3) {
        playCountdownTick(false);
      }
      if (countdownSecs <= 0) {
        playCountdownTick(true);
        playOpeningStartCue();
      }
    }, 1000);
  }
  countdownStartBtn?.addEventListener('click', (e) => {
    e.stopPropagation();
    if (countdownRunning) stopOpeningCountdown();
    else startOpeningCountdown(false);
  });
  countdownResetBtn?.addEventListener('click', (e) => {
    e.stopPropagation();
    resetOpeningCountdown();
  });

  // Native HTML Neon Intro (S1) bridge — Separate BGM & SFX stems played in parent window so file:// never blocks sound!
  const neonFrame = document.getElementById('neonIntroFrame');
  const NEON_TRACKS = {
    v1: { bgm: 'intro-videos/v1_bgm_75s.wav', sfx: 'intro-videos/v1_sfx_75s.wav', preIntro: 6.0, label: 'v1' },
    v2: { bgm: 'intro-videos/v2_bgm_81s.wav', sfx: 'intro-videos/v2_sfx_81s.wav', preIntro: 0.0, label: 'v2' },
  };
  let neonVer = (localStorage.getItem('xtron_intro_ver') === 'v1') ? 'v1' : 'v2';
  let NEON_PRE_INTRO = NEON_TRACKS[neonVer].preIntro;
  const NEON_DUR = 81.0;

  const NEON_DEFAULT_BGM_VOL = 0.78;
  const NEON_DEFAULT_SFX_VOL = 0.62;
  const savedVol = parseFloat(localStorage.getItem('xtron_intro_vol'));
  const savedBgmVol = parseFloat(localStorage.getItem('xtron_intro_bgm_vol'));
  const savedSfxVol = parseFloat(localStorage.getItem('xtron_intro_sfx_vol'));
  let neonMasterVol = Number.isFinite(savedVol) ? Math.max(0, Math.min(1, savedVol)) : 0.9;
  let neonBgmVol = Number.isFinite(savedBgmVol) ? Math.max(0, Math.min(1, savedBgmVol)) : NEON_DEFAULT_BGM_VOL;
  let neonSfxVol = Number.isFinite(savedSfxVol) ? Math.max(0, Math.min(1, savedSfxVol)) : NEON_DEFAULT_SFX_VOL;
  let neonMuted = false;

  const neonAudio = new Audio(NEON_TRACKS[neonVer].bgm);
  const neonSfxAudio = new Audio(NEON_TRACKS[neonVer].sfx);
  neonAudio.preload = 'auto';
  neonSfxAudio.preload = 'auto';
  let neonPlaying = false;

  function applyNeonStemVolumes() {
    const m = neonMuted ? 0 : neonMasterVol;
    neonAudio.volume = Math.max(0, Math.min(1, m * neonBgmVol));
    neonSfxAudio.volume = Math.max(0, Math.min(1, m * neonSfxVol));
    neonAudio.muted = neonMuted || neonAudio.volume === 0;
    neonSfxAudio.muted = neonMuted || neonSfxAudio.volume === 0;
  }
  function setNeonStemTime(tSec) {
    const clamped = Math.max(0, Math.min(NEON_DUR - NEON_PRE_INTRO, tSec || 0));
    try { neonAudio.currentTime = clamped; } catch (_) {}
    try { neonSfxAudio.currentTime = clamped; } catch (_) {}
  }
  function playNeonStems() {
    neonAudio.play().catch(() => {});
    neonSfxAudio.play().catch(() => {});
  }
  function pauseNeonStems() {
    neonAudio.pause();
    neonSfxAudio.pause();
  }
  applyNeonStemVolumes();

  const neonPlayBtn = document.getElementById('btnNeonPlay');
  const neonProgFill = document.getElementById('neonProgFill');
  const neonTimeTxt = document.getElementById('neonTimeTxt');
  const neonMuteBtn = document.getElementById('btnNeonMute');
  const neonVolSlider = document.getElementById('neonVolSlider');
  const neonVerBtns = Array.from(document.querySelectorAll('.neon-ver-btn'));
  let neonVirtualTime = 0;

  function updateNeonVolUI() {
    applyNeonStemVolumes();
    if (neonVolSlider) neonVolSlider.value = neonMuted ? '0' : String(neonMasterVol);
    if (neonMuteBtn) {
      neonMuteBtn.textContent = (neonMuted || neonMasterVol === 0) ? '🔇' : (neonMasterVol < 0.45 ? '🔉' : '🔊');
    }
    const bgmR = document.getElementById('vcNeonBgmVol');
    const bgmN = document.getElementById('vcNeonBgmVolVal');
    const sfxR = document.getElementById('vcNeonSfxVol');
    const sfxN = document.getElementById('vcNeonSfxVolVal');
    if (bgmR) bgmR.value = String(neonBgmVol);
    if (bgmN && document.activeElement !== bgmN) bgmN.value = String(Math.round(neonBgmVol * 100));
    if (sfxR) sfxR.value = String(neonSfxVol);
    if (sfxN && document.activeElement !== sfxN) sfxN.value = String(Math.round(neonSfxVol * 100));
  }
  function updateNeonVerUI() {
    neonVerBtns.forEach((b) => b.classList.toggle('active', b.dataset.ver === neonVer));
  }
  function switchNeonVersion(ver) {
    if (!NEON_TRACKS[ver] || ver === neonVer) return;
    const wasPlaying = neonPlaying;
    const curT = neonVirtualTime;
    neonVer = ver;
    NEON_PRE_INTRO = NEON_TRACKS[ver].preIntro;
    localStorage.setItem('xtron_intro_ver', ver);
    pauseNeonStems();
    neonAudio.src = NEON_TRACKS[ver].bgm;
    neonSfxAudio.src = NEON_TRACKS[ver].sfx;
    neonAudio.load();
    neonSfxAudio.load();
    applyNeonStemVolumes();
    try { neonFrame?.contentWindow?.postMessage({ type: 'neonSetAudioStart', time: NEON_PRE_INTRO }, '*'); } catch (_) {}
    if (curT >= NEON_PRE_INTRO) {
      const targetA = Math.max(0, Math.min(NEON_DUR - NEON_PRE_INTRO, curT - NEON_PRE_INTRO));
      neonAudio.addEventListener('canplay', () => {
        setNeonStemTime(targetA);
        if (wasPlaying && neonPlaying) playNeonStems();
      }, { once: true });
    }
    updateNeonVerUI();
    updateNeonProgressUI();
  }
  neonVerBtns.forEach((btn) => {
    btn.addEventListener('click', (e) => {
      e.stopPropagation();
      switchNeonVersion(btn.dataset.ver);
    });
  });
  neonVolSlider?.addEventListener('input', (e) => {
    e.stopPropagation();
    const v = Math.max(0, Math.min(1, parseFloat(e.target.value) || 0));
    neonMasterVol = v;
    neonMuted = v === 0;
    localStorage.setItem('xtron_intro_vol', String(v));
    updateNeonVolUI();
  });
  neonVolSlider?.addEventListener('pointerdown', (e) => e.stopPropagation());
  neonVolSlider?.addEventListener('click', (e) => e.stopPropagation());
  neonMuteBtn?.addEventListener('click', (e) => {
    e.stopPropagation();
    neonMuted = !neonMuted;
    updateNeonVolUI();
  });
  updateNeonVolUI();
  updateNeonVerUI();
  function fmtNeonTime(sec) {
    const s = Math.max(0, Math.floor(sec || 0));
    const m = Math.floor(s / 60);
    return `${m}:${String(s % 60).padStart(2, '0')}`;
  }
  function updateNeonProgressUI() {
    const cur = Math.min(NEON_DUR, neonVirtualTime || 0);
    if (neonProgFill) neonProgFill.style.width = `${(cur / NEON_DUR) * 100}%`;
    if (neonTimeTxt) neonTimeTxt.textContent = `${fmtNeonTime(cur)} / ${fmtNeonTime(NEON_DUR)}`;
    if (neonPlayBtn) neonPlayBtn.textContent = neonPlaying ? '❚❚' : '▶';
  }
  neonAudio.addEventListener('timeupdate', () => {
    if (!neonAudio.paused) {
      const aT = neonAudio.currentTime || 0;
      if (!neonSfxAudio.paused && Math.abs((neonSfxAudio.currentTime || 0) - aT) > 0.08) {
        try { neonSfxAudio.currentTime = aT; } catch (_) {}
      }
      neonVirtualTime = NEON_PRE_INTRO + aT;
      updateNeonProgressUI();
    }
  });
  neonAudio.addEventListener('loadedmetadata', updateNeonProgressUI);

  function postToNeon(type) {
    try { neonFrame?.contentWindow?.postMessage({ type }, '*'); } catch (_) {}
  }
  function playNeonIntro(restart = false) {
    try { neonFrame?.contentWindow?.postMessage({ type: 'neonSetAudioStart', time: NEON_PRE_INTRO }, '*'); } catch (_) {}
    if (restart || neonAudio.ended || neonVirtualTime >= NEON_DUR - 0.1) {
      neonVirtualTime = 0;
      pauseNeonStems();
      setNeonStemTime(0);
      postToNeon('neonRestart');
      neonPlaying = true;
      if (NEON_PRE_INTRO <= 0.01) playNeonStems();
    } else {
      postToNeon('neonPlay');
      neonPlaying = true;
      if (neonVirtualTime >= NEON_PRE_INTRO) {
        const targetA = Math.max(0, neonVirtualTime - NEON_PRE_INTRO);
        if (Math.abs((neonSfxAudio.currentTime || 0) - targetA) > 0.08) {
          try { neonSfxAudio.currentTime = targetA; } catch (_) {}
        }
        playNeonStems();
      }
    }
    updateNeonProgressUI();
  }
  function pauseNeonIntro() {
    neonPlaying = false;
    pauseNeonStems();
    postToNeon('neonPause');
    updateNeonProgressUI();
  }
  function stopNeonIntro() {
    neonPlaying = false;
    neonVirtualTime = 0;
    pauseNeonStems();
    setNeonStemTime(0);
    postToNeon('neonStop');
    updateNeonProgressUI();
  }
  updateNeonProgressUI();

  document.getElementById('btnNeonPlay')?.addEventListener('click', (e) => {
    e.stopPropagation();
    if (neonPlaying) pauseNeonIntro();
    else playNeonIntro(false);
  });
  document.getElementById('btnNeonRestart')?.addEventListener('click', (e) => {
    e.stopPropagation();
    playNeonIntro(true);
  });

  // Interactive seeking (click & drag) on the Slide 1 intro progress bar
  const neonProgTrack = document.querySelector('.neon-prog-track');
  function seekNeonByRatio(ratio) {
    const clamped = Math.max(0, Math.min(1, ratio));
    const target = clamped * NEON_DUR;
    neonVirtualTime = target;
    try { neonFrame?.contentWindow?.postMessage({ type: 'neonSeek', time: target }, '*'); } catch (_) {}
    if (target < NEON_PRE_INTRO) {
      pauseNeonStems();
      setNeonStemTime(0);
    } else {
      setNeonStemTime(target - NEON_PRE_INTRO);
      if (neonPlaying) playNeonStems();
    }
    if (neonProgFill) neonProgFill.style.width = `${clamped * 100}%`;
    if (neonTimeTxt) neonTimeTxt.textContent = `${fmtNeonTime(target)} / ${fmtNeonTime(NEON_DUR)}`;
  }
  if (neonProgTrack) {
    let neonScrubbing = false;
    const ratioFromEvent = (e) => {
      const r = neonProgTrack.getBoundingClientRect();
      return r.width > 0 ? (e.clientX - r.left) / r.width : 0;
    };
    neonProgTrack.addEventListener('pointerdown', (e) => {
      e.stopPropagation();
      e.preventDefault();
      neonScrubbing = true;
      neonProgTrack.setPointerCapture?.(e.pointerId);
      seekNeonByRatio(ratioFromEvent(e));
    });
    neonProgTrack.addEventListener('pointermove', (e) => {
      if (!neonScrubbing) return;
      e.stopPropagation();
      seekNeonByRatio(ratioFromEvent(e));
    });
    const endScrub = (e) => {
      if (!neonScrubbing) return;
      e.stopPropagation();
      neonScrubbing = false;
      neonProgTrack.releasePointerCapture?.(e.pointerId);
    };
    neonProgTrack.addEventListener('pointerup', endScrub);
    neonProgTrack.addEventListener('pointercancel', endScrub);
    neonProgTrack.addEventListener('click', (e) => e.stopPropagation());
  }
  neonAudio.addEventListener('ended', () => {
    neonPlaying = false;
    if (slides[currentIdx]?.querySelector('#neonIntroFrame')) {
      goToNextVisible();
    }
  });
  window.addEventListener('message', (e) => {
    if (!e.data) return;
    if (e.data.type === 'neonCueBgm') {
      if (neonPlaying && slides[currentIdx]?.querySelector('#neonIntroFrame')) {
        setNeonStemTime(0);
        playNeonStems();
      }
    } else if (e.data.type === 'neonTime') {
      const t = Number(e.data.time);
      if (Number.isFinite(t)) {
        neonVirtualTime = t;
        updateNeonProgressUI();
      }
    } else if (e.data.type === 'neonIntroEnded') {
      neonPlaying = false;
      pauseNeonStems();
      if (slides[currentIdx]?.querySelector('#neonIntroFrame')) {
        goToNextVisible();
      }
    }
  });

  // Videos (with progress bar seeking, volume control, and smooth auto-next)
  const savedVidVol = parseFloat(localStorage.getItem('xtron_video_vol'));
  let sharedVideoVol = Number.isFinite(savedVidVol) ? Math.max(0, Math.min(1, savedVidVol)) : 1.0;
  let sharedVideoMuted = localStorage.getItem('xtron_video_muted') === '1';
  const allVideoUIs = [];

  function syncAllVideoVolumes() {
    allVideoUIs.forEach(({ video, volSlider, muteBtn }) => {
      video.volume = sharedVideoVol;
      video.muted = sharedVideoMuted || sharedVideoVol === 0;
      if (volSlider) volSlider.value = video.muted ? '0' : String(sharedVideoVol);
      if (muteBtn) muteBtn.textContent = video.muted ? '🔇' : (sharedVideoVol < 0.45 ? '🔉' : '🔊');
    });
  }

  document.querySelectorAll('.video-stage').forEach(stage => {
    const src = stage.dataset.videoSrc;
    const video = stage.querySelector('video');
    const playBtn = stage.querySelector('.js-play-toggle');
    const restartBtn = stage.querySelector('.js-restart');
    const progTrack = stage.querySelector('.vid-prog-track');
    const progFill = stage.querySelector('.vid-prog-fill');
    const timeTxt = stage.querySelector('.vid-time-txt');
    const muteBtn = stage.querySelector('.js-vid-mute');
    const volSlider = stage.querySelector('.js-vid-vol');
    let autoNextTimer = null;

    allVideoUIs.push({ video, volSlider, muteBtn });

    const updateVidUI = () => {
      const dur = Number.isFinite(video.duration) && video.duration > 0 ? video.duration : 0;
      const cur = Math.max(0, video.currentTime || 0);
      if (progFill) progFill.style.width = dur > 0 ? `${Math.min(100, (cur / dur) * 100)}%` : '0%';
      if (timeTxt) timeTxt.textContent = `${fmtNeonTime(cur)} / ${fmtNeonTime(dur)}`;
      if (playBtn) playBtn.textContent = video.paused ? '▶' : '❚❚';
    };

    video.src = src;
    video.addEventListener('loadedmetadata', updateVidUI);
    video.addEventListener('loadeddata', () => {
      stage.classList.add('has-video');
      updateVidUI();
      if (stage.closest('.slide')?.classList.contains('active') && video.paused) {
        video.play().catch(() => {});
      }
    });
    video.addEventListener('timeupdate', updateVidUI);
    video.addEventListener('play', () => {
      clearTimeout(autoNextTimer);
      updateVidUI();
    });
    video.addEventListener('pause', updateVidUI);
    video.addEventListener('ended', () => {
      updateVidUI();
      if (stage.dataset.autoNext === 'true' && stage.closest('.slide')?.classList.contains('active')) {
        clearTimeout(autoNextTimer);
        autoNextTimer = setTimeout(() => {
          if (stage.closest('.slide')?.classList.contains('active')) {
            goToNextVisible();
          }
        }, 260);
      }
    });
    video.addEventListener('error', () => stage.classList.remove('has-video'));

    playBtn?.addEventListener('click', (e) => {
      e.stopPropagation();
      if (video.ended) { video.currentTime = 0; video.play().catch(() => {}); }
      else if (video.paused) video.play().catch(() => {});
      else video.pause();
    });
    restartBtn?.addEventListener('click', (e) => {
      e.stopPropagation();
      clearTimeout(autoNextTimer);
      video.currentTime = 0;
      video.play().catch(() => {});
    });

    if (progTrack) {
      let scrubbing = false;
      const seekByEvent = (e) => {
        const dur = Number.isFinite(video.duration) && video.duration > 0 ? video.duration : 0;
        if (!dur) return;
        const r = progTrack.getBoundingClientRect();
        const ratio = r.width > 0 ? Math.max(0, Math.min(1, (e.clientX - r.left) / r.width)) : 0;
        video.currentTime = ratio * dur;
        updateVidUI();
      };
      progTrack.addEventListener('pointerdown', (e) => {
        e.stopPropagation();
        e.preventDefault();
        scrubbing = true;
        progTrack.setPointerCapture?.(e.pointerId);
        seekByEvent(e);
      });
      progTrack.addEventListener('pointermove', (e) => {
        if (!scrubbing) return;
        e.stopPropagation();
        seekByEvent(e);
      });
      const endScrub = (e) => {
        if (!scrubbing) return;
        e.stopPropagation();
        scrubbing = false;
        progTrack.releasePointerCapture?.(e.pointerId);
      };
      progTrack.addEventListener('pointerup', endScrub);
      progTrack.addEventListener('pointercancel', endScrub);
      progTrack.addEventListener('click', (e) => e.stopPropagation());
    }

    volSlider?.addEventListener('input', (e) => {
      e.stopPropagation();
      sharedVideoVol = Math.max(0, Math.min(1, parseFloat(e.target.value) || 0));
      sharedVideoMuted = sharedVideoVol === 0;
      localStorage.setItem('xtron_video_vol', String(sharedVideoVol));
      localStorage.setItem('xtron_video_muted', sharedVideoMuted ? '1' : '0');
      syncAllVideoVolumes();
    });
    volSlider?.addEventListener('pointerdown', (e) => e.stopPropagation());
    volSlider?.addEventListener('click', (e) => e.stopPropagation());
    muteBtn?.addEventListener('click', (e) => {
      e.stopPropagation();
      sharedVideoMuted = !sharedVideoMuted;
      localStorage.setItem('xtron_video_muted', sharedVideoMuted ? '1' : '0');
      syncAllVideoVolumes();
    });

    updateVidUI();
  });
  syncAllVideoVolumes();

  // Hidden slides persistence (skip during presentation)
  const HIDDEN_SLIDES_KEY = 'xtron_keynote_hidden_slides';
  function getSlideVisKey(idx) {
    const s = slides[idx];
    return (s && s.dataset.title) ? s.dataset.title : `idx:${idx}`;
  }
  function loadHiddenSlides() {
    try {
      const raw = localStorage.getItem(HIDDEN_SLIDES_KEY);
      const arr = raw ? JSON.parse(raw) : [];
      return new Set(Array.isArray(arr) ? arr.map(String) : []);
    } catch (_) {
      return new Set();
    }
  }
  const hiddenSlideSet = loadHiddenSlides();
  function saveHiddenSlides() {
    try { localStorage.setItem(HIDDEN_SLIDES_KEY, JSON.stringify(Array.from(hiddenSlideSet))); } catch (_) {}
  }
  function isSlideHidden(idx) {
    return hiddenSlideSet.has(getSlideVisKey(idx));
  }
  function getVisibleSlideIndices() {
    const res = [];
    for (let i = 0; i < slides.length; i++) {
      if (!isSlideHidden(i)) res.push(i);
    }
    return res;
  }
  function syncHiddenSlidesUI() {
    const visCount = getVisibleSlideIndices().length;
    const summaryEl = document.getElementById('ovVisSummary');
    if (summaryEl) summaryEl.textContent = `표시 중 ${visCount} / ${slides.length}`;
    const showAllBtn = document.getElementById('ovShowAllBtn');
    if (showAllBtn) showAllBtn.disabled = (visCount === slides.length);
    if (overviewGrid) {
      Array.from(overviewGrid.children).forEach((el, i) => {
        const hidden = isSlideHidden(i);
        el.classList.toggle('is-hidden', hidden);
        const chk = el.querySelector('.ov-vis-chk');
        const lbl = el.querySelector('.ov-vis-lbl');
        if (chk) chk.checked = !hidden;
        if (lbl) lbl.textContent = hidden ? '미표시' : '표시';
      });
    }
    const showBtn = document.getElementById('vcVisShowBtn');
    const hideBtn = document.getElementById('vcVisHideBtn');
    if (showBtn && hideBtn) {
      const curHidden = isSlideHidden(currentIdx);
      showBtn.classList.toggle('active', !curHidden);
      hideBtn.classList.toggle('active', curHidden);
    }
  }
  function setSlideHidden(idx, hidden) {
    if (idx < 0 || idx >= slides.length) return false;
    if (hidden && !isSlideHidden(idx) && getVisibleSlideIndices().length <= 1) {
      return false; // Always keep at least 1 slide visible
    }
    const key = getSlideVisKey(idx);
    if (hidden) hiddenSlideSet.add(key);
    else hiddenSlideSet.delete(key);
    saveHiddenSlides();
    syncHiddenSlidesUI();
    renderState();
    return true;
  }
  document.getElementById('ovShowAllBtn')?.addEventListener('click', (e) => {
    e.stopPropagation();
    hiddenSlideSet.clear();
    saveHiddenSlides();
    syncHiddenSlidesUI();
    renderState();
  });

  // Overview grid
  slides.forEach((s, i) => {
    const item = document.createElement('div');
    item.className = 'overview-item';
    item.innerHTML = `<div class="ov-top-row"><div class="ov-num">${String(i + 1).padStart(2, '0')} · ${s.dataset.section || ''}</div><label class="ov-vis-toggle" title="발표 시 표시/미표시"><input type="checkbox" class="ov-vis-chk" checked><span class="ov-vis-lbl">표시</span></label></div><div class="ov-title">${s.dataset.title || ''}</div>`;
    const toggleWrap = item.querySelector('.ov-vis-toggle');
    const chk = item.querySelector('.ov-vis-chk');
    toggleWrap?.addEventListener('click', (e) => e.stopPropagation());
    chk?.addEventListener('change', (e) => {
      e.stopPropagation();
      const wantHidden = !chk.checked;
      if (!setSlideHidden(i, wantHidden)) {
        chk.checked = true;
      }
    });
    item.addEventListener('click', () => { goToSlide(i, 0); overviewModal.classList.remove('open'); });
    overviewGrid.appendChild(item);
  });
  syncHiddenSlidesUI();

  // ---------- S2: Blue Light-Speed Warp ----------
  const warpCanvas = document.getElementById('warpIntroCanvas');
  const warpCtx = warpCanvas ? warpCanvas.getContext('2d') : null;
  const warpLayoutEl = document.getElementById('warpFinalLayout');
  let warpAnim = null, warpStart = 0;
  const warpStars = Array.from({ length: 240 }, (_, i) => ({
    x: ((Math.sin(i * 12.9898) * 43758.5453) % 1) * 2.2,
    y: ((Math.cos(i * 78.233) * 43758.5453) % 1) * 2.2,
    z: (i / 240) * 0.95 + 0.05,
    sz: 1 + (i % 3) * 0.65
  }));
  function resizeWarp() {
    if (!warpCanvas) return;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    warpCanvas.width = Math.floor(window.innerWidth * dpr);
    warpCanvas.height = Math.floor(window.innerHeight * dpr);
    if (warpCtx) warpCtx.setTransform(dpr, 0, 0, dpr, 0, 0);
  }
  window.addEventListener('resize', resizeWarp);
  resizeWarp();

  function renderWarpFrame(now) {
    if (!warpCtx) return;
    const t = (now - warpStart) / 1000;
    const W = window.innerWidth, H = window.innerHeight, cx = W / 2, cy = H / 2;
    warpCtx.fillStyle = '#040812';
    warpCtx.fillRect(0, 0, W, H);
    const local = Math.min(1, t / 3.4);
    const speed = 0.008 + Math.pow(local, 1.9) * 0.085;
    for (const st of warpStars) {
      st.z -= speed;
      if (st.z <= 0.02) st.z = 1.0;
      const px = cx + (st.x / st.z) * W * 0.48, py = cy + (st.y / st.z) * H * 0.48;
      const pz = Math.min(1.0, st.z + speed * 3.2);
      const ox = cx + (st.x / pz) * W * 0.48, oy = cy + (st.y / pz) * H * 0.48;
      warpCtx.strokeStyle = 'rgba(56, 189, 248, 0.55)'; warpCtx.lineWidth = st.sz + 0.7;
      warpCtx.beginPath(); warpCtx.moveTo(ox, oy); warpCtx.lineTo(px, py); warpCtx.stroke();
      warpCtx.strokeStyle = 'rgba(224, 242, 254, 0.9)'; warpCtx.lineWidth = st.sz * 0.85;
      warpCtx.beginPath(); warpCtx.moveTo(ox, oy); warpCtx.lineTo(px, py); warpCtx.stroke();
    }
    const coreR = 6 + Math.pow(local, 2.1) * Math.max(W, H) * 0.78;
    const grad = warpCtx.createRadialGradient(cx, cy, 0, cx, cy, coreR);
    grad.addColorStop(0, '#ffffff');
    grad.addColorStop(0.18, 'rgba(186, 230, 253, 0.85)');
    grad.addColorStop(0.52, 'rgba(37, 130, 212, 0.42)');
    grad.addColorStop(1, 'rgba(4, 8, 18, 0)');
    warpCtx.fillStyle = grad;
    warpCtx.fillRect(0, 0, W, H);
    if (t >= 2.2 && warpLayoutEl && !warpLayoutEl.classList.contains('show')) warpLayoutEl.classList.add('show');
    if (t > 4.2) return;
    warpAnim = requestAnimationFrame(renderWarpFrame);
  }
  function startWarpIntro() { stopWarpIntro(); if (warpLayoutEl) warpLayoutEl.classList.remove('show'); warpStart = performance.now(); warpAnim = requestAnimationFrame(renderWarpFrame); }
  function stopWarpIntro() { if (warpAnim) { cancelAnimationFrame(warpAnim); warpAnim = null; } }
  document.getElementById('btnReplayWarp')?.addEventListener('click', (e) => { e.stopPropagation(); startWarpIntro(); });

  // ---------- S6: Smooth 1km/h Speedometer (1s Delay, Slow & Fast Modes) ----------
  let simRAF = null, simDelayTimer = null, simMode = 'slow', lastGear = 1;
  function speedToGear(spd) {
    if (spd < 6) return 1;
    if (spd < 10) return 2;
    if (spd < 14) return 3;
    if (spd < 18) return 4;
    if (spd < 21) return 5;
    return 6;
  }
  function startSpeedSim(mode = 'slow', delayMs = 950) {
    stopSpeedSim();
    simMode = mode;
    document.getElementById('btnSpeedSlow')?.classList.toggle('active-mode', mode === 'slow');
    document.getElementById('btnSpeedFast')?.classList.toggle('active-mode', mode === 'fast');

    const speedEl = document.getElementById('simSpeedVal');
    const gearEl = document.getElementById('simGearNum');
    const gaugePath = document.getElementById('gaugeFillPath');
    const chips = Array.from(document.querySelectorAll('#gearStrip .gear-chip'));

    const applyReadout = (val) => {
      const rounded = Math.round(val);
      const gear = speedToGear(rounded);
      if (speedEl) speedEl.textContent = rounded;
      if (gaugePath) gaugePath.style.strokeDashoffset = String(435 * (1 - Math.min(1, val / 26)));
      if (gearEl) {
        gearEl.textContent = `${gear}단`;
        if (gear !== lastGear) {
          KeynoteSFX.ecvtShift(gear);
          gearEl.classList.remove('pop'); void gearEl.offsetWidth; gearEl.classList.add('pop');
          setTimeout(() => gearEl.classList.remove('pop'), 220);
        }
      }
      chips.forEach(c => c.classList.toggle('active', Number(c.dataset.g) === gear));
      lastGear = gear;
    };

    lastGear = 1;
    applyReadout(0);

    simDelayTimer = setTimeout(() => {
      const upDur = mode === 'fast' ? 2750 : 4100;
      const holdDur = mode === 'fast' ? 750 : 1000;
      const downDur = mode === 'fast' ? 2650 : 3950;
      const total = upDur + holdDur + downDur;
      const t0 = performance.now();
      const loop = (now) => {
        const elap = now - t0;
        let spd = 0;
        if (elap < upDur) {
          const p = elap / upDur;
          spd = 25 * (p < 0.5 ? 2 * p * p : 1 - Math.pow(-2 * p + 2, 2) / 2);
        } else if (elap < upDur + holdDur) {
          spd = 25;
        } else if (elap < total) {
          const p = (elap - upDur - holdDur) / downDur;
          spd = 25 * (1 - (p < 0.5 ? 2 * p * p : 1 - Math.pow(-2 * p + 2, 2) / 2));
        } else {
          applyReadout(0);
          simRAF = null;
          return;
        }
        applyReadout(spd);
        simRAF = requestAnimationFrame(loop);
      };
      simRAF = requestAnimationFrame(loop);
    }, delayMs);
  }
  function stopSpeedSim() {
    if (simDelayTimer) { clearTimeout(simDelayTimer); simDelayTimer = null; }
    if (simRAF) { cancelAnimationFrame(simRAF); simRAF = null; }
    KeynoteSFX.stopEcvt();
  }
  document.getElementById('btnSpeedSlow')?.addEventListener('click', (e) => { e.stopPropagation(); startSpeedSim('slow', 150); });
  document.getElementById('btnSpeedFast')?.addEventListener('click', (e) => { e.stopPropagation(); startSpeedSim('fast', 150); });

  // ---------- S7: Slower Uphill Comparison (1.1s Delay) ----------
  let climbTimers = [];
  function startClimbOnce() {
    stopClimb();
    const m = document.getElementById('bikeManualAnim');
    const a = document.getElementById('bikeAutoAnim');
    if (!m || !a) return;
    m.classList.remove('run'); a.classList.remove('run');
    void m.getBoundingClientRect();
    climbTimers.push(setTimeout(() => m.classList.add('run'), 1100));
    climbTimers.push(setTimeout(() => a.classList.add('run'), 6500));
  }
  function stopClimb() { climbTimers.forEach(clearTimeout); climbTimers = []; }
  document.getElementById('btnReplayClimb')?.addEventListener('click', (e) => { e.stopPropagation(); startClimbOnce(); });

  // ---------- S10: Warranty Number-Only Smash Flash (Longer Anticipation) ----------
  let wTimers = [], wRAF = null;
  function startWarrantySmash() {
    stopWarrantySmash();
    const numEl = document.getElementById('wNumOnly');
    const sub = document.getElementById('warrantySubReveal');
    const fnEl = numEl?.closest('.slide')?.querySelector('.warranty-footnote');
    if (!numEl) return;
    if (sub) sub.classList.remove('show');
    if (fnEl) fnEl.classList.remove('show');
    numEl.classList.remove('tremble', 'flash-sm', 'flash-lg', 'glossy-future');
    numEl.textContent = '0km';

    wTimers.push(setTimeout(() => {
      const t0 = performance.now();
      const dur = 1650;
      const tick = (now) => {
        const p = Math.min(1, (now - t0) / dur);
        const eased = Math.pow(p, 2.25);
        numEl.textContent = `${Math.round(eased * 3000).toLocaleString()}km`;
        if (p < 1) wRAF = requestAnimationFrame(tick);
        else {
          // 1) Pause clearly at 3,000km
          wTimers.push(setTimeout(() => { numEl.classList.add('tremble'); }, 800));
          // 2) Shatter 3,000km -> 5,000km
          wTimers.push(setTimeout(() => {
            numEl.classList.remove('tremble');
            fireWarrantyShatter('sm');
            numEl.textContent = '5,000km';
            void numEl.offsetWidth;
            numEl.classList.add('flash-sm');
            KeynoteSFX.impact('5k', 0.48);
          }, 2200));
          // 3) Pause clearly at 5,000km
          wTimers.push(setTimeout(() => {
            numEl.classList.remove('flash-sm');
            numEl.classList.add('tremble');
          }, 3450));
          // 4) BIG Shatter 5,000km -> 10,000km
          wTimers.push(setTimeout(() => {
            numEl.classList.remove('tremble');
            fireWarrantyShatter('lg');
            numEl.textContent = '10,000km';
            void numEl.offsetWidth;
            numEl.classList.add('flash-lg');
            KeynoteSFX.impact('10k', 0.62);
          }, 5050));
          wTimers.push(setTimeout(() => {
            numEl.classList.remove('flash-lg');
            numEl.classList.add('glossy-future');
            if (sub) sub.classList.add('show');
            if (fnEl) fnEl.classList.add('show');
          }, 6050));
        }
      };
      wRAF = requestAnimationFrame(tick);
    }, 550));
  }
  function stopWarrantySmash() { if (wRAF) { cancelAnimationFrame(wRAF); wRAF = null; } wTimers.forEach(clearTimeout); wTimers = []; stopWarrantyShatter(); }

  // Shatter Burst (ported from intro-glossy-neon.html drawShatterBurst for 3,000 -> 5,000 -> 10,000km)
  let shatterRAF = null;
  function fireWarrantyShatter(tier = 'sm') {
    stopWarrantyShatter();
    const canvas = document.getElementById('warrantyShatterCanvas');
    const numEl = document.getElementById('wNumOnly');
    if (!canvas || !numEl) return;
    const rect = numEl.getBoundingClientRect();
    const cx = rect.width > 0 ? rect.left + rect.width * 0.5 : window.innerWidth * 0.5;
    const cy = rect.height > 0 ? rect.top + rect.height * 0.5 : window.innerHeight * 0.45;
    const spreadX = Math.max(240, rect.width * 0.85);
    const spreadY = Math.max(80, rect.height * 0.72);
    const isLg = tier === 'lg';
    const count = isLg ? 72 : 48;
    const dur = isLg ? 0.78 : 0.62;
    const bits = Array.from({ length: count }, (_, i) => {
      const r1 = Math.sin(i * 12.9898 + (isLg ? 7.1 : 1.3)) * 43758.5453;
      const r2 = Math.sin(i * 78.233 + (isLg ? 3.7 : 2.9)) * 43758.5453;
      const r3 = Math.sin(i * 39.425 + 5.1) * 43758.5453;
      const f1 = r1 - Math.floor(r1), f2 = r2 - Math.floor(r2), f3 = r3 - Math.floor(r3);
      return {
        x: (f1 - 0.5) * spreadX,
        y: (f2 - 0.5) * spreadY,
        vx: (f1 - 0.5) * (isLg ? 1280 : 960),
        vy: (f2 - 0.5) * (isLg ? 820 : 620) - (isLg ? 140 : 90),
        size: (isLg ? 9 : 7) + f3 * (isLg ? 22 : 16),
        rot: f1 * Math.PI * 2,
        vrot: (f2 - 0.5) * 12,
        sides: f3 > 0.48 ? 3 : 4,
        color: f3 > 0.36 ? (isLg ? '#38bdf8' : '#7dd3fc') : '#ffffff'
      };
    });
    const t0 = performance.now();
    const loop = (now) => {
      const info = sizeFxCanvas(canvas);
      if (!info) return;
      const { ctx: c, W, H } = info;
      const p = (now - t0) / (dur * 1000);
      c.clearRect(0, 0, W, H);
      if (p >= 1) { shatterRAF = null; return; }

      // Brief radial energy ring on shatter impact
      if (p < 0.55) {
        const rp = p / 0.55;
        const ease = 1 - Math.pow(1 - rp, 3);
        c.save();
        c.globalCompositeOperation = 'lighter';
        c.strokeStyle = isLg ? '#7dd3fc' : '#bae6fd';
        c.lineWidth = Math.max(1, (isLg ? 5 : 3.5) * (1 - rp));
        c.globalAlpha = Math.sin(rp * Math.PI) * (isLg ? 0.5 : 0.35);
        c.beginPath(); c.arc(cx, cy, 50 + ease * (isLg ? 380 : 260), 0, Math.PI * 2); c.stroke();
        c.restore();
      }

      // Flying polygonal glass shards with gravity + rotation
      c.save();
      c.translate(cx, cy);
      for (const b of bits) {
        const px = b.x + b.vx * p;
        const py = b.y + b.vy * p + 420 * p * p;
        c.save();
        c.translate(px, py);
        c.rotate(b.rot + b.vrot * p);
        c.globalAlpha = Math.max(0, (1 - p) * 0.92);
        c.fillStyle = b.color;
        c.beginPath();
        for (let s = 0; s < b.sides; s++) {
          const ang = (s / b.sides) * Math.PI * 2;
          const x1 = Math.cos(ang) * b.size, y1 = Math.sin(ang) * b.size;
          if (s === 0) c.moveTo(x1, y1); else c.lineTo(x1, y1);
        }
        c.closePath();
        c.fill();
        c.restore();
      }
      c.restore();

      shatterRAF = requestAnimationFrame(loop);
    };
    shatterRAF = requestAnimationFrame(loop);
  }
  function stopWarrantyShatter() {
    if (shatterRAF) { cancelAnimationFrame(shatterRAF); shatterRAF = null; }
    const canvas = document.getElementById('warrantyShatterCanvas');
    if (canvas) { const c = canvas.getContext('2d'); c && c.clearRect(0, 0, canvas.width, canvas.height); }
  }
  function resetWarrantyUI() {
    stopWarrantySmash();
    const numEl = document.getElementById('wNumOnly');
    const sub = document.getElementById('warrantySubReveal');
    if (sub) sub.classList.remove('show');
    if (numEl) {
      numEl.classList.remove('tremble', 'flash-sm', 'flash-lg', 'glossy-future');
      numEl.textContent = '0km';
    }
  }
  document.getElementById('btnReplayWarranty')?.addEventListener('click', (e) => { e.stopPropagation(); startWarrantySmash(); });

  // ---------- Intro-Inspired Visual Effects Engine (from intro-glossy-neon.html) ----------
  function sizeFxCanvas(canvas) {
    if (!canvas) return null;
    const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
    const w = window.innerWidth, h = window.innerHeight;
    if (canvas.width !== Math.floor(w * dpr) || canvas.height !== Math.floor(h * dpr)) {
      canvas.width = Math.floor(w * dpr);
      canvas.height = Math.floor(h * dpr);
    }
    const c = canvas.getContext('2d');
    c.setTransform(dpr, 0, 0, dpr, 0, 0);
    return { ctx: c, W: w, H: h };
  }

  // 1) Warranty Blurry Plasma Mist + Gentle Floating Bokeh (inspired by intro plasmaWisps)
  let warrantyFxRAF = null;
  const warrantyWisps = Array.from({ length: 8 }, (_, i) => ({
    ax: (i % 2 === 0 ? 0.16 : 0.84) + ((i % 4) - 1.5) * 0.08,
    ay: 0.22 + ((i * 0.27) % 0.62),
    dx: 0.06 + (i % 3) * 0.025,
    dy: 0.05 + ((i + 1) % 3) * 0.02,
    fx: 0.22 + (i % 4) * 0.07,
    fy: 0.18 + ((i + 2) % 4) * 0.06,
    ph: i * 1.15,
    rad: 220 + (i % 3) * 95,
    color: i % 3 === 0 ? '139, 92, 246' : (i % 3 === 1 ? '56, 189, 248' : '37, 99, 235')
  }));
  const warrantyDots = Array.from({ length: 22 }, (_, i) => ({
    x: ((i * 0.6180339) % 1),
    y: ((i * 0.381966) % 1),
    vx: ((i % 2 === 0 ? 1 : -1) * (0.008 + (i % 5) * 0.004)),
    vy: -(0.012 + (i % 4) * 0.005),
    r: 6 + (i % 4) * 4,
    ph: i * 0.9
  }));
  function startWarrantyBgFx() {
    stopWarrantyBgFx();
    const canvas = document.getElementById('warrantyBgFxCanvas');
    if (!canvas) return;
    const t0 = performance.now();
    const loop = (now) => {
      const info = sizeFxCanvas(canvas);
      if (!info) return;
      const { ctx: c, W, H } = info;
      const t = (now - t0) / 1000;
      c.clearRect(0, 0, W, H);
      c.globalCompositeOperation = 'lighter';
      for (const w of warrantyWisps) {
        const px = (w.ax + Math.sin(t * w.fx + w.ph) * w.dx) * W;
        const py = (w.ay + Math.cos(t * w.fy + w.ph) * w.dy) * H;
        const r = w.rad * (W / 1440);
        const g = c.createRadialGradient(px, py, 0, px, py, r);
        g.addColorStop(0, `rgba(${w.color}, 0.36)`);
        g.addColorStop(0.55, `rgba(${w.color}, 0.14)`);
        g.addColorStop(1, `rgba(${w.color}, 0)`);
        c.fillStyle = g;
        c.beginPath(); c.arc(px, py, r, 0, Math.PI * 2); c.fill();
      }
      for (const d of warrantyDots) {
        const px = (((d.x + t * d.vx) % 1) + 1) % 1 * W;
        const py = (((d.y + t * d.vy) % 1) + 1) % 1 * H;
        const pulse = 0.45 + 0.55 * Math.sin(t * 1.4 + d.ph);
        const g = c.createRadialGradient(px, py, 0, px, py, d.r * 2.2);
        g.addColorStop(0, `rgba(224, 242, 254, ${0.42 * pulse})`);
        g.addColorStop(0.5, `rgba(56, 189, 248, ${0.18 * pulse})`);
        g.addColorStop(1, 'rgba(56, 189, 248, 0)');
        c.fillStyle = g;
        c.beginPath(); c.arc(px, py, d.r * 2.2, 0, Math.PI * 2); c.fill();
      }
      warrantyFxRAF = requestAnimationFrame(loop);
    };
    warrantyFxRAF = requestAnimationFrame(loop);
  }
  function stopWarrantyBgFx() {
    if (warrantyFxRAF) { cancelAnimationFrame(warrantyFxRAF); warrantyFxRAF = null; }
    const canvas = document.getElementById('warrantyBgFxCanvas');
    if (canvas) { const c = canvas.getContext('2d'); c && c.clearRect(0, 0, canvas.width, canvas.height); }
  }

  // 2) MAX 3/3 Step: Subtle One-Shot Soft Bokeh Burst when 4 -> 6 pops (stops automatically)
  let maxFxRAF = null;
  const maxEmbers = Array.from({ length: 20 }, (_, i) => ({
    ang: (i / 20) * Math.PI * 2 + (i % 3) * 0.14,
    spd: 0.42 + (i % 4) * 0.14,
    sz: 2.4 + (i % 3) * 1.8,
    hue: i % 2 === 0 ? '56, 189, 248' : '116, 204, 71'
  }));
  function getMaxNumCenter(canvas) {
    const cRect = canvas.getBoundingClientRect();
    const box = document.getElementById('maxNumBox');
    if (box) {
      const bRect = box.getBoundingClientRect();
      if (bRect.width > 0 && bRect.height > 0 && cRect.width > 0 && cRect.height > 0) {
        return {
          cx: (bRect.left + bRect.width * 0.5) - cRect.left,
          cy: (bRect.top + bRect.height * 0.5) - cRect.top,
          scale: Math.max(0.65, Math.min(2.2, bRect.height / 76))
        };
      }
    }
    return { cx: cRect.width * 0.5, cy: cRect.height * 0.22, scale: 1 };
  }
  function fireMaxIntroFx() {
    stopMaxIntroFx();
    const canvas = document.getElementById('maxFxCanvas');
    if (!canvas) return;
    const t0 = performance.now();
    const loop = (now) => {
      const info = sizeFxCanvas(canvas);
      if (!info) return;
      const { ctx: c, W, H } = info;
      const t = (now - t0) / 1000;
      c.clearRect(0, 0, W, H);

      const { cx, cy, scale } = getMaxNumCenter(canvas);
      const popT = t - 1.55;
      // Stop cleanly after 1.85s one-shot burst completes
      if (popT > 1.85) {
        maxFxRAF = null;
        return;
      }

      c.globalCompositeOperation = 'lighter';
      if (popT < 0) {
        // Subtle building focus glow directly behind trembling "4"
        const build = Math.min(1, Math.max(0, t / 1.55));
        const pulse = 0.72 + 0.28 * Math.sin(t * 24);
        const preR = (42 + build * 68) * scale;
        const preGlow = c.createRadialGradient(cx, cy, 0, cx, cy, preR);
        preGlow.addColorStop(0, `rgba(186, 230, 253, ${0.18 * build * pulse})`);
        preGlow.addColorStop(0.55, `rgba(56, 189, 248, ${0.10 * build * pulse})`);
        preGlow.addColorStop(1, 'rgba(56, 189, 248, 0)');
        c.fillStyle = preGlow;
        c.beginPath(); c.arc(cx, cy, preR, 0, Math.PI * 2); c.fill();
      } else {
        const p = Math.min(1, popT / 1.85);
        const ease = 1 - Math.pow(1 - p, 3);
        const fade = Math.max(0, 1 - p) * (1 - p);

        // Soft circular ambient flash centered directly on "6"
        const glowR = (70 + ease * 240) * scale;
        const glow = c.createRadialGradient(cx, cy, 0, cx, cy, glowR);
        glow.addColorStop(0, `rgba(224, 242, 254, ${0.34 * fade})`);
        glow.addColorStop(0.45, `rgba(56, 189, 248, ${0.16 * fade})`);
        glow.addColorStop(1, 'rgba(56, 189, 248, 0)');
        c.fillStyle = glow;
        c.beginPath(); c.arc(cx, cy, glowR, 0, Math.PI * 2); c.fill();

        // Subtle dispersing bokeh dust radiating from "6" (one-shot)
        for (const e of maxEmbers) {
          const dist = ease * Math.min(W, H) * 0.28 * scale * (0.65 + e.spd * 0.5);
          const px = cx + Math.cos(e.ang) * dist * 1.25;
          const py = cy + Math.sin(e.ang) * dist * 0.78;
          const r = e.sz * (1.9 + 0.6 * scale);
          const g = c.createRadialGradient(px, py, 0, px, py, r);
          g.addColorStop(0, `rgba(255, 255, 255, ${0.65 * fade})`);
          g.addColorStop(0.45, `rgba(${e.hue}, ${0.36 * fade})`);
          g.addColorStop(1, `rgba(${e.hue}, 0)`);
          c.fillStyle = g;
          c.beginPath(); c.arc(px, py, r, 0, Math.PI * 2); c.fill();
        }
      }

      maxFxRAF = requestAnimationFrame(loop);
    };
    maxFxRAF = requestAnimationFrame(loop);
  }
  function stopMaxIntroFx() {
    if (maxFxRAF) { cancelAnimationFrame(maxFxRAF); maxFxRAF = null; }
    const canvas = document.getElementById('maxFxCanvas');
    if (canvas) { const c = canvas.getContext('2d'); c && c.clearRect(0, 0, canvas.width, canvas.height); }
  }

  // 3) Urban 15Ah -> 20Ah: High-Speed Energy Streaks + Bokeh Burst (inspired by intro speedLines & diagArrows)
  let urbanFxRAF = null;
  const urbanStreaks = Array.from({ length: 26 }, (_, i) => ({
    y: 0.14 + (i / 26) * 0.42,
    len: 180 + (i % 5) * 90,
    spd: 1500 + (i % 4) * 520,
    delay: (i % 7) * 0.045,
    w: 1.6 + (i % 3) * 1.4,
    col: i % 3 === 0 ? '255, 255, 255' : (i % 3 === 1 ? '56, 189, 248' : '34, 211, 238')
  }));
  const urbanSparks = Array.from({ length: 28 }, (_, i) => ({
    ang: (i / 28) * Math.PI * 2,
    spd: 240 + (i % 5) * 120,
    sz: 3 + (i % 4) * 2
  }));
  function fireUrbanIntroFx() {
    stopUrbanIntroFx();
    const canvas = document.getElementById('urbanFxCanvas');
    if (!canvas) return;
    const t0 = performance.now();
    const loop = (now) => {
      const info = sizeFxCanvas(canvas);
      if (!info) return;
      const { ctx: c, W, H } = info;
      const t = (now - t0) / 1000;
      c.clearRect(0, 0, W, H);
      if (t > 2.6) { urbanFxRAF = null; return; }
      c.globalCompositeOperation = 'lighter';
      const bx = W * 0.5, by = H * 0.28;

      // Fast left-to-right neon speed streaks matching 20Ah punch-through
      for (const s of urbanStreaks) {
        const lt = t - s.delay;
        if (lt < 0 || lt > 1.25) continue;
        const x = -s.len + lt * s.spd;
        const y = s.y * H;
        const fade = Math.sin(Math.min(1, lt / 1.25) * Math.PI);
        const lg = c.createLinearGradient(x, y, x + s.len, y);
        lg.addColorStop(0, `rgba(${s.col}, 0)`);
        lg.addColorStop(0.75, `rgba(${s.col}, ${0.55 * fade})`);
        lg.addColorStop(1, `rgba(255, 255, 255, ${0.85 * fade})`);
        c.strokeStyle = lg;
        c.lineWidth = s.w;
        c.beginPath(); c.moveTo(x, y); c.lineTo(x + s.len, y); c.stroke();
      }

      // Radiant bokeh spark burst behind 20Ah badge
      const bp = Math.min(1, t / 1.4);
      const ease = 1 - Math.pow(1 - bp, 3);
      const bFade = Math.max(0, 1 - t / 2.2);
      const glow = c.createRadialGradient(bx, by, 0, bx, by, 260 * ease + 60);
      glow.addColorStop(0, `rgba(186, 230, 253, ${0.42 * bFade})`);
      glow.addColorStop(0.45, `rgba(56, 189, 248, ${0.22 * bFade})`);
      glow.addColorStop(1, 'rgba(56, 189, 248, 0)');
      c.fillStyle = glow;
      c.beginPath(); c.arc(bx, by, 260 * ease + 60, 0, Math.PI * 2); c.fill();

      for (const sp of urbanSparks) {
        const px = bx + Math.cos(sp.ang) * sp.spd * ease * 1.3;
        const py = by + Math.sin(sp.ang) * sp.spd * ease * 0.6;
        const sg = c.createRadialGradient(px, py, 0, px, py, sp.sz * 2.4);
        sg.addColorStop(0, `rgba(255, 255, 255, ${0.8 * bFade})`);
        sg.addColorStop(0.5, `rgba(56, 189, 248, ${0.45 * bFade})`);
        sg.addColorStop(1, 'rgba(56, 189, 248, 0)');
        c.fillStyle = sg;
        c.beginPath(); c.arc(px, py, sp.sz * 2.4, 0, Math.PI * 2); c.fill();
      }

      urbanFxRAF = requestAnimationFrame(loop);
    };
    urbanFxRAF = requestAnimationFrame(loop);
  }
  function stopUrbanIntroFx() {
    if (urbanFxRAF) { cancelAnimationFrame(urbanFxRAF); urbanFxRAF = null; }
    const canvas = document.getElementById('urbanFxCanvas');
    if (canvas) { const c = canvas.getContext('2d'); c && c.clearRect(0, 0, canvas.width, canvas.height); }
  }

  // 4) Partnership +100만원 One-Shot Subtle Highlight Glow & Rising Bokeh (stops automatically)
  let partnerFxRAF = null;
  const partnerSparks = Array.from({ length: 22 }, (_, i) => ({
    ang: (i / 22) * Math.PI * 2 + (i % 3) * 0.12,
    spd: 90 + (i % 5) * 48,
    rise: 24 + (i % 4) * 18,
    sz: 2.2 + (i % 3) * 1.7,
    col: i % 3 === 0 ? '253, 224, 71' : (i % 3 === 1 ? '56, 189, 248' : '255, 255, 255')
  }));
  function firePartnerBonusFx() {
    stopPartnerBonusFx();
    const canvas = document.getElementById('partnerFxCanvas');
    const numEl = document.getElementById('partnerBonusNum');
    if (!canvas || !numEl) return;
    const rect = numEl.getBoundingClientRect();
    const cx = rect.width > 0 ? rect.left + rect.width * 0.5 : window.innerWidth * 0.68;
    const cy = rect.height > 0 ? rect.top + rect.height * 0.5 : window.innerHeight * 0.64;
    const t0 = performance.now();
    const loop = (now) => {
      const info = sizeFxCanvas(canvas);
      if (!info) return;
      const { ctx: c, W, H } = info;
      const t = (now - t0) / 1000;
      c.clearRect(0, 0, W, H);
      if (t > 1.85) { partnerFxRAF = null; return; }

      c.globalCompositeOperation = 'lighter';
      const p = Math.min(1, t / 1.85);
      const ease = 1 - Math.pow(1 - p, 3);
      const fade = Math.max(0, 1 - p) * (1 - p);

      // Soft ambient glow behind "+100만 원"
      const rad = 70 + ease * 210;
      const g = c.createRadialGradient(cx, cy, 0, cx, cy, rad);
      g.addColorStop(0, `rgba(254, 240, 138, ${0.26 * fade})`);
      g.addColorStop(0.42, `rgba(56, 189, 248, ${0.18 * fade})`);
      g.addColorStop(1, 'rgba(56, 189, 248, 0)');
      c.fillStyle = g;
      c.beginPath(); c.arc(cx, cy, rad, 0, Math.PI * 2); c.fill();

      // Gentle dispersing champagne/cyan bokeh sparkles (one-shot)
      for (const sp of partnerSparks) {
        const px = cx + Math.cos(sp.ang) * sp.spd * ease * 1.35;
        const py = cy + Math.sin(sp.ang) * sp.spd * ease * 0.62 - sp.rise * ease;
        const sg = c.createRadialGradient(px, py, 0, px, py, sp.sz * 2.5);
        sg.addColorStop(0, `rgba(255, 255, 255, ${0.72 * fade})`);
        sg.addColorStop(0.45, `rgba(${sp.col}, ${0.44 * fade})`);
        sg.addColorStop(1, `rgba(${sp.col}, 0)`);
        c.fillStyle = sg;
        c.beginPath(); c.arc(px, py, sp.sz * 2.5, 0, Math.PI * 2); c.fill();
      }
      partnerFxRAF = requestAnimationFrame(loop);
    };
    partnerFxRAF = requestAnimationFrame(loop);
  }
  function stopPartnerBonusFx() {
    if (partnerFxRAF) { cancelAnimationFrame(partnerFxRAF); partnerFxRAF = null; }
    const canvas = document.getElementById('partnerFxCanvas');
    if (canvas) { const c = canvas.getContext('2d'); c && c.clearRect(0, 0, canvas.width, canvas.height); }
  }

  // 5) PRO S Auto Crossfade Replay Helper
  function restartCuesAuto(slideEl) {
    if (!slideEl) return;
    slideEl.classList.remove('cues-playing');
    void slideEl.offsetWidth;
    slideEl.classList.add('cues-playing');
  }

  // ---------- Partnership Bonus Count-Up (+0만 원 -> +100만 원 Glossy + Subtle Pop & Bokeh) ----------
  let bonusRAF = null, bonusTimer = null;
  function startBonusCount(delayMs = 120) {
    stopBonusCount();
    const el = document.getElementById('partnerBonusNum');
    if (!el) return;
    el.classList.remove('glossy-future', 'bonus-pop');
    el.textContent = '+0만 원';
    bonusTimer = setTimeout(() => {
      const t0 = performance.now();
      const dur = 1250;
      const tick = (now) => {
        const p = Math.min(1, (now - t0) / dur);
        const eased = 1 - Math.pow(1 - p, 3);
        el.textContent = `+${Math.round(eased * 100)}만 원`;
        if (p < 1) bonusRAF = requestAnimationFrame(tick);
        else {
          el.textContent = '+100만 원';
          el.classList.add('glossy-future');
          void el.offsetWidth;
          el.classList.add('bonus-pop');
          firePartnerBonusFx();
          bonusRAF = null;
        }
      };
      bonusRAF = requestAnimationFrame(tick);
    }, delayMs);
  }
  function stopBonusCount() {
    if (bonusTimer) { clearTimeout(bonusTimer); bonusTimer = null; }
    if (bonusRAF) { cancelAnimationFrame(bonusRAF); bonusRAF = null; }
    stopPartnerBonusFx();
  }
  document.getElementById('btnReplayBonus')?.addEventListener('click', (e) => { e.stopPropagation(); startBonusCount(); });

  // ---------- S14: MAX 4 (Slow Tremble) → 6 ----------
  let maxTimer = null;
  function updateMaxNum(step) {
    const box = document.getElementById('maxNumBox');
    if (!box) return;
    if (maxTimer) { clearTimeout(maxTimer); maxTimer = null; }
    box.classList.remove('shaking', 'pop-six');
    if (step < 2) {
      box.textContent = '4';
    } else {
      box.textContent = '4';
      box.classList.add('shaking');
      maxTimer = setTimeout(() => {
        box.classList.remove('shaking');
        box.textContent = '6';
        void box.offsetWidth;
        box.classList.add('pop-six');
        KeynoteSFX.impact('max6', 0.56);
      }, 1550);
    }
  }

  // ---------- Confetti + Continuous Fireworks Engine ----------
  const confettiCanvas = document.getElementById('confettiCanvas');
  const ctx = confettiCanvas ? confettiCanvas.getContext('2d') : null;
  let confettiParticles = [], fireworkParticles = [], fireworkRockets = [];
  let confettiAnim = null, fireworkActiveTier = null, fireworkNextLaunch = 0;
  function resizeCanvas() { if (!confettiCanvas) return; confettiCanvas.width = window.innerWidth; confettiCanvas.height = window.innerHeight; }
  window.addEventListener('resize', resizeCanvas);
  resizeCanvas();

  function getTierPalette(tier) {
    if (tier === 'gold') return ['#fde047', '#fbbf24', '#ffffff', '#f59e0b', '#fef08a', '#fb923c'];
    if (tier === 'green') return ['#74cc47', '#34d399', '#ffffff', '#22d3ee', '#bbf7d0'];
    return ['#38bdf8', '#248ab8', '#ffffff', '#7dd3fc', '#74cc47'];
  }

  function spawnFireworkBurst(x, y, tier, power = 1) {
    const colors = getTierPalette(tier);
    const primary = colors[Math.floor(Math.random() * colors.length)];
    const secondary = colors[Math.floor(Math.random() * colors.length)];
    const count = Math.round((tier === 'gold' ? 68 : (tier === 'green' ? 50 : 42)) * power);
    const ringStyle = Math.random() < 0.35;
    for (let i = 0; i < count; i++) {
      const ang = ringStyle
        ? (i / count) * Math.PI * 2 + (Math.random() - 0.5) * 0.08
        : Math.random() * Math.PI * 2;
      const spd = ringStyle
        ? (3.6 + Math.random() * 1.4) * power
        : (1.8 + Math.pow(Math.random(), 0.7) * 5.2) * power;
      fireworkParticles.push({
        x, y,
        px: x, py: y,
        vx: Math.cos(ang) * spd,
        vy: Math.sin(ang) * spd,
        size: (tier === 'gold' ? 2.4 : 2.0) + Math.random() * 1.9,
        color: i % 3 === 0 ? '#ffffff' : (i % 2 === 0 ? primary : secondary),
        life: 1,
        decay: 0.011 + Math.random() * 0.009
      });
    }
    // Add a few twinkling inner sparks
    const coreCount = Math.round(14 * power);
    for (let i = 0; i < coreCount; i++) {
      const ang = Math.random() * Math.PI * 2;
      const spd = Math.random() * 2.2 * power;
      fireworkParticles.push({
        x, y, px: x, py: y,
        vx: Math.cos(ang) * spd,
        vy: Math.sin(ang) * spd,
        size: 1.6 + Math.random() * 1.4,
        color: '#ffffff',
        life: 0.9,
        decay: 0.018 + Math.random() * 0.012
      });
    }
  }

  function launchFireworkRocket(tier) {
    const W = window.innerWidth, H = window.innerHeight;
    // Prefer outer bands (left, right, upper) so center "축하드립니다!" stays crystal clear
    const zone = Math.random();
    let tx;
    if (zone < 0.38) tx = W * (0.08 + Math.random() * 0.24);
    else if (zone < 0.76) tx = W * (0.68 + Math.random() * 0.24);
    else tx = W * (0.28 + Math.random() * 0.44);
    const ty = zone >= 0.76 ? H * (0.10 + Math.random() * 0.16) : H * (0.14 + Math.random() * 0.36);
    const sx = tx + (Math.random() - 0.5) * 90;
    const sy = H + 12;
    const colors = getTierPalette(tier);
    const frames = 28 + Math.random() * 16;
    fireworkRockets.push({
      x: sx, y: sy, px: sx, py: sy,
      vx: (tx - sx) / frames,
      vy: (ty - sy) / frames,
      targetY: ty,
      color: colors[Math.floor(Math.random() * colors.length)],
      power: tier === 'gold' ? (0.95 + Math.random() * 0.45) : (0.78 + Math.random() * 0.32),
      tier
    });
  }

  function fireConfetti(tier) {
    if (!ctx) return;
    fireworkActiveTier = tier;
    fireworkNextLaunch = performance.now() + 260;

    // Initial celebratory confetti burst
    const count = tier === 'gold' ? 260 : (tier === 'green' ? 140 : 95);
    const colors = getTierPalette(tier);
    confettiParticles = Array.from({ length: count }, () => {
      const ang = Math.random() * Math.PI * 2;
      const spd = (tier === 'gold' ? 6.5 : 4) + Math.random() * (tier === 'gold' ? 15 : 9);
      return {
        x: window.innerWidth * (tier === 'gold' ? (0.25 + Math.random() * 0.5) : 0.5),
        y: window.innerHeight * 0.48,
        vx: Math.cos(ang) * spd, vy: Math.sin(ang) * spd - (tier === 'gold' ? 8 : 5),
        size: 6 + Math.random() * (tier === 'gold' ? 11 : 7),
        color: colors[Math.floor(Math.random() * colors.length)],
        rot: Math.random() * 360, vrot: (Math.random() - 0.5) * 14, life: 1
      };
    });

    // Kick off immediate side fireworks on reveal
    spawnFireworkBurst(window.innerWidth * 0.18, window.innerHeight * 0.28, tier, tier === 'gold' ? 1.15 : 0.9);
    spawnFireworkBurst(window.innerWidth * 0.82, window.innerHeight * 0.28, tier, tier === 'gold' ? 1.15 : 0.9);

    if (confettiAnim) cancelAnimationFrame(confettiAnim);
    const loop = (now) => {
      if (!fireworkActiveTier && confettiParticles.length === 0 && fireworkParticles.length === 0 && fireworkRockets.length === 0) {
        ctx.clearRect(0, 0, confettiCanvas.width, confettiCanvas.height);
        confettiAnim = null;
        return;
      }

      // Continuously launch background fireworks while on the raffle winner screen
      if (fireworkActiveTier && now >= fireworkNextLaunch) {
        const t = fireworkActiveTier;
        const burstCount = t === 'gold' ? (Math.random() < 0.55 ? 2 : 1) : (Math.random() < 0.35 ? 2 : 1);
        for (let b = 0; b < burstCount; b++) launchFireworkRocket(t);
        const minGap = t === 'gold' ? 420 : (t === 'green' ? 620 : 760);
        const maxGap = t === 'gold' ? 820 : (t === 'green' ? 1050 : 1280);
        fireworkNextLaunch = now + minGap + Math.random() * (maxGap - minGap);
      }

      ctx.clearRect(0, 0, confettiCanvas.width, confettiCanvas.height);

      // Update & draw confetti
      const nextConfetti = [];
      for (const p of confettiParticles) {
        p.x += p.vx; p.y += p.vy; p.vy += 0.25; p.vx *= 0.99; p.rot += p.vrot; p.life -= 0.007;
        if (p.life > 0) {
          nextConfetti.push(p);
          ctx.save(); ctx.globalAlpha = Math.max(0, p.life);
          ctx.translate(p.x, p.y); ctx.rotate((p.rot * Math.PI) / 180);
          ctx.fillStyle = p.color; ctx.fillRect(-p.size / 2, -p.size / 3, p.size, p.size * 0.65); ctx.restore();
        }
      }
      confettiParticles = nextConfetti;

      // Update & draw rising firework rockets
      ctx.save();
      ctx.globalCompositeOperation = 'lighter';
      const nextRockets = [];
      for (const r of fireworkRockets) {
        r.px = r.x; r.py = r.y;
        r.x += r.vx; r.y += r.vy;
        if (r.y <= r.targetY) {
          spawnFireworkBurst(r.x, r.y, r.tier, r.power);
        } else {
          nextRockets.push(r);
          ctx.strokeStyle = r.color;
          ctx.globalAlpha = 0.72;
          ctx.lineWidth = 2.6;
          ctx.beginPath();
          ctx.moveTo(r.px, r.py);
          ctx.lineTo(r.x, r.y);
          ctx.stroke();
        }
      }
      fireworkRockets = nextRockets;

      // Update & draw bursting firework sparks (capped for smooth 60fps)
      if (fireworkParticles.length > 900) fireworkParticles.splice(0, fireworkParticles.length - 900);
      const nextSparks = [];
      for (const s of fireworkParticles) {
        s.px = s.x; s.py = s.y;
        s.x += s.vx; s.y += s.vy;
        s.vx *= 0.968; s.vy = s.vy * 0.968 + 0.075;
        s.life -= s.decay;
        if (s.life > 0) {
          nextSparks.push(s);
          ctx.globalAlpha = Math.max(0, s.life * 0.78);
          ctx.strokeStyle = s.color;
          ctx.lineWidth = s.size;
          ctx.lineCap = 'round';
          ctx.beginPath();
          ctx.moveTo(s.px, s.py);
          ctx.lineTo(s.x, s.y);
          ctx.stroke();
        }
      }
      fireworkParticles = nextSparks;
      ctx.restore();

      confettiAnim = requestAnimationFrame(loop);
    };
    confettiAnim = requestAnimationFrame(loop);
  }
  function clearConfetti() {
    fireworkActiveTier = null;
    confettiParticles = [];
    fireworkParticles = [];
    fireworkRockets = [];
    if (confettiAnim) { cancelAnimationFrame(confettiAnim); confettiAnim = null; }
    if (ctx) ctx.clearRect(0, 0, confettiCanvas.width, confettiCanvas.height);
  }

  // ---------- Per-Slide Step UI ----------
  function updateStepEffects(active, step) {
    // S3 History Scenes
    const hScenes = active.querySelectorAll('.history-scene');
    if (hScenes.length) {
      hScenes.forEach(sc => sc.classList.toggle('show', Number(sc.dataset.hstep) === step));
    }

    // S5 Speed Auto-Shift (Step 0 ready at 0 km/h -> Step 1 play on Next click)
    if (active.querySelector('#simSpeedVal')) {
      if (step === 1) startSpeedSim('slow', 120);
      else {
        stopSpeedSim();
        const sEl = document.getElementById('simSpeedVal');
        const gEl = document.getElementById('simGearNum');
        const gp = document.getElementById('gaugeFillPath');
        if (sEl) sEl.textContent = '0';
        if (gEl) gEl.textContent = '1단';
        if (gp) gp.style.strokeDashoffset = '435';
        document.querySelectorAll('#gearStrip .gear-chip').forEach(c => c.classList.toggle('active', Number(c.dataset.g) === 1));
      }
    }

    // Warranty 2-Step (Step 0 wait at 0km -> Step 1 count up on Next click)
    if (active.querySelector('#wNumOnly')) {
      if (step === 1) startWarrantySmash();
      else resetWarrantyUI();
    }

    // MAX 4 -> 6 + Intro Light Scatter FX on 3/3 step
    if (active.querySelector('#maxNumBox')) {
      updateMaxNum(step);
      if (step === 2) fireMaxIntroFx();
      else stopMaxIntroFx();
    }

    // Urban 15Ah -> 20Ah Intro Energy Streak FX on 2/3 step
    if (active.querySelector('#urbanFxCanvas')) {
      if (step === 1) fireUrbanIntroFx();
      else stopUrbanIntroFx();
    }

    // S23 Xenie Mobile + PC Dual Screens
    const scrs = active.querySelectorAll('.phone-screen-img, .pc-screen-img');
    if (scrs.length) {
      scrs.forEach(img => img.classList.toggle('active-scr', Number(img.dataset.scr) === step));
      active.querySelectorAll('#phoneDots .phone-dot').forEach((d, i) => d.classList.toggle('on', i === step));
    }

    // S28 Partnership Bonus Count-Up (Step 0 blank -> Step 1 count up)
    if (active.querySelector('#partnerBonusNum')) {
      if (step === 1) startBonusCount(120);
      else {
        stopBonusCount();
        const bEl = document.getElementById('partnerBonusNum');
        if (bEl) { bEl.classList.remove('glossy-future'); bEl.textContent = '+0만 원'; }
      }
    }

    // S27-S29 Raffle Confetti
    if (active.classList.contains('raffle-slide')) {
      if (step === 2) fireConfetti(active.classList.contains('raffle-gold') ? 'gold' : (active.classList.contains('raffle-green') ? 'green' : 'blue'));
      else clearConfetti();
    } else clearConfetti();
  }

  // ---------- Final Slide Ending BGM (Opening music without SFX, fade-in & natural end) ----------
  const endingBgmAudio = new Audio('intro-videos/v2_bgm_81s.wav');
  endingBgmAudio.preload = 'auto';
  endingBgmAudio.loop = false;
  let endingBgmFadeRAF = null, endingBgmDelayTimer = null;
  function getEndingBgmTargetVol() {
    const base = (typeof neonMuted !== 'undefined' && neonMuted) ? 0 : ((typeof neonVol === 'number' ? neonVol : 0.9) * (typeof neonBgmVol === 'number' ? neonBgmVol : 0.78));
    return Math.max(0, Math.min(1, base));
  }
  function stopEndingBgm() {
    if (endingBgmDelayTimer) { clearTimeout(endingBgmDelayTimer); endingBgmDelayTimer = null; }
    if (endingBgmFadeRAF) { cancelAnimationFrame(endingBgmFadeRAF); endingBgmFadeRAF = null; }
    try { endingBgmAudio.pause(); endingBgmAudio.currentTime = 0; } catch (_) {}
  }
  function isEndingBgmSlide(idx) {
    return slides[idx]?.dataset.title === '10년 감사 · FUTURE RIDE';
  }
  function startEndingBgmFadeIn(delayMs = 3000) {
    stopEndingBgm();
    endingBgmAudio.volume = 0;
    try { endingBgmAudio.currentTime = 0; } catch (_) {}
    endingBgmDelayTimer = setTimeout(() => {
      endingBgmDelayTimer = null;
      if (!isEndingBgmSlide(currentIdx)) return;
      const playPromise = endingBgmAudio.play();
      if (playPromise && typeof playPromise.catch === 'function') playPromise.catch(() => {});
      const t0 = performance.now();
      const fadeInMs = 2400;
      const fadeOutSec = 2.6;
      const tick = (now) => {
        if (!isEndingBgmSlide(currentIdx) || endingBgmAudio.paused || endingBgmAudio.ended) {
          endingBgmFadeRAF = null;
          return;
        }
        const target = getEndingBgmTargetVol();
        const pIn = Math.min(1, (now - t0) / fadeInMs);
        const inGain = 1 - Math.pow(1 - pIn, 3);
        let outGain = 1;
        const dur = endingBgmAudio.duration;
        if (Number.isFinite(dur) && dur > fadeOutSec) {
          const rem = dur - endingBgmAudio.currentTime;
          if (rem < fadeOutSec) outGain = Math.max(0, rem / fadeOutSec);
        }
        endingBgmAudio.volume = Math.max(0, Math.min(1, target * inGain * outGain));
        endingBgmFadeRAF = requestAnimationFrame(tick);
      };
      endingBgmFadeRAF = requestAnimationFrame(tick);
    }, delayMs);
  }
  endingBgmAudio.addEventListener('ended', () => {
    if (endingBgmFadeRAF) { cancelAnimationFrame(endingBgmFadeRAF); endingBgmFadeRAF = null; }
    endingBgmAudio.volume = 0;
  });

  function pauseAllVideos() { document.querySelectorAll('.video-stage video').forEach(v => { if (!v.paused) v.pause(); }); }

  let prevSlideIdx = -1;
  function renderState() {
    const isInitialLoad = (prevSlideIdx === -1);
    const slideChanged = (prevSlideIdx !== currentIdx);
    prevSlideIdx = currentIdx;

    slides.forEach((s, i) => s.classList.toggle('active', i === currentIdx));
    const active = slides[currentIdx];
    const step = parseInt(active.dataset.step || '0', 10);
    const maxStep = parseInt(active.dataset.maxStep || '0', 10);

    updateStepEffects(active, step);

    if (slideChanged) {
      if (active.querySelector('#warpIntroCanvas')) startWarpIntro(); else stopWarpIntro();
      if (!active.querySelector('#simSpeedVal')) stopSpeedSim();
      if (active.querySelector('#bikeManualAnim')) startClimbOnce(); else stopClimb();
      if (active.querySelector('#warrantyBgFxCanvas')) startWarrantyBgFx(); else { stopWarrantyBgFx(); stopWarrantySmash(); }
      if (!active.querySelector('#maxFxCanvas')) stopMaxIntroFx();
      if (!active.querySelector('#urbanFxCanvas')) stopUrbanIntroFx();
      if (active.classList.contains('cues-auto-slide')) restartCuesAuto(active);
      else document.querySelectorAll('.cues-auto-slide').forEach(el => el.classList.remove('cues-playing'));
      if (!active.querySelector('#partnerBonusNum')) stopBonusCount();
    }

    const isFullBleed = active.classList.contains('full-bleed');
    document.getElementById('brandBar').style.opacity = isFullBleed ? '0' : '1';
    const rawSec = (active.dataset.section || '').trim();
    if (crumbEl) {
      if (rawSec.includes('피날레')) {
        crumbEl.innerHTML = `<span class="crumb-label">피날레</span>`;
      } else if (rawSec.includes('·')) {
        const [num, label] = rawSec.split('·').map(s => s.trim());
        crumbEl.innerHTML = `<span class="crumb-num">${num}</span><span class="crumb-sep"></span><span class="crumb-label">${label}</span>`;
      } else if (rawSec) {
        crumbEl.innerHTML = `<span class="crumb-label">${rawSec}</span>`;
      } else {
        crumbEl.innerHTML = '';
      }
      crumbEl.style.opacity = rawSec ? '' : '0';
    }
    const visibleList = getVisibleSlideIndices();
    const hasHidden = visibleList.length < slides.length;
    const visPos = visibleList.indexOf(currentIdx);
    const stepSuffix = maxStep > 0 ? ` (${step + 1}/${maxStep + 1})` : '';
    if (hasHidden) {
      if (visPos >= 0) {
        counterEl.textContent = `${visPos + 1} / ${visibleList.length}${stepSuffix}`;
        progressEl.style.width = `${((visPos + 1) / visibleList.length) * 100}%`;
      } else {
        counterEl.textContent = `미표시 (${currentIdx + 1}/${slides.length})${stepSuffix}`;
        progressEl.style.width = `${((currentIdx + 1) / slides.length) * 100}%`;
      }
    } else {
      counterEl.textContent = `${currentIdx + 1} / ${slides.length}${stepSuffix}`;
      progressEl.style.width = `${((currentIdx + 1) / slides.length) * 100}%`;
    }
    notesStepInfo.textContent = `SLIDE ${currentIdx + 1}/${slides.length}` + (isSlideHidden(currentIdx) ? ' · 미표시' : '') + (maxStep > 0 ? ` · STEP ${step + 1}/${maxStep + 1}` : '');
    notesBody.textContent = active.dataset.notes || '발표자 노트가 없습니다.';
    Array.from(overviewGrid.children).forEach((el, i) => el.classList.toggle('current', i === currentIdx));
    syncHiddenSlidesUI();

    if (slideChanged) {
      pauseAllVideos();
      if (active.querySelector('#openingCountdownNum')) {
        resetOpeningCountdown();
        snowLayer?.classList.add('active');
      } else {
        stopOpeningCountdown();
        snowLayer?.classList.remove('active');
      }
      if (active.querySelector('#neonIntroFrame')) {
        if (!isInitialLoad) playNeonIntro(true);
      } else {
        stopNeonIntro();
      }
      if (isEndingBgmSlide(currentIdx) && !isInitialLoad) {
        startEndingBgmFadeIn();
      } else {
        stopEndingBgm();
      }
      const vStage = active.querySelector('.video-stage.has-video');
      if (vStage) { const vid = vStage.querySelector('video'); vid.currentTime = 0; vid.play().catch(() => {}); }
    }
  }

  function goToSlide(idx, step = 0) {
    currentIdx = Math.max(0, Math.min(slides.length - 1, idx));
    const target = slides[currentIdx];
    if (target.dataset.maxStep !== undefined) target.dataset.step = String(step);
    renderState();
  }
  function goToNextVisible() {
    for (let i = currentIdx + 1; i < slides.length; i++) {
      if (!isSlideHidden(i)) { goToSlide(i, 0); return; }
    }
  }
  function next() {
    const active = slides[currentIdx];
    // On Slide 1 (Opening Countdown), pressing Space / Next / ArrowRight starts counting first
    if (active.querySelector('#openingCountdownNum') && !countdownRunning) {
      startOpeningCountdown(false);
      return;
    }
    const step = parseInt(active.dataset.step || '0', 10);
    const maxStep = parseInt(active.dataset.maxStep || '0', 10);
    if (step < maxStep) { active.dataset.step = String(step + 1); renderState(); }
    else goToNextVisible();
  }
  function prev() {
    const active = slides[currentIdx];
    const step = parseInt(active.dataset.step || '0', 10);
    if (step > 0) { active.dataset.step = String(step - 1); renderState(); }
    else {
      for (let i = currentIdx - 1; i >= 0; i--) {
        if (!isSlideHidden(i)) {
          const p = slides[i];
          goToSlide(i, parseInt(p.dataset.maxStep || '0', 10));
          return;
        }
      }
    }
  }
  function toggleTheme() {
    const html = document.documentElement;
    const nt = html.dataset.theme === 'dark' ? 'light' : 'dark';
    html.dataset.theme = nt;
    if (themeBtn) themeBtn.textContent = nt === 'dark' ? '☀ 밝은 테마 (T)' : '🌙 어두운 테마 (T)';
  }
  if (themeBtn) themeBtn.textContent = document.documentElement.dataset.theme === 'dark' ? '☀ 밝은 테마 (T)' : '🌙 어두운 테마 (T)';

  document.getElementById('btnPrev')?.addEventListener('click', (e) => { e.stopPropagation(); prev(); });
  document.getElementById('btnNext')?.addEventListener('click', (e) => { e.stopPropagation(); next(); });
  themeBtn?.addEventListener('click', (e) => { e.stopPropagation(); toggleTheme(); });
  sfxBtn?.addEventListener('click', (e) => { e.stopPropagation(); KeynoteSFX.toggle(); });
  document.getElementById('btnNotes')?.addEventListener('click', (e) => { e.stopPropagation(); notesDrawer.classList.toggle('open'); });
  document.getElementById('btnGrid').addEventListener('click', (e) => { e.stopPropagation(); overviewModal.classList.toggle('open'); });
  document.getElementById('btnFull').addEventListener('click', (e) => {
    e.stopPropagation();
    if (!document.fullscreenElement) document.documentElement.requestFullscreen().catch(() => {});
    else document.exitFullscreen().catch(() => {});
  });
  deckEl.addEventListener('click', (e) => {
    if (document.body.classList.contains('is-tuning')) return;
    if (!e.target.closest('button') && !e.target.closest('.video-controls-bar')) next();
  });
  window.addEventListener('keydown', (e) => {
    const tag = e.target && e.target.tagName;
    if (tag === 'INPUT' || tag === 'TEXTAREA') {
      if (e.key === 'Escape') { e.target.blur(); }
      return;
    }
    if (overviewModal.classList.contains('open')) { if (e.key === 'Escape' || e.key.toLowerCase() === 'g') overviewModal.classList.remove('open'); return; }
    if (e.key === 'Escape' && document.body.classList.contains('is-tuning')) { e.preventDefault(); toggleTunePanel(false); return; }
    if (e.key === 'ArrowRight' || e.key === 'PageDown' || e.key === ' ') { e.preventDefault(); next(); }
    else if (e.key === 'ArrowLeft' || e.key === 'PageUp' || e.key === 'Backspace') { e.preventDefault(); prev(); }
    else if (e.key.toLowerCase() === 'e') { e.preventDefault(); toggleTunePanel(); }
    else if (e.key.toLowerCase() === 'a') { e.preventDefault(); window.__toggleAwardAudioDock?.(); }
    else if (e.key.toLowerCase() === 'p') { e.preventDefault(); window.__awardAudioAction?.('toggle'); }
    else if (e.key.toLowerCase() === 'i') { e.preventDefault(); window.__awardAudioAction?.('fadeIn'); }
    else if (e.key.toLowerCase() === 'o') { e.preventDefault(); window.__awardAudioAction?.('fadeOut'); }
    else if (e.key === '[' || e.key.toLowerCase() === 'd') { e.preventDefault(); window.__awardAudioAction?.('volDown'); }
    else if (e.key === ']' || e.key.toLowerCase() === 'u') { e.preventDefault(); window.__awardAudioAction?.('volUp'); }
    else if (e.key.toLowerCase() === 't') toggleTheme();
    else if (e.key.toLowerCase() === 'm') KeynoteSFX.toggle();
    else if (e.key.toLowerCase() === 'n') notesDrawer.classList.toggle('open');
    else if (e.key.toLowerCase() === 'g') overviewModal.classList.toggle('open');
    else if (e.key.toLowerCase() === 'r') {
      const a = slides[currentIdx];
      if (a.querySelector('#openingCountdownNum')) resetOpeningCountdown();
      else if (a.querySelector('#warpIntroCanvas')) startWarpIntro();
      else if (a.querySelector('#simSpeedVal')) startSpeedSim(simMode, 150);
      else if (a.querySelector('#bikeManualAnim')) startClimbOnce();
      else if (a.querySelector('#wNumOnly')) startWarrantySmash();
      else if (a.querySelector('#maxNumBox') && parseInt(a.dataset.step || '0', 10) === 2) { updateMaxNum(2); fireMaxIntroFx(); }
      else if (a.querySelector('#urbanFxCanvas') && parseInt(a.dataset.step || '0', 10) === 1) fireUrbanIntroFx();
      else if (a.classList.contains('cues-auto-slide')) restartCuesAuto(a);
      else if (a.querySelector('#partnerBonusNum')) startBonusCount();
    } else if (e.key.toLowerCase() === 'f') {
      if (!document.fullscreenElement) document.documentElement.requestFullscreen().catch(() => {});
      else document.exitFullscreen().catch(() => {});
    }
  });

  // Pure Keynote Auto-Hide Bottom UI & Fullscreen Cursor (Never hide cursor while tuning!)
  let fsUiTimer = null, fsCursorTimer = null;
  function syncFullscreenClass() {
    const isFs = Boolean(document.fullscreenElement);
    document.body.classList.toggle('is-fullscreen', isFs);
    if (!isFs) {
      document.body.classList.remove('fs-ui-awake', 'fs-cursor-hidden');
      if (fsUiTimer) { clearTimeout(fsUiTimer); fsUiTimer = null; }
      if (fsCursorTimer) { clearTimeout(fsCursorTimer); fsCursorTimer = null; }
    } else {
      document.body.classList.remove('fs-ui-awake');
      if (fsCursorTimer) clearTimeout(fsCursorTimer);
      if (!document.body.classList.contains('is-tuning')) {
        fsCursorTimer = setTimeout(() => {
          if (document.fullscreenElement && !document.body.classList.contains('fs-ui-awake') && !document.body.classList.contains('is-tuning')) {
            document.body.classList.add('fs-cursor-hidden');
          }
        }, 2200);
      }
    }
  }
  document.addEventListener('fullscreenchange', syncFullscreenClass);
  window.addEventListener('mousemove', (e) => {
    const nearBottom = e.clientY >= window.innerHeight - 96;
    const isFs = Boolean(document.fullscreenElement);
    const isTuning = document.body.classList.contains('is-tuning');

    if (isFs) {
      document.body.classList.remove('fs-cursor-hidden');
      if (fsCursorTimer) { clearTimeout(fsCursorTimer); fsCursorTimer = null; }
    }

    if (nearBottom) {
      document.body.classList.add('ui-near-bottom');
      if (isFs) document.body.classList.add('fs-ui-awake');
      if (fsUiTimer) clearTimeout(fsUiTimer);
      fsUiTimer = setTimeout(() => {
        document.body.classList.remove('ui-near-bottom', 'fs-ui-awake');
      }, 1900);
    } else {
      if (fsUiTimer) { clearTimeout(fsUiTimer); fsUiTimer = null; }
      document.body.classList.remove('ui-near-bottom', 'fs-ui-awake');
      if (isFs && !isTuning) {
        fsCursorTimer = setTimeout(() => {
          if (document.fullscreenElement && !document.body.classList.contains('is-tuning')) {
            document.body.classList.add('fs-cursor-hidden');
          }
        }, 2200);
      }
    }
  });
  syncFullscreenClass();

  // ==========================================================================
  // Venue Display Calibration / Per-Slide Tuning Mode (Key: E, USB Local Safe)
  // Uses CSS individual properties (scale, translate) -> ZERO animation conflicts
  // ==========================================================================
  const VC_STORAGE_KEY = 'xtron_keynote_venue_overrides_v1';
  const VC_SIDE_KEY = 'xtron_keynote_tune_side_v1';
  const VC_DEFAULT = { allScale: 1, gapScale: 1, textScale: 1, textX: 0, textY: 0, imgScale: 1, imgX: 0, imgY: 0 };

  function loadVenueOverrides() {
    const fileObj = (window.VENUE_OVERRIDES && typeof window.VENUE_OVERRIDES === 'object')
      ? JSON.parse(JSON.stringify(window.VENUE_OVERRIDES))
      : {};
    let localObj = {};
    try {
      const raw = localStorage.getItem(VC_STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (parsed && typeof parsed === 'object') localObj = parsed;
      }
    } catch (_) {}
    const fileTs = Number(fileObj._savedAt || 0);
    const localTs = Number(localObj._savedAt || 0);
    // Prefer whichever source was saved more recently
    if (fileTs > localTs) return Object.assign({}, localObj, fileObj);
    return Object.assign({}, fileObj, localObj);
  }

  let venueOverrides = loadVenueOverrides();
  countdownMinsOverride = Math.max(1, Math.min(30, parseInt(venueOverrides._countdownMins, 10) || 30));
  if (!countdownRunning) {
    countdownSecs = getCountdownInitialSecs();
    renderOpeningCountdown();
  }

  function countTunedSlides() {
    return Object.keys(venueOverrides).filter(k => k.startsWith('s:')).length;
  }

  function markOverviewTunedDots() {
    if (!overviewGrid) return;
    Array.from(overviewGrid.children).forEach((el, i) => {
      const hasAny = Object.keys(venueOverrides).some(k => k === `s:${i}` || k.startsWith(`s:${i}:`));
      el.classList.toggle('is-tuned', hasAny);
    });
  }

  function saveVenueOverrides() {
    try {
      venueOverrides._savedAt = Date.now();
      localStorage.setItem(VC_STORAGE_KEY, JSON.stringify(venueOverrides));
    } catch (_) {}
    markOverviewTunedDots();
    const metaEl = document.getElementById('vcSavedMeta');
    if (metaEl) metaEl.textContent = `자동 저장됨 · 튜닝된 슬라이드 ${countTunedSlides()}개`;
  }

  function getSlideTuneKey(idx = currentIdx) {
    const s = slides[idx];
    if (!s) return `s:${idx}`;
    if (s.querySelector('.history-scene')) {
      const st = parseInt(s.dataset.step || '0', 10);
      return `s:${idx}:${st}`;
    }
    return `s:${idx}`;
  }

  function getTuneScope(idx = currentIdx) {
    const s = slides[idx];
    if (!s) return null;
    if (s.querySelector('.history-scene')) {
      const st = parseInt(s.dataset.step || '0', 10);
      return s.querySelector(`.history-scene[data-hstep="${st}"]`) || s;
    }
    return s;
  }

  function getTuneData(key) {
    return Object.assign({}, VC_DEFAULT, venueOverrides[key] || {});
  }

  function isDefaultTune(data) {
    return (
      Math.abs((data.allScale ?? 1) - 1) < 0.001 &&
      Math.abs((data.gapScale ?? 1) - 1) < 0.001 &&
      Math.abs((data.textScale ?? 1) - 1) < 0.001 &&
      Math.round(data.textX || 0) === 0 &&
      Math.round(data.textY || 0) === 0 &&
      Math.abs((data.imgScale ?? 1) - 1) < 0.001 &&
      Math.round(data.imgX || 0) === 0 &&
      Math.round(data.imgY || 0) === 0
    );
  }

  // Tag text / image / whole targets automatically on every slide and history scene
  function getImgLabel(el, idx) {
    const nameEl = el.querySelector('.bike-name, .drive-title, .xenie-device-label');
    if (nameEl && nameEl.textContent.trim()) return nameEl.textContent.trim().slice(0, 10);
    const imgEl = el.tagName === 'IMG' ? el : el.querySelector('img');
    if (imgEl && imgEl.alt) return imgEl.alt.trim().slice(0, 10);
    return `이미지 ${idx + 1}`;
  }

  function tagTuneTargets() {
    const isFxLayer = (el) =>
      el.classList.contains('slide-fx-canvas') ||
      el.classList.contains('smoke-layer') ||
      el.classList.contains('replay-bar') ||
      el.classList.contains('gold-flash-overlay') ||
      el.classList.contains('opening-geo-layer') ||
      el.classList.contains('opening-start-cue') ||
      el.classList.contains('opening-warp-canvas') ||
      el.classList.contains('slide-stage');
    const mark = (el, attr) => {
      if (el && !el.classList.contains('slide-stage') && !el.closest('.video-stage')) {
        el.setAttribute(attr, '1');
      }
    };
    const markAll = (root, sel, attr) => root.querySelectorAll(sel).forEach(el => mark(el, attr));

    slides.forEach((s) => {
      if (s.querySelector('.video-stage') || s.querySelector('#neonIntroFrame')) return;

      // Always operate strictly INSIDE .slide-stage so its 1600x900 centered transform is never overridden
      const root = s.querySelector('.slide-stage') || s;

      // History scenes (S3: Q1 ~ XTRON PRO each get independent tuning!)
      const hScenes = root.querySelectorAll('.history-scene');
      if (hScenes.length) {
        hScenes.forEach(sc => {
          const copy = sc.querySelector('.history-copy') || sc.querySelector('.hero-title');
          const photo = sc.querySelector('.history-photo-wrap');
          if (copy) {
            mark(copy, 'data-vc-text');
            if (!sc.querySelector('.history-copy')) copy.setAttribute('data-vc-text-center', '1');
          }
          if (photo) {
            mark(photo, 'data-vc-img');
            photo.setAttribute('data-vc-img-idx', '0');
            photo.setAttribute('data-vc-img-label', getImgLabel(photo, 0));
          }
          if (!copy && !photo) mark(sc, 'data-vc-all');
        });
        return;
      }

      // Raffle slides (Blue / Green / Gold): tune box & win text inside .raffle-stage
      const raffleStage = root.querySelector('.raffle-stage');
      if (raffleStage) {
        const boxWrap = raffleStage.querySelector('.mystery-box-wrap');
        const winBox = raffleStage.querySelector('.raffle-win');
        if (winBox) {
          mark(winBox, 'data-vc-text');
          winBox.setAttribute('data-vc-text-center', '1');
        }
        if (boxWrap) {
          mark(boxWrap, 'data-vc-img');
          boxWrap.setAttribute('data-vc-img-idx', '0');
          boxWrap.setAttribute('data-vc-img-label', '추첨 상자');
        }
        return;
      }

      // Speed Auto-Shift (S6): Title & Gauge/AUTO GEAR animation tuned independently!
      const simLayout = root.querySelector('.sim-layout');
      if (simLayout) {
        const simTitle = root.querySelector('h2.slide-title');
        if (simTitle) {
          mark(simTitle, 'data-vc-text');
          simTitle.setAttribute('data-vc-text-center', '1');
        }
        mark(simLayout, 'data-vc-img');
        simLayout.setAttribute('data-vc-img-idx', '0');
        simLayout.setAttribute('data-vc-img-label', '자동변속 계기판');
        return;
      }

      // Uphill Comparison (S7): Title & Left/Right animations tuned independently!
      const illusCompare = root.querySelector('.illus-compare');
      if (illusCompare) {
        const illusTitle = root.querySelector('h2.slide-title');
        if (illusTitle) {
          mark(illusTitle, 'data-vc-text');
          illusTitle.setAttribute('data-vc-text-center', '1');
        }
        illusCompare.querySelectorAll('.illus-col').forEach((col, idx) => {
          mark(col, 'data-vc-img');
          col.setAttribute('data-vc-img-idx', String(idx));
          const lbl = col.querySelector('.illus-title')?.textContent?.trim() || `비교 ${idx + 1}`;
          col.setAttribute('data-vc-img-label', lbl.slice(0, 10));
        });
        return;
      }

      // EQ FAT clean split (text copy + studio visual)
      const eqfatSplit = root.querySelector('.eqfat-clean-split');
      if (eqfatSplit) {
        const copy = eqfatSplit.querySelector('.eqfat-copy');
        const vis = eqfatSplit.querySelector('.eqfat-clean-visual');
        if (copy) mark(copy, 'data-vc-text');
        if (vis) {
          mark(vis, 'data-vc-img');
          vis.setAttribute('data-vc-img-idx', '0');
          vis.setAttribute('data-vc-img-label', getImgLabel(vis, 0));
        }
        return;
      }

      // CARE X 3-color lineup (header text + 3 individually selectable color items)
      const carexLineup = root.querySelector('.carex-lineup-wrap');
      if (carexLineup) {
        const hdr = carexLineup.firstElementChild;
        if (hdr && !hdr.classList.contains('carex-lineup-grid')) {
          mark(hdr, 'data-vc-text');
          hdr.setAttribute('data-vc-text-center', '1');
        }
        carexLineup.querySelectorAll('.carex-lineup-item').forEach((el, idx) => {
          mark(el, 'data-vc-img');
          el.setAttribute('data-vc-img-idx', String(idx));
          el.setAttribute('data-vc-img-label', getImgLabel(el, idx));
        });
        return;
      }

      // Full-bleed studio slides (EXA FORM A5, Mega Battery): keep gradient overlay fixed, tune only text copy + bg image
      const studioFull = root.querySelector('.studio-fullbleed');
      if (studioFull) {
        const overlay = studioFull.querySelector('.studio-overlay');
        if (overlay) {
          let copyWrap = overlay.querySelector('.studio-copy');
          if (!copyWrap) {
            copyWrap = document.createElement('div');
            copyWrap.className = 'studio-copy';
            while (overlay.firstChild) copyWrap.appendChild(overlay.firstChild);
            overlay.appendChild(copyWrap);
          }
          mark(copyWrap, 'data-vc-text');
        }
        const bgImg = studioFull.querySelector('.bg-shift-left, .bg-shift-right, .studio-bg-img');
        if (bgImg) {
          mark(bgImg, 'data-vc-img');
          bgImg.setAttribute('data-vc-img-idx', '0');
          bgImg.setAttribute('data-vc-img-label', getImgLabel(bgImg, 0));
        }
        return;
      }

      // Specific text targets (cards/items split individually so spacing, size, and position can be tuned per item!)
      markAll(root, '.split-tight > div:first-child, .lcd-glide-copy, .lcd-detail-layout > div:last-child, .lever-copy, .rack-header, .rack-compare-col, .carex-copy, .drive-header, .partner-asym-grid, .partner-single-wrap, .cf-card, .carex-pl-card, .warranty-center-wrap, .lineup-title-wrap', 'data-vc-text');

      // 2x2 crosshair grid cells (S31, S37, S41): wrap inner text so crosshair borders stay fixed & text scales inward toward center!
      root.querySelectorAll('.features-4-grid .feat-item, .partner-common-list li').forEach(cell => {
        let inner = cell.querySelector('.vc-cell-inner');
        if (!inner) {
          inner = document.createElement('div');
          inner.className = 'vc-cell-inner';
          while (cell.firstChild) inner.appendChild(cell.firstChild);
          cell.appendChild(inner);
        }
        mark(inner, 'data-vc-text');
        const lbl = (inner.querySelector('h3')?.textContent || '항목').trim().slice(0, 10);
        inner.setAttribute('data-vc-text-label', lbl);
      });

      // Split S49 .center-stack (2027 XTRON CONFERENCE / 미래를 달리다 / FUTURE RIDE / 감사합니다.) into individual tunable lines
      const centerStack = root.querySelector('.center-stack');
      if (centerStack) {
        Array.from(centerStack.children).forEach(ch => {
          mark(ch, 'data-vc-text');
          ch.setAttribute('data-vc-text-center', '1');
        });
      }

      // Specific image targets (individually indexed so 2+ images can be tuned separately!)
      const multiImgEls = Array.from(root.querySelectorAll(
        '.urban-card-slot, .drive-col, .cues-item, .xenie-device-col, .dual-map-col, .max-group-bikes .open-bike, .max-existing-4 .open-bike, .max-new-pair .open-bike'
      )).filter(el => !el.closest('.video-stage'));

      if (multiImgEls.length > 0) {
        multiImgEls.forEach((el, idx) => {
          mark(el, 'data-vc-img');
          el.setAttribute('data-vc-img-idx', String(idx));
          el.setAttribute('data-vc-img-label', getImgLabel(el, idx));
        });
      } else {
        const singleImgs = Array.from(root.querySelectorAll(
          '.open-visual, .lcd-glide-img, .pas-folder-stage, .lever-visual, .bg-shift-left, .bg-shift-right, .rack-visual, .carex-visual, .xenie-brand-img, .single-map-wrap img, .single-map-wrap svg, .eqfat-teaser .eqfat-studio-wrap'
        )).filter(el => !el.closest('.video-stage'));
        singleImgs.forEach((el, idx) => {
          mark(el, 'data-vc-img');
          el.setAttribute('data-vc-img-idx', String(idx));
          el.setAttribute('data-vc-img-label', getImgLabel(el, idx));
        });
      }

      // Special case: Xenie smoke slide has both heading & logo image
      const xenieSmoke = root.querySelector('.xenie-smoke-stage');
      if (xenieSmoke) {
        const h2 = xenieSmoke.querySelector('h2');
        if (h2) { mark(h2, 'data-vc-text'); h2.setAttribute('data-vc-text-center', '1'); h2.setAttribute('data-vc-text-label', '제목'); }
      }

      // Missing top headings / eyebrows on content & image slides (S22, S24, S26, S31, S33, S37, S41, S47, S48, S50)
      const hasAnyVcText = (el) => el.hasAttribute('data-vc-text') || Boolean(el.querySelector('[data-vc-text="1"]'));
      root.querySelectorAll('h2.slide-title').forEach(h2 => {
        if (h2.closest('[data-vc-text="1"]') || h2.closest('[data-vc-img="1"]')) return;
        const p = h2.parentElement;
        if (p && p !== root && p !== s && !hasAnyVcText(p) && !p.querySelector('[data-vc-img="1"]') && !p.classList.contains('single-map-wrap')) {
          mark(p, 'data-vc-text');
          p.setAttribute('data-vc-text-center', '1');
          p.setAttribute('data-vc-text-label', '제목');
        } else {
          mark(h2, 'data-vc-text');
          h2.setAttribute('data-vc-text-center', '1');
          h2.setAttribute('data-vc-text-label', '제목');
        }
      });

      // Only auto-tag standalone eyebrows on slides that ALREADY have content targets (never hijack cushion fallbacks like S39/S42/S49)
      if (root.querySelector('[data-vc-text="1"]') || root.querySelector('[data-vc-img="1"]')) {
        root.querySelectorAll('.eyebrow').forEach(eb => {
          if (eb.closest('[data-vc-text="1"]') || eb.closest('[data-vc-img="1"]')) return;
          mark(eb, 'data-vc-text');
          eb.setAttribute('data-vc-text-center', '1');
          eb.setAttribute('data-vc-text-label', '상단 라벨');
        });
      }

      // Footnotes (S13 belt/chain, S26 PRO S, warranty notice) as separate text targets
      root.querySelectorAll('.drive-footnote, .cues-footnote, .warranty-footnote').forEach(fn => {
        if (fn.closest('[data-vc-text="1"]') || fn.closest('[data-vc-img="1"]')) return;
        mark(fn, 'data-vc-text');
        fn.setAttribute('data-vc-text-center', '1');
        fn.setAttribute('data-vc-text-label', '하단 문구');
      });

      // Single-map slides (S47 Lunch / S48 Test Ride): separate caption text from map image!
      root.querySelectorAll('.single-map-wrap .slide-sub').forEach(sub => {
        if (sub.closest('[data-vc-text="1"]') || sub.closest('[data-vc-img="1"]')) return;
        mark(sub, 'data-vc-text');
        sub.setAttribute('data-vc-text-center', '1');
        sub.setAttribute('data-vc-text-label', '하단 설명');
      });

      // Fallback for simple text-only / cushion slides -> tight inner text box strictly inside .slide-stage!
      if (!root.querySelector('[data-vc-text="1"]') && !root.querySelector('[data-vc-img="1"]')) {
        const direct = Array.from(root.children).filter(el => !isFxLayer(el));
        if (direct.length === 1 && direct[0].children.length === 1 && /^H[1-3]$/.test(direct[0].children[0].tagName)) {
          // Single-heading cushion slide (e.g. CEO 인사말, ADAPTIVE eCVT, UPGRADE, 자토바이, 미드모터, 두 바퀴를 넘어, AS는 어떨까요, 파트너십)
          const h = direct[0].children[0];
          mark(h, 'data-vc-text');
          h.setAttribute('data-vc-text-center', '1');
        } else {
          // Multi-line cushion / center-stack (e.g. 보증기간과 점검기간, COMING SOON, FUTURE RIDE 감사합니다)
          direct.forEach(el => {
            mark(el, 'data-vc-text');
            el.setAttribute('data-vc-text-center', '1');
          });
        }
      }

      // Index all text targets within the slide so multi-text slides can be tuned individually!
      Array.from(root.querySelectorAll('[data-vc-text="1"]')).forEach((el, idx) => {
        el.setAttribute('data-vc-text-idx', String(idx));
        if (!el.getAttribute('data-vc-text-label')) {
          let lbl = `텍스트 ${idx + 1}`;
          if (el.classList.contains('feat-item')) {
            lbl = (el.querySelector('h3')?.textContent || '항목').trim().slice(0, 10);
          } else if (el.classList.contains('cf-card')) {
            lbl = (el.querySelector('.cf-card-t')?.textContent || '단계').trim().slice(0, 10);
          } else if (el.classList.contains('carex-pl-card')) {
            lbl = el.classList.contains('is-primary') ? '직접 판매' : '고객 연계';
          } else if (el.tagName === 'LI' && el.closest('.partner-common-list')) {
            lbl = (el.querySelector('h3')?.textContent || '혜택').trim().slice(0, 10);
          } else if (el.classList.contains('warranty-center-wrap')) {
            lbl = '중앙 숫자';
          } else if (el.classList.contains('drive-header') || el.classList.contains('rack-header') || el.classList.contains('lineup-title-wrap')) {
            lbl = '제목';
          } else if (el.classList.contains('rack-compare-col')) {
            lbl = '하중 비교';
          } else if (el.classList.contains('eyebrow')) {
            lbl = '상단 라벨';
          } else if (el.closest('.center-stack')) {
            lbl = (el.textContent || '문구').trim().slice(0, 10);
          } else if (el.querySelector('h1, h2, h3')) {
            lbl = '제목';
          }
          el.setAttribute('data-vc-text-label', lbl);
        }
      });

      // Tag whole-slide scaling target ONLY on standalone non-parent children inside .slide-stage (never double-scale!)
      Array.from(root.children).forEach(el => {
        if (
          !isFxLayer(el) &&
          !el.hasAttribute('data-vc-text') &&
          !el.hasAttribute('data-vc-img') &&
          !el.querySelector('[data-vc-text="1"], [data-vc-img="1"]')
        ) {
          el.setAttribute('data-vc-all', '1');
        }
      });
    });
  }

  function applyTuneToScope(scope, data) {
    if (!scope) return;
    scope.style.setProperty('--vc-all-scale', String(data.allScale ?? 1));
    scope.style.setProperty('--vc-gap', String(data.gapScale ?? 1));
    scope.style.setProperty('--vc-t-scale', String(data.textScale ?? 1));
    scope.style.setProperty('--vc-t-x', `${Math.round(data.textX || 0)}px`);
    scope.style.setProperty('--vc-t-y', `${Math.round(data.textY || 0)}px`);
    scope.style.setProperty('--vc-i-scale', String(data.imgScale ?? 1));
    scope.style.setProperty('--vc-i-x', `${Math.round(data.imgX || 0)}px`);
    scope.style.setProperty('--vc-i-y', `${Math.round(data.imgY || 0)}px`);

    // Apply per-text individual overrides (for 2+ text slides)
    const textItems = (data && data.textItems) || {};
    scope.querySelectorAll('[data-vc-text="1"]').forEach(el => {
      const idx = el.getAttribute('data-vc-text-idx');
      const it = idx !== null ? textItems[idx] : null;
      if (it) {
        el.style.setProperty('--vc-t-scale', String(it.scale ?? data.textScale ?? 1));
        el.style.setProperty('--vc-t-x', `${Math.round(it.x ?? data.textX ?? 0)}px`);
        el.style.setProperty('--vc-t-y', `${Math.round(it.y ?? data.textY ?? 0)}px`);
      } else {
        el.style.removeProperty('--vc-t-scale');
        el.style.removeProperty('--vc-t-x');
        el.style.removeProperty('--vc-t-y');
      }
    });

    // Apply per-image individual overrides (for 2+ image slides)
    const items = (data && data.items) || {};
    scope.querySelectorAll('[data-vc-img="1"]').forEach(el => {
      const idx = el.getAttribute('data-vc-img-idx');
      const it = idx !== null ? items[idx] : null;
      if (it) {
        el.style.setProperty('--vc-i-scale', String(it.scale ?? data.imgScale ?? 1));
        el.style.setProperty('--vc-i-x', `${Math.round(it.x ?? data.imgX ?? 0)}px`);
        el.style.setProperty('--vc-i-y', `${Math.round(it.y ?? data.imgY ?? 0)}px`);
      } else {
        el.style.removeProperty('--vc-i-scale');
        el.style.removeProperty('--vc-i-x');
        el.style.removeProperty('--vc-i-y');
      }
    });
  }

  function applyAllVenueOverrides() {
    slides.forEach((s, i) => {
      const hScenes = s.querySelectorAll('.history-scene');
      if (hScenes.length) {
        hScenes.forEach(sc => {
          const st = sc.dataset.hstep || '0';
          applyTuneToScope(sc, getTuneData(`s:${i}:${st}`));
        });
      } else {
        applyTuneToScope(s, getTuneData(`s:${i}`));
      }
    });
  }

  // Track which text / image is currently selected for individual tuning ('all' or '0', '1', ...)
  let selectedTextIdx = 'all';
  let selectedImgIdx = 'all';

  // Build floating tuning panel DOM
  const tunePanel = document.createElement('aside');
  tunePanel.className = 'tune-panel';
  tunePanel.id = 'tunePanel';
  tunePanel.innerHTML = `
    <div class="tune-head">
      <span class="tune-title">현장 화면 튜닝 (E)</span>
      <span class="tune-target-tag" id="tuneTargetTag">SLIDE 1</span>
      <button type="button" class="tune-side-btn" id="tuneSideBtn" title="패널 좌/우 위치 전환">⇄</button>
      <button type="button" class="tune-close" id="tuneCloseBtn" title="닫기 (E / ESC)">✕</button>
    </div>
    <div class="tune-hint">
      조절 즉시 <strong>이 PC에 슬라이드별 자동 저장</strong>됩니다.<br>
      <strong class="t-blue">텍스트</strong>·<strong class="t-green">이미지</strong> 클릭/드래그 · 라벨 더블클릭: 초기화<br>
      드래그 시 자석 정렬 <span style="color:#cbd5e1;">(Shift: 자유 이동)</span>
    </div>
    <div class="tune-vis-group" id="vcVisGroup">
      <div class="tune-row" style="justify-content:space-between;margin:0;">
        <label style="color:#f8fafc;font-weight:700;width:auto;">발표 시 표시</label>
        <div class="tune-vis-btns">
          <button type="button" class="tune-vis-btn active" id="vcVisShowBtn" data-vis="show">표시</button>
          <button type="button" class="tune-vis-btn" id="vcVisHideBtn" data-vis="hide">미표시</button>
        </div>
      </div>
    </div>
    <div class="tune-video-note" id="vcVideoNote">영상 · 인트로 슬라이드는<br>전체 화면 고정으로 표시됩니다.</div>
    <div class="tune-group" id="vcCountdownGroup" style="display:none;">
      <div class="tune-group-label"><span class="dot" style="background:#f59e0b;"></span>카운트다운 시간 (1번 슬라이드)</div>
      <div class="tune-row"><label data-vc-reset="cd" title="더블클릭: 30분 초기화">대기 시간</label><input type="range" id="vcCountdownMins" min="1" max="30" step="1" value="30"><span class="tune-val" id="vcCountdownMinsVal">30분</span></div>
      <div class="tune-row"><label>테스트 위치</label><input type="range" id="vcCountdownScrub" min="0" max="100" step="1" value="0"><span class="tune-val" id="vcCountdownScrubVal">0%</span></div>
    </div>
    <div class="tune-group" id="vcIntroAudioGroup" style="display:none;">
      <div class="tune-group-label"><span class="dot" style="background:#38bdf8;"></span>인트로 음원 볼륨 (2번 슬라이드)</div>
      <div class="tune-row"><label id="vcNeonBgmReset" title="더블클릭: 78% 초기화">배경음 (BGM)</label><input type="range" id="vcNeonBgmVol" min="0" max="1" step="0.01" value="0.78"><span class="tune-num-wrap"><input type="number" class="tune-num-input" id="vcNeonBgmVolVal" min="0" max="100" step="1" value="78">%</span></div>
      <div class="tune-row"><label id="vcNeonSfxReset" title="더블클릭: 62% 초기화">효과음 (SFX)</label><input type="range" id="vcNeonSfxVol" min="0" max="1" step="0.01" value="0.62"><span class="tune-num-wrap"><input type="number" class="tune-num-input" id="vcNeonSfxVolVal" min="0" max="100" step="1" value="62">%</span></div>
    </div>
    <div class="tune-group" id="vcAllGroup">
      <div class="tune-group-label"><span class="dot" style="background:#cbd5e1;"></span>슬라이드 전체</div>
      <div class="tune-row"><label data-vc-reset="allScale" title="더블클릭: 100% 초기화">전체 크기</label><input type="range" id="vcAllScale" min="0.7" max="1.8" step="0.02" value="1"><span class="tune-num-wrap"><input type="number" class="tune-num-input" id="vcAllScaleVal" min="70" max="180" step="1" value="100">%</span></div>
      <div class="tune-row" id="vcGapRow" style="display:none;"><label data-vc-reset="gapScale" title="더블클릭: 100% 초기화">항목 간격</label><input type="range" id="vcGapScale" min="0.35" max="1.8" step="0.05" value="1"><span class="tune-num-wrap"><input type="number" class="tune-num-input" id="vcGapScaleVal" min="35" max="180" step="1" value="100">%</span></div>
    </div>
    <div class="tune-group is-text" id="vcTextGroup">
      <div class="tune-group-label"><span class="dot" style="background:#38bdf8;"></span>텍스트 <span id="vcTextTargetName" style="color:#7dd3fc;font-weight:700;margin-left:auto;">전체</span></div>
      <div class="tune-img-picker tune-text-picker" id="vcTextPicker"></div>
      <div class="tune-row"><label data-vc-reset="textScale" title="더블클릭: 100% 초기화">크기</label><input type="range" id="vcTextScale" min="0.65" max="2.2" step="0.02" value="1"><span class="tune-num-wrap"><input type="number" class="tune-num-input" id="vcTextScaleVal" min="65" max="220" step="1" value="100">%</span></div>
      <div class="tune-row"><label data-vc-reset="textX" title="더블클릭: 0px 초기화">좌우 (X)</label><input type="range" id="vcTextX" min="-480" max="480" step="2" value="0"><span class="tune-num-wrap"><input type="number" class="tune-num-input" id="vcTextXVal" min="-480" max="480" step="1" value="0">px</span></div>
      <div class="tune-row"><label data-vc-reset="textY" title="더블클릭: 0px 초기화">상하 (Y)</label><input type="range" id="vcTextY" min="-320" max="320" step="2" value="0"><span class="tune-num-wrap"><input type="number" class="tune-num-input" id="vcTextYVal" min="-320" max="320" step="1" value="0">px</span></div>
    </div>
    <div class="tune-group is-img" id="vcImgGroup">
      <div class="tune-group-label"><span class="dot" style="background:#34d399;"></span>이미지 <span id="vcImgTargetName" style="color:#6ee7b7;font-weight:700;margin-left:auto;">전체</span></div>
      <div class="tune-img-picker" id="vcImgPicker"></div>
      <div class="tune-row"><label data-vc-reset="imgScale" title="더블클릭: 100% 초기화">크기</label><input type="range" id="vcImgScale" min="0.65" max="2.8" step="0.02" value="1"><span class="tune-num-wrap"><input type="number" class="tune-num-input" id="vcImgScaleVal" min="65" max="280" step="1" value="100">%</span></div>
      <div class="tune-row"><label data-vc-reset="imgX" title="더블클릭: 0px 초기화">좌우 (X)</label><input type="range" id="vcImgX" min="-480" max="480" step="2" value="0"><span class="tune-num-wrap"><input type="number" class="tune-num-input" id="vcImgXVal" min="-480" max="480" step="1" value="0">px</span></div>
      <div class="tune-row"><label data-vc-reset="imgY" title="더블클릭: 0px 초기화">상하 (Y)</label><input type="range" id="vcImgY" min="-320" max="320" step="2" value="0"><span class="tune-num-wrap"><input type="number" class="tune-num-input" id="vcImgYVal" min="-320" max="320" step="1" value="0">px</span></div>
    </div>
    <div class="tune-actions">
      <button type="button" class="tune-btn" id="vcResetSlideBtn">현재 초기화</button>
      <button type="button" class="tune-btn is-danger" id="vcResetAllBtn">전체 초기화</button>
      <button type="button" class="tune-btn is-primary" id="vcExportBtn" title="다른 PC로 옮길 때만 선택적으로 사용">백업 파일 저장 (선택)</button>
    </div>
    <div class="tune-saved-meta" id="vcSavedMeta"></div>
    <div class="tune-status" id="vcStatus"></div>
  `;
  document.body.appendChild(tunePanel);

  // Restore saved panel side (left/right)
  try {
    if (localStorage.getItem(VC_SIDE_KEY) === 'left') tunePanel.classList.add('is-left');
  } catch (_) {}

  // Prevent focused buttons inside tuning panel from hijacking Space/Enter during rehearsal
  tunePanel.addEventListener('click', (e) => {
    e.stopPropagation();
    const btn = e.target.closest('button');
    if (btn) setTimeout(() => btn.blur(), 0);
  });
  ['pointerdown', 'mousedown', 'touchstart'].forEach(evt => {
    tunePanel.addEventListener(evt, (e) => e.stopPropagation());
  });
  document.getElementById('tuneSideBtn')?.addEventListener('click', () => {
    const isLeft = tunePanel.classList.toggle('is-left');
    try { localStorage.setItem(VC_SIDE_KEY, isLeft ? 'left' : 'right'); } catch (_) {}
  });
  // Double-click any slider label to reset just that single value
  tunePanel.querySelectorAll('label[data-vc-reset]').forEach(lbl => {
    lbl.addEventListener('dblclick', () => {
      const f = lbl.dataset.vcReset;
      if (f === 'cd') {
        countdownMinsOverride = 30;
        delete venueOverrides._countdownMins;
        stopOpeningCountdown();
        countdownSecs = getCountdownInitialSecs();
        renderOpeningCountdown();
        saveVenueOverrides();
        syncTunePanelUI();
      } else if (f === 'allScale' || f === 'gapScale' || f === 'textScale' || f === 'imgScale') {
        updateTuneField(f, 1);
      } else {
        updateTuneField(f, 0);
      }
      flashTuneStatus('항목을 기본값으로 되돌렸습니다.');
    });
  });

  const vcUI = {
    tag: document.getElementById('tuneTargetTag'),
    status: document.getElementById('vcStatus'),
    textPicker: document.getElementById('vcTextPicker'),
    textTargetName: document.getElementById('vcTextTargetName'),
    imgPicker: document.getElementById('vcImgPicker'),
    imgTargetName: document.getElementById('vcImgTargetName'),
    allScale: document.getElementById('vcAllScale'),
    allScaleVal: document.getElementById('vcAllScaleVal'),
    gapRow: document.getElementById('vcGapRow'),
    gapScale: document.getElementById('vcGapScale'),
    gapScaleVal: document.getElementById('vcGapScaleVal'),
    textScale: document.getElementById('vcTextScale'),
    textScaleVal: document.getElementById('vcTextScaleVal'),
    textX: document.getElementById('vcTextX'),
    textXVal: document.getElementById('vcTextXVal'),
    textY: document.getElementById('vcTextY'),
    textYVal: document.getElementById('vcTextYVal'),
    imgScale: document.getElementById('vcImgScale'),
    imgScaleVal: document.getElementById('vcImgScaleVal'),
    imgX: document.getElementById('vcImgX'),
    imgXVal: document.getElementById('vcImgXVal'),
    imgY: document.getElementById('vcImgY'),
    imgYVal: document.getElementById('vcImgYVal'),
    cdGroup: document.getElementById('vcCountdownGroup'),
    cdMins: document.getElementById('vcCountdownMins'),
    cdMinsVal: document.getElementById('vcCountdownMinsVal'),
    cdScrub: document.getElementById('vcCountdownScrub'),
    cdScrubVal: document.getElementById('vcCountdownScrubVal')
  };

  let vcStatusTimer = null;
  function flashTuneStatus(msg) {
    if (!vcUI.status) return;
    vcUI.status.textContent = msg;
    if (vcStatusTimer) clearTimeout(vcStatusTimer);
    vcStatusTimer = setTimeout(() => { if (vcUI.status) vcUI.status.textContent = ''; }, 2400);
  }

  function hasCustomItems(data) {
    return (
      (data && data.items && Object.keys(data.items).length > 0) ||
      (data && data.textItems && Object.keys(data.textItems).length > 0)
    );
  }

  function cleanTuneEntry(key, cur) {
    if (cur.items && Object.keys(cur.items).length === 0) delete cur.items;
    if (cur.textItems && Object.keys(cur.textItems).length === 0) delete cur.textItems;
    if (isDefaultTune(cur) && !hasCustomItems(cur)) delete venueOverrides[key];
    else venueOverrides[key] = cur;
  }

  function getScopeTextTargets(scope = getTuneScope()) {
    if (!scope) return [];
    return Array.from(scope.querySelectorAll('[data-vc-text="1"]'));
  }

  function getScopeImgTargets(scope = getTuneScope()) {
    if (!scope) return [];
    return Array.from(scope.querySelectorAll('[data-vc-img="1"]'));
  }

  function highlightSelectedText() {
    document.querySelectorAll('.vc-text-selected').forEach(el => el.classList.remove('vc-text-selected'));
    if (selectedTextIdx === 'all' || !document.body.classList.contains('is-tuning')) return;
    const scope = getTuneScope();
    const target = scope?.querySelector(`[data-vc-text="1"][data-vc-text-idx="${selectedTextIdx}"]`);
    if (target) target.classList.add('vc-text-selected');
  }

  function highlightSelectedImg() {
    document.querySelectorAll('.vc-selected').forEach(el => el.classList.remove('vc-selected'));
    if (selectedImgIdx === 'all' || !document.body.classList.contains('is-tuning')) return;
    const scope = getTuneScope();
    const target = scope?.querySelector(`[data-vc-img="1"][data-vc-img-idx="${selectedImgIdx}"]`);
    if (target) target.classList.add('vc-selected');
  }

  function renderTextPicker(scope) {
    const texts = getScopeTextTargets(scope);
    if (!vcUI.textPicker) return;
    vcUI.textPicker.innerHTML = '';
    if (texts.length <= 1) {
      selectedTextIdx = 'all';
      if (vcUI.textTargetName) vcUI.textTargetName.textContent = texts.length === 1 ? (texts[0].getAttribute('data-vc-text-label') || '텍스트') : '없음';
      return;
    }
    const validIdxs = texts.map(el => el.getAttribute('data-vc-text-idx'));
    if (selectedTextIdx !== 'all' && !validIdxs.includes(selectedTextIdx)) selectedTextIdx = 'all';

    const makeBtn = (val, label) => {
      const b = document.createElement('button');
      b.type = 'button';
      b.className = 'tune-pick-btn' + (selectedTextIdx === val ? ' active' : '');
      b.textContent = label;
      b.title = label;
      b.addEventListener('click', () => {
        selectedTextIdx = val;
        syncTunePanelUI();
      });
      return b;
    };
    vcUI.textPicker.appendChild(makeBtn('all', '전체'));
    texts.forEach((el, i) => {
      const idx = el.getAttribute('data-vc-text-idx') || String(i);
      const lbl = el.getAttribute('data-vc-text-label') || `텍스트 ${i + 1}`;
      vcUI.textPicker.appendChild(makeBtn(idx, `${i + 1}. ${lbl}`));
    });

    if (vcUI.textTargetName) {
      if (selectedTextIdx === 'all') vcUI.textTargetName.textContent = '전체 동시';
      else {
        const chosen = texts.find(el => el.getAttribute('data-vc-text-idx') === selectedTextIdx);
        vcUI.textTargetName.textContent = chosen ? (chosen.getAttribute('data-vc-text-label') || `텍스트 ${Number(selectedTextIdx) + 1}`) : '전체';
      }
    }
  }

  function renderImgPicker(scope) {
    const imgs = getScopeImgTargets(scope);
    if (!vcUI.imgPicker) return;
    vcUI.imgPicker.innerHTML = '';
    if (imgs.length <= 1) {
      selectedImgIdx = 'all';
      if (vcUI.imgTargetName) vcUI.imgTargetName.textContent = imgs.length === 1 ? (imgs[0].getAttribute('data-vc-img-label') || '이미지') : '없음';
      return;
    }
    const validIdxs = imgs.map(el => el.getAttribute('data-vc-img-idx'));
    if (selectedImgIdx !== 'all' && !validIdxs.includes(selectedImgIdx)) selectedImgIdx = 'all';

    const makeBtn = (val, label) => {
      const b = document.createElement('button');
      b.type = 'button';
      b.className = 'tune-pick-btn' + (selectedImgIdx === val ? ' active' : '');
      b.textContent = label;
      b.title = label;
      b.addEventListener('click', () => {
        selectedImgIdx = val;
        syncTunePanelUI();
      });
      return b;
    };
    vcUI.imgPicker.appendChild(makeBtn('all', '전체'));
    imgs.forEach((el, i) => {
      const idx = el.getAttribute('data-vc-img-idx') || String(i);
      const lbl = el.getAttribute('data-vc-img-label') || `이미지 ${i + 1}`;
      vcUI.imgPicker.appendChild(makeBtn(idx, `${i + 1}. ${lbl}`));
    });

    if (vcUI.imgTargetName) {
      if (selectedImgIdx === 'all') vcUI.imgTargetName.textContent = '전체 동시';
      else {
        const chosen = imgs.find(el => el.getAttribute('data-vc-img-idx') === selectedImgIdx);
        vcUI.imgTargetName.textContent = chosen ? (chosen.getAttribute('data-vc-img-label') || `이미지 ${Number(selectedImgIdx) + 1}`) : '전체';
      }
    }
  }

  function syncTunePanelUI() {
    const key = getSlideTuneKey();
    const s = slides[currentIdx];
    const scope = getTuneScope();
    const hasHistory = Boolean(s?.querySelector('.history-scene'));
    const st = parseInt(s?.dataset.step || '0', 10);
    if (vcUI.tag) vcUI.tag.textContent = `SLIDE ${currentIdx + 1}` + (hasHistory ? ` · STEP ${st + 1}` : '');

    const isVideoSlide = Boolean(s?.querySelector('.video-stage') || s?.querySelector('#neonIntroFrame'));
    const vidNote = document.getElementById('vcVideoNote');
    const allGrp = document.getElementById('vcAllGroup');
    const txtGrp = document.getElementById('vcTextGroup');
    const imgGrp = document.getElementById('vcImgGroup');
    if (vidNote) vidNote.style.display = isVideoSlide ? 'block' : 'none';
    if (allGrp) allGrp.style.display = isVideoSlide ? 'none' : 'block';
    if (txtGrp) txtGrp.style.display = isVideoSlide ? 'none' : 'block';
    if (imgGrp) imgGrp.style.display = isVideoSlide ? 'none' : 'block';
    const metaEl = document.getElementById('vcSavedMeta');
    if (metaEl) metaEl.textContent = `자동 저장됨 · 튜닝된 슬라이드 ${countTunedSlides()}개`;
    markOverviewTunedDots();
    syncHiddenSlidesUI();

    if (vcUI.cdGroup) {
      const isCdSlide = Boolean(s?.querySelector('#openingCountdownNum'));
      vcUI.cdGroup.style.display = isCdSlide ? 'block' : 'none';
      if (isCdSlide && vcUI.cdMins && vcUI.cdMinsVal) {
        vcUI.cdMins.value = String(countdownMinsOverride);
        vcUI.cdMinsVal.textContent = `${countdownMinsOverride}분`;
      }
      if (isCdSlide && vcUI.cdScrub && vcUI.cdScrubVal) {
        const total = getCountdownInitialSecs();
        const pct = total > 0 ? Math.round((1 - countdownSecs / total) * 100) : 0;
        vcUI.cdScrub.value = String(Math.max(0, Math.min(100, pct)));
        vcUI.cdScrubVal.textContent = `${Math.max(0, Math.min(100, pct))}%`;
      }
    }
    const introAudioGrp = document.getElementById('vcIntroAudioGroup');
    if (introAudioGrp) {
      const isNeonSlide = Boolean(s?.querySelector('#neonIntroFrame'));
      introAudioGrp.style.display = isNeonSlide ? 'block' : 'none';
      if (isNeonSlide) updateNeonVolUI();
    }

    renderTextPicker(scope);
    highlightSelectedText();
    renderImgPicker(scope);
    highlightSelectedImg();

    const d = getTuneData(key);
    vcUI.allScale.value = d.allScale;
    if (document.activeElement !== vcUI.allScaleVal) vcUI.allScaleVal.value = String(Math.round(d.allScale * 100));
    if (vcUI.gapRow && vcUI.gapScale && vcUI.gapScaleVal) {
      const hasGapGrid = Boolean(scope?.querySelector('.features-4-grid, .partner-common-list, .carex-flow-grid, .carex-pl-grid'));
      vcUI.gapRow.style.display = hasGapGrid ? 'grid' : 'none';
      const gs = d.gapScale ?? 1;
      vcUI.gapScale.value = String(gs);
      if (document.activeElement !== vcUI.gapScaleVal) vcUI.gapScaleVal.value = String(Math.round(gs * 100));
    }

    const txtItem = (selectedTextIdx !== 'all' && d.textItems && d.textItems[selectedTextIdx]) ? d.textItems[selectedTextIdx] : null;
    const tscale = txtItem ? (txtItem.scale ?? d.textScale ?? 1) : (d.textScale ?? 1);
    const tx = txtItem ? (txtItem.x ?? d.textX ?? 0) : (d.textX ?? 0);
    const ty = txtItem ? (txtItem.y ?? d.textY ?? 0) : (d.textY ?? 0);
    vcUI.textScale.value = tscale;
    if (document.activeElement !== vcUI.textScaleVal) vcUI.textScaleVal.value = String(Math.round(tscale * 100));
    vcUI.textX.value = Math.round(tx);
    if (document.activeElement !== vcUI.textXVal) vcUI.textXVal.value = String(Math.round(tx));
    vcUI.textY.value = Math.round(ty);
    if (document.activeElement !== vcUI.textYVal) vcUI.textYVal.value = String(Math.round(ty));

    const imgItem = (selectedImgIdx !== 'all' && d.items && d.items[selectedImgIdx]) ? d.items[selectedImgIdx] : null;
    const iscale = imgItem ? (imgItem.scale ?? d.imgScale ?? 1) : (d.imgScale ?? 1);
    const ix = imgItem ? (imgItem.x ?? d.imgX ?? 0) : (d.imgX ?? 0);
    const iy = imgItem ? (imgItem.y ?? d.imgY ?? 0) : (d.imgY ?? 0);
    vcUI.imgScale.value = iscale;
    if (document.activeElement !== vcUI.imgScaleVal) vcUI.imgScaleVal.value = String(Math.round(iscale * 100));
    vcUI.imgX.value = Math.round(ix);
    if (document.activeElement !== vcUI.imgXVal) vcUI.imgXVal.value = String(Math.round(ix));
    vcUI.imgY.value = Math.round(iy);
    if (document.activeElement !== vcUI.imgYVal) vcUI.imgYVal.value = String(Math.round(iy));
  }

  function updateTuneField(field, value) {
    const key = getSlideTuneKey();
    const cur = getTuneData(key);
    if (selectedTextIdx !== 'all' && (field === 'textScale' || field === 'textX' || field === 'textY')) {
      if (!cur.textItems) cur.textItems = {};
      const prev = cur.textItems[selectedTextIdx] || { scale: cur.textScale ?? 1, x: cur.textX ?? 0, y: cur.textY ?? 0 };
      const prop = field === 'textScale' ? 'scale' : (field === 'textX' ? 'x' : 'y');
      prev[prop] = value;
      cur.textItems[selectedTextIdx] = prev;
    } else if (selectedImgIdx !== 'all' && (field === 'imgScale' || field === 'imgX' || field === 'imgY')) {
      if (!cur.items) cur.items = {};
      const prev = cur.items[selectedImgIdx] || { scale: cur.imgScale ?? 1, x: cur.imgX ?? 0, y: cur.imgY ?? 0 };
      const prop = field === 'imgScale' ? 'scale' : (field === 'imgX' ? 'x' : 'y');
      prev[prop] = value;
      cur.items[selectedImgIdx] = prev;
    } else {
      cur[field] = value;
      // When dragging the '전체' slider, sync every item's matching property so nothing gets left behind!
      if (selectedTextIdx === 'all' && cur.textItems && (field === 'textScale' || field === 'textX' || field === 'textY')) {
        const prop = field === 'textScale' ? 'scale' : (field === 'textX' ? 'x' : 'y');
        Object.keys(cur.textItems).forEach(k => { cur.textItems[k][prop] = value; });
      }
      if (selectedImgIdx === 'all' && cur.items && (field === 'imgScale' || field === 'imgX' || field === 'imgY')) {
        const prop = field === 'imgScale' ? 'scale' : (field === 'imgX' ? 'x' : 'y');
        Object.keys(cur.items).forEach(k => { cur.items[k][prop] = value; });
      }
    }
    cleanTuneEntry(key, cur);
    applyTuneToScope(getTuneScope(), cur);
    saveVenueOverrides();
    syncTunePanelUI();
  }

  vcUI.allScale.addEventListener('input', () => updateTuneField('allScale', parseFloat(vcUI.allScale.value)));
  vcUI.gapScale?.addEventListener('input', () => updateTuneField('gapScale', parseFloat(vcUI.gapScale.value)));
  vcUI.textScale.addEventListener('input', () => updateTuneField('textScale', parseFloat(vcUI.textScale.value)));
  vcUI.textX.addEventListener('input', () => updateTuneField('textX', parseFloat(vcUI.textX.value)));
  vcUI.textY.addEventListener('input', () => updateTuneField('textY', parseFloat(vcUI.textY.value)));
  vcUI.imgScale.addEventListener('input', () => updateTuneField('imgScale', parseFloat(vcUI.imgScale.value)));
  vcUI.imgX.addEventListener('input', () => updateTuneField('imgX', parseFloat(vcUI.imgX.value)));
  vcUI.imgY.addEventListener('input', () => updateTuneField('imgY', parseFloat(vcUI.imgY.value)));

  // Direct numeric px inputs (bidirectional sync with sliders)
  const bindPxInput = (inputEl, field, min, max) => {
    if (!inputEl) return;
    const apply = () => {
      const raw = parseFloat(inputEl.value);
      if (!Number.isFinite(raw)) return;
      const clamped = Math.max(min, Math.min(max, Math.round(raw)));
      updateTuneField(field, clamped);
    };
    inputEl.addEventListener('input', apply);
    inputEl.addEventListener('change', () => {
      const raw = parseFloat(inputEl.value);
      const clamped = Number.isFinite(raw) ? Math.max(min, Math.min(max, Math.round(raw))) : 0;
      inputEl.value = String(clamped);
      updateTuneField(field, clamped);
    });
  };
  bindPxInput(vcUI.textXVal, 'textX', -480, 480);
  bindPxInput(vcUI.textYVal, 'textY', -320, 320);
  bindPxInput(vcUI.imgXVal, 'imgX', -480, 480);
  bindPxInput(vcUI.imgYVal, 'imgY', -320, 320);

  // Direct numeric % inputs (bidirectional sync with scale/gap sliders)
  const bindPctInput = (inputEl, field, minPct, maxPct) => {
    if (!inputEl) return;
    const apply = () => {
      const raw = parseFloat(inputEl.value);
      if (!Number.isFinite(raw)) return;
      const clamped = Math.max(minPct, Math.min(maxPct, Math.round(raw)));
      updateTuneField(field, clamped / 100);
    };
    inputEl.addEventListener('input', apply);
    inputEl.addEventListener('change', () => {
      const raw = parseFloat(inputEl.value);
      const clamped = Number.isFinite(raw) ? Math.max(minPct, Math.min(maxPct, Math.round(raw))) : 100;
      inputEl.value = String(clamped);
      updateTuneField(field, clamped / 100);
    });
  };
  bindPctInput(vcUI.allScaleVal, 'allScale', 70, 180);
  bindPctInput(vcUI.gapScaleVal, 'gapScale', 35, 180);
  bindPctInput(vcUI.textScaleVal, 'textScale', 65, 220);
  bindPctInput(vcUI.imgScaleVal, 'imgScale', 65, 280);
  vcUI.cdMins?.addEventListener('input', () => {
    const mins = Math.max(1, Math.min(30, parseInt(vcUI.cdMins.value, 10) || 30));
    countdownMinsOverride = mins;
    if (mins === 30) delete venueOverrides._countdownMins;
    else venueOverrides._countdownMins = mins;
    stopOpeningCountdown();
    countdownSecs = getCountdownInitialSecs();
    renderOpeningCountdown();
    saveVenueOverrides();
    if (vcUI.cdMinsVal) vcUI.cdMinsVal.textContent = `${mins}분`;
    if (vcUI.cdScrub) vcUI.cdScrub.value = '0';
    if (vcUI.cdScrubVal) vcUI.cdScrubVal.textContent = '0%';
  });

  // Slide 2 (Neon Intro) independent BGM / SFX volume controls inside E tuning panel
  const setNeonBgmVol = (v) => {
    neonBgmVol = Math.max(0, Math.min(1, v));
    localStorage.setItem('xtron_intro_bgm_vol', String(neonBgmVol));
    updateNeonVolUI();
  };
  const setNeonSfxVol = (v) => {
    neonSfxVol = Math.max(0, Math.min(1, v));
    localStorage.setItem('xtron_intro_sfx_vol', String(neonSfxVol));
    updateNeonVolUI();
  };
  document.getElementById('vcNeonBgmVol')?.addEventListener('input', (e) => {
    setNeonBgmVol(parseFloat(e.target.value) || 0);
  });
  document.getElementById('vcNeonBgmVolVal')?.addEventListener('input', (e) => {
    const p = parseFloat(e.target.value);
    if (Number.isFinite(p)) setNeonBgmVol(p / 100);
  });
  document.getElementById('vcNeonBgmReset')?.addEventListener('dblclick', () => setNeonBgmVol(NEON_DEFAULT_BGM_VOL));
  document.getElementById('vcNeonSfxVol')?.addEventListener('input', (e) => {
    setNeonSfxVol(parseFloat(e.target.value) || 0);
  });
  document.getElementById('vcNeonSfxVolVal')?.addEventListener('input', (e) => {
    const p = parseFloat(e.target.value);
    if (Number.isFinite(p)) setNeonSfxVol(p / 100);
  });
  document.getElementById('vcNeonSfxReset')?.addEventListener('dblclick', () => setNeonSfxVol(NEON_DEFAULT_SFX_VOL));
  vcUI.cdScrub?.addEventListener('input', () => {
    const pct = Math.max(0, Math.min(100, parseInt(vcUI.cdScrub.value, 10) || 0));
    const total = getCountdownInitialSecs();
    stopOpeningCountdown();
    countdownSecs = Math.max(0, Math.round(total * (1 - pct / 100)));
    renderOpeningCountdown();
    if (vcUI.cdScrubVal) vcUI.cdScrubVal.textContent = `${pct}%`;
  });

  function toggleTunePanel(force) {
    const willOpen = typeof force === 'boolean' ? force : !tunePanel.classList.contains('open');
    tunePanel.classList.toggle('open', willOpen);
    document.body.classList.toggle('is-tuning', willOpen);
    if (willOpen) {
      document.body.classList.remove('fs-cursor-hidden');
      if (fsCursorTimer) { clearTimeout(fsCursorTimer); fsCursorTimer = null; }
      syncTunePanelUI();
    } else {
      highlightSelectedText();
      highlightSelectedImg();
    }
  }

  document.getElementById('btnTune')?.addEventListener('click', (e) => { e.stopPropagation(); toggleTunePanel(); });
  document.getElementById('tuneCloseBtn')?.addEventListener('click', () => toggleTunePanel(false));

  document.getElementById('vcResetSlideBtn')?.addEventListener('click', () => {
    const key = getSlideTuneKey();
    selectedTextIdx = 'all';
    selectedImgIdx = 'all';
    delete venueOverrides[key];
    if (slides[currentIdx]?.querySelector('#openingCountdownNum')) {
      delete venueOverrides._countdownMins;
      countdownMinsOverride = 30;
      resetOpeningCountdown();
    }
    applyTuneToScope(getTuneScope(), VC_DEFAULT);
    saveVenueOverrides();
    syncTunePanelUI();
    flashTuneStatus('현재 슬라이드를 원본으로 초기화했습니다.');
  });

  document.getElementById('vcVisShowBtn')?.addEventListener('click', (e) => {
    e.stopPropagation();
    setSlideHidden(currentIdx, false);
    flashTuneStatus('이 슬라이드를 발표 시 표시합니다.');
  });
  document.getElementById('vcVisHideBtn')?.addEventListener('click', (e) => {
    e.stopPropagation();
    if (setSlideHidden(currentIdx, true)) {
      flashTuneStatus('이 슬라이드를 발표 시 건너뜁니다 (미표시).');
    } else {
      flashTuneStatus('최소 1개 슬라이드는 표시되어야 합니다.');
    }
  });

  document.getElementById('vcResetAllBtn')?.addEventListener('click', () => {
    const cnt = countTunedSlides();
    if (cnt > 0 && !confirm(`튜닝된 ${cnt}개 슬라이드의 설정을 모두 초기화할까요?`)) return;
    venueOverrides = {};
    selectedTextIdx = 'all';
    selectedImgIdx = 'all';
    countdownMinsOverride = 30;
    resetOpeningCountdown();
    try { localStorage.removeItem(VC_STORAGE_KEY); } catch (_) {}
    applyAllVenueOverrides();
    markOverviewTunedDots();
    syncTunePanelUI();
    flashTuneStatus('모든 슬라이드 설정을 초기화했습니다.');
  });

  document.getElementById('vcExportBtn')?.addEventListener('click', () => {
    const payload = `/* XTRON 2027 Keynote — Venue Display Overrides (USB Local Only) */\nwindow.VENUE_OVERRIDES = ${JSON.stringify(venueOverrides, null, 2)};\n`;
    const blob = new Blob([payload], { type: 'application/javascript;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'venue-overrides.js';
    document.body.appendChild(a);
    a.click();
    a.remove();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
    flashTuneStatus('다운로드 완료! USB의 index.html 옆에 복사하세요.');
  });

  // Smart Snap Guidelines Layer (Photoshop-style magnet alignment during drag)
  const snapLayer = document.createElement('div');
  snapLayer.className = 'vc-snap-layer';
  snapLayer.innerHTML = `
    <div class="vc-snap-line is-v" id="vcSnapV"></div>
    <div class="vc-snap-line is-h" id="vcSnapH"></div>
    <div class="vc-snap-badge" id="vcSnapBadgeV"></div>
    <div class="vc-snap-badge" id="vcSnapBadgeH"></div>
  `;
  document.body.appendChild(snapLayer);
  const vcSnapV = document.getElementById('vcSnapV');
  const vcSnapH = document.getElementById('vcSnapH');
  const vcSnapBadgeV = document.getElementById('vcSnapBadgeV');
  const vcSnapBadgeH = document.getElementById('vcSnapBadgeH');

  function hideSnapLines() {
    snapLayer.classList.remove('active');
    vcSnapV.classList.remove('show', 'is-ref');
    vcSnapH.classList.remove('show', 'is-ref');
    vcSnapBadgeV.classList.remove('show', 'is-ref');
    vcSnapBadgeH.classList.remove('show', 'is-ref');
  }

  function showSnapV(x, isRef, label) {
    snapLayer.classList.add('active');
    vcSnapV.style.left = `${Math.round(x)}px`;
    vcSnapV.classList.add('show');
    vcSnapV.classList.toggle('is-ref', isRef);
    vcSnapBadgeV.textContent = label;
    vcSnapBadgeV.style.left = `${Math.round(x) + 8}px`;
    vcSnapBadgeV.style.top = '18px';
    vcSnapBadgeV.classList.add('show');
    vcSnapBadgeV.classList.toggle('is-ref', isRef);
  }

  function showSnapH(y, isRef, label) {
    snapLayer.classList.add('active');
    vcSnapH.style.top = `${Math.round(y)}px`;
    vcSnapH.classList.add('show');
    vcSnapH.classList.toggle('is-ref', isRef);
    vcSnapBadgeH.textContent = label;
    vcSnapBadgeH.style.left = '18px';
    vcSnapBadgeH.style.top = `${Math.round(y) + 8}px`;
    vcSnapBadgeH.classList.add('show');
    vcSnapBadgeH.classList.toggle('is-ref', isRef);
  }

  function getStageScaleFor(el) {
    if (!el || !el.closest('.slide-stage')) return 1;
    const raw = parseFloat(getComputedStyle(document.documentElement).getPropertyValue('--stage-scale'));
    return Number.isFinite(raw) && raw > 0.05 ? raw : 1;
  }

  function collectSnapGuides(scope, activeEl) {
    const vGuides = [{ pos: window.innerWidth / 2, isRef: false, label: '화면 중앙' }];
    const hGuides = [{ pos: window.innerHeight / 2, isRef: false, label: '화면 중앙' }];
    if (!scope) return { vGuides, hGuides };
    scope.querySelectorAll('[data-vc-text="1"], [data-vc-img="1"]').forEach(other => {
      if (other === activeEl || other.contains(activeEl) || activeEl.contains(other)) return;
      const r = other.getBoundingClientRect();
      if (r.width < 4 || r.height < 4) return;
      vGuides.push(
        { pos: r.left + r.width / 2, isRef: true, label: '중앙 정렬' },
        { pos: r.left, isRef: true, label: '좌측 정렬' },
        { pos: r.right, isRef: true, label: '우측 정렬' }
      );
      hGuides.push(
        { pos: r.top + r.height / 2, isRef: true, label: '수평 중앙' },
        { pos: r.top, isRef: true, label: '상단 정렬' },
        { pos: r.bottom, isRef: true, label: '하단 정렬' }
      );
    });
    return { vGuides, hGuides };
  }

  // Direct pointer drag for text / individual image targets while E panel is open
  let dragState = null;
  deckEl.addEventListener('pointerdown', (e) => {
    if (!document.body.classList.contains('is-tuning')) return;
    const textTarget = e.target.closest('[data-vc-text="1"]');
    const imgTarget = e.target.closest('[data-vc-img="1"]');
    const target = imgTarget || textTarget;
    if (!target || !target.closest('.slide.active')) return;
    const kind = imgTarget ? 'img' : 'text';
    const key = getSlideTuneKey();
    const cur = getTuneData(key);
    const scope = getTuneScope();
    const multiImgCount = getScopeImgTargets(scope).length;
    const multiTextCount = getScopeTextTargets(scope).length;
    let imgIdx = null;
    let textIdx = null;
    let baseX = cur.textX || 0, baseY = cur.textY || 0;
    if (kind === 'img') {
      if (multiImgCount > 1) {
        imgIdx = target.getAttribute('data-vc-img-idx');
        selectedImgIdx = imgIdx;
        const it = (cur.items && cur.items[imgIdx]) || null;
        baseX = it ? (it.x ?? cur.imgX ?? 0) : (cur.imgX ?? 0);
        baseY = it ? (it.y ?? cur.imgY ?? 0) : (cur.imgY ?? 0);
      } else {
        selectedImgIdx = 'all';
        baseX = cur.imgX || 0;
        baseY = cur.imgY || 0;
      }
      syncTunePanelUI();
    } else {
      if (multiTextCount > 1) {
        textIdx = target.getAttribute('data-vc-text-idx');
        selectedTextIdx = textIdx;
        const it = (cur.textItems && cur.textItems[textIdx]) || null;
        baseX = it ? (it.x ?? cur.textX ?? 0) : (cur.textX ?? 0);
        baseY = it ? (it.y ?? cur.textY ?? 0) : (cur.textY ?? 0);
      } else {
        selectedTextIdx = 'all';
        baseX = cur.textX || 0;
        baseY = cur.textY || 0;
      }
      syncTunePanelUI();
    }
    const startRect = target.getBoundingClientRect();
    dragState = {
      kind,
      imgIdx,
      textIdx,
      el: target,
      startX: e.clientX,
      startY: e.clientY,
      baseX,
      baseY,
      stageScale: getStageScaleFor(target),
      baseRect: startRect,
      guides: collectSnapGuides(scope, target),
      pointerId: e.pointerId
    };
    target.classList.add('vc-dragging');
    try { target.setPointerCapture(e.pointerId); } catch (_) {}
    e.preventDefault();
    e.stopPropagation();
  });
  window.addEventListener('pointermove', (e) => {
    if (!dragState) return;
    const sc = dragState.stageScale || 1;
    const dxScreen = e.clientX - dragState.startX;
    const dyScreen = e.clientY - dragState.startY;
    let snapDxScreen = 0;
    let snapDyScreen = 0;

    hideSnapLines();
    if (!e.shiftKey) {
      const THRESH = 8;
      const br = dragState.baseRect;
      const candX = [
        { pos: br.left + br.width / 2 + dxScreen, prefer: 0 },
        { pos: br.left + dxScreen, prefer: 1 },
        { pos: br.right + dxScreen, prefer: 1 }
      ];
      let bestV = null;
      for (const g of dragState.guides.vGuides) {
        for (const c of candX) {
          const diff = g.pos - c.pos;
          const dist = Math.abs(diff);
          if (dist <= THRESH) {
            const score = dist + (g.isRef ? 0.6 : 0) + c.prefer * 0.4;
            if (!bestV || score < bestV.score) bestV = { diff, g, score };
          }
        }
      }
      if (bestV) {
        snapDxScreen = bestV.diff;
        showSnapV(bestV.g.pos, bestV.g.isRef, bestV.g.label);
      }

      const candY = [
        { pos: br.top + br.height / 2 + dyScreen, prefer: 0 },
        { pos: br.top + dyScreen, prefer: 1 },
        { pos: br.bottom + dyScreen, prefer: 1 }
      ];
      let bestH = null;
      for (const g of dragState.guides.hGuides) {
        for (const c of candY) {
          const diff = g.pos - c.pos;
          const dist = Math.abs(diff);
          if (dist <= THRESH) {
            const score = dist + (g.isRef ? 0.6 : 0) + c.prefer * 0.4;
            if (!bestH || score < bestH.score) bestH = { diff, g, score };
          }
        }
      }
      if (bestH) {
        snapDyScreen = bestH.diff;
        showSnapH(bestH.g.pos, bestH.g.isRef, bestH.g.label);
      }
    }

    const nx = Math.max(-480, Math.min(480, Math.round(dragState.baseX + (dxScreen + snapDxScreen) / sc)));
    const ny = Math.max(-320, Math.min(320, Math.round(dragState.baseY + (dyScreen + snapDyScreen) / sc)));
    const key = getSlideTuneKey();
    const cur = getTuneData(key);
    if (dragState.kind === 'text') {
      if (dragState.textIdx !== null) {
        if (!cur.textItems) cur.textItems = {};
        const prev = cur.textItems[dragState.textIdx] || { scale: cur.textScale ?? 1, x: cur.textX ?? 0, y: cur.textY ?? 0 };
        prev.x = nx; prev.y = ny;
        cur.textItems[dragState.textIdx] = prev;
      } else {
        cur.textX = nx; cur.textY = ny;
      }
    } else if (dragState.imgIdx !== null) {
      if (!cur.items) cur.items = {};
      const prev = cur.items[dragState.imgIdx] || { scale: cur.imgScale ?? 1, x: cur.imgX ?? 0, y: cur.imgY ?? 0 };
      prev.x = nx; prev.y = ny;
      cur.items[dragState.imgIdx] = prev;
    } else {
      cur.imgX = nx; cur.imgY = ny;
    }
    cleanTuneEntry(key, cur);
    applyTuneToScope(getTuneScope(), cur);
    syncTunePanelUI();
  });
  window.addEventListener('pointerup', () => {
    if (!dragState) return;
    dragState.el.classList.remove('vc-dragging');
    dragState = null;
    hideSnapLines();
    saveVenueOverrides();
  });
  window.addEventListener('pointercancel', () => {
    if (!dragState) return;
    dragState.el.classList.remove('vc-dragging');
    dragState = null;
    hideSnapLines();
  });

  // Keep tuning panel synced whenever slide or step changes
  const _origRenderState = renderState;
  renderState = function () {
    _origRenderState();
    if (tunePanel.classList.contains('open')) syncTunePanelUI();
  };

  // ==========================================================================
  // Opening + Award Ceremony Audio Controller (4 Slots + Volume + Fade In/Out)
  // Shortcuts: A(패널) · P(재생/일시정지) · I(페이드 인) · O(페이드 아웃) · [ / ] · D / U(음량)
  // ==========================================================================
  const AWARD_STORAGE_KEY = 'xtron_keynote_award_audio_v1';
  const AWARD_TRACKS = [
    { id: 0, short: '오', name: '오프닝 음원', file: 'opening.mp3', cls: null, isOpening: true, src: 'assets/audio/bgm/opening.mp3' },
    { id: 1, short: '①', name: '시상 ① 음원 (award_3)', file: 'award_3.mp3', cls: 'raffle-blue', src: 'assets/audio/bgm/award_3.mp3' },
    { id: 2, short: '②', name: '시상 ② 음원 (award_2)', file: 'award_2.mp3', cls: 'raffle-green', src: 'assets/audio/bgm/award_2.mp3' },
    { id: 3, short: '③', name: '시상 ③ 음원 (award_1)', file: 'award_1.mp3', cls: 'raffle-gold', src: 'assets/audio/bgm/award_1.mp3' }
  ];

  function loadAwardAudioPrefs() {
    try {
      const raw = localStorage.getItem(AWARD_STORAGE_KEY);
      if (raw) {
        const p = JSON.parse(raw);
        if (p && typeof p === 'object') {
          const offsets = (p.startOffsets && typeof p.startOffsets === 'object') ? p.startOffsets : {};
          return {
            enabled: p.enabled !== false,
            volume: typeof p.volume === 'number' ? Math.max(0, Math.min(1, p.volume)) : 0.72,
            autoPlay: p.autoPlay !== false,
            loop: p.loop !== false,
            startOffsets: {
              0: Math.max(0, Number(offsets[0]) || 0),
              1: Math.max(0, Number(offsets[1]) || 0),
              2: Math.max(0, Number(offsets[2]) || 0),
              3: Math.max(0, Number(offsets[3]) || 0)
            }
          };
        }
      }
    } catch (_) {}
    return { enabled: true, volume: 0.72, autoPlay: true, loop: true, startOffsets: { 0: 0, 1: 0, 2: 0, 3: 0 } };
  }
  const awardPrefs = loadAwardAudioPrefs();
  function saveAwardAudioPrefs() {
    try { localStorage.setItem(AWARD_STORAGE_KEY, JSON.stringify(awardPrefs)); } catch (_) {}
  }
  function getTrackStartOffset(idx) {
    const val = Number(awardPrefs.startOffsets?.[idx] || 0);
    return Number.isFinite(val) && val > 0 ? val : 0;
  }
  function fmtAudioTime(sec) {
    const s = Math.max(0, Math.floor(Number.isFinite(sec) ? sec : 0));
    const h = Math.floor(s / 3600);
    const m = Math.floor((s % 3600) / 60);
    const r = s % 60;
    if (h > 0) return `${h}:${String(m).padStart(2, '0')}:${String(r).padStart(2, '0')}`;
    return `${String(m).padStart(2, '0')}:${String(r).padStart(2, '0')}`;
  }

  // Add compact toggle button in HUD bar
  const hudBar = document.querySelector('.hud-controls');
  let btnAwardAudio = document.getElementById('btnAwardAudio');
  if (hudBar && !btnAwardAudio) {
    btnAwardAudio = document.createElement('button');
    btnAwardAudio.className = 'hud-btn';
    btnAwardAudio.id = 'btnAwardAudio';
    btnAwardAudio.title = '음원 컨트롤 (A)';
    btnAwardAudio.textContent = '음원 (A)';
    const gridBtn = document.getElementById('btnGrid');
    if (gridBtn) hudBar.insertBefore(btnAwardAudio, gridBtn);
    else hudBar.appendChild(btnAwardAudio);
  }

  // Create floating Award Audio Dock (manual toggle only via A / HUD button)
  const awardDock = document.createElement('div');
  awardDock.className = 'award-audio-dock';
  awardDock.id = 'awardAudioDock';
  awardDock.innerHTML = `
    <div class="aa-top">
      <div class="aa-title-wrap">
        <span class="aa-dot" id="aaDot"></span>
        <span class="aa-title" id="aaTrackLabel">시상 ① 음원</span>
        <span class="aa-status" id="aaStatus">대기</span>
      </div>
      <div class="aa-tracks">
        ${AWARD_TRACKS.map(t => `<button type="button" class="aa-track-btn" data-aa-idx="${t.id}" title="${t.name} (${t.src})">${t.short}</button>`).join('')}
      </div>
      <button type="button" class="aa-close-btn" id="aaCloseBtn" title="닫기 (A)">✕</button>
    </div>
    <div class="aa-controls">
      <button type="button" class="aa-btn aa-btn-primary" id="aaPowerBtn" title="재생 / 일시정지 (P)">▶ 재생 (P)</button>
      <button type="button" class="aa-btn" id="aaFadeInBtn" title="부드럽게 커지며 재생 (I)">페이드 인 (I)</button>
      <button type="button" class="aa-btn" id="aaFadeOutBtn" title="부드럽게 줄이며 정지 (O)">페이드 아웃 (O)</button>
      <button type="button" class="aa-btn" id="aaStopBtn" title="즉시 정지 (처음으로)">■</button>
      <div class="aa-vol-wrap">
        <span class="aa-vol-label">음량 [ / ] · D / U</span>
        <input type="range" id="aaVolRange" min="0" max="100" step="1" value="${Math.round(awardPrefs.volume * 100)}">
        <span class="aa-vol-val" id="aaVolVal">${Math.round(awardPrefs.volume * 100)}%</span>
      </div>
      <label class="aa-check" title="시상 화면 '축하드립니다!' 공개 시 지정 음원 자동 시작">
        <input type="checkbox" id="aaAutoChk" ${awardPrefs.autoPlay ? 'checked' : ''}> 자동
      </label>
      <label class="aa-check" title="입장 시간이 길어질 때 자연스럽게 반복 재생">
        <input type="checkbox" id="aaLoopChk" ${awardPrefs.loop ? 'checked' : ''}> 반복
      </label>
      <button type="button" class="aa-btn aa-enable-btn" id="aaEnableBtn" title="음원 기능 켜기/끄기">${awardPrefs.enabled ? 'ON' : 'OFF'}</button>
    </div>
    <div class="aa-seek-row">
      <span class="aa-time" id="aaCurTime">00:00</span>
      <input type="range" id="aaSeekRange" min="0" max="100" step="1" value="0" title="재생 위치 이동">
      <span class="aa-time" id="aaDurTime">--:--</span>
    </div>
    <div class="aa-jump-row">
      <button type="button" class="aa-mini-btn" data-aa-jump="-300" title="5분 뒤로">-5분</button>
      <button type="button" class="aa-mini-btn" data-aa-jump="-60" title="1분 뒤로">-1분</button>
      <button type="button" class="aa-mini-btn" data-aa-jump="60" title="1분 앞으로">+1분</button>
      <button type="button" class="aa-mini-btn" data-aa-jump="300" title="5분 앞으로">+5분</button>
      <button type="button" class="aa-mini-btn aa-mini-accent" id="aaSaveStartBtn" title="현재 위치를 이 음원의 기본 시작점으로 저장">시작점 저장</button>
      <button type="button" class="aa-mini-btn" id="aaResetStartBtn" title="시작점을 00:00으로 초기화">초기화</button>
      <span class="aa-start-badge" id="aaStartBadge">시작 00:00</span>
    </div>
    <div class="aa-hint">파일 경로: <code id="aaPathHint">assets/audio/bgm/opening.mp3</code> · 단축키: <b>A</b> 패널 · <b>P</b> 재생/일시정지 · <b>I</b> 페이드 인 · <b>O</b> 페이드 아웃 · <b>[ ]</b> 음량</div>
  `;
  awardDock.addEventListener('click', (e) => e.stopPropagation());
  awardDock.addEventListener('pointerdown', (e) => e.stopPropagation());
  document.body.appendChild(awardDock);

  const aaDot = awardDock.querySelector('#aaDot');
  const aaTrackLabel = awardDock.querySelector('#aaTrackLabel');
  const aaStatus = awardDock.querySelector('#aaStatus');
  const aaPathHint = awardDock.querySelector('#aaPathHint');
  const aaPowerBtn = awardDock.querySelector('#aaPowerBtn');
  const aaFadeInBtn = awardDock.querySelector('#aaFadeInBtn');
  const aaFadeOutBtn = awardDock.querySelector('#aaFadeOutBtn');
  const aaStopBtn = awardDock.querySelector('#aaStopBtn');
  const aaVolRange = awardDock.querySelector('#aaVolRange');
  const aaVolVal = awardDock.querySelector('#aaVolVal');
  const aaAutoChk = awardDock.querySelector('#aaAutoChk');
  const aaLoopChk = awardDock.querySelector('#aaLoopChk');
  const aaEnableBtn = awardDock.querySelector('#aaEnableBtn');
  const aaCloseBtn = awardDock.querySelector('#aaCloseBtn');
  const aaTrackBtns = Array.from(awardDock.querySelectorAll('.aa-track-btn'));
  const aaSeekRange = awardDock.querySelector('#aaSeekRange');
  const aaCurTime = awardDock.querySelector('#aaCurTime');
  const aaDurTime = awardDock.querySelector('#aaDurTime');
  const aaSaveStartBtn = awardDock.querySelector('#aaSaveStartBtn');
  const aaResetStartBtn = awardDock.querySelector('#aaResetStartBtn');
  const aaStartBadge = awardDock.querySelector('#aaStartBadge');
  const aaJumpBtns = Array.from(awardDock.querySelectorAll('[data-aa-jump]'));
  let aaSeeking = false;

  const awardAudioEls = AWARD_TRACKS.map((t) => {
    const a = new Audio(t.src);
    a.preload = 'none';
    a.loop = awardPrefs.loop;
    a.volume = 0;
    return a;
  });

  let aaCurrentIdx = 0;
  let aaIsPlaying = false;
  let aaFadeRaf = null;
  let aaStateText = '대기';
  let aaPrevRaffleSlide = null;
  let aaPrevRaffleStep = -1;

  function cancelAwardFade() {
    if (aaFadeRaf) { cancelAnimationFrame(aaFadeRaf); aaFadeRaf = null; }
  }

  function updateAwardUI() {
    const tr = AWARD_TRACKS[aaCurrentIdx];
    aaTrackLabel.textContent = tr.name;
    aaTrackLabel.title = `${tr.name} · ${tr.src}`;
    if (aaPathHint) aaPathHint.textContent = tr.src;
    aaStatus.textContent = aaStateText;
    aaDot.classList.toggle('is-playing', aaIsPlaying);
    aaDot.classList.toggle('is-off', !awardPrefs.enabled);
    aaPowerBtn.textContent = aaIsPlaying ? '⏸ 일시정지 (P)' : '▶ 재생 (P)';
    aaPowerBtn.classList.toggle('is-active', aaIsPlaying);
    aaEnableBtn.textContent = awardPrefs.enabled ? 'ON' : 'OFF';
    aaEnableBtn.classList.toggle('is-muted', !awardPrefs.enabled);
    aaVolRange.value = String(Math.round(awardPrefs.volume * 100));
    aaVolVal.textContent = `${Math.round(awardPrefs.volume * 100)}%`;
    aaTrackBtns.forEach((b, i) => b.classList.toggle('is-selected', i === aaCurrentIdx));
    if (btnAwardAudio) btnAwardAudio.classList.toggle('is-on', aaIsPlaying);
    updateAwardSeekUI();
  }

  function updateAwardSeekUI() {
    const el = awardAudioEls[aaCurrentIdx];
    const startOff = getTrackStartOffset(aaCurrentIdx);
    const dur = Number.isFinite(el.duration) && el.duration > 0 ? el.duration : 0;
    const cur = aaSeeking ? Number(aaSeekRange.value || 0) : (el.currentTime || 0);
    if (!aaSeeking) {
      aaSeekRange.max = String(Math.max(1, Math.floor(dur || 100)));
      aaSeekRange.value = String(Math.min(Math.floor(dur || 100), Math.floor(cur)));
    }
    aaCurTime.textContent = fmtAudioTime(cur);
    aaDurTime.textContent = dur > 0 ? fmtAudioTime(dur) : '--:--';
    aaStartBadge.textContent = `시작 ${fmtAudioTime(startOff)}`;
    aaStartBadge.classList.toggle('is-set', startOff > 0);
  }

  function ensureTrackMetadata(idx) {
    const el = awardAudioEls[idx];
    if (el && el.readyState === 0 && el.preload !== 'metadata' && el.preload !== 'auto') {
      el.preload = 'metadata';
      try { el.load(); } catch (_) {}
    }
  }

  function seekAwardTrack(targetSec) {
    const el = awardAudioEls[aaCurrentIdx];
    ensureTrackMetadata(aaCurrentIdx);
    const dur = Number.isFinite(el.duration) && el.duration > 0 ? el.duration : Infinity;
    const clamped = Math.max(0, Math.min(dur === Infinity ? targetSec : Math.max(0, dur - 0.25), targetSec));
    try { el.currentTime = clamped; } catch (_) {}
    updateAwardSeekUI();
  }

  function stopOtherAwardTracks(keepIdx) {
    awardAudioEls.forEach((el, i) => {
      if (i !== keepIdx) {
        try { el.pause(); el.currentTime = 0; el.volume = 0; } catch (_) {}
      }
    });
  }

  function fadeAwardVolume(audioEl, fromVol, toVol, durationMs, label, onDone) {
    cancelAwardFade();
    const start = performance.now();
    aaStateText = label;
    updateAwardUI();
    function tick(now) {
      const p = Math.min(1, (now - start) / Math.max(1, durationMs));
      const eased = toVol > fromVol ? (1 - Math.pow(1 - p, 2.2)) : Math.pow(1 - p, 1.4);
      const v = toVol > fromVol ? (fromVol + (toVol - fromVol) * eased) : (toVol + (fromVol - toVol) * eased);
      try { audioEl.volume = Math.max(0, Math.min(1, v)); } catch (_) {}
      if (p < 1) {
        aaFadeRaf = requestAnimationFrame(tick);
      } else {
        aaFadeRaf = null;
        if (onDone) onDone();
      }
    }
    aaFadeRaf = requestAnimationFrame(tick);
  }

  function playAwardTrack(idx = aaCurrentIdx, fadeMs = 1200, restart = false) {
    if (!awardPrefs.enabled) {
      aaStateText = '음원 꺼짐';
      updateAwardUI();
      return;
    }
    if (idx !== aaCurrentIdx) {
      stopOtherAwardTracks(idx);
      aaCurrentIdx = idx;
    } else {
      stopOtherAwardTracks(idx);
    }
    const el = awardAudioEls[aaCurrentIdx];
    const tr = AWARD_TRACKS[aaCurrentIdx];
    el.loop = awardPrefs.loop;
    const startOff = getTrackStartOffset(aaCurrentIdx);
    if (restart || el.ended) {
      try { el.currentTime = startOff; } catch (_) {}
    } else if (el.paused && el.currentTime === 0 && startOff > 0) {
      try { el.currentTime = startOff; } catch (_) {}
    }
    const startVol = el.paused ? 0 : el.volume;
    if (el.paused) {
      el.volume = 0;
      const playPromise = el.play();
      if (playPromise && typeof playPromise.catch === 'function') {
        playPromise.catch(() => {
          cancelAwardFade();
          aaIsPlaying = false;
          aaStateText = `파일 없음: ${tr.file}`;
          updateAwardUI();
        });
      }
    }
    aaIsPlaying = true;
    fadeAwardVolume(el, startVol, awardPrefs.volume, fadeMs, '페이드 인', () => {
      if (!el.paused) {
        aaStateText = '재생 중';
        updateAwardUI();
      }
    });
  }

  function pauseAwardTrack() {
    cancelAwardFade();
    const el = awardAudioEls[aaCurrentIdx];
    try { el.pause(); } catch (_) {}
    aaIsPlaying = false;
    aaStateText = el.currentTime > 0 ? '일시정지' : '대기';
    updateAwardUI();
  }

  function fadeOutAwardTrack(fadeMs = 1800) {
    const el = awardAudioEls[aaCurrentIdx];
    if (el.paused && !aaIsPlaying) {
      aaStateText = '대기';
      updateAwardUI();
      return;
    }
    const startVol = el.volume;
    fadeAwardVolume(el, startVol, 0, fadeMs, '페이드 아웃', () => {
      try { el.pause(); el.currentTime = getTrackStartOffset(aaCurrentIdx); } catch (_) {}
      aaIsPlaying = false;
      aaStateText = '대기';
      updateAwardUI();
    });
  }

  function hardStopAwardTrack() {
    cancelAwardFade();
    awardAudioEls.forEach((el, i) => {
      try { el.pause(); el.currentTime = getTrackStartOffset(i); el.volume = 0; } catch (_) {}
    });
    aaIsPlaying = false;
    aaStateText = '정지';
    updateAwardUI();
  }

  function setAwardVolume(pct) {
    const val = Math.max(0, Math.min(100, Math.round(pct)));
    awardPrefs.volume = val / 100;
    aaVolRange.value = String(val);
    aaVolVal.textContent = `${val}%`;
    saveAwardAudioPrefs();
    const el = awardAudioEls[aaCurrentIdx];
    if (aaIsPlaying && !el.paused && !aaFadeRaf) {
      el.volume = awardPrefs.volume;
    }
  }

  awardAudioEls.forEach((el, i) => {
    el.addEventListener('loadedmetadata', () => {
      if (i === aaCurrentIdx) {
        const startOff = getTrackStartOffset(i);
        if (el.paused && el.currentTime === 0 && startOff > 0 && startOff < el.duration) {
          try { el.currentTime = startOff; } catch (_) {}
        }
        updateAwardSeekUI();
      }
    });
    el.addEventListener('timeupdate', () => {
      if (i === aaCurrentIdx && !aaSeeking) updateAwardSeekUI();
    });
    el.addEventListener('ended', () => {
      if (!el.loop && i === aaCurrentIdx) {
        aaIsPlaying = false;
        aaStateText = '종료';
        updateAwardUI();
      }
    });
    el.addEventListener('error', () => {
      if (i === aaCurrentIdx) {
        cancelAwardFade();
        aaIsPlaying = false;
        aaStateText = `파일 없음: ${AWARD_TRACKS[i].file}`;
        updateAwardUI();
      }
    });
  });

  function handleAwardAction(action) {
    if (action === 'toggle') {
      if (aaIsPlaying) pauseAwardTrack();
      else playAwardTrack(aaCurrentIdx, 250, false);
    } else if (action === 'fadeIn') {
      playAwardTrack(aaCurrentIdx, 1200, awardAudioEls[aaCurrentIdx].paused && awardAudioEls[aaCurrentIdx].currentTime === 0);
    } else if (action === 'fadeOut') {
      fadeOutAwardTrack(1800);
    } else if (action === 'stop') {
      hardStopAwardTrack();
    } else if (action === 'volDown') {
      setAwardVolume(Math.round(awardPrefs.volume * 100) - 5);
    } else if (action === 'volUp') {
      setAwardVolume(Math.round(awardPrefs.volume * 100) + 5);
    }
  }
  window.__awardAudioAction = handleAwardAction;
  window.__startOpeningAudio = (ms = 1500) => {
    if (!awardPrefs.enabled) return;
    if (aaCurrentIdx !== 0 || !aaIsPlaying) {
      playAwardTrack(0, ms, false);
    }
  };
  window.__fadeOutOpeningAudio = (ms = 2400) => {
    if (aaCurrentIdx === 0 && aaIsPlaying) fadeOutAwardTrack(ms);
  };

  aaPowerBtn.addEventListener('click', () => handleAwardAction('toggle'));
  aaFadeInBtn.addEventListener('click', () => handleAwardAction('fadeIn'));
  aaFadeOutBtn.addEventListener('click', () => handleAwardAction('fadeOut'));
  aaStopBtn.addEventListener('click', () => handleAwardAction('stop'));

  aaVolRange.addEventListener('input', () => {
    setAwardVolume(Number(aaVolRange.value || 0));
  });

  aaSeekRange.addEventListener('pointerdown', () => { aaSeeking = true; });
  aaSeekRange.addEventListener('input', () => {
    aaSeeking = true;
    aaCurTime.textContent = fmtAudioTime(Number(aaSeekRange.value || 0));
  });
  const commitSeek = () => {
    if (!aaSeeking) return;
    aaSeeking = false;
    seekAwardTrack(Number(aaSeekRange.value || 0));
  };
  aaSeekRange.addEventListener('change', commitSeek);
  aaSeekRange.addEventListener('pointerup', commitSeek);

  aaJumpBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      const delta = Number(btn.dataset.aaJump || 0);
      const el = awardAudioEls[aaCurrentIdx];
      seekAwardTrack((el.currentTime || 0) + delta);
    });
  });

  aaSaveStartBtn.addEventListener('click', () => {
    const el = awardAudioEls[aaCurrentIdx];
    const sec = Math.max(0, Math.floor(el.currentTime || 0));
    if (!awardPrefs.startOffsets) awardPrefs.startOffsets = { 0: 0, 1: 0, 2: 0, 3: 0 };
    awardPrefs.startOffsets[aaCurrentIdx] = sec;
    saveAwardAudioPrefs();
    aaStateText = `시작점 저장: ${fmtAudioTime(sec)}`;
    updateAwardUI();
  });

  aaResetStartBtn.addEventListener('click', () => {
    if (!awardPrefs.startOffsets) awardPrefs.startOffsets = { 0: 0, 1: 0, 2: 0, 3: 0 };
    awardPrefs.startOffsets[aaCurrentIdx] = 0;
    saveAwardAudioPrefs();
    seekAwardTrack(0);
    aaStateText = '시작점 초기화';
    updateAwardUI();
  });

  aaAutoChk.addEventListener('change', () => {
    awardPrefs.autoPlay = aaAutoChk.checked;
    saveAwardAudioPrefs();
  });
  aaLoopChk.addEventListener('change', () => {
    awardPrefs.loop = aaLoopChk.checked;
    awardAudioEls.forEach((el) => { el.loop = awardPrefs.loop; });
    saveAwardAudioPrefs();
  });
  aaEnableBtn.addEventListener('click', () => {
    awardPrefs.enabled = !awardPrefs.enabled;
    saveAwardAudioPrefs();
    if (!awardPrefs.enabled) {
      if (aaIsPlaying) fadeOutAwardTrack(800);
      else { aaStateText = '음원 꺼짐'; updateAwardUI(); }
    } else {
      aaStateText = '대기';
      updateAwardUI();
    }
  });

  aaTrackBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      const idx = Number(btn.dataset.aaIdx || 0);
      ensureTrackMetadata(idx);
      if (aaIsPlaying) playAwardTrack(idx, 900, true);
      else { aaCurrentIdx = idx; aaStateText = '대기'; updateAwardUI(); }
    });
  });

  function toggleAwardDock(force) {
    const nextOpen = typeof force === 'boolean' ? force : !awardDock.classList.contains('open');
    awardDock.classList.toggle('open', nextOpen);
    if (nextOpen) {
      ensureTrackMetadata(aaCurrentIdx);
      updateAwardSeekUI();
    }
    btnAwardAudio?.blur();
  }
  window.__toggleAwardAudioDock = toggleAwardDock;
  btnAwardAudio?.addEventListener('click', (e) => { e.stopPropagation(); toggleAwardDock(); });
  aaCloseBtn.addEventListener('click', () => toggleAwardDock(false));

  let aaDelayTimer = null;
  function clearAwardDelayTimer() {
    if (aaDelayTimer) { clearTimeout(aaDelayTimer); aaDelayTimer = null; }
  }

  function syncAwardAudioToSlide() {
    const active = slides[currentIdx];
    const isOpeningSlide = Boolean(active?.querySelector('#openingCountdownNum'));
    const matchedIdx = active ? AWARD_TRACKS.findIndex((t) => t.cls && active.classList.contains(t.cls)) : -1;
    const isRaffle = matchedIdx >= 0;
    const step = active ? parseInt(active.dataset.step || '0', 10) : 0;

    if (isOpeningSlide) {
      clearAwardDelayTimer();
      if (!aaIsPlaying) {
        aaCurrentIdx = 0;
        updateAwardUI();
      }
      aaPrevRaffleSlide = null;
      aaPrevRaffleStep = -1;
      return;
    }

    // Auto fade out opening BGM when leaving countdown slide into intro/presentation
    if (aaCurrentIdx === 0 && aaIsPlaying) {
      fadeOutAwardTrack(2200);
    }

    if (isRaffle) {
      if (aaPrevRaffleSlide !== active) {
        clearAwardDelayTimer();
        aaPrevRaffleSlide = active;
        aaPrevRaffleStep = step;
        if (!aaIsPlaying) aaCurrentIdx = matchedIdx;
        else if (aaCurrentIdx !== matchedIdx) {
          fadeOutAwardTrack(900);
          aaCurrentIdx = matchedIdx;
        }
        updateAwardUI();
      } else if (step !== aaPrevRaffleStep) {
        const enteredWin = (step === 2 && aaPrevRaffleStep < 2);
        const steppedBack = (step < 2 && aaPrevRaffleStep === 2);
        aaPrevRaffleStep = step;
        if (enteredWin && awardPrefs.autoPlay && awardPrefs.enabled) {
          clearAwardDelayTimer();
          aaDelayTimer = setTimeout(() => {
            aaDelayTimer = null;
            if (slides[currentIdx] === active && parseInt(active.dataset.step || '0', 10) === 2) {
              playAwardTrack(matchedIdx, 650, true);
            }
          }, 1000);
        } else if (steppedBack) {
          clearAwardDelayTimer();
          if (aaIsPlaying) fadeOutAwardTrack(1000);
        }
      }
    } else if (aaPrevRaffleSlide !== null) {
      clearAwardDelayTimer();
      aaPrevRaffleSlide = null;
      aaPrevRaffleStep = -1;
      if (aaIsPlaying && awardPrefs.autoPlay) fadeOutAwardTrack(1800);
    }
  }

  const _origRenderStateWithTune = renderState;
  renderState = function () {
    _origRenderStateWithTune();
    syncAwardAudioToSlide();
  };
  updateAwardUI();

  tagTuneTargets();
  applyAllVenueOverrides();
  markOverviewTunedDots();
  renderState();
})();
