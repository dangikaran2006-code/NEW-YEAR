/**
 * Neha Didi ❤️ - New Year 2027 Surprise (From Younger Brother Karan)
 */
document.addEventListener('DOMContentLoaded', () => {
  const sfx = () => (window.GameAudio ? window.GameAudio.SFX : null);
  const fx = () => window.RoyalEffects || null;

  /* ------------------------------------------------------------------------
     HUD Score & Badges
     ------------------------------------------------------------------------ */
  let score = 0;
  const badges = new Set();
  const hudXP = document.getElementById('hud-xp');
  const hudBadges = document.getElementById('hud-badges');

  function addScore(pts) {
    score += pts;
    if (hudXP) hudXP.textContent = String(score);
  }

  function unlockBadge(key) {
    badges.add(key);
    if (hudBadges) hudBadges.textContent = `${badges.size} / 4`;
  }

  /* ------------------------------------------------------------------------
     0. New Year 2027 Lock Gate (Asia/Kolkata IST: Jan 1, 2027 12:00 AM)
     ------------------------------------------------------------------------ */
  const UNLOCK_STORAGE_KEY = 'neha_didi_2027_unlocked';
  const target2027 = new Date('2027-01-01T00:00:00+05:30').getTime();

  const lockScreen = document.getElementById('lock-countdown-screen');
  const lockStars = document.getElementById('lock-stars');
  const lockSparkles = document.getElementById('lock-sparkles');
  const lockDays = document.getElementById('lock-days');
  const lockHours = document.getElementById('lock-hours');
  const lockMinutes = document.getElementById('lock-minutes');
  const lockSeconds = document.getElementById('lock-seconds');
  const lockKicker = document.getElementById('lock-kicker');
  const lockWaitingTitle = document.getElementById('lock-waiting-title');
  const lockSub = document.getElementById('lock-sub');
  const lockGrid = document.getElementById('lock-countdown-grid');
  const lockReveal = document.getElementById('lock-midnight-reveal');

  const openingScreen = document.getElementById('opening-screen');
  const appShell = document.getElementById('app-shell');
  const openBtn = document.getElementById('open-surprise-btn');
  const typingEl = document.getElementById('opening-typing');

  const introMsg =
    'Brace yourself for 4 story chapters, sibling roasts, mystery gift boxes, and a midnight 2027 countdown!';
  let typeIdx = 0;

  function typeIntro() {
    if (!typingEl) return;
    if (typeIdx <= introMsg.length) {
      typingEl.textContent = introMsg.slice(0, typeIdx);
      typeIdx += 1;
      setTimeout(typeIntro, 24);
    }
  }

  function populateSky(starsEl, sparklesEl) {
    if (starsEl) {
      for (let i = 0; i < 65; i++) {
        const st = document.createElement('span');
        st.className = 'cinema-star';
        const size = Math.random() * 2.5 + 1;
        st.style.width = `${size}px`;
        st.style.height = `${size}px`;
        st.style.left = `${Math.random() * 100}%`;
        st.style.top = `${Math.random() * 78}%`;
        st.style.setProperty('--dur', `${(12 + Math.random() * 14).toFixed(1)}s`);
        st.style.animationDelay = `${(Math.random() * 5).toFixed(2)}s`;
        starsEl.appendChild(st);
      }
    }
    if (sparklesEl) {
      for (let i = 0; i < 24; i++) {
        const sp = document.createElement('span');
        sp.className = 'cinema-sparkle';
        const size = Math.random() * 5 + 3;
        sp.style.width = `${size}px`;
        sp.style.height = `${size}px`;
        sp.style.left = `${Math.random() * 100}%`;
        sp.style.top = `${20 + Math.random() * 70}%`;
        sp.style.setProperty('--dur', `${(5 + Math.random() * 5).toFixed(1)}s`);
        sp.style.animationDelay = `${(Math.random() * 6).toFixed(2)}s`;
        sparklesEl.appendChild(sp);
      }
    }
  }

  // Twinkling stars & tiny floating hearts
  populateSky(lockStars, null);

  const tinyHeartsEl = document.getElementById('floating-tiny-hearts');
  if (tinyHeartsEl) {
    const hColors = ['#f59e0b', '#f472b6', '#fb7185'];
    for (let i = 0; i < 8; i++) {
      const h = document.createElement('span');
      h.className = 'tiny-heart-float';
      h.textContent = '♥';
      h.style.color = hColors[i % hColors.length];
      h.style.left = `${8 + Math.random() * 84}%`;
      h.style.top = `${15 + Math.random() * 70}%`;
      h.style.setProperty('--fh-dur', `${(7 + Math.random() * 5).toFixed(1)}s`);
      h.style.animationDelay = `${(Math.random() * 4).toFixed(2)}s`;
      tinyHeartsEl.appendChild(h);
    }
  }

  const lockPreviewFwBtn = document.getElementById('lock-preview-fw-btn');
  if (lockPreviewFwBtn) {
    lockPreviewFwBtn.addEventListener('click', () => {
      if (sfx()) sfx().win();
      if (fx()) fx().launchFireworkSalvo(8);
    });
  }

  const istNowEl = document.getElementById('ist-now-value');
  const istFormatter = new Intl.DateTimeFormat('en-IN', {
    timeZone: 'Asia/Kolkata',
    day: '2-digit',
    month: 'short',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit',
    hour12: true
  });

  function showUnlockedWelcome() {
    if (lockScreen) lockScreen.hidden = true;
    if (openingScreen) openingScreen.hidden = false;
    typeIntro();
  }

  const alreadyUnlocked =
    Date.now() >= target2027 || localStorage.getItem(UNLOCK_STORAGE_KEY) === 'true';

  if (alreadyUnlocked) {
    localStorage.setItem(UNLOCK_STORAGE_KEY, 'true');
    showUnlockedWelcome();
  } else {
    let lockLastSec = null;
    let lockTriggered = false;
    let lockInterval = null;

    function updateLockCountdown() {
      const now = Date.now();
      if (istNowEl) istNowEl.textContent = istFormatter.format(now);
      const diff = target2027 - now;
      if (diff <= 0) {
        if (lockTriggered) return;
        lockTriggered = true;
        if (lockInterval) clearInterval(lockInterval);
        localStorage.setItem(UNLOCK_STORAGE_KEY, 'true');

        if (lockScreen) lockScreen.classList.remove('is-final-ten');
        if (lockWaitingTitle) lockWaitingTitle.hidden = true;
        if (lockSub) lockSub.hidden = true;
        if (lockGrid) lockGrid.hidden = true;
        const istLine = document.getElementById('ist-now-line');
        const lockActions = document.getElementById('original-lock-actions');
        const bottomNote = document.getElementById('original-bottom-note');
        if (istLine) istLine.hidden = true;
        if (lockActions) lockActions.hidden = true;
        if (bottomNote) bottomNote.hidden = true;
        if (lockReveal) lockReveal.hidden = false;
        if (lockKicker) lockKicker.textContent = '01.01.2027 • MIDNIGHT IST';

        if (fx()) {
          fx().launchFireworkSalvo(14);
          fx().burstConfetti(window.innerWidth * 0.25, window.innerHeight * 0.35, 90);
          fx().burstConfetti(window.innerWidth * 0.5, window.innerHeight * 0.25, 110);
          fx().burstConfetti(window.innerWidth * 0.75, window.innerHeight * 0.35, 90);
        }

        if (window.GameAudio && window.GameAudio.isMusicPlaying() && sfx()) {
          sfx().fanfare();
        }

        setTimeout(() => {
          if (lockScreen) lockScreen.classList.add('is-leaving');
          setTimeout(showUnlockedWelcome, 650);
        }, 3400);
        return;
      }

      const totalSec = Math.ceil(diff / 1000);
      const d = Math.floor(diff / 86400000);
      const h = Math.floor((diff / 3600000) % 24);
      const m = Math.floor((diff / 60000) % 60);
      const s = Math.floor((diff / 1000) % 60);

      if (lockDays) lockDays.textContent = String(d).padStart(2, '0');
      if (lockHours) lockHours.textContent = String(h).padStart(2, '0');
      if (lockMinutes) lockMinutes.textContent = String(m).padStart(2, '0');
      if (lockSeconds) {
        lockSeconds.textContent = String(s).padStart(2, '0');
        lockSeconds.classList.remove('tick-pop');
        void lockSeconds.offsetWidth;
        lockSeconds.classList.add('tick-pop');
      }

      if (totalSec <= 10) {
        if (lockScreen) lockScreen.classList.add('is-final-ten');
        if (lockKicker) lockKicker.textContent = `FINAL COUNTDOWN • 00:00:${String(totalSec).padStart(2, '0')}`;
        if (lockLastSec !== totalSec) {
          lockLastSec = totalSec;
          if (window.GameAudio && window.GameAudio.isMusicPlaying() && sfx()) {
            sfx().tick(11 - totalSec);
          }
        }
      }
    }

    updateLockCountdown();
    lockInterval = window.setInterval(updateLockCountdown, 1000);
  }

  if (openBtn) {
    openBtn.addEventListener('click', () => {
      if (sfx()) sfx().win();
      if (fx()) {
        fx().burstConfetti(window.innerWidth / 2, window.innerHeight / 2, 115);
        fx().launchFireworkSalvo(5);
      }
      if (openingScreen) openingScreen.classList.add('is-leaving');
      setTimeout(() => {
        if (openingScreen) openingScreen.hidden = true;
        if (appShell) appShell.hidden = false;
      }, 460);
    });
  }

  /* ------------------------------------------------------------------------
     Stage Navigation
     ------------------------------------------------------------------------ */
  const stageBtns = document.querySelectorAll('.stage-btn');
  const stagePanels = document.querySelectorAll('.stage-panel');

  function goToStage(name) {
    stageBtns.forEach((b) => b.classList.toggle('active', b.dataset.stage === name));
    stagePanels.forEach((p) => p.classList.toggle('active', p.id === `stage-${name}`));
    if (window.GameAudio && window.GameAudio.setMode) {
      window.GameAudio.setMode(name === 'emotional' ? 'emotional' : 'pop');
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  stageBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      if (sfx()) sfx().click();
      goToStage(btn.dataset.stage);
    });
  });

  const goCountdownBtn = document.getElementById('go-countdown-btn');
  if (goCountdownBtn) {
    goCountdownBtn.addEventListener('click', () => {
      if (sfx()) sfx().click();
      goToStage('countdown');
    });
  }

  /* ------------------------------------------------------------------------
     2. Story Chapters (4 Interactive Chapters)
     ------------------------------------------------------------------------ */
  const chapters = [
    {
      emoji: '😂👑',
      title: 'Chapter 1: The Boss Arrived First',
      text: 'You came into this world first and immediately decided that being the elder sister meant having permanent CEO rights over the house — and over me!',
      tease: 'Didi Law #1: "Because I am older, that is why!"'
    },
    {
      emoji: '🥊📺',
      title: 'Chapter 2: Legendary Sibling Fights',
      text: 'From fighting over the TV remote to blaming each other in front of Mom, our arguments could win an Oscar. Yet somehow, we were always laughing five minutes later.',
      tease: 'Scoreboard: Too many fights to count, zero grudges kept.'
    },
    {
      emoji: '🛡️❤️',
      title: 'Chapter 3: Quiet Care & Secret Support',
      text: 'Behind all the scolding and teasing, you have always been the one quietly checking if I ate, guiding me when I was stuck, and protecting me from the world.',
      tease: 'Only Neha Didi is allowed to annoy Karan — nobody else!'
    },
    {
      emoji: '🎆✨',
      title: 'Chapter 4: Stepping Into 2027 Together',
      text: 'Here is to another year of chaos, late-night talks, shared snacks, and cheering each other on. Happy New Year 2027 in advance, Didi!',
      tease: '2027 Goal: Slightly fewer fights... maybe.'
    }
  ];

  let chapterIdx = 0;
  const pillsEl = document.getElementById('story-chapter-pills');
  const storyCardEl = document.getElementById('story-stage-card');
  const storyCounterEl = document.getElementById('story-counter');

  function renderStory() {
    if (!pillsEl || !storyCardEl) return;
    pillsEl.innerHTML = chapters
      .map((_, i) => `<button type="button" class="chapter-pill ${i === chapterIdx ? 'active' : ''}" data-ch="${i}">Ch. ${i + 1}</button>`)
      .join('');

    pillsEl.querySelectorAll('.chapter-pill').forEach((btn) => {
      btn.addEventListener('click', () => {
        if (sfx()) sfx().select();
        chapterIdx = Number(btn.dataset.ch);
        addScore(15);
        renderStory();
      });
    });

    const ch = chapters[chapterIdx];
    storyCardEl.innerHTML = `
      <div class="story-emoji">${ch.emoji}</div>
      <h3 class="story-title">${ch.title}</h3>
      <p class="story-text">${ch.text}</p>
      <div class="story-tease">${ch.tease}</div>
    `;
    if (storyCounterEl) storyCounterEl.textContent = `Chapter ${chapterIdx + 1} of ${chapters.length}`;
  }

  document.getElementById('story-prev-btn').addEventListener('click', () => {
    if (sfx()) sfx().click();
    chapterIdx = (chapterIdx - 1 + chapters.length) % chapters.length;
    renderStory();
  });
  document.getElementById('story-next-btn').addEventListener('click', () => {
    if (sfx()) sfx().select();
    chapterIdx = (chapterIdx + 1) % chapters.length;
    addScore(15);
    renderStory();
  });
  renderStory();

  /* ------------------------------------------------------------------------
     3. Fun Zone Tabs
     ------------------------------------------------------------------------ */
  const arcadeTabs = document.querySelectorAll('.arcade-tab');
  const arcadeBoxes = document.querySelectorAll('.arcade-box');

  arcadeTabs.forEach((tab) => {
    tab.addEventListener('click', () => {
      if (sfx()) sfx().click();
      const g = tab.dataset.game;
      arcadeTabs.forEach((t) => t.classList.toggle('active', t === tab));
      arcadeBoxes.forEach((b) => b.classList.toggle('active', b.id === `game-${g}`));
    });
  });

  // Game 1: Didi vs Brother Quiz
  const quizData = [
    {
      q: 'Who starts 80% of the teasing in the house?',
      opts: ['Karan (proudly)', 'Neha Didi', 'The Wi-Fi router', 'Mom'],
      ans: 'Karan (proudly)',
      react: 'And Karan regrets nothing! 😂'
    },
    {
      q: 'Who wins almost every argument with one "Elder Sister" stare?',
      opts: ['Karan', 'Neha Didi', 'Nobody', 'The Neighbour'],
      ans: 'Neha Didi',
      react: 'Unbeatable superpower!'
    },
    {
      q: 'What happens when Karan says "I am not hungry"?',
      opts: ['He sleeps', 'He eats half of Didi’s snacks', 'He cooks', 'He goes jogging'],
      ans: 'He eats half of Didi’s snacks',
      react: 'Your snacks are never safe!'
    },
    {
      q: 'Who secretly cares the most even while acting tough?',
      opts: ['Neha Didi', 'Batman', 'A stranger', 'Nobody'],
      ans: 'Neha Didi',
      react: '100% pure gold heart underneath!'
    },
    {
      q: 'Who is the luckiest younger brother in 2027?',
      opts: ['Karan', 'Tony Stark', 'Spider-Man', 'Anyone else'],
      ans: 'Karan',
      react: 'Because he has Neha Didi! ❤️'
    }
  ];

  let qIdx = 0;
  let qScore = 0;
  const quizBody = document.getElementById('quiz-body');
  const quizProg = document.getElementById('quiz-progress');

  function renderQuiz() {
    if (!quizBody) return;
    if (qIdx >= quizData.length) {
      unlockBadge('quiz');
      if (quizProg) quizProg.textContent = 'DONE!';
      quizBody.innerHTML = `
        <div style="text-align:center;">
          <h3 class="gold-shimmer" style="font-size:2rem;">${qScore} / ${quizData.length}</h3>
          <p>Official Sibling Legend!</p>
          <div class="reward-banner">
            <strong>🏆 Winning Message:</strong><br/>
            You unlocked the "Zero Chores For 1 Day" Voucher — signed by Karan! 👑
          </div>
          <button type="button" class="btn-ghost-royal" id="q-retry" style="margin-top:1rem;">Play Again 🔄</button>
        </div>
      `;
      document.getElementById('q-retry').addEventListener('click', () => {
        qIdx = 0;
        qScore = 0;
        renderQuiz();
      });
      if (sfx()) sfx().win();
      if (fx()) fx().burstConfetti(window.innerWidth / 2, window.innerHeight * 0.45, 70);
      return;
    }

    const item = quizData[qIdx];
    if (quizProg) quizProg.textContent = `Q${qIdx + 1} / ${quizData.length}`;
    quizBody.innerHTML = `
      <p class="quiz-q">${item.q}</p>
      <div class="quiz-opts">
        ${item.opts.map((o) => `<button type="button" class="quiz-opt" data-o="${o.replace(/"/g, '&quot;')}">${o}</button>`).join('')}
      </div>
      <div id="q-fb"></div>
    `;
    const btns = quizBody.querySelectorAll('.quiz-opt');
    btns.forEach((b) => {
      b.addEventListener('click', () => {
        const ok = b.dataset.o === item.ans;
        if (ok) { qScore += 1; addScore(30); if (sfx()) sfx().correct(); }
        else if (sfx()) sfx().wrong();
        btns.forEach((x) => {
          x.disabled = true;
          if (x.dataset.o === item.ans) x.classList.add('correct');
          else if (x === b && !ok) x.classList.add('wrong');
        });
        document.getElementById('q-fb').innerHTML = `
          <div class="reaction-box"><strong>${ok ? 'Spot on! 🎉' : 'Nice try! 😄'}</strong> — ${item.react}</div>
          <button type="button" class="btn-royal btn-sm" id="q-next">${qIdx + 1 < quizData.length ? 'Next →' : 'See Reward 🎁'}</button>
        `;
        document.getElementById('q-next').addEventListener('click', () => { qIdx += 1; renderQuiz(); });
      });
    });
  }
  renderQuiz();

  // Game 2: Funny Roast Challenge
  const roasts = [
    { line: 'Didi, you spend 30 minutes getting ready just to go to the living room!', reply: 'Haha, guilty! 😂' },
    { line: 'Your "I will be ready in 5 minutes" actually means 45 minutes in IST.', reply: 'Facts! ⏰' },
    { line: 'You act like the strict boss of the house... until you need Karan to bring snacks.', reply: 'Caught! 🍿' },
    { line: 'Your phone gallery is 90% selfies and 10% blurry photos of Karan blinking.', reply: 'True story! 📸' }
  ];
  let rIdx = 0;
  let rPoints = 0;
  const roastBody = document.getElementById('roast-body');
  const roastBadge = document.getElementById('roast-score-badge');

  function renderRoast() {
    if (!roastBody) return;
    if (roastBadge) roastBadge.textContent = `Roasts: ${rIdx} / ${roasts.length}`;
    if (rIdx >= roasts.length) {
      unlockBadge('roast');
      roastBody.innerHTML = `
        <div style="text-align:center;">
          <h3 class="gold-shimmer" style="font-size:1.7rem;">Roast Challenge Survived! 🔥</h3>
          <p>You took ${rPoints} roast points like a true queen!</p>
          <div class="reward-banner">
            <strong>🏆 Winning Message:</strong><br/>
            "Official Roast-Proof Didi" Badge + 1 Free Ice Cream from Karan! 🍨
          </div>
          <button type="button" class="btn-ghost-royal" id="r-retry" style="margin-top:1rem;">Roast Again 🔄</button>
        </div>
      `;
      document.getElementById('r-retry').addEventListener('click', () => { rIdx = 0; rPoints = 0; renderRoast(); });
      if (sfx()) sfx().win();
      return;
    }

    const r = roasts[rIdx];
    roastBody.innerHTML = `
      <div class="roast-card">
        <p style="font-size:1.12rem;">"${r.line}"</p>
      </div>
      <div class="roast-btns">
        <button type="button" class="btn-royal btn-sm" id="roast-accept">${r.reply} (+25 pts)</button>
        <button type="button" class="btn-ghost-royal btn-sm" id="roast-counter">Roast Karan Back! 😤 (+30 pts)</button>
      </div>
    `;
    document.getElementById('roast-accept').addEventListener('click', () => {
      rPoints += 25; addScore(25); rIdx += 1; if (sfx()) sfx().pop(); renderRoast();
    });
    document.getElementById('roast-counter').addEventListener('click', () => {
      rPoints += 30; addScore(30); rIdx += 1; if (sfx()) sfx().correct(); renderRoast();
    });
  }
  renderRoast();

  // Game 3: Who is the real boss?
  const bossRounds = [
    { scenario: 'Round 1: Both want the last slice of pizza on the table. Who gets it?', didi: 25, karan: 10 },
    { scenario: 'Round 2: Weekend movie night — who controls the TV remote?', didi: 30, karan: 10 },
    { scenario: 'Round 3: Mom asks who left the lights on. Who wins the debate?', didi: 25, karan: 15 },
    { scenario: 'Round 4: Who actually gives the best advice when things get serious?', didi: 30, karan: 10 }
  ];
  let bRound = 0;
  let didiPower = 50;
  let karanPower = 50;
  const bossBody = document.getElementById('boss-body');
  const bossProg = document.getElementById('boss-progress');

  function renderBoss() {
    if (!bossBody) return;
    const total = didiPower + karanPower;
    const didiPct = Math.round((didiPower / total) * 100);
    const karanPct = 100 - didiPct;

    if (bRound >= bossRounds.length) {
      unlockBadge('boss');
      if (bossProg) bossProg.textContent = 'FINAL!';
      const winner = didiPct >= 50 ? 'NEHA DIDI IS THE UNDISPUTED BOSS! 👑' : 'WAIT... KARAN ACTUALLY WON?! 😂';
      bossBody.innerHTML = `
        <div class="boss-meter-wrap">
          <div class="boss-meter-labels"><span>Neha Didi (${didiPct}%)</span><span>Karan (${karanPct}%)</span></div>
          <div class="boss-meter-bar"><div class="boss-fill-didi" style="width:${didiPct}%"></div><div class="boss-fill-karan" style="width:${karanPct}%"></div></div>
        </div>
        <div style="text-align:center;">
          <h3 class="gold-shimmer">${winner}</h3>
          <div class="reward-banner">
            <strong>🏆 Winning Message:</strong><br/>
            Crown secured! Karan officially bows down to the Real Boss of 2027! 🙇‍♂️👑
          </div>
          <button type="button" class="btn-ghost-royal" id="b-retry" style="margin-top:1rem;">Rematch 🔄</button>
        </div>
      `;
      document.getElementById('b-retry').addEventListener('click', () => {
        bRound = 0; didiPower = 50; karanPower = 50; renderBoss();
      });
      if (sfx()) sfx().win();
      if (fx()) fx().burstConfetti(window.innerWidth / 2, window.innerHeight * 0.45, 70);
      return;
    }

    const r = bossRounds[bRound];
    if (bossProg) bossProg.textContent = `Round ${bRound + 1} / ${bossRounds.length}`;
    bossBody.innerHTML = `
      <div class="boss-meter-wrap">
        <div class="boss-meter-labels"><span>Neha Didi (${didiPct}%)</span><span>Karan (${karanPct}%)</span></div>
        <div class="boss-meter-bar"><div class="boss-fill-didi" style="width:${didiPct}%"></div><div class="boss-fill-karan" style="width:${karanPct}%"></div></div>
      </div>
      <p class="quiz-q" style="text-align:center;">${r.scenario}</p>
      <div class="roast-btns">
        <button type="button" class="btn-royal btn-sm" id="vote-didi">👑 Neha Didi Wins!</button>
        <button type="button" class="btn-ghost-royal btn-sm" id="vote-karan">😎 Karan Wins!</button>
      </div>
    `;
    document.getElementById('vote-didi').addEventListener('click', () => {
      didiPower += r.didi; addScore(30); bRound += 1; if (sfx()) sfx().select(); renderBoss();
    });
    document.getElementById('vote-karan').addEventListener('click', () => {
      karanPower += r.karan; addScore(20); bRound += 1; if (sfx()) sfx().pop(); renderBoss();
    });
  }
  renderBoss();

  // Game 4: Random Funny Challenge Generator
  const dares = [
    'Text Karan "You are actually the coolest brother" without laughing!',
    'Give Karan a 10-second dramatic speech about why you are the Boss!',
    'Share half of your next favorite snack with Karan in 2027!',
    'Take a funny selfie together right after midnight on New Year!',
    'Let Karan pick the next family movie without complaining once!'
  ];
  let dareCount = 0;
  const dareTextEl = document.getElementById('dare-text');
  const dareBadge = document.getElementById('dare-count-badge');
  const dareFeedback = document.getElementById('dare-feedback');

  document.getElementById('gen-dare-btn').addEventListener('click', () => {
    if (sfx()) sfx().click();
    const pick = dares[Math.floor(Math.random() * dares.length)];
    if (dareTextEl) dareTextEl.textContent = pick;
    if (dareFeedback) dareFeedback.hidden = true;
  });

  document.getElementById('accept-dare-btn').addEventListener('click', () => {
    dareCount += 1;
    addScore(25);
    unlockBadge('dare');
    if (dareBadge) dareBadge.textContent = `Completed: ${dareCount}`;
    if (sfx()) sfx().win();
    if (fx()) fx().burstConfetti(window.innerWidth / 2, window.innerHeight * 0.5, 55);
    if (dareFeedback) {
      dareFeedback.hidden = false;
      dareFeedback.innerHTML = '<strong>🎉 Challenge Accepted!</strong> +25 pts added — Karan owes you a high-five &amp; chocolate!';
    }
  });

  /* ------------------------------------------------------------------------
     4. Surprise Zone (3 Mystery Boxes, Cute Notes, Interactive Envelope)
     ------------------------------------------------------------------------ */
  const mysteryBoxes = [
    { title: 'Mystery Box #1 👑', msg: 'Inside: Unlimited Elder Sister Respect (valid all 365 days of 2027)!' },
    { title: 'Mystery Box #2 🍫', msg: 'Inside: Emergency Chocolate &amp; Dessert Delivery Voucher from Karan!' },
    { title: 'Mystery Box #3 💖', msg: 'Inside: Karan’s permanent promise to always stand by you, no matter what!' }
  ];

  const boxesGrid = document.getElementById('mystery-boxes-grid');
  if (boxesGrid) {
    mysteryBoxes.forEach((b) => {
      const card = document.createElement('div');
      card.className = 'crate-card';
      card.tabIndex = 0;
      card.setAttribute('role', 'button');
      card.innerHTML = `
        <div class="crate-box" aria-hidden="true"><div class="crate-lid"></div><div class="crate-body"></div></div>
        <h3 class="crate-title">${b.title}</h3>
        <p class="crate-hint">Tap to Open 🎁</p>
        <p class="crate-msg">${b.msg}</p>
      `;
      const toggle = () => {
        const opened = card.classList.toggle('is-opened');
        if (opened) {
          addScore(30);
          if (sfx()) sfx().pop();
          if (fx()) {
            const r = card.getBoundingClientRect();
            fx().burstConfetti(r.left + r.width / 2, r.top + r.height / 2, 50);
          }
        }
      };
      card.addEventListener('click', toggle);
      card.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); toggle(); }
      });
      boxesGrid.appendChild(card);
    });
  }

  const cuteNotes = [
    '"You are the best elder sister anyone could ask for — even when you steal the TV remote!"',
    '"Thank you for always listening to my nonsense and still smiling, Didi. ❤️"',
    '"No matter how old we get, I will always be your annoying little brother cheering for you!"',
    '"May 2027 bring you peace, big wins, and zero headaches from me (okay, minimal headaches)!"'
  ];
  let noteIdx = 0;
  const cuteNoteEl = document.getElementById('cute-note-text');
  const nextCuteBtn = document.getElementById('next-cute-note-btn');

  if (cuteNoteEl) cuteNoteEl.textContent = cuteNotes[0];
  if (nextCuteBtn) {
    nextCuteBtn.addEventListener('click', () => {
      if (sfx()) sfx().select();
      noteIdx = (noteIdx + 1) % cuteNotes.length;
      if (cuteNoteEl) cuteNoteEl.textContent = cuteNotes[noteIdx];
      addScore(10);
    });
  }

  const envelopeWrap = document.getElementById('envelope-wrap');
  const envelopeLabel = document.getElementById('envelope-label');
  if (envelopeWrap) {
    const toggleEnv = () => {
      const open = envelopeWrap.classList.toggle('is-open');
      envelopeWrap.setAttribute('aria-expanded', String(open));
      if (envelopeLabel) envelopeLabel.textContent = open ? 'Envelope Opened ❤️' : 'Tap to Open Envelope';
      if (open) {
        addScore(30);
        if (sfx()) sfx().win();
        if (fx()) fx().burstConfetti(window.innerWidth / 2, window.innerHeight * 0.55, 65);
      }
    };
    envelopeWrap.addEventListener('click', toggleEnv);
    envelopeWrap.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); toggleEnv(); }
    });
  }

  /* ------------------------------------------------------------------------
     5. Emotional Finale Hugs
     ------------------------------------------------------------------------ */
  const hugBtn = document.getElementById('hug-btn');
  const hugCountEl = document.getElementById('hug-count');
  let hugs = 0;

  if (hugBtn) {
    hugBtn.addEventListener('click', () => {
      hugs += 1;
      if (hugCountEl) hugCountEl.textContent = String(hugs);
      addScore(20);
      if (sfx()) sfx().win();
      if (fx()) {
        const r = hugBtn.getBoundingClientRect();
        fx().burstConfetti(r.left + r.width / 2, r.top, 65);
      }
    });
  }

  /* ------------------------------------------------------------------------
     6. Cinematic New Year 2027 Countdown (Asia/Kolkata IST)
     ------------------------------------------------------------------------ */
  const cinemaStars = document.getElementById('cinema-stars');
  const cinemaSparkles = document.getElementById('cinema-sparkles');
  if (cinemaStars) {
    for (let i = 0; i < 65; i++) {
      const st = document.createElement('span');
      st.className = 'cinema-star';
      const size = Math.random() * 2.5 + 1;
      st.style.width = `${size}px`;
      st.style.height = `${size}px`;
      st.style.left = `${Math.random() * 100}%`;
      st.style.top = `${Math.random() * 78}%`;
      st.style.setProperty('--dur', `${(12 + Math.random() * 14).toFixed(1)}s`);
      st.style.animationDelay = `${(Math.random() * 5).toFixed(2)}s`;
      cinemaStars.appendChild(st);
    }
  }
  if (cinemaSparkles) {
    for (let i = 0; i < 24; i++) {
      const sp = document.createElement('span');
      sp.className = 'cinema-sparkle';
      const size = Math.random() * 5 + 3;
      sp.style.width = `${size}px`;
      sp.style.height = `${size}px`;
      sp.style.left = `${Math.random() * 100}%`;
      sp.style.top = `${20 + Math.random() * 70}%`;
      sp.style.setProperty('--dur', `${(5 + Math.random() * 5).toFixed(1)}s`);
      sp.style.animationDelay = `${(Math.random() * 6).toFixed(2)}s`;
      cinemaSparkles.appendChild(sp);
    }
  }

  const cinemaStage = document.getElementById('cinema-stage');
  const cinemaKicker = document.getElementById('cinema-kicker');
  const cinemaSub = document.getElementById('celebration-sub');
  const cdDays = document.getElementById('cd-days');
  const cdHours = document.getElementById('cd-hours');
  const cdMinutes = document.getElementById('cd-minutes');
  const cdSeconds = document.getElementById('cd-seconds');
  const preview10sBtn = document.getElementById('preview-10s-btn');
  const fwBtn = document.getElementById('launch-fireworks-btn');
  const cfBtn = document.getElementById('confetti-shower-btn');

  let previewEndTime = null;
  let zeroCelebrated = false;
  let lastTickSec = null;

  function triggerZeroCelebration() {
    if (zeroCelebrated) return;
    zeroCelebrated = true;
    if (cinemaStage) {
      cinemaStage.classList.remove('is-final-ten');
      cinemaStage.classList.add('is-zero-celebration');
    }
    if (cinemaKicker) cinemaKicker.textContent = '🎆 HAPPY NEW YEAR 2027, NEHA DIDI! 🎆';
    if (cinemaSub) cinemaSub.textContent = 'Wishing you the brightest, happiest year ahead — from Karan! ❤️';
    if (sfx()) sfx().fanfare();
    if (fx()) {
      fx().launchFireworkSalvo(14);
      fx().burstConfetti(window.innerWidth * 0.25, window.innerHeight * 0.35, 90);
      fx().burstConfetti(window.innerWidth * 0.5, window.innerHeight * 0.25, 110);
      fx().burstConfetti(window.innerWidth * 0.75, window.innerHeight * 0.35, 90);
    }
  }

  function renderCountdownNumbers(diffMs) {
    const totalSec = Math.max(0, Math.ceil(diffMs / 1000));
    const days = Math.floor(diffMs / 86400000);
    const hours = Math.floor((diffMs / 3600000) % 24);
    const minutes = Math.floor((diffMs / 60000) % 60);
    const seconds = Math.floor((diffMs / 1000) % 60);

    if (cdDays) cdDays.textContent = String(Math.max(0, days)).padStart(2, '0');
    if (cdHours) cdHours.textContent = String(Math.max(0, hours)).padStart(2, '0');
    if (cdMinutes) cdMinutes.textContent = String(Math.max(0, minutes)).padStart(2, '0');
    if (cdSeconds) {
      cdSeconds.textContent = String(Math.max(0, seconds)).padStart(2, '0');
      cdSeconds.classList.remove('tick-pop');
      void cdSeconds.offsetWidth;
      cdSeconds.classList.add('tick-pop');
    }

    if (totalSec <= 10 && totalSec > 0) {
      if (cinemaStage) cinemaStage.classList.add('is-final-ten');
      if (cinemaKicker) cinemaKicker.textContent = `⚡ FINAL COUNTDOWN: ${totalSec} SECONDS! ⚡`;
      if (lastTickSec !== totalSec) {
        lastTickSec = totalSec;
        if (sfx()) sfx().tick(11 - totalSec);
      }
    }
  }

  function tickCountdown() {
    const now = Date.now();
    const diff = previewEndTime ? previewEndTime - now : target2027 - now;

    if (diff <= 0) {
      renderCountdownNumbers(0);
      triggerZeroCelebration();
      if (previewEndTime && now - previewEndTime > 6500) {
        previewEndTime = null;
        zeroCelebrated = false;
        if (cinemaStage) cinemaStage.classList.remove('is-zero-celebration');
        if (cinemaKicker) cinemaKicker.textContent = 'ASIA/KOLKATA (IST) • JAN 1, 2027 • 12:00 AM';
        if (cinemaSub) cinemaSub.textContent = 'Something magical is coming for you, Neha Didi...';
      }
      return;
    }

    renderCountdownNumbers(diff);
  }

  tickCountdown();
  window.setInterval(tickCountdown, 1000);

  if (preview10sBtn) {
    preview10sBtn.addEventListener('click', () => {
      zeroCelebrated = false;
      lastTickSec = null;
      if (cinemaStage) cinemaStage.classList.remove('is-zero-celebration');
      previewEndTime = Date.now() + 10500;
      tickCountdown();
    });
  }

  if (fwBtn) {
    fwBtn.addEventListener('click', () => {
      if (sfx()) sfx().win();
      if (fx()) fx().launchFireworkSalvo(8);
    });
  }

  if (cfBtn) {
    cfBtn.addEventListener('click', () => {
      if (sfx()) sfx().pop();
      if (fx()) {
        fx().burstConfetti(window.innerWidth * 0.25, window.innerHeight * 0.35, 70);
        fx().burstConfetti(window.innerWidth * 0.75, window.innerHeight * 0.35, 70);
      }
    });
  }
});
